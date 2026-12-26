# orientation-bac

Travail en cours pour aider les bacheliers marocains à choisir leur voie. **Ce dépôt n'est pas officiel** et ne remplace aucune annonce d'un ministère ou d'un établissement. Il traite seulement l'entrée après le bac.

- `site/index.html` : le site, en un seul fichier, à ouvrir dans un navigateur. Il n'est pas en ligne.
- `MISE-A-JOUR.md` : comment changer les données chaque année, sans programmer.
- `DECOUVERTE.md`, `VISION.md`, `CONSTRUCTION.md`, `EPREUVE.md`, `LIVRAISON.md` : rapports des étapes 1 à 5.
- `MISE-EN-LIGNE.md` : ce qui doit être vrai avant une mise en ligne. `DEMONSTRATION.md` : montrer le site en 3 minutes.
- `ESSAI-ELEVES.md` : comment faire essayer le site par de vrais élèves.
- `JOURNAL.md` : avancement et décisions. `EXCELLENCE.md` : critères de réussite.
- `donnees/` : données en CSV (séparateur `;`, à ouvrir avec un tableur), avec la source, la page, l'année et le statut des faits.
- `site/src/` : textes, style et programme du site. Ne pas modifier `site/index.html` à la main.
- `outils/mettre-a-jour.py` : une seule commande pour contrôler les données (`verifier.py`), refaire le site (`construire.py`) et l'essayer (`essayer.js`, 57 contrôles).
- `outils/relecture.py` : fait le classeur `RELECTURE.xlsx`, pour la relecture par une personne. `outils/demonstration.js` : filme la démonstration. `outils/essai.py` : fait `site-essai.html`, le site avec quelques formations et une barre pour donner son avis. Les trois écrivent dans `livraison/`, qui n'est pas gardé dans le dépôt.
- `.github/workflows/controler.yml` : le même contrôle, lancé par GitHub à chaque modification. Il donne le site à télécharger et ne met rien en ligne.
- `essais/` : quatre idées essayées puis abandonnées.

```bash
python3 outils/mettre-a-jour.py
```

Police : IBM Plex Sans Arabic, licence OFL (`site/src/police/OFL.txt`). Les dessins sont originaux.

Les dates et les règles viennent de saisons passées : elles aident à prévoir, jamais à candidater.
