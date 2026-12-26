# orientation-bac

Travail en cours pour aider les bacheliers marocains à choisir leur voie. **Ce dépôt n'est pas officiel** et ne remplace aucune annonce d'un ministère ou d'un établissement.

- `DECOUVERTE.md` : rapport de l'étape 1.
- `VISION.md` : rapport de l'étape 2.
- `site/index.html` : le site, en un seul fichier, à ouvrir dans un navigateur. Il n'est pas en ligne.
- `site/src/` : textes, style et programme du site. Ne pas modifier `site/index.html` à la main.
- `essais/` : quatre idées essayées puis abandonnées.
- `donnees/` : données en CSV (séparateur `;`, à ouvrir avec un tableur), avec la source, la page, l'année et le statut des faits.
- `outils/verifier.py` : contrôle automatique des données (`python3 outils/verifier.py`).
- `outils/construire.py` : refait le site à partir des données (`python3 outils/construire.py`).
- `outils/essayer.js` : 28 contrôles du site (`node outils/essayer.js`).
- `JOURNAL.md` : avancement et décisions.

## Mettre à jour une date
1. Ouvrir `donnees/faits.csv` avec un tableur, corriger la ligne, sa source, sa page et son année.
2. Lancer `verifier.py`, puis `construire.py`, puis `essayer.js`. Un texte nouveau sans version arabe arrête la construction : l'ajouter dans `donnees/traductions.csv`.

Police : IBM Plex Sans Arabic, licence OFL (`site/src/police/OFL.txt`). Les dessins sont originaux.

Les dates et les règles viennent de saisons passées : elles aident à prévoir, jamais à candidater.
