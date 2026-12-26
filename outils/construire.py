#!/usr/bin/env python3
"""Construit site/index.html à partir de donnees/ et site/src/.
Ne corrige rien et n'invente rien : s'arrête si un texte n'a pas sa version arabe.
Usage : python3 outils/construire.py"""
import base64, csv, gzip, json, re, subprocess, sys
from datetime import date
from pathlib import Path
R = Path(__file__).resolve().parent.parent
SRC = R / 'site' / 'src'
lire = lambda f: list(csv.DictReader(open(R / 'donnees' / f, encoding='utf-8-sig'), delimiter=';'))
TEXTES = ('année du bac', 'sélection', "villes de l'Oriental", 'règle', 'qui peut déposer', 'épreuves')
HORS = {'épreuves'}                       # lu mais pas encore montré
PROVINCES = [('oujda', 'Oujda-Angad', 'وجدة أنكاد'), ('berkane', 'Berkane', 'بركان'), ('nador', 'Nador', 'الناظور'),
             ('driouch', 'Driouch', 'الدريوش'), ('jerada', 'Jerada', 'جرادة'), ('taourirt', 'Taourirt', 'تاوريرت'),
             ('guercif', 'Guercif', 'جرسيف'), ('figuig', 'Figuig', 'فجيج')]

def donnees():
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
        if not d or c in HORS: continue
        d['f'].setdefault(c, []).append([tr(r['Valeur']) if c in TEXTES else r['Valeur'], '' if c == 'durée' else tr(r['Précision']),
                                         r['Année'], r['Source'], r['Page de la source'], r['Statut'][0]])
        if c == 'séries' and r['Valeur'] and i in D:
            l = []
            for s in r['Valeur'].split(', '): l += tous if s == 'TOUTES' else pro if s == 'PRO' else [s]
            d['series'] = sorted(set((d['series'] or []) + l), key=tous.index)
    for l in open(SRC / 'porte-objet.txt', encoding='utf8'):
        i, o = l.split(); D[i]['o'] = o
    assert all('o' in d for d in D.values()), 'formation sans dessin'
    isp = []
    for s in lire('ispits-oriental.csv'):
        l = [x for x in s['Séries admises en 2026'].split(', ') if x]
        isp.append([[s['Spécialité'], s['Nom arabe']], l, tr(s['Ville selon la note 2026']), s['Page de la ville en 2026']])
    utiles = {x[3] for d in [*D.values(), *aide.values()] for v in d['f'].values() for x in v}
    src = {s['Identifiant']: [s['Titre'], s['Adresse de la copie lue (site privé)'], s['Année'], s['Nature'], s['Émetteur'], s['Émetteur en arabe'], s['Numéro'], s['Date de la note']] for s in lire('sources.csv') if s['Identifiant'] in utiles}
    pas = [[p['Formation'], tr(p['On entre en']), tr(p['Diplômes acceptés']), p['Places en 2026'], p['Dont Oujda'], p['Page de la source'], p['Source']] for p in lire('passerelles.csv')]
    if manque:
        print('Textes sans version arabe dans traductions.csv :', *sorted(manque), sep='\n  '); sys.exit(1)
    return {'F': D, 'aide': aide, 'S': {k: [s['Nom français'], s['Nom arabe'], s['Famille']] for k, s in series.items() if k in tous},
            'DOM': familles, 'jour': str(date.today()), 'nf': len(faits), 'B': [[e['Début'], e['Fin']] for e in lire('calendrier-bac.csv')],
            'I': isp, 'src': src, 'P': pas, 'X': textes, 'PR': PROVINCES}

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

if __name__ == '__main__':
    j = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    app, css, page = ((SRC / n).read_text(encoding='utf8') for n in ('app.js', 'style.css', 'gabarit.html'))
    d, o = donnees(), objets()
    texte = j(d) + j({k: v[1:] for k, v in o.items()}) + app + page
    page = page.replace('/*STYLE*/', polices(texte) + css).replace('/*APP*/', f'const D={j(d)};\nconst O={j(o)};\n' + app)
    (R / 'site' / 'index.html').write_text(page, encoding='utf8')
    print(f"site/index.html : {len(page.encode()) // 1024} Ko, {len(gzip.compress(page.encode())) // 1024} Ko compressé ; {len(d['F'])} formations")
