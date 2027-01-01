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

DATES = ['ouverture', 'clôture', 'présélection', 'convocation', 'concours début', 'concours fin', 'écrit', 'oral début', 'oral fin',
         'résultats', 'confirmation début', 'confirmation fin', 'inscription début', 'inscription fin',
         'amélioration des choix', "liste d'attente début", "liste d'attente fin", 'dossier papier limite']
# (avant, après) : l'ordre qui doit toujours être respecté
ORDRE = [('ouverture', 'clôture'), ('clôture', 'présélection'), ('clôture', 'écrit'), ('clôture', 'résultats'),
         ('présélection', 'écrit'), ('clôture', 'concours début'), ('concours début', 'concours fin'), ('concours début', 'résultats'), ('écrit', 'résultats'), ('oral début', 'oral fin'), ('oral fin', 'résultats'),
         ('confirmation début', 'confirmation fin'), ('inscription début', 'inscription fin'),
         ('inscription début', "liste d'attente fin"), ("liste d'attente début", "liste d'attente fin"), ('inscription fin', "liste d'attente début"),
         ('amélioration des choix', "liste d'attente début")]
RUBRIQUES = {'Conditions', 'Candidature', 'Sélection', 'Dates', 'Après les résultats', 'Présentation', 'Où étudier'}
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
    if l['Champ'] == 'règle' and l['Rubrique'] not in RUBRIQUES:
        erreurs.append(f"{ou} : rubrique « {l['Rubrique']} » inconnue : la règle ne serait pas affichée")
    # une plateforme officielle en ligne n'a pas de page numérotée : son adresse, dans sources.csv, en tient lieu
    if l['Preuve'] in '13' and sources.get(l['Source'], {}).get('Nature') != 'Plateforme officielle' and not re.fullmatch(r'\d+(, \d+)*', l['Page de la source']):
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
    elif ch in ('adresse de candidature', 'site officiel'):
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

# Le site couvre tout le Maroc (consigne du commanditaire, 2026-12-27) : aucune province ne doit manquer.
# Une liste de villes qui ne vaut que pour une région est une erreur, comme celle trouvée ce jour-là.
provinces, reg = {}, defaultdict(set)
for i, l in lire('provinces.csv'):
    if l['Province'] in provinces or not l['الإقليم'] or not l['الجهة']:
        erreurs.append(f"provinces.csv, ligne {i} : province écrite deux fois ou sans arabe")
    provinces[l['Province']] = l['Région']; reg[l['Région']].add(l['Province'])
if len(reg) != 12 or len(provinces) != 82:
    erreurs.append(f'provinces.csv : {len(reg)} régions et {len(provinces)} provinces ; il en faut 12 et 82 (Casablanca compte pour 8 directions)')
connues = {l['Ville'] for _, l in lire('villes.csv')}


def recus(v):
    """Provinces reçues par un centre, ou None si l'écriture n'est pas comprise."""
    if v == 'Tout le Maroc':
        return set(provinces)
    z = set()
    for m in v.split(' ; '):
        r, deux, l = m.partition(' : ')
        if not deux and r in reg:
            z |= reg[r]; continue
        for q in (l or r).split(', '):
            t = {p for p in provinces if p == q or q == 'Casablanca' and p.startswith('Casablanca ')}
            if not t or deux and any(provinces[p] != r for p in t):
                return None
            z |= t
    return z


# Écoles où chaque élève a droit à une seule ville par spécialité, ou à un seul groupe de villes
centre, zones_de = [], defaultdict(list)
for i, l in lire('centres.csv'):
    z, s = recus(l['Élèves de']), sources.get(l['Source'])
    if z is None:
        erreurs.append(f"centres.csv, ligne {i} : province ou région inconnue « {l['Élèves de']} »"); continue
    if l['Formation'] not in formations or l['Ville'] not in connues or not s or s['Année'] != l['Année'] or l['Places'] and not re.fullmatch(r'[1-9]\d*', l['Places']):
        erreurs.append(f'centres.csv, ligne {i} : formation, ville, places, source ou année à corriger')
    elif s['Nature'] != 'Plateforme officielle' and not re.fullmatch(r'\d+(, \d+)*', l['Page de la source']):
        erreurs.append(f'centres.csv, ligne {i} : page de la source manquante')
    centre.append(l); zones_de[l['Formation'], l['Spécialité']].append((l, z))
# dans les facultés, seules les filières communes doivent exister pour chaque province : au moins 20
FACULTES = ('fsjes', 'flsh', 'fs')
communes = 0
for (f, sp), L in sorted(zones_de.items()):
    oubli = set(provinces) - set().union(*(z for _, z in L))
    communes += f in FACULTES and not oubli and any(len(z) < 82 for _, z in L)
    if oubli and f not in FACULTES:
        erreurs.append(f"centres.csv, {f} {sp} : aucun centre pour {', '.join(sorted(oubli)[:6])}{' et d’autres' if len(oubli) > 6 else ''}")
    if f in ('medecine', 'pharmacie', 'dentaire'):
        for p in provinces:
            if (n := sum(p in z for _, z in L)) != 1:
                erreurs.append(f'centres.csv, {f} : {p} dépend de {n} villes, la note en donne une seule')
if zones_de and communes < 20:
    erreurs.append(f'centres.csv, facultés : seulement {communes} filières couvrent toutes les provinces')
for f in ('cpge', 'bts', 'ispits', 'ifps', 'encg', 'ensa', 'medecine', 'pharmacie', 'dentaire', *FACULTES):
    if not any(l['Formation'] == f for l in centre):
        erreurs.append(f'centres.csv : aucun centre pour {f}')
for f in ('encg', 'ensa', 'medecine', 'pharmacie', 'dentaire'):
    a, b = {l['Ville'] for l in centre if l['Formation'] == f}, {l['Ville ou filière'].split(',')[0] for _, l in lire('places.csv') if l['Formation'] == f and not l['Ville ou filière'].startswith('TOTAL')}
    if a != b:
        erreurs.append(f"centres.csv, {f} : villes différentes de places.csv ({', '.join(sorted(a ^ b))})")
# Facultés : une ligne par ville, une université connue, un arabe pour chaque nom, une page officielle ; douze universités
univ = {l['Université']: l for _, l in lire('universites.csv')}
fac = set()
for i, l in lire('facultes.csv'):
    s, noms_fr, noms_ar = sources.get(l['Source']), l['Nom exact si différent'], l['الاسم بالعربية']
    if l['Formation'] not in formations or l['Ville'] not in connues or l['Université'] not in univ or (l['Formation'], l['Ville']) in fac:
        erreurs.append(f'facultes.csv, ligne {i} : formation, ville ou université à corriger, ou ville écrite deux fois')
    if bool(noms_fr) != bool(re.search('[\u0600-\u06ff]', noms_ar)) or noms_fr.count(' ; ') != noms_ar.count(' ؛ '):
        erreurs.append(f'facultes.csv, ligne {i} : le nom exact doit être écrit dans les deux langues')
    if not s or not re.match(r'https?://', l['Adresse de la page']) or s['Nature'] != 'Plateforme officielle' and not re.fullmatch(r'\d+', l['Page de la source']):
        erreurs.append(f'facultes.csv, ligne {i} : source, page ou adresse manquante')
    fac.add((l['Formation'], l['Ville']))
if len(univ) != 12 or any(u['Ville du siège'] not in connues or not re.fullmatch(r'www(\.[a-z0-9-]+)+', u['Site']) for u in univ.values()):
    erreurs.append('universites.csv : il faut douze universités, avec leur ville et leur site')
for l in centre:
    if l['Formation'] in FACULTES and ((l['Formation'], l['Ville']) not in fac or univ.get(l['Établissement'], {}).get('Ville du siège') != l['Ville']):
        erreurs.append(f"centres.csv, {l['Formation']} {l['Spécialité']} : {l['Établissement']}, {l['Ville']} absent de facultes.csv ou de universites.csv")
# les places des centres redonnent le total écrit dans la note
for i, l in faits:
    if l['Champ'] == 'places' and l['Formation'] in ('cpge', 'ispits', 'ifps', 'iftsau') and l['Preuve'] == '1':
        n = sum(int(c['Places'] or 0) for c in centre if c['Formation'] == l['Formation'])
        if n != int(l['Valeur']):
            erreurs.append(f"centres.csv, {l['Formation']} : {n} places, la note en donne {l['Valeur']}")

# Spécialités du BTS, des prépas et des ISPITS : les mêmes noms que dans centres.csv, un arabe, des séries connues
for nom, col, f in (('bts-specialites.csv', 'Spécialité', 'bts'), ('cpge-filieres.csv', 'Filière', 'cpge'), ('ispits-specialites.csv', 'Spécialité', 'ispits')):
    a = [l[col] for _, l in lire(nom)]
    if len(a) != len(set(a)) or set(a) != {l['Spécialité'] for l in centre if l['Formation'] == f}:
        erreurs.append(f'{nom} : spécialités différentes de celles de centres.csv, ou écrites deux fois')
    for i, l in lire(nom):
        if 'Séries admises' in l and any(c not in series for c in l['Séries admises'].split(', ')) or not l['Nom arabe']:
            erreurs.append(f'{nom}, ligne {i} : série ou nom arabe à corriger')
for i, l in lire('bts-specialites.csv'):
    if sum(int(l[c]) for c in l if c.startswith('Part des')) != 100:
        erreurs.append(f'bts-specialites.csv, ligne {i} : les parts ne font pas 100 %')

# OFPPT : chaque région a des villes, chaque filière existe dans une ville au moins
filieres = {(l['Filière'], l['Niveau']) for _, l in lire('ofppt-filieres.csv')}
trouvees, regions_of = set(), set()
for i, l in lire('ofppt-villes.csv'):
    ici = {(x, n) for c, n in (('Technicien spécialisé', 'Technicien spécialisé'), ('Technicien', 'Technicien')) for x in l[c].split(' / ') if x}
    if l['Région'] not in reg or not l['العربية'] or not ici or ici - filieres or l['Ville sur la carte'] and l['Ville sur la carte'] not in connues:
        erreurs.append(f"ofppt-villes.csv, ligne {i} ({l['Ville']}) : région, arabe, filière ou ville de la carte à corriger")
    trouvees |= ici; regions_of.add(l['Région'])
if regions_of != set(reg) or filieres - trouvees:
    erreurs.append(f"ofppt-villes.csv : régions sans ville {sorted(set(reg) - regions_of)}, filières sans ville {sorted(filieres - trouvees)[:4]}")

# Pièces à fournir
MOMENTS = {'Pour se porter candidat', "Le jour de l'épreuve", "Pour s'inscrire, si admis"}
for i, l in lire('pieces.csv'):
    s = sources.get(l['Source'])
    if l['Formation'] not in formations | AIDES or l['Moment'] not in MOMENTS or not l['Pièce'] or not re.search('[\u0600-\u06ff]', l['Pièce en arabe']):
        erreurs.append(f'pieces.csv, ligne {i} : formation, moment, pièce ou version arabe à corriger')
    elif not s or s['Année'] != l['Année'] or s['Nature'] != 'Plateforme officielle' and not re.fullmatch(r'\d+(, \d+)*', l['Page de la source']):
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

for nom, n in (('prive-reconnu.csv', 'Page du guide'), ('prive-universites-autorisees.csv', 'Page du guide'), ('prive-ecoles-autorisees.csv', 'Page du guide')):
    for i, l in lire(nom):
        if not re.match(r'\d+', l[n]):
            erreurs.append(f'{nom}, ligne {i} : page du guide manquante')

# Règle du commanditaire (2026-12-26) : seulement l'entrée après le bac, aucun concours ouvert par un DEUG ou un autre diplôme obtenu après le bac
INTERDIT = re.compile(r'\b(DEUG|DEUP|DEUST)\b|bac ?\+ ?[2-9]|باك ?\+|passerelle(?!\.chagadir)|titulaires? d.un(e)? (DUT|BTS|DTS|licence)|(troisième|quatrième) année', re.I)
for nom in ('faits.csv', 'pieces.csv', 'places.csv', 'coefficients.csv', 'formations.csv', 'traductions.csv', 'centres.csv', 'bts-specialites.csv', 'cpge-filieres.csv', 'ispits-specialites.csv', 'ofppt-filieres.csv', 'ofppt-villes.csv', 'licence-education-places.csv'):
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
for nom, col in (('traductions.csv', 'العربية'), ('formations.csv', 'Nom arabe'), ('series.csv', 'Nom arabe'), ('domaines.csv', 'العربية'), ('bts-specialites.csv', 'Nom arabe'), ('ofppt-filieres.csv', 'العربية'), ('ofppt-villes.csv', 'العربية'), ('villes.csv', 'العربية')):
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
