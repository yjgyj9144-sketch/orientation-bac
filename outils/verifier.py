#!/usr/bin/env python3
"""Contrôle des données du projet. Usage : python3 outils/verifier.py

S'arrête sur une erreur si une donnée est impossible, sans source, sans page
ou contradictoire. À lancer après chaque mise à jour d'un fichier de donnees/.
Ne prouve pas que les données sont justes : cela demande de relire la note.
"""
import csv, datetime, re, sys
from collections import Counter, defaultdict
from pathlib import Path

D = Path(__file__).resolve().parent.parent / 'donnees'
erreurs, avis = [], []


def lire(nom):
    with open(D / nom, encoding='utf-8-sig', newline='') as f:
        lignes = list(csv.DictReader(f, delimiter=';'))
    if not lignes:
        erreurs.append(f'{nom} : fichier vide')
    for i, l in enumerate(lignes, 2):
        if None in l or None in l.values():
            erreurs.append(f'{nom}, ligne {i} : nombre de colonnes incorrect')
    return list(enumerate(lignes, 2))


def date(v):
    try:
        return datetime.date.fromisoformat(v)
    except ValueError:
        return None


def nombre(v):
    try:
        return float(v.replace(',', '.'))
    except ValueError:
        return None


series = {l['Code'] for _, l in lire('series.csv')}
sources = {l['Identifiant']: l for _, l in lire('sources.csv')}
formations = {l['Identifiant'] for _, l in lire('formations.csv')}
AIDES = {'logement-universitaire', 'minhaty'}

DATES = ['ouverture', 'clôture', 'présélection', 'convocation', 'écrit', 'oral début', 'oral fin',
         'résultats', 'confirmation début', 'confirmation fin', 'inscription début', 'inscription fin',
         'amélioration des choix', "liste d'attente fin", 'dossier papier limite']
# (avant, après) : l'ordre qui doit toujours être respecté
ORDRE = [('ouverture', 'clôture'), ('clôture', 'présélection'), ('clôture', 'écrit'), ('clôture', 'résultats'),
         ('présélection', 'écrit'), ('écrit', 'résultats'), ('oral début', 'oral fin'), ('oral fin', 'résultats'),
         ('confirmation début', 'confirmation fin'), ('inscription début', 'inscription fin'),
         ('inscription début', "liste d'attente fin")]
STATUTS = {'1': {'Confirmée', 'Année précédente', 'Absente'}, '2': {'Incertaine', 'Absente'}, '3': {'Incertaine', 'Absente'}}

faits = lire('faits.csv')
parcours = defaultdict(dict)
vus = Counter()
for i, l in faits:
    ou = f"faits.csv, ligne {i} ({l['Formation']}, {l['Champ']})"
    ch, v = l['Champ'], l['Valeur']
    if l['Formation'] not in formations | AIDES:
        erreurs.append(f'{ou} : formation inconnue')
    if l['Source'] not in sources:
        erreurs.append(f"{ou} : source inconnue « {l['Source']} »")
    elif l['Année'] != sources[l['Source']]['Année']:
        erreurs.append(f"{ou} : année {l['Année']}, mais la source est de {sources[l['Source']]['Année']}")
    if l['Preuve'] not in STATUTS or l['Statut'] not in STATUTS[l['Preuve']]:
        erreurs.append(f"{ou} : statut « {l['Statut']} » interdit avec la preuve {l['Preuve']}")
    if (not v) != (l['Statut'] == 'Absente'):
        erreurs.append(f'{ou} : une valeur vide doit être « Absente », et inversement')
    if l['Preuve'] in '13' and not re.fullmatch(r'\d+(, \d+)*', l['Page de la source']):
        erreurs.append(f'{ou} : page de la source manquante')
    vus[(l['Formation'], ch, v, l['Précision'])] += 1
    if not v:
        continue
    if ch in DATES:
        d = date(v)
        if not d:
            erreurs.append(f'{ou} : date impossible « {v} »')
        elif not 0 <= d.year - int(l['Année']) <= 1:
            erreurs.append(f"{ou} : {v} trop loin de l'année {l['Année']}")
        else:
            parcours[(l['Formation'], l['Source'])][ch] = d
    elif ch in ('moyenne minimale', 'note éliminatoire'):
        n = nombre(v)
        if n is None or not 0 <= n <= 20:
            erreurs.append(f'{ou} : note hors de 0 à 20 « {v} »')
    elif ch in ('âge minimum', 'âge maximum'):
        n = nombre(v)
        if n is None or not 15 <= n <= 45:
            erreurs.append(f'{ou} : âge improbable « {v} »')
    elif ch.startswith('taille'):
        n = nombre(v)
        if n is None or not 1.4 <= n <= 2:
            erreurs.append(f'{ou} : taille improbable « {v} »')
    elif ch in ('places', 'frais de dossier', 'coût annuel', 'nombre de choix'):
        if not re.fullmatch(r'\d+', v) or int(v) == 0:
            erreurs.append(f'{ou} : nombre attendu « {v} »')
    elif ch == 'séries':
        for c in v.split(', '):
            if c not in series:
                erreurs.append(f'{ou} : série inconnue « {c} »')
    elif ch == 'adresse de candidature':
        if re.search(r'[\s,]|//|^http|^\.|\.$', v) or '.' not in v:
            erreurs.append(f'{ou} : adresse mal écrite « {v} »')
    if l['Relue par'] == 'Œil':
        avis.append(f'{ou} : lue une seule fois')
for k, n in vus.items():
    if n > 1:
        avis.append(f'faits.csv : ligne en double {k}')
for (f, s), p in parcours.items():
    for a, b in ORDRE:
        if a in p and b in p and p[a] > p[b]:
            erreurs.append(f'{f} ({s}) : « {a} » {p[a]} après « {b} » {p[b]}')

# Places : la somme des lignes doit égaler le total
somme, total = defaultdict(int), {}
for i, l in lire('places-2026.csv'):
    n = l['Places en première année']
    if not re.fullmatch(r'\d+', n) or not l['Page de la source'] or l['Source'] not in sources:
        erreurs.append(f'places-2026.csv, ligne {i} : nombre, page ou source à corriger')
        continue
    if l['Ville ou filière'].startswith('TOTAL'):
        total[l['Formation']] = int(n)
    else:
        somme[l['Formation']] += int(n)
for f in set(somme) | set(total):
    if somme[f] != total.get(f):
        erreurs.append(f'places-2026.csv, {f} : somme {somme[f]}, total {total.get(f)}')
for i, l in faits:
    if l['Champ'] == 'places' and l['Formation'] in total and l['Source'].endswith(l['Formation']) and int(l['Valeur']) != total[l['Formation']]:
        erreurs.append(f"faits.csv, ligne {i} : {l['Valeur']} places, mais {total[l['Formation']]} dans places-2026.csv")

for i, l in lire('coefficients.csv'):
    n = nombre(l['Coefficient'])
    if n is None or not 1 <= n <= 2 or l['Série du bac'] not in series or l['Source'] not in sources or not l['Page de la source']:
        erreurs.append(f'coefficients.csv, ligne {i} : coefficient, série, source ou page à corriger')

for i, l in lire('bts-oriental.csv'):
    q = [int(l[c]) for c in l if c and c.startswith('Part des')]
    if sum(q) != 100 or any(c not in series for c in l['Séries admises en 2026'].split(', ')):
        erreurs.append(f'bts-oriental.csv, ligne {i} : parts ou série à corriger')
for nom in ('ispits-oriental.csv', 'cpge-oriental.csv'):
    lire(nom)

for i, l in lire('passerelles.csv'):
    if l['Formation'] not in formations or l['Source'] not in sources or not l['Page de la source'] or not re.fullmatch(r'\d*', l['Places en 2026']) or l['Statut'] not in STATUTS[l['Preuve']]:
        erreurs.append(f'passerelles.csv, ligne {i} : formation, source, page, places ou statut à corriger')

for i, l in lire('calendrier-bac.csv'):
    d, f = date(l['Début']), date(l['Fin'])
    if not d or not f or d > f or str(d.year) != l['Année'] or l['Statut'] not in STATUTS.get(l['Preuve'], ()):
        erreurs.append(f'calendrier-bac.csv, ligne {i} : dates ou statut à corriger')
# « Avant / après les résultats » écrit dans une précision doit être vrai
res = {(l['Année'], 'rattrapage' in l['Événement']): l['Début'] for _, l in lire('calendrier-bac.csv') if l['Événement'].startswith('Résultats')}
for i, l in faits:
    if l['Champ'] == 'clôture' and 'résultats du bac' in l['Précision'] and 'Avant les résultats' in l['Précision']:
        if (r := res.get((l['Année'], False))) and l['Valeur'] >= r:
            erreurs.append(f"faits.csv, ligne {i} : {l['Valeur']} n'est pas avant les résultats ({r})")

pages = [int(l['Page']) for _, l in lire('registre-pages.csv')]
if sorted(pages) != list(range(1, 119)):
    erreurs.append('registre-pages.csv : les 118 pages ne sont pas toutes là, une seule fois')

# La série du bac est la première question de l'élève : chaque formation en dit quelque chose, même « non donnée »
for f in formations:
    if not any(l['Formation'] == f and l['Champ'] == 'séries' for _, l in faits):
        erreurs.append(f'faits.csv : aucune ligne « séries » pour {f}')

# Une source de l'an passé : l'élève doit le voir
if (an := max(int(s['Année']) for s in sources.values())) < datetime.date.today().year:
    avis.append(f'Aucune source de {datetime.date.today().year} : la plus récente est de {an}')

print(f'{len(faits)} faits, {len(formations)} formations, {len(sources)} sources, {sum(somme.values())} places additionnées')
for a in avis:
    print('À SAVOIR :', a)
for e in erreurs:
    print('ERREUR   :', e)
print('Aucune erreur détectée par ces contrôles.' if not erreurs else f'{len(erreurs)} erreur(s).')
sys.exit(bool(erreurs))
