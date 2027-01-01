# orientation-bac

Travail en cours pour aider les bacheliers marocains à choisir leur voie. **Ce dépôt n'est pas officiel** et ne remplace aucune annonce d'un ministère ou d'un établissement. Il traite seulement l'entrée après le bac.

- `site/index.html` et `site/img/` : le site. `outils/construire.py` fait aussi `site/reperes-post-bac.html`, le même site en un seul fichier, à envoyer et à ouvrir sans connexion. Il n'est pas en ligne.
- `MISE-A-JOUR.md` : comment changer les données chaque année, sans programmer.
- `DECOUVERTE.md`, `VISION.md`, `CONSTRUCTION.md`, `EPREUVE.md`, `LIVRAISON.md` : rapports des étapes 1 à 5. Les quatre derniers décrivent l'ancien site, remplacé le 27 décembre 2026 ; `JOURNAL.md` dit ce qui a changé.
- `MISE-EN-LIGNE.md` : ce qui doit être vrai avant une mise en ligne. `DEMONSTRATION.md` : montrer le site en 3 minutes.
- `ESSAI-ELEVES.md` : comment faire essayer le site par de vrais élèves.
- `JOURNAL.md` : avancement et décisions. `EXCELLENCE.md` : critères de réussite.
- `donnees/` : données en CSV (séparateur `;`, à ouvrir avec un tableur), avec la source, la page, l'année et le statut des faits.
- `site/src/` : textes, style et programme du site. Ne pas modifier `site/index.html` à la main.
- `outils/mettre-a-jour.py` : une seule commande pour contrôler les données (`verifier.py`), refaire le site (`construire.py`) et l'essayer (`essayer.js`, six parties : données, listes, dates, carte, écrans, parcours d'un élève).
- `outils/relecture.py` : fait le classeur `RELECTURE.xlsx`, pour la relecture par une personne. Il l'écrit dans `livraison/`, qui n'est pas gardé dans le dépôt.
- `.github/workflows/controler.yml` : le même contrôle, lancé par GitHub à chaque modification. Il donne le site à télécharger et ne met rien en ligne.
- `essais/` : quatre idées essayées puis abandonnées.

```bash
python3 outils/mettre-a-jour.py
```

Le site utilise les polices de l'appareil. Mots proches pour la recherche (« avocat » trouve « droit ») : `donnees/mots-recherche.csv`. Auteurs et licences des photos : `donnees/photos.csv` et la page « À propos ».

Les dates et les règles viennent de saisons passées : elles aident à prévoir, jamais à candidater.
