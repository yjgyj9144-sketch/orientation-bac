#!/usr/bin/env python3
"""Une seule commande après une modification dans donnees/ : contrôler, refaire le site, l'essayer.

    python3 outils/mettre-a-jour.py

S'arrête à la première erreur et dit quoi corriger. Le site n'est jamais mis en ligne par ce programme."""
import shutil, subprocess, sys
from pathlib import Path

O = Path(__file__).resolve().parent
SITE = O.parent / 'site' / 'index.html'
SEUL = SITE.with_name('reperes-post-bac.html')


def etape(n, titre, commande, conseil):
    print(f'\n[{n}/3] {titre}', flush=True)
    if subprocess.run(commande).returncode:
        print(f'\nARRÊT à l\'étape {n}. {conseil}')
        sys.exit(1)


anciens = {f: f.read_bytes() for f in (SITE, SEUL) if f.exists()}
etape(1, 'Contrôle des données', [sys.executable, O / 'verifier.py'], "Corriger les lignes signalées dans donnees/, puis relancer. Le site n'a pas changé.")
etape(2, 'Construction du site', [sys.executable, O / 'construire.py'], "Corriger ce qui est signalé, puis relancer. Le site n'a pas changé.")
if shutil.which('node') and not subprocess.run(['node', '-e', "require('playwright')"], stderr=subprocess.DEVNULL, cwd=O.parent).returncode:
    print('\n[3/3] Essais du site', flush=True)
    if subprocess.run(['node', O / 'essayer.js']).returncode:
        for f, contenu in anciens.items(): f.write_bytes(contenu)
        print("\nARRÊT à l'étape 3. Un essai a échoué : l'ancien site a été remis en place. Relire les lignes « ÉCHEC ».")
        sys.exit(1)
else:
    print('\n[3/3] Essais non faits : Node et Playwright ne sont pas installés sur cet ordinateur. À faire avant toute mise en ligne.')
print(f'\nC\'est prêt : ouvrir {SEUL} et relire à l\'œil les fiches modifiées, en arabe et en français.')
