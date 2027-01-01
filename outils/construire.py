#!/usr/bin/env python3
"""Construit site/index.html à partir de donnees/ et site/src/.
Ne corrige rien et n'invente rien : s'arrête si un texte n'a pas sa version arabe.
Usage : python3 outils/construire.py"""
import base64, gzip, hashlib, json, re, subprocess, sys
from collections import Counter
from datetime import date
from pathlib import Path
from commun import FichierAbime, dire_et_sortir, lire, reglages, relecture, sites_https
R = Path(__file__).resolve().parent.parent
SRC = R / 'site' / 'src'
TEXTES = ('année du bac', 'âge libre', 'sélection', 'règle', 'qui peut déposer', 'épreuves')
MOMENTS = ['Pour se porter candidat', "Le jour de l'épreuve", "Pour s'inscrire, si admis"]
# de quelle province dépend l'élève : celle du bac, celle où il habite, ou la zone du centre
REGLES = {'cpge': 'rZon', 'bts': 'rZon', 'ifps': 'rRes'}

OFFICIEL = re.compile(r'Note|Avis|Annexe|Calendrier|Communiqué|Rapport officiel|Plateforme officielle|Pages des sites des écoles|Texte en vigueur|Répertoire officiel|Règlement officiel')
# un décret, un arrêté ou un répertoire reste valable tant qu'il n'est pas remplacé : sa date n'est pas celle d'un ancien avis
EN_VIGUEUR = ('Texte en vigueur', 'Répertoire officiel', 'Règlement officiel')
SEUILS_ANS = 3  # un seuil plus ancien n'aide plus personne


def certain(ligne):
    """Vient d'un document officiel, quelle que soit son année."""
    return ligne['Statut'] not in ('Incertaine', 'Absente')


def seulement_sur(d):
    """Règle du site : ce qui n'est pas sûr ou pas trouvé n'est jamais envoyé à la page.
    Un champ dont la donnée la plus récente n'est pas sûre disparaît en entier : une date plus ancienne serait trompeuse.
    La page écrit elle-même « À voir sur le site officiel de l'école » pour la date limite, le bac demandé et l'âge."""
    for c, l in list(d['f'].items()):
        if c == 'règle': l = [e for e in l if e[5]]
        elif c == 'séries':
            if any(e[5] for e in l):
                if any(not e[5] and (e[1] or not e[0]) for e in l): d['sv'] = 1  # d'autres spécialités restent à voir
                # l'avis dit « bac scientifique » sans liste : les séries en doute sont nommées, sans dire oui ni non
                x = [s for e in l if not e[5] and e[0] and not e[1] for s in e[0].split(', ')]
                if x: d['sx'] = x
            l = [e for e in l if e[5]]
        else:
            der = max(e[2] for e in l); l = l if all(e[5] and e[0] for e in l if e[2] == der) else []
        if l: d['f'][c] = [e[:5] + e[6:] for e in l if e[0]]
        else: del d['f'][c]


def centres(D, tr, trad, tous, pro):
    """Chaque centre du pays et les provinces qu'il reçoit : zp régions et provinces, zz zones, ce centres par formation."""
    zp, rang = [], {}
    for n, p in enumerate(lire('provinces.csv')):
        if not zp or zp[-1][0] != p['Région']: zp.append([p['Région'], p['الجهة'], []])
        zp[-1][2].append([p['Province'], p['الإقليم']]); rang[p['Province']] = n
    regions, zz, connues = [z[0] for z in zp], [[]], {'Tout le Maroc': 0}
    def zone(v):
        if v not in connues:
            z = []
            for m in v.split(' ; '):
                r, _, l = m.partition(' : ')
                if not l and r in regions: z.append(-regions.index(r) - 1)
                else:
                    for q in (l or r).split(', '):
                        # « Casablanca » seul : ses huit directions provinciales
                        l2 = [n for p, n in rang.items() if p == q or q == 'Casablanca' and p.startswith('Casablanca ')]
                        if not l2: raise FichierAbime(f'centres.csv : province ou région inconnue « {q} »')
                        z += l2
            connues[v] = len(zz); zz.append(z)
        return connues[v]
    etend = lambda v: [z for s in v.split(', ') if s for z in (tous if s == 'TOUTES' else pro if s == 'PRO' else [s])]
    noms = {'cpge': {c['Filière']: [[f"{c['Filière']} : {c['Nom français']}", f"{c['Filière']}: {c['Nom arabe']}"], [s for s in tous if s in re.findall(r'[A-Z]+(?:-[A-Z]+)*', c['Séries et part des places'])], tr(c['Séries et part des places'])] for c in lire('cpge-filieres.csv')},
            'bts': {b['Spécialité']: [[b['Spécialité'], b['Nom arabe']], etend(b['Séries admises']), [int(b['Part des bacs techniques et professionnels (%)']), int(b['Part des autres bacs (%)']), int(b['Épreuve possible en plus du dossier'] == 'Oui'), tr(b['Remarque'])]] for b in lire('bts-specialites.csv')},
            'ispits': {s['Spécialité']: [[s['Spécialité'], s['Nom arabe']], etend(s['Séries admises']), tr(s['Première épreuve écrite'])] for s in lire('ispits-specialites.csv')}}
    ce = {}
    for c in lire('centres.csv'):
        i, sp = c['Formation'], c['Spécialité']
        if i not in noms:
            noms[i] = {s[0]: [s, [], ''] for s in D[i].get('sp', [])} if not D[i].get('un') else {}
        # les facultés : leurs filières sont celles de la note, dans son ordre
        if D[i].get('un') and sp not in noms[i] and tr(sp) in trad: noms[i][sp] = [[trad[sp][0] or sp, trad[sp][1]], [], '']
        if sp and sp not in noms[i]: raise FichierAbime(f'centres.csv : spécialité inconnue « {sp} » ({i})')
        g = ce.setdefault(i, {'s': list(noms[i].values()), 'c': [], 'q': [], 'r': REGLES.get(i, 'rBac')})
        if D[i].get('un'): g['s'] = list(noms[i].values())
        n = list(noms[i]).index(sp) if sp else -1
        g['c'].append([n, tr(c['Établissement']), c['Ville'], int(c['Places'] or 0), zone(c['Élèves de']), tr(c['Remarque'])])
        q = next((q for q in g['q'] if q[0] == c['Source']), None) or g['q'].append([c['Source'], []]) or g['q'][-1]
        for p in filter(None, c['Page de la source'].split(', ')):
            if p not in q[1]: q[1].append(p)
        v = D[i]['v']; e = next((e for e in v if e[0] == c['Ville']), None) or v.append([c['Ville'], 0]) or v[-1]
        if i not in ('encg', 'ensa', 'medecine', 'pharmacie', 'dentaire'): e[1] += int(c['Places'] or 0)
    for i, g in ce.items():
        if not any(c[0] >= 0 for c in g['c']): g['s'] = []  # la note donne des villes, pas de spécialités par ville
        if vide := [s[0][0] for n, s in enumerate(g['s']) if not any(c[0] == n for c in g['c']) and any(c[0] >= 0 for c in g['c'])]: raise FichierAbime(f'centres.csv : aucun centre pour {vide} ({i})')
        poids = {v[0]: (v[1], sum(c[2] == v[0] for c in g['c'])) for v in D[i]['v']}
        D[i]['v'].sort(key=lambda v: poids[v[0]], reverse=True)
    return zp, zz, ce


def ofppt(D, tr, regions):
    """Filières d'entrée de l'OFPPT après le bac ou la terminale, ville par ville."""
    fi = [[[f['Filière'], f['العربية']], int(f['Niveau'] == 'Technicien'), [tr(b) for b in f['Bac demandé'].split(' / ')]] for f in lire('ofppt-filieres.csv')]
    rang = {(f[0][0], f[1]): n for n, f in enumerate(fi)}; villes = []
    for v in lire('ofppt-villes.csv'):
        l = []
        for t, col in enumerate(('Technicien spécialisé', 'Technicien')):
            for f in filter(None, v[col].split(' / ')):
                if (f, t) not in rang: raise FichierAbime(f"ofppt-villes.csv : filière inconnue « {f} » ({v['Ville']})")
                l.append(rang[f, t])
        villes.append([v['Ville'], v['العربية'], regions.index(v['Région']), int(v['Établissements']), l])
        if v['Ville sur la carte'] and v['Ville sur la carte'] not in [x[0] for x in D['ofppt']['v']] and (v['Ville'] == v['Ville sur la carte'] or v['Ville'] in v['Ville sur la carte']): D['ofppt']['v'].append([v['Ville sur la carte'], 0])
    return {'f': fi, 'v': villes}


# Les trois fichiers prive-*.csv viennent seulement du guide : rien ne prouve qu'une école y est encore reconnue.
# Ils sont gardés et contrôlés, mais pas envoyés au site.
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
                               'dom': familles.index(dom[f['Domaine']]), 'series': None, 'f': {},
                               'v': [[v, 0] for v in f['Villes sur la carte'].split(', ') if v]}
        if f['Liste des villes'] == 'Incomplète': D[f['Identifiant']]['v'] = []  # une liste incomplète tromperait l'élève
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
        d['pg'] = p['Page du guide']
    for e in lire('est-filieres.csv'):
        d = D['est']; d.setdefault('es', {}).setdefault(tr(e['Ville']), []).append([tr(e['Filière']), int(e['Places'])])
        g = d.setdefault('ss', [[e['Source']], '']); g[1] = ', '.join(dict.fromkeys([*filter(None, g[1].split(', ')), e['Page de la source']]))
    for a in lire('adresses.csv'): D[a['Formation']].setdefault('web', {})[a['Ville']] = a['Site']
    # facultés : leurs villes, leur université, son site, et leur nom exact quand il change
    sites = {u['Université']: u['Site'] for u in lire('universites.csv')}
    for a in lire('facultes.csv'):
        d = D[a['Formation']]; d['v'].append([a['Ville'], 0]); d.setdefault('web', {})[a['Ville']] = sites[a['Université']]
        d.setdefault('un', {})[a['Ville']] = [tr(a['Université']), a['Nom exact si différent'], a['الاسم بالعربية']]
    for e in lire('ingenieurs-filieres.csv'):  # seulement les listes entières, lues sur la page de l'école
        if e['Liste'] == 'Complète' and e['Lecture'] == 'Page ouverte': D[e['Formation']].setdefault('es', {}).setdefault(tr(e['Ville']), []).append([tr(e['Filière'])])
    for s in lire('seuils.csv'):
        if int(s['Année']) < int(an) - SEUILS_ANS: continue
        l = D[s['Formation']].setdefault('se', [])
        if not l or l[-1][0] != [s['Pour'], s['الفئة']]: l.append([[s['Pour'], s['الفئة']], []])
        l[-1][1].append([s['Année'], s['Seuil']]); D[s['Formation']]['sg'] = s['Page du guide']
    for d in D.values():  # l'année montrée : la plus récente qui donne au moins la moitié des lignes
        if 'se' in d: d['sy'] = max(a for a in {q[0] for s in d['se'] for q in s[1]} if 2 * sum(a in [q[0] for q in s[1]] for s in d['se']) >= len(d['se']))
    natures = {s['Identifiant']: s['Nature'] for s in lire('sources.csv')}
    aide = {'logement-universitaire': {'f': {}}, 'minhaty': {'f': {}}}
    seule = Counter(r['Formation'] for r in faits if r['Champ'] == 'durée')  # deux durées : la précision dit laquelle est laquelle
    for r in faits:
        i, c = r['Formation'], r['Champ']
        d = D.get(i) or aide.get(i)
        if not d: continue
        d['f'].setdefault(c, []).append([tr(r['Valeur']) if c in TEXTES else r['Valeur'], '' if c == 'durée' and seule[i] < 2 else tr(r['Précision']),
                                         an if natures.get(r['Source']) in EN_VIGUEUR else r['Année'], r['Source'], r['Page de la source'], certain(r)] + ([r['Rubrique']] if c == 'règle' else []))
        if c == 'séries' and r['Valeur'] and i in D and certain(r):
            l = []
            for s in r['Valeur'].split(', '): l += tous if s == 'TOUTES' else pro if s == 'PRO' else [s]
            d['series'] = sorted(set((d['series'] or []) + l), key=tous.index)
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
    for r in faits:  # le bac demandé change avec la filière : la page le dit
        if r['Champ'] == 'séries' and r['Précision'] == 'Selon la filière' and not r['Valeur']: D[r['Formation']]['sf'] = 1
    for d in [*D.values(), *aide.values()]: seulement_sur(d)
    zp, zz, ce = centres(D, tr, trad, tous, pro)
    for i, d in D.items():
        # diplôme : sûr quand la durée des études l'est aussi, ou quand un avis l'écrit (champ « diplôme ») ; spécialités : seulement avec un document officiel
        if not {'durée', 'diplôme'} & set(d['f']): d.pop('di', None)
        if d.get('ss') and not all(OFFICIEL.match(natures[s]) for s in d['ss'][0]): del d['ss']
        if not d.get('ss'): d.pop('sp', None)
    lic = {}
    for l in lire('licence-education-places.csv'):
        if n := l['Places']: lic.setdefault(tr(l['Filière']), []).append([tr(l['Ville']), int(n), tr(l["Type d'établissement"])])
    of = ofppt(D, tr, [z[0] for z in zp])
    utiles = {x[3] for d in [*D.values(), *aide.values()] for v in d['f'].values() for x in v} | {'guide-2026'}
    utiles |= {x[3] for d in [*D.values(), *aide.values()] for x in d.get('pc', []) + d.get('pl', [])} | {g[1] for d in D.values() for g in d.get('co', {}).values()} | {q[0] for g in ce.values() for q in g['q']} | {'site-myway-2026'} | {x for d in D.values() if 'ss' in d for x in d['ss'][0]}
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
    cles = dict(zip([f[0] for f in familles] + ['Bourse et logement'], 'gsbmacupfjh'))
    photos, propres = {}, []
    for p in lire('photos.csv'):
        z = ['img/' + p['Fichier'], p['Légende'], p['التعليق'], p['Auteur'], p['Licence'], p['Adresse']]
        if p['Domaine'] in cles: photos[cles[p['Domaine']]] = z
        for e in filter(None, p['Écoles'].split(', ')):  # une école dont le métier est loin de la photo de son domaine a la sienne
            if e not in D: raise FichierAbime(f"photos.csv : école inconnue « {e} »")
            D[e]['ph'] = len(propres)
        if p['Écoles']: propres.append(z)
    if len(photos) != len(cles): raise FichierAbime(f'photos.csv : il faut une photo pour chacun des {len(cles)} domaines')
    if manque:
        print('ERREUR   : textes sans version arabe dans traductions.csv :', *sorted(manque), sep='\n  '); sys.exit(1)
    nb = len(faits) + sum(len(lire(f)) for f in ('pieces.csv', 'places.csv', 'coefficients.csv', 'centres.csv', 'licence-education-places.csv', 'ofppt-filieres.csv', 'ofppt-villes.csv'))
    return {'F': D, 'aide': aide, 'S': {k: [s['Nom français'], s['Nom arabe'], s['Famille']] for k, s in series.items() if k in tous},
            'DOM': familles, 'jour': str(date.today()), 'vu': recherche, 'relu': relecture(), 'ht': sites_https(), 'AN': an, 'nf': nb, 'B': bac[an], 'B7': bac[proch],
            'V': villes, 'carte': carte, 'M': metiers, 'MR': [[m['Mot tapé'], m['Mot cherché aussi']] for m in lire('mots-recherche.csv')], 'PH': photos, 'PE': propres, 'ZP': zp, 'ZZ': zz, 'CE': ce, 'LE': lic, 'OF': of, 'src': src, 'X': textes}

def principal():
    j = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    css, page = ((SRC / n).read_text(encoding='utf8') for n in ('style.css', 'gabarit.html'))
    app = '\n'.join(p.read_text(encoding='utf8') for p in sorted((SRC / 'js').glob('*.js')))  # dans l'ordre des numéros
    d = donnees(); app = app.replace('@AN', d['AN'])
    page = page.replace('/*STYLE*/', css)
    def finir():
        """Met le programme dans la page et l'empreinte de ce programme dans la règle de sécurité : aucun autre programme ne peut s'exécuter."""
        code = f'const D={j(d)};\n' + app
        empreinte = base64.b64encode(hashlib.sha256(f'\n{code}\n'.encode()).digest()).decode()
        return page.replace('/*HACHE*/', 'sha256-' + empreinte).replace('/*APP*/', code)
    (R / 'site' / 'index.html').write_text(finir(), encoding='utf8')
    # version en un seul fichier, photos comprises : elle s'ouvre sans connexion
    for p in [*d['PH'].values(), *d['PE']]: p[0] = 'data:image/webp;base64,' + base64.b64encode((R / 'site' / p[0]).read_bytes()).decode()
    seul = finir(); (R / 'site' / 'reperes-post-bac.html').write_text(seul, encoding='utf8')
    print(f"site/index.html construit ; version en un seul fichier : {len(seul.encode()) // 1024} Ko ; {len(d['F'])} formations")

if __name__ == '__main__':
    try: principal()
    except FichierAbime as e: dire_et_sortir(e)
    except KeyError as e: dire_et_sortir(f'colonne, formation ou mot inconnu : {e}. Lancer d’abord outils/verifier.py')
