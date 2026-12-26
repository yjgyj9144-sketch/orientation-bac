"""Lecture des fichiers de donnees/, partagée par verifier.py et construire.py.

Accepte ce que fait un tableur : dates jj/mm/aaaa, séparateur « , » ou tabulation, lignes vides, colonnes vides en trop.
Ne devine jamais une donnée : si le fichier est abîmé, le dit et s'arrête."""
import csv, io, re, sys
from datetime import date
from pathlib import Path

D = Path(__file__).resolve().parent.parent / 'donnees'
JOUR = re.compile(r'^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})(?: 0?0:00(?::00)?)?$')


class FichierAbime(Exception):
    pass


def propre(v):
    v = (v or '').replace('\u00a0', ' ').strip()
    m = JOUR.match(v)
    return f'{m[3]}-{int(m[2]):02d}-{int(m[1]):02d}' if m else v


def lignes(nom):
    """Liste de (numéro de ligne, {colonne: valeur})."""
    f = D / nom
    if not f.exists():
        raise FichierAbime(f"{nom} : fichier absent du dossier donnees/")
    b = f.read_bytes()
    try:
        s = b.decode('utf-8-sig')
    except UnicodeDecodeError:
        raise FichierAbime(f"{nom} : l'arabe et les accents sont perdus. Dans le tableur, enregistrer sous « CSV UTF-8 », ou reprendre le fichier d'avant")
    tete = s.split('\n', 1)[0]
    sep = max(';,\t', key=tete.count)
    r = csv.reader(io.StringIO(s, newline=''), delimiter=sep)
    titres = [propre(t) for t in next(r, [])]
    while titres and not titres[-1]:
        titres.pop()
    if not titres or len(set(titres)) != len(titres):
        raise FichierAbime(f'{nom} : la première ligne doit contenir le nom de chaque colonne, une seule fois')
    L = []
    for l in r:
        v = [propre(c) for c in l]
        if not any(v):
            continue
        if any(v[len(titres):]):
            raise FichierAbime(f'{nom}, ligne {r.line_num} : une valeur dépasse la dernière colonne')
        L.append((r.line_num, dict(zip(titres, v + [''] * (len(titres) - len(v))))))
    if not L:
        raise FichierAbime(f'{nom} : fichier vide')
    return L


def lire(nom):
    return [l for _, l in lignes(nom)]


def reglages():
    r = {l['Réglage']: l['Valeur'] for l in lire('reglages.csv')}
    try:
        an, proch, jour = r['année des notes'], r['année préparée'], r['dernière recherche']
    except KeyError as e:
        raise FichierAbime(f'reglages.csv : il manque la ligne {e}')
    if not re.fullmatch(r'20\d\d', an) or proch != str(int(an) + 1) or not re.fullmatch(r'\d{4}-\d\d-\d\d', jour):
        raise FichierAbime("reglages.csv : l'année préparée doit suivre l'année des notes, et la dernière recherche être une date")
    return an, proch, jour


def relecture():
    """Jour de la relecture par une personne ; vide tant qu'elle n'est pas faite."""
    v = next((l['Valeur'] for l in lire('reglages.csv') if l['Réglage'] == 'relecture humaine'), '')
    if v and (not re.fullmatch(r'\d{4}-\d\d-\d\d', v) or v > str(date.today())):
        raise FichierAbime('reglages.csv : « relecture humaine » doit être la date du jour où une personne a tout relu, ou rester vide')
    return v


def sites_https():
    return [h for l in lire('reglages.csv') if l['Réglage'] == 'sites en https' for h in l['Valeur'].split(', ') if h]


def dire_et_sortir(e):
    print('ERREUR   :', e)
    sys.exit(1)
