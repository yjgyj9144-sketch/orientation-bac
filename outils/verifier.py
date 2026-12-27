#!/usr/bin/env python3
"""Contrôle des données du projet. Usage : python3 outils/verifier.py

S'arrête sur une erreur si une donnée est impossible, sans source, sans page
ou contradictoire. À lancer après chaque mise à jour d'un fichier de donnees/.
Ne prouve pas que les données sont justes : cela demande de relire la note.
"""
import datetime, re, sys
from collections import Counter, defaultdict
from commun import D, FichierAbime, dire_et_sortir, lignes, reglages, relecture

erreurs, avis = [], []


def lire(nom):
    try:
        return lignes(nom)
    except FichierAbime as e:
        dire_et_sortir(e)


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
STATUTS = {'1': {'Confirmée', 'Année précédente', 'Incertaine', 'Absente'}, '2': {'Incertaine', 'Absente'}, '3': {'Incertaine', 'Absente'}}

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
    if l['Champ'] in DATES and l['Source'].startswith('croise') and not sources.get(l['Source'], {}).get('Second site'):
        erreurs.append(f'{ou} : une date de site privé demande un second site dans sources.csv')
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
for i, l in lire('places.csv'):
    n = l['Places en première année']
    if not re.fullmatch(r'\d+', n) or not l['Page de la source'] or l['Source'] not in sources:
        erreurs.append(f'places.csv, ligne {i} : nombre, page ou source à corriger')
        continue
    if l['Ville ou filière'].startswith('TOTAL'):
        total[l['Formation']] = int(n)
    else:
        somme[l['Formation']] += int(n)
for f in set(somme) | set(total):
    if somme[f] != total.get(f):
        erreurs.append(f'places.csv, {f} : somme {somme[f]}, total {total.get(f)}')

# Filières des EST : la somme de chaque ville doit égaler le nombre de places de la même ville
est, note = defaultdict(int), {l['Ville ou filière']: int(l['Places en première année']) for _, l in lire('places.csv') if l['Formation'] == 'est' and not l['Ville ou filière'].startswith('TOTAL')}
for i, l in lire('est-filieres.csv'):
    if not re.fullmatch(r'[1-9]\d*', l['Places']) or l['Source'] not in sources or not l['Page de la source']:
        erreurs.append(f'est-filieres.csv, ligne {i} : nombre, page ou source à corriger')
    else:
        est[l['Ville']] += int(l['Places'])
for v in sorted(set(est) | set(note)):
    if est.get(v) != note.get(v):
        erreurs.append(f'est-filieres.csv, {v} : les filières donnent {est.get(v)} places, places.csv en donne {note.get(v)}')

# Adresses des écoles : ville connue, adresse bien écrite, une seule par ville
vues = set()
for i, l in lire('adresses.csv'):
    if l['Formation'] not in formations or l['Ville'] not in {v['Ville'] for _, v in lire('villes.csv')} or not re.fullmatch(r'[a-z0-9-]+(\.[a-z0-9-]+)+(/[a-z0-9-]+)*', l['Site']) or (l['Formation'], l['Ville']) in vues:
        erreurs.append(f"adresses.csv, ligne {i} : école, ville ou adresse à corriger")
    vues.add((l['Formation'], l['Ville']))

# Filières des ENSA et des ENSAM : une liste pour chaque ville de la note officielle, sans ville en trop ni filière écrite deux fois
ing = defaultdict(list)
for i, l in lire('ingenieurs-filieres.csv'):
    if l['Filière'] in ing[l['Formation'], l['Ville']] or not l['Filière'] or not re.match(r'https?://', l['Adresse de la page']) or not date(l['Lu le']) or l['Liste'] not in ('Complète', 'Incomplète'):
        erreurs.append(f'ingenieurs-filieres.csv, ligne {i} : filière en double, adresse, date ou « Complète / Incomplète » à corriger')
    ing[l['Formation'], l['Ville']].append(l['Filière'])
villes_note = {(l['Formation'], l['Ville ou filière']) for _, l in lire('places.csv') if l['Formation'] in ('ensa', 'ensam') and not l['Ville ou filière'].startswith('TOTAL')}
for f, v in sorted(villes_note ^ set(ing)):
    erreurs.append(f'ingenieurs-filieres.csv, {f} {v} : ville absente de la note officielle ou sans filière')

# Présentations : autant de spécialités en arabe qu'en français, source connue
for i, l in lire('presentations.csv'):
    if l['Formation'] not in formations:
        erreurs.append(f"presentations.csv, ligne {i} : formation inconnue « {l['Formation']} »")
    if len(l['Spécialités'].split(' / ')) != len(l['التخصصات'].split(' / ')) or bool(l['Spécialités']) != bool(l['التخصصات']):
        erreurs.append(f"presentations.csv, {l['Formation']} : pas le même nombre de spécialités en français et en arabe")
    for s in filter(None, l['Source des spécialités'].split(', ')):
        if s not in sources or not l['Page des spécialités']:
            erreurs.append(f"presentations.csv, {l['Formation']} : source ou page des spécialités à corriger")

# Seuils : une note entre 0 et 20, une année, un nom en arabe
vus = set()
for i, l in lire('seuils.csv'):
    if l['Formation'] not in formations or not re.fullmatch(r'20\d\d', l['Année']) or not re.fullmatch(r'\d{1,2}(,\d+)?', l['Seuil']) or float(l['Seuil'].replace(',', '.')) > 20 or not l['الفئة']:
        erreurs.append(f'seuils.csv, ligne {i} : formation, année, seuil ou arabe à corriger')
    if (c := (l['Formation'], l['Année'], l['Pour'])) in vus:
        erreurs.append(f'seuils.csv, ligne {i} : seuil écrit deux fois')
    vus.add(c)
for i, l in faits:
    if l['Champ'] == 'places' and l['Formation'] in total and l['Source'].endswith(l['Formation']) and int(l['Valeur']) != total[l['Formation']]:
        erreurs.append(f"faits.csv, ligne {i} : {l['Valeur']} places, mais {total[l['Formation']]} dans places.csv")

for i, l in lire('coefficients.csv'):
    n = nombre(l['Coefficient'])
    if n is None or not 1 <= n <= 2 or l['Série du bac'] not in series or l['Source'] not in sources or not l['Page de la source']:
        erreurs.append(f'coefficients.csv, ligne {i} : coefficient, série, source ou page à corriger')

for i, l in lire('bts-oriental.csv'):
    q = [int(l[c]) for c in l if c and c.startswith('Part des')]
    if sum(q) != 100 or any(c not in series for c in l['Séries admises'].split(', ')):
        erreurs.append(f'bts-oriental.csv, ligne {i} : parts ou série à corriger')
for nom in ('ispits-oriental.csv', 'cpge-oriental.csv'):
    lire(nom)

# Pièces à fournir
MOMENTS = {'Pour se porter candidat', "Le jour de l'épreuve", "Pour s'inscrire, si admis"}
for i, l in lire('pieces.csv'):
    s = sources.get(l['Source'])
    if l['Formation'] not in formations | AIDES or l['Moment'] not in MOMENTS or not l['Pièce'] or not re.search('[\u0600-\u06ff]', l['Pièce en arabe']):
        erreurs.append(f'pieces.csv, ligne {i} : formation, moment, pièce ou version arabe à corriger')
    elif not s or s['Année'] != l['Année'] or not re.fullmatch(r'\d+(, \d+)*', l['Page de la source']):
        erreurs.append(f'pieces.csv, ligne {i} : source, année ou page à corriger')

# Licence d'éducation : les places par filière redonnent le total de chaque ville
par = defaultdict(int)
for i, l in lire('licence-education-places.csv'):
    par[l['Ville'], l["Type d'établissement"].replace('Faculté', 'faculté')] += int(l['Places'] or 0)
for i, l in lire('places.csv'):
    if l['Formation'] == 'licence-education' and not l['Ville ou filière'].startswith('TOTAL'):
        k = tuple(l['Ville ou filière'].split(', ', 1))
        if par.get(k) != int(l['Places en première année']):
            erreurs.append(f"licence-education-places.csv : {k} donne {par.get(k)}, le total de la note est {l['Places en première année']}")

for nom, n in (('ofppt-oriental.csv', 'Page du guide'), ('prive-reconnu.csv', 'Page du guide'), ('prive-universites-autorisees.csv', 'Page du guide'), ('prive-ecoles-autorisees.csv', 'Page du guide')):
    for i, l in lire(nom):
        if not re.match(r'\d+', l[n]):
            erreurs.append(f'{nom}, ligne {i} : page du guide manquante')

# Règle du commanditaire (2026-12-26) : seulement l'entrée après le bac, aucun concours ouvert par un DEUG ou un autre diplôme obtenu après le bac
INTERDIT = re.compile(r'\b(DEUG|DEUP|DEUST)\b|bac ?\+ ?[2-9]|باك ?\+|passerelle|titulaires? d.un(e)? (DUT|BTS|DTS|licence)|(troisième|quatrième) année', re.I)
for nom in ('faits.csv', 'pieces.csv', 'places.csv', 'coefficients.csv', 'formations.csv', 'traductions.csv', 'bts-oriental.csv', 'cpge-oriental.csv', 'licence-education-places.csv'):
    for i, l in lire(nom):
        if any(INTERDIT.search(v) for c, v in l.items() if c != 'Remarque' and not c.startswith('Le guide')):
            erreurs.append(f"{nom}, ligne {i} : entrée par un DEUG ou un diplôme après le bac. La plateforme ne traite que l'entrée après le bac")

for i, l in lire('calendrier-bac.csv'):
    d, f = date(l['Début']), date(l['Fin'])
    if not d or not f or d > f or str(d.year) != l['Année'] or not l['Événement'] or l['Statut'] not in STATUTS.get(l['Preuve'], ()):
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

try:
    AN, PROCH, RECHERCHE = reglages(); relecture()
except FichierAbime as e:
    dire_et_sortir(e)
officielles = {l['Formation'] for _, l in lire('faits.csv') if l['Champ'] == 'clôture' and l['Valeur'].startswith(AN + '-') and l['Preuve'] == '1'}
if len(officielles) < 15:
    erreurs.append(f"reglages.csv : seulement {len(officielles)} clôtures officielles de {AN}. Garder l'année précédente comme « année des notes » tant que les notes de {AN} ne sont pas lues")
for nom, col in (('traductions.csv', 'العربية'), ('formations.csv', 'Nom arabe'), ('series.csv', 'Nom arabe'), ('domaines.csv', 'العربية'), ('bts-oriental.csv', 'Nom arabe')):
    for i, l in lire(nom):
        if not re.search('[\u0600-\u06ff]', l[col]) and re.search('[A-Za-zÀ-ÿ]{3}', l.get('Nom français') or l.get('Français (tel que dans les données)') or 'texte'):
            erreurs.append(f"{nom}, ligne {i} : version arabe absente ou abîmée")
if (datetime.date.today() - date(RECHERCHE)).days > 30:
    avis.append(f'Dernière recherche de notes nouvelles : {RECHERCHE}. Elle a plus de 30 jours')
if datetime.date.today() >= datetime.date(int(PROCH), 10, 1):
    avis.append(f"reglages.csv : l'année préparée est encore {PROCH}. En octobre, passer à l'année suivante")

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
