#!/usr/bin/env python3
"""Fabrique livraison/RELECTURE.xlsx : tout ce qu'une personne doit relire avant une mise en ligne.

    python3 outils/relecture.py

Le classeur est refait depuis donnees/ : on y note ses réponses, puis on corrige les fichiers de donnees/."""
import datetime, json, re, shutil, subprocess, sys
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

from commun import lignes, lire, sites_https

R = Path(__file__).resolve().parent.parent
SORTIE = R / 'livraison' / 'RELECTURE.xlsx'
regl = {x['Réglage']: x['Valeur'] for x in lire('reglages.csv')}
AN, VU = regl['année des notes'], regl['dernière recherche']
BLEU, ENCRE, GRIS, JAUNE, LIGNE = '1F4E9E', '14202E', 'F1F3F8', 'FFF9DB', 'C9D3DF'
DATE = re.compile(r'^\d{4}-\d\d-\d\d$')
bord = Border(bottom=Side(style='thin', color=LIGNE))

formations = {f['Identifiant']: f for f in lire('formations.csv')}
sources = {s['Identifiant']: s for s in lire('sources.csv')}
series = {s['Code']: s['Nom français'] for s in lire('series.csv')}
numerotees = lambda f: [dict(l, ligne=n) for n, l in lignes(f)]
faits = numerotees('faits.csv')
https = sites_https()

sigles = [f['Sigle'] for f in formations.values()]  # un sigle partagé (FMP) ne suffit pas à reconnaître la formation
nom = lambda i: (formations[i]['Sigle'] if formations[i]['Sigle'] and sigles.count(formations[i]['Sigle']) == 1 else formations[i]['Nom français']) if i in formations else i.replace('-', ' ').capitalize()
jour = lambda v: datetime.date.fromisoformat(v) if DATE.match(v) else v
copie = lambda s: sources.get(s, {}).get('Adresse de la copie lue (site privé)', '')
titre = lambda s: ' '.join(x for x in (sources[s]['Titre'], f"(n° {sources[s]['Numéro']})" if sources[s]['Numéro'] else '') if x) if s in sources else s


def valeur(f):
    v = f['Valeur']
    if f['Champ'] == 'séries': return ', '.join(series.get(c.strip(), c.strip()) for c in v.split(','))
    return jour(v) if DATE.match(v) else int(v) if v.isdigit() else v


def lien(cellule, adresse, texte):
    cellule.value = texte
    if adresse:
        cellule.hyperlink = adresse
        cellule.font = Font(name='Arial', size=10, color=BLEU, underline='single')


def feuille(wb, nomf, intro, colonnes, contenu, groupe=None, lien_col=None, date_col=(), arabe=()):
    """colonnes : [(titre, largeur)] ; les deux dernières sont à remplir par la personne qui relit."""
    ws = wb.create_sheet(nomf); n = len(colonnes)
    ws['A1'] = intro; ws['A1'].font = Font(name='Arial', size=11, bold=True, color=ENCRE); ws['A1'].alignment = Alignment(wrap_text=True, vertical='center')
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=n); ws.row_dimensions[1].height = 34
    for c, (t, l) in enumerate(colonnes, 1):
        x = ws.cell(3, c, t); x.font = Font(name='Arial', size=10, bold=True, color='FFFFFF'); x.fill = PatternFill('solid', fgColor=ENCRE)
        x.alignment = Alignment(wrap_text=True, vertical='center'); ws.column_dimensions[get_column_letter(c)].width = l
    ws.row_dimensions[3].height = 44; avant, bande = None, False
    for r, l in enumerate(contenu, 4):
        g = l[groupe] if groupe is not None else None
        if g != avant: bande, avant = not bande, g
        for c in range(1, n + 1):
            v = l[c - 1] if c <= len(l) else None; x = ws.cell(r, c); x.font = Font(name='Arial', size=10, color=ENCRE); x.border = bord
            x.alignment = Alignment(wrap_text=True, vertical='top', horizontal='left')
            if c > n - 2: x.fill = PatternFill('solid', fgColor=JAUNE)
            elif groupe is not None and bande: x.fill = PatternFill('solid', fgColor=GRIS)
            if lien_col and c == lien_col: lien(x, *v) if v else None
            else: x.value = v
            if isinstance(v, datetime.date): x.number_format = 'dd/mm/yyyy'
            if c in arabe: x.alignment, x.font = Alignment(wrap_text=True, vertical='top', horizontal='right', readingOrder=2), Font(name='Arial', size=12, color=ENCRE)
        ws.row_dimensions[r].height = 14 * max(1, *(-(-len(v[1] if isinstance(v, tuple) else str(v)) // max(1, int(colonnes[c][1] * 1.05))) for c, v in enumerate(l) if v)) + 3
    fin = 3 + len(contenu); q = get_column_letter(n - 1)
    dv = DataValidation(type='list', formula1='"oui,non,doute"', allow_blank=True, showErrorMessage=True, errorTitle='Réponse', error='Écrire oui, non ou doute.')
    ws.add_data_validation(dv); dv.add(f'{q}4:{q}{fin}')
    for mot, fond in (('oui', 'D8F0DF'), ('non', 'F8D3D0'), ('doute', 'FCE5C4')):
        ws.conditional_formatting.add(f'{q}4:{q}{fin}', CellIsRule(operator='equal', formula=[f'"{mot}"'], fill=PatternFill('solid', bgColor=fond)))
    ws.freeze_panes = 'A4'; ws.auto_filter.ref = f'A3:{get_column_letter(n)}{fin}'; ws.sheet_view.showGridLines = False
    ws.page_setup.orientation, ws.page_setup.paperSize, ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = 'landscape', 9, 1, 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True; ws.print_title_rows = '3:3'; ws.oddFooter.center.text = nomf + ', page &P sur &N'
    return nomf, q, 4, fin


def textes():
    """Phrases de l'interface, lues dans le programme du site."""
    if not shutil.which('node'): print('Node absent : la feuille « Arabe » ne contiendra que les textes des données.'); return []
    js = """const s=require('fs').readFileSync(process.argv[1],'utf8').split('\\n'),o=[];
      for(const n of ['T','CH','NIV']){const a=s.findIndex(l=>l.startsWith('const '+n+' = {'));if(a<0)continue;let b=a;while(!/\\};\\s*$/.test(s[b]))b++;
        const v=new Function(s.slice(a,b+1).join('\\n')+'\\nreturn '+n)();const p=(f,r)=>{if(typeof f==='string'&&typeof r==='string'){if(f.trim())o.push([f,r])}else if(Array.isArray(f)&&Array.isArray(r))f.forEach((x,i)=>p(x,r[i]))};
        for(const k in v)if(Array.isArray(v[k])&&v[k].length===2)p(v[k][0],v[k][1])}
      console.log(JSON.stringify(o))"""
    o = json.loads(subprocess.run(['node', '-e', js, str(R / 'site/src/js/1-textes.js')], capture_output=True, text=True, check=True).stdout)
    an = lambda t: re.sub(r'<[^>]+>', '', t.replace('@AN', AN)).replace('\u00a0', ' ')
    return [(an(f), an(a)) for f, a in o]


wb = Workbook(); m = wb.active; m.title = "Mode d'emploi"; faites = []
pages = lambda f: int(re.match(r'\d+', f['Page de la source'] or '0').group()) if re.match(r'\d+', f['Page de la source'] or '') else 0
rang = {s: n for n, s in enumerate(sources)}
cle = lambda f: (rang.get(f['Source'], 999), pages(f), f['ligne'])
# le site n'affiche pas une donnée pas sûre, ni la valeur plus ancienne qu'elle remplace
douteux = lambda f: f['Statut'] in ('Incertaine', 'Absente')
cache = lambda f: douteux(f) or f['Champ'] not in ('règle', 'séries') and any(douteux(g) and (g['Formation'], g['Champ']) == (f['Formation'], f['Champ']) and g['Année'] >= f['Année'] for g in faits)
officiels = sorted((f for f in faits if f['Preuve'] == '1' and not cache(f) and f['Valeur'] and f['Champ'] != 'adresse de candidature'), key=cle)
COL = [('Document à ouvrir', 48), ('Page du PDF', 9), ('Formation', 20), ('Information', 20), ('Ce que le site affiche', 30), ('Précision affichée', 34), ('Ligne de faits.csv', 10), ('Juste ? oui, non ou doute', 12), ('Si non : ce que dit le document', 34)]
ligne = lambda f: [(copie(f['Source']), titre(f['Source'])), f['Page de la source'], nom(f['Formation']), f['Champ'], valeur(f), f['Précision'], f['ligne']]

faites.append(feuille(wb, '1 Dates', "Priorité 1. Une date fausse peut coûter une année à un élève. Ouvrir chaque document une fois, puis suivre ses pages.", COL, [ligne(f) for f in officiels if DATE.match(f['Valeur'])], 0, 1))
faites.append(feuille(wb, '2 Conditions', "Priorité 1. Séries, âge, année du bac, moyennes, places, frais et règles, lus dans les documents officiels.", COL, [ligne(f) for f in officiels if not DATE.match(f['Valeur'])], 0, 1))
ad = [f for f in faits if f['Champ'] == 'adresse de candidature' and f['Valeur']]
url = lambda v: ('https' if v.split('/')[0] in https else 'http') + '://' + v
faites.append(feuille(wb, '3 Adresses', "Priorité 1. Toucher chaque adresse. Est-ce bien le site officiel où l'élève dépose sa candidature ?",
    [('Adresse', 34), ('Formation', 34), ('Statut dans le site', 22), ('Source', 40), ('Page', 8), ('Ligne de faits.csv', 10), ("S'ouvre et c'est le bon site ? oui, non ou doute", 16), ('Si non : bonne adresse', 34)],
    [[(url(f['Valeur']) if '@' not in f['Valeur'] and ' ' not in f['Valeur'] else '', f['Valeur']), nom(f['Formation']), 'pas affichée' if cache(f) else 'lien', titre(f['Source']), f['Page de la source'], f['ligne']] for f in ad], None, 1))
pi = numerotees('pieces.csv')
faites.append(feuille(wb, '4 Pièces', "Priorité 2. Une pièce oubliée peut faire rejeter un dossier. Vérifier aussi qu'aucune pièce du document ne manque ici.",
    [('Document à ouvrir', 48), ('Page du PDF', 9), ('Formation', 20), ('Quand', 22), ('Pièce', 44), ('En arabe', 40), ('Ligne de pieces.csv', 10), ('Juste ? oui, non ou doute', 12), ('Si non : ce que dit le document', 34)],
    [[(copie(p['Source']), titre(p['Source'])), p['Page de la source'], nom(p['Formation']), p['Moment'], p['Pièce'], p['Pièce en arabe'], p['ligne']] for p in sorted(pi, key=lambda p: (rang.get(p['Source'], 999), p['ligne']))], 0, 1, arabe=(6,)))
tr = lire('traductions.csv'); vus = set(); ar = []
for ou, l in (('Site', textes()), ('Données', [(t['Affichage français si différent'] or t['Français (tel que dans les données)'], t['العربية']) for t in tr])):
    for f, a in l:
        if (f, a) not in vus: vus.add((f, a)); ar.append([ou, f, a])
faites.append(feuille(wb, '5 Arabe', "Priorité 2. Pour une personne qui enseigne en arabe : sens exact, langue simple, mots en usage au Maroc. {0}, {1} : mots ajoutés par le site.",
    [('Où', 10), ('Français', 62), ('Arabe affiché', 62), ('Bon ? oui, non ou doute', 12), ('Phrase arabe à mettre', 50)], ar, None, None, arabe=(3, 5)))
nc = sorted((f for f in faits if cache(f) and f['Champ'] != 'adresse de candidature' and (f['Valeur'] or f['Précision'])), key=lambda f: f['ligne'])
faites.append(feuille(wb, '6 Pas affiché', "Priorité 3. Le site n'affiche pas ces informations, car aucun document officiel récent ne les prouve. Avec un document officiel, elles pourront être affichées.",
    [('Lu dans', 48), ('Page', 9), ('Formation', 20), ('Information', 20), ('Valeur notée dans les données', 30), ('Précision', 34), ('Ligne de faits.csv', 10), ('Confirmé ? oui, non ou doute', 12), ('Document officiel trouvé : titre et page', 34)], [ligne(f) for f in nc], None, 1))

m.sheet_view.showGridLines = False
for c, l in zip('ABCDEFG', (30, 14, 14, 14, 14, 14, 40)): m.column_dimensions[c].width = l
P = lambda r, t, gras=False, taille=11, h=None: (setattr(m[f'A{r}'], 'value', t), setattr(m[f'A{r}'], 'font', Font(name='Arial', size=taille, bold=gras, color=ENCRE)), setattr(m[f'A{r}'], 'alignment', Alignment(wrap_text=True, vertical='top')), m.merge_cells(f'A{r}:G{r}'), h and setattr(m.row_dimensions[r], 'height', h))
P(1, 'Relecture humaine avant mise en ligne', True, 16, 26)
P(2, f"Repères post-bac, site non officiel. Données {AN}, dernière recherche le {datetime.date.fromisoformat(VU):%d/%m/%Y}. Aucune donnée personnelle.", h=20)
P(4, 'Comment faire', True, 12)
for n, t in enumerate(("1. Commencer par les feuilles 1, 2 et 3. Les lignes sont rangées par document : on ouvre chaque document une seule fois.",
    "2. « Page du PDF » est le numéro de la page dans le fichier, pas toujours celui imprimé en bas de la feuille.",
    "3. Remplir seulement les deux colonnes jaunes. Écrire « oui », « non » ou « doute ». Laisser vide ce qui n'a pas été vérifié.",
    "4. Les documents s'ouvrent sur les copies d'un site privé. Si le site officiel donne le même document, utiliser plutôt celui-là.",
    "5. Un « non » ou un « doute » se corrige dans le fichier et à la ligne indiqués : voir MISE-A-JOUR.md.",
    "6. Ne pas envoyer ce classeur rempli sur GitHub si votre nom y figure : le dépôt est public."), 5): P(n, t, h=17)
P(12, 'Exemple (forme seulement, ce n\'est pas une vraie information)', True, 12)
E = [('Formation', 'Information', 'Site', 'Page', 'Juste ?', '', 'Si non'), ('ÉCOLE X', 'clôture', '10/07', '3', 'non', '', 'Le document dit 12/07')]
for r, l in enumerate(E, 13):
    for c, v in enumerate(l, 1):
        x = m.cell(r, c, v); x.font = Font(name='Arial', size=10, bold=r == 13, color=ENCRE); x.border = bord
        if r == 14 and c in (5, 7): x.fill = PatternFill('solid', fgColor=JAUNE)
P(16, 'Avancement (se calcule seul)', True, 12)
T = ['Feuille', 'Lignes', 'Relues', 'Oui', 'Non', 'Doute', 'Part relue']
for c, v in enumerate(T, 1):
    x = m.cell(17, c, v); x.font = Font(name='Arial', size=10, bold=True, color='FFFFFF'); x.fill = PatternFill('solid', fgColor=ENCRE)
for r, (f, q, a, b) in enumerate(faites, 18):
    z = f"'{f}'!${q}${a}:${q}${b}"
    for c, v in enumerate((f, f"=ROWS({z})", f"=COUNTA({z})", *(f'=COUNTIF({z},"{k}")' for k in ('oui', 'non', 'doute')), f'=C{r}/B{r}'), 1):
        x = m.cell(r, c, v); x.font = Font(name='Arial', size=10, color=ENCRE); x.border = bord; x.alignment = Alignment(horizontal='left')
        if c == 7: x.number_format = '0%'
d = 17 + len(faites); m.cell(d + 1, 1, 'Total')
for c, L_ in enumerate('BCDEF', 2): m.cell(d + 1, c, f'=SUM({L_}18:{L_}{d})')
m.cell(d + 1, 7, f'=C{d + 1}/B{d + 1}').number_format = '0%'
for c in range(1, 8): m.cell(d + 1, c).font = Font(name='Arial', size=10, bold=True, color=ENCRE); m.cell(d + 1, c).alignment = Alignment(horizontal='left')
P(d + 3, "Avant une mise en ligne : feuilles 1, 2 et 3 relues en entier, aucun « non » ni « doute » restant. Ensuite, écrire la date dans « relecture humaine » du fichier reglages.csv.", True, 11, 34)
m.page_setup.orientation, m.page_setup.paperSize, m.page_setup.fitToWidth, m.page_setup.fitToHeight = 'landscape', 9, 1, 0; m.sheet_properties.pageSetUpPr.fitToPage = True
SORTIE.parent.mkdir(exist_ok=True); wb.save(SORTIE)
print(SORTIE.relative_to(R), ':', ', '.join(f'{f} {b - a + 1}' for f, q, a, b in faites))
