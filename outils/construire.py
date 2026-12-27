#!/usr/bin/env python3
"""Construit site/index.html à partir de donnees/ et site/src/.
Ne corrige rien et n'invente rien : s'arrête si un texte n'a pas sa version arabe.
Usage : python3 outils/construire.py"""
import base64, gzip, json, re, subprocess, sys
from datetime import date
from pathlib import Path
from commun import FichierAbime, dire_et_sortir, lire, reglages, relecture, sites_https
R = Path(__file__).resolve().parent.parent
SRC = R / 'site' / 'src'
TEXTES = ('année du bac', 'sélection', "villes de l'Oriental", 'règle', 'qui peut déposer', 'épreuves')
MOMENTS = ['Pour se porter candidat', "Le jour de l'épreuve", "Pour s'inscrire, si admis"]
PROVINCES = [('oujda', 'Oujda-Angad', 'وجدة أنكاد'), ('berkane', 'Berkane', 'بركان'), ('nador', 'Nador', 'الناظور'),
             ('driouch', 'Driouch', 'الدريوش'), ('jerada', 'Jerada', 'جرادة'), ('taourirt', 'Taourirt', 'تاوريرت'),
             ('guercif', 'Guercif', 'جرسيف'), ('figuig', 'Figuig', 'فجيج')]

def certain(ligne):
    """'I' : le site écrit « non confirmé » à côté. 'A' : vient d'un document officiel, quelle que soit son année."""
    return 'I' if ligne['Statut'] == 'Incertaine' else 'A'


def donnees():
    an, proch, recherche = reglages()
    faits, series = lire('faits.csv'), {s['Code']: s for s in lire('series.csv')}
    trad = {t['Français (tel que dans les données)']: (t['Affichage français si différent'], t['العربية']) for t in lire('traductions.csv')}
    textes, manque = {}, set()
    def tr(v):
        if v and v not in trad: manque.add(v)
        elif v: textes[v] = [trad[v][0] or v, trad[v][1]]
        return v
    pro = [c for c in series if c.startswith('PRO-')]
    tous = [c for c in series if c not in ('PRO', 'TOUTES')]
    dom = {d['Domaine']: (d['Famille'], d['العربية']) for d in lire('domaines.csv')}
    familles = list(dict.fromkeys(dom.values()))
    D = {}
    for f in lire('formations.csv'):
        D[f['Identifiant']] = {'n': [f['Nom français'], f['Nom arabe']], 'sigle': f['Sigle'], 'niveau': f['Niveau exigé'],
                               'dom': familles.index(dom[f['Domaine']]), 'series': None, 'f': {}, 'or': int(f['Villes valables pour'] == 'Oriental'),
                               'v': [[v, 0] for v in f['Villes sur la carte'].split(', ') if v]}
    for p in lire('presentations.csv'):
        d = D[p['Formation']]
        d['pr'] = [p['Présentation'], p['التعريف']]
        if p['Diplôme']: d['di'] = [p['Diplôme'], p['الدبلوم']]
        if p['Spécialités'] == '-': d['sans'] = 1  # une seule formation : pas de ligne « Spécialités »
        elif p['Spécialités']:
            fr, ar = p['Spécialités'].split(' / '), p['التخصصات'].split(' / ')
            if len(fr) != len(ar): raise SystemExit(f"presentations.csv, {p['Formation']} : {len(fr)} spécialités en français, {len(ar)} en arabe.")
            d['sp'] = [list(x) for x in zip(fr, ar)]
        if p['Source des spécialités']: d['ss'] = [p['Source des spécialités'].split(', '), p['Page des spécialités'].strip('-')]
        if p['Adresse']: d['ad'] = [p['Adresse'], p['العنوان']]
        if p['Durée']: d['du'] = [p['Durée'], p['المدة']]
        d['pg'] = p['Page du guide']
    for e in lire('est-filieres.csv'):
        d = D['est']; d.setdefault('es', {}).setdefault(tr(e['Ville']), []).append([tr(e['Filière']), int(e['Places'])])
        g = d.setdefault('ss', [[e['Source']], '']); g[1] = ', '.join(dict.fromkeys([*filter(None, g[1].split(', ')), e['Page de la source']]))
    for a in lire('adresses.csv'): D[a['Formation']].setdefault('web', {})[a['Ville']] = a['Site']
    for e in lire('ingenieurs-filieres.csv'):
        D[e['Formation']].setdefault('es', {}).setdefault(tr(e['Ville']), []).append([tr(e['Filière'])])
        if e['Liste'] != 'Complète' and e['Ville'] not in D[e['Formation']].setdefault('inc', []): D[e['Formation']]['inc'].append(e['Ville'])
    for s in lire('seuils.csv'):
        l = D[s['Formation']].setdefault('se', [])
        if not l or l[-1][0] != [s['Pour'], s['الفئة']]: l.append([[s['Pour'], s['الفئة']], []])
        l[-1][1].append([s['Année'], s['Seuil']]); D[s['Formation']]['sg'] = s['Page du guide']
    aide = {'logement-universitaire': {'f': {}}, 'minhaty': {'f': {}}}
    for r in faits:
        i, c = r['Formation'], r['Champ']
        d = D.get(i) or aide.get(i)
        if not d: continue
        d['f'].setdefault(c, []).append([tr(r['Valeur']) if c in TEXTES else r['Valeur'], '' if c == 'durée' else tr(r['Précision']),
                                         r['Année'], r['Source'], r['Page de la source'], certain(r)] + ([r['Rubrique']] if c == 'règle' else []))
        if c == 'séries' and r['Valeur'] and i in D:
            l = []
            for s in r['Valeur'].split(', '): l += tous if s == 'TOUTES' else pro if s == 'PRO' else [s]
            d['series'] = sorted(set((d['series'] or []) + l), key=tous.index)
    isp = []
    for s in lire('ispits-oriental.csv'):
        l = [x for x in s['Séries admises'].split(', ') if x]
        isp.append([[s['Spécialité'], s['Nom arabe']], l, tr(s['Ville']), s['Page de la ville']])
    # pièces à fournir, places par ville, coefficients : rattachés à leur formation
    for p in lire('pieces.csv'):
        d = D.get(p['Formation']) or aide[p['Formation']]
        d.setdefault('pc', []).append([MOMENTS.index(p['Moment']), p['Pièce'], p['Pièce en arabe'], p['Source'], p['Page de la source'], p['Année']])
    for p in lire('places.csv'):
        if p['Ville ou filière'].startswith('TOTAL'): continue
        v = re.split(r' — |, ', p['Ville ou filière'], maxsplit=1)
        D[p['Formation']].setdefault('pl', []).append([tr(v[0]), tr(v[1]) if len(v) > 1 else '', int(p['Places en première année']), p['Source'], p['Page de la source']])
        x = {'Rabat-Salé': 'Rabat'}.get(v[0], v[0]); l = D[p['Formation']]['v']; n = int(p['Places en première année'])
        e = next((e for e in l if e[0] == x), None)
        if e: e[1] += n
        else: l.append([x, n])
    for c in lire('coefficients.csv'):
        g = D[c['Formation']].setdefault('co', {}).setdefault(tr(c['Groupe de filières']), [{}, c['Source'], []])
        g[0].setdefault(c['Coefficient'], []).append(c['Série du bac'])
        if c['Page de la source'] not in g[2]: g[2].append(c['Page de la source'])
    bts = [[[b['Spécialité'], b['Nom arabe']], [z for s in b['Séries admises'].split(', ') for z in (tous if s == 'TOUTES' else pro if s == 'PRO' else [s])],
            tr(b["Lycée pour un élève de l'Oriental"]), tr(b['Ville']), tr(b["Zone d'accès"]), int(b['Épreuve possible en plus du dossier'] == 'Oui'), tr(b['Remarque']), b['Source'], b['Page de la source']] for b in lire('bts-oriental.csv')]
    cpge = [[c['Filière'], [c['Nom français'], c['Nom arabe']], tr(c["Lycée pour un élève de l'Oriental"]), tr(c['Ville']), int(c['Places']), tr(c['Séries et part des places']), tr(c['Remarque']),
             c['Source'], c['Page des places'], c['Page des parts']] for c in lire('cpge-oriental.csv')]
    lic = {}
    for l in lire('licence-education-places.csv'):
        if n := l['Places']: lic.setdefault(tr(l['Filière']), []).append([tr(l['Ville']), int(n), tr(l["Type d'établissement"])])
    of = {}
    for o in lire('ofppt-oriental.csv'):
        e = of.setdefault(o['Province'], {}).setdefault(tr(o['Établissement']), [int(o['Internat'] == 'oui'), [], [], o['Page du guide']])
        l = e[1 if o['Niveau'] == 'Technicien spécialisé' else 2]
        if tr(o['Filière']) not in l: l.append(o['Filière'])
    vl = lambda v: tr({'BERRECHID': 'Berrechid', 'Beni-Mellal': 'Béni Mellal', 'Mohammadia': 'Mohammedia', 'Salé El Jadida': 'Sala El Jadida', 'Salé (Commune Bouknadel)': 'Bouknadel'}.get(v, v))
    prive = {'R': [[p['Établissement'], vl(p['Ville']), p['Fin de la reconnaissance'], p['Page du guide']] for p in lire('prive-reconnu.csv')],
             'U': [[p['Établissement'], vl(p['Ville']), p['Université'], p["Année d'effet"], p['Page du guide']] for p in lire('prive-universites-autorisees.csv')],
             'E': [[p['École'] or p['Sigle'], vl(p['Ville']), p['Sigle'] if p['École'] else '', p["Date d'autorisation"][:4], p['Page du guide']] for p in lire('prive-ecoles-autorisees.csv')]}
    utiles = {x[3] for d in [*D.values(), *aide.values()] for v in d['f'].values() for x in v} | {'presse-reconnaissance', 'guide-2026'}
    utiles |= {x[3] for d in [*D.values(), *aide.values()] for x in d.get('pc', []) + d.get('pl', [])} | {g[1] for d in D.values() for g in d.get('co', {}).values()} | {b[7] for b in bts} | {c[7] for c in cpge} | {x for d in D.values() if 'ss' in d for x in d['ss'][0]}
    src = {s['Identifiant']: [s['Titre'], s['Adresse de la copie lue (site privé)'], s['Année'], s['Nature'], s['Émetteur'], s['Émetteur en arabe'], s['Numéro'], s['Date de la note'], s['Second site']] for s in lire('sources.csv') if s['Identifiant'] in utiles}
    bac = {a: [[e['Début'], e['Fin'], certain(e), e['Adresse de la page']] for e in lire('calendrier-bac.csv') if e['Année'] == a] for a in (an, proch)}
    if len(bac[an]) != 4: raise FichierAbime(f'calendrier-bac.csv : il faut quatre lignes pour {an} (examen, résultats, rattrapage, résultats du rattrapage)')
    k, x0, y0, z, large, haut = map(float, (SRC / 'carte.txt').read_text(encoding='utf8').split('\n')[0].split())
    villes = {v['Ville']: [v['العربية'], round((float(v['Longitude']) * k - x0) * z + 10), round((-float(v['Latitude']) - y0) * z + 10)] for v in lire('villes.csv')}
    carte = [int(large), int(haut), (SRC / 'carte.txt').read_text(encoding='utf8').split('\n')[1]]
    for i, d in D.items():
        for v in d['v']:
            if v[0] not in villes: raise FichierAbime(f"villes.csv : il manque la ville « {v[0]} » ({i})")
    metiers = {m['Identifiant']: {'n': [m['Métier'], m['المهنة']], 't': [m['Ce qu’il fait'], m['ماذا يفعل']], 'e': m['Écoles'].split(', ')} for m in lire('metiers.csv')}
    for i, m in metiers.items():
        if set(m['e']) - set(D): raise FichierAbime(f"metiers.csv : école inconnue pour {i}")
    cles = dict(zip([f[0] for f in familles] + ['Écoles privées', 'Bourse et logement'], 'gsbmacupfjrh'))
    photos = {cles[p['Domaine']]: ['img/' + p['Fichier'], p['Légende'], p['التعليق'], p['Auteur'], p['Licence'], p['Adresse']] for p in lire('photos.csv')}
    if len(photos) != 12: raise FichierAbime('photos.csv : il faut une photo pour chacun des 12 domaines')
    if manque:
        print('ERREUR   : textes sans version arabe dans traductions.csv :', *sorted(manque), sep='\n  '); sys.exit(1)
    nb = len(faits) + sum(len(lire(f)) for f in ('pieces.csv', 'places.csv', 'coefficients.csv', 'bts-oriental.csv', 'cpge-oriental.csv', 'licence-education-places.csv', 'ofppt-oriental.csv', 'ispits-oriental.csv'))
    return {'F': D, 'aide': aide, 'S': {k: [s['Nom français'], s['Nom arabe'], s['Famille']] for k, s in series.items() if k in tous},
            'DOM': familles, 'jour': str(date.today()), 'vu': recherche, 'relu': relecture(), 'ht': sites_https(), 'AN': an, 'nf': nb, 'B': bac[an], 'B7': bac[proch],
            'V': villes, 'carte': carte, 'M': metiers, 'PH': photos, 'I': isp, 'BT': bts, 'CP': cpge, 'LE': lic, 'OF': of, 'PV': prive, 'src': src, 'X': textes, 'PR': PROVINCES}

def principal():
    j = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    app, css, page = ((SRC / n).read_text(encoding='utf8') for n in ('app.js', 'style.css', 'gabarit.html'))
    d = donnees(); app = app.replace('@AN', d['AN'])
    page = page.replace('/*STYLE*/', css)
    (R / 'site' / 'index.html').write_text(page.replace('/*APP*/', f'const D={j(d)};\n' + app), encoding='utf8')
    # version en un seul fichier, photos comprises : elle s'ouvre sans connexion
    for p in d['PH'].values(): p[0] = 'data:image/webp;base64,' + base64.b64encode((R / 'site' / p[0]).read_bytes()).decode()
    seul = page.replace('/*APP*/', f'const D={j(d)};\n' + app); (R / 'site' / 'reperes-post-bac.html').write_text(seul, encoding='utf8')
    print(f"site/index.html construit ; version en un seul fichier : {len(seul.encode()) // 1024} Ko ; {len(d['F'])} formations")

if __name__ == '__main__':
    try: principal()
    except FichierAbime as e: dire_et_sortir(e)
    except KeyError as e: dire_et_sortir(f'colonne, formation ou mot inconnu : {e}. Lancer d’abord outils/verifier.py')
