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
                               'ou': tr(f['Où']), 'dom': familles.index(dom[f['Domaine']]), 'series': None, 'f': {}}
    aide = {'logement-universitaire': {'f': {}}, 'minhaty': {'f': {}}}
    for r in faits:
        i, c = r['Formation'], r['Champ']
        d = D.get(i) or aide.get(i)
        if not d: continue
        d['f'].setdefault(c, []).append([tr(r['Valeur']) if c in TEXTES else r['Valeur'], '' if c == 'durée' else tr(r['Précision']),
                                         r['Année'], r['Source'], r['Page de la source'], certain(r)])
        if c == 'séries' and r['Valeur'] and i in D:
            l = []
            for s in r['Valeur'].split(', '): l += tous if s == 'TOUTES' else pro if s == 'PRO' else [s]
            d['series'] = sorted(set((d['series'] or []) + l), key=tous.index)
    for l in open(SRC / 'porte-objet.txt', encoding='utf8'):
        i, o = l.split()
        if i in D: D[i]['o'] = o
    assert all('o' in d for d in D.values()), 'formation sans dessin'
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
    utiles |= {x[3] for d in [*D.values(), *aide.values()] for x in d.get('pc', []) + d.get('pl', [])} | {g[1] for d in D.values() for g in d.get('co', {}).values()} | {b[7] for b in bts} | {c[7] for c in cpge}
    src = {s['Identifiant']: [s['Titre'], s['Adresse de la copie lue (site privé)'], s['Année'], s['Nature'], s['Émetteur'], s['Émetteur en arabe'], s['Numéro'], s['Date de la note'], s['Second site']] for s in lire('sources.csv') if s['Identifiant'] in utiles}
    bac = {a: [[e['Début'], e['Fin'], certain(e), e['Adresse de la page']] for e in lire('calendrier-bac.csv') if e['Année'] == a] for a in (an, proch)}
    if len(bac[an]) != 4: raise FichierAbime(f'calendrier-bac.csv : il faut quatre lignes pour {an} (examen, résultats, rattrapage, résultats du rattrapage)')
    if manque:
        print('ERREUR   : textes sans version arabe dans traductions.csv :', *sorted(manque), sep='\n  '); sys.exit(1)
    nb = len(faits) + sum(len(lire(f)) for f in ('pieces.csv', 'places.csv', 'coefficients.csv', 'bts-oriental.csv', 'cpge-oriental.csv', 'licence-education-places.csv', 'ofppt-oriental.csv', 'ispits-oriental.csv'))
    return {'F': D, 'aide': aide, 'S': {k: [s['Nom français'], s['Nom arabe'], s['Famille']] for k, s in series.items() if k in tous},
            'DOM': familles, 'jour': str(date.today()), 'vu': recherche, 'relu': relecture(), 'ht': sites_https(), 'AN': an, 'nf': nb, 'B': bac[an], 'B7': bac[proch],
            'I': isp, 'BT': bts, 'CP': cpge, 'LE': lic, 'OF': of, 'PV': prive, 'src': src, 'X': textes, 'PR': PROVINCES}

def objets():
    O = {}
    for l in open(SRC / 'objets.txt', encoding='utf8'):
        if l[0] == '#' or not l.strip(): continue
        n, a, b, plats, traits, fr, ar = l.rstrip('\n').split('|')
        p = re.split(r'(?:(?<=^)|(?<=>))([012])(?=<)', plats)
        s = ''.join(f'<g class="p{k}">{x}</g>' for k, x in zip(p[1::2], p[2::2]))
        O[n] = [f'{s}<g class="t">{traits}</g>', fr, ar]
    return O

def polices(texte):
    """Ne garde de la police que les lettres utiles au site (IBM Plex Sans Arabic, licence OFL)."""
    dossier = SRC / 'police'; css = ''
    ar = ''.join(sorted({c for c in texte if '\u0600' <= c <= '\u06ff'}))
    lat = ''.join(chr(c) for c in range(32, 127)) + 'àâçéèêëîïôùûüœÀÂÇÉÈÊËÎÏÔÙÛŒ«»’“”…–—·×→←✓°\u00a0'
    for graisse, poids in (('Regular', 400), ('SemiBold', 600)):
        for nom, gl, plage in (('latin', lat, 'U+0-24F,U+2000-2BFF'), ('arabe', ar + ' ،؛؟', 'U+600-6FF,U+FB50-FEFF')):
            f = dossier / f'plex-{nom}-{poids}.woff2'; cle = dossier / f'plex-{nom}.txt'
            if not f.exists() or not cle.exists() or cle.read_text(encoding='utf8') != gl:
                for g, p in (('Regular', 400), ('SemiBold', 600)):
                    subprocess.run([sys.executable, '-m', 'fontTools.subset', str(dossier / f'IBMPlexSansArabic-{g}.ttf'), '--text=' + gl, '--flavor=woff2',
                                    '--layout-features=*', f'--output-file={dossier / f"plex-{nom}-{p}.woff2"}'], check=True)
                cle.write_text(gl, encoding='utf8')
            css += f"@font-face{{font-family:Plex;font-weight:{poids};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(f.read_bytes()).decode()}) format('woff2');unicode-range:{plage}}}\n"
    return css

def principal():
    j = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    app, css, page = ((SRC / n).read_text(encoding='utf8') for n in ('app.js', 'style.css', 'gabarit.html'))
    d, o = donnees(), objets()
    texte = j(d) + j({k: v[1:] for k, v in o.items()}) + app + page
    app = app.replace('@AN', d['AN'])
    page = page.replace('/*STYLE*/', polices(texte) + css).replace('/*APP*/', f'const D={j(d)};\nconst O={j(o)};\n' + app)
    (R / 'site' / 'index.html').write_text(page, encoding='utf8')
    print(f"site/index.html : {len(page.encode()) // 1024} Ko, {len(gzip.compress(page.encode())) // 1024} Ko compressé ; {len(d['F'])} formations")

if __name__ == '__main__':
    try: principal()
    except FichierAbime as e: dire_et_sortir(e)
    except KeyError as e: dire_et_sortir(f'colonne, formation ou mot inconnu : {e}. Lancer d’abord outils/verifier.py')
