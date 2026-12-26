# Étape 3, Construction : rapport

2026-12-26. Rien n'est mis en ligne. Travail fait par une seule intelligence artificielle, sans agents, et sans relecture humaine à ce jour.

## 1. Ce qu'on peut essayer
Ouvrir `site/index.html` dans un navigateur, sur téléphone ou ordinateur, même sans connexion.
1. **Calendrier** : 66 formations, dont 49 avec une clôture en 2026 (9 non confirmées). En haut, les dates du bac 2027 et les dépôts à vérifier maintenant.
2. **Une fiche complète**, par exemple la licence d'éducation : dates, conditions, pièces, sélection, coefficient de la série, places par ville et par filière, références.
3. **Une recherche** : un métier ou une spécialité (« infographie », « radiologie ») mène à la formation qui le prépare.
4. **Mon dossier** : prochaine action, pièces à cocher, dernier dépôt connu, case pour 2027, impression, rappels.
5. **Enseignement supérieur privé** : la différence entre autorisé et reconnu, trois questions à poser avant de payer, 55 établissements reconnus d'après le guide.
6. **La mise à jour** : `MISE-A-JOUR.md`.

## 2. Décisions et raisons
- **Seulement l'entrée après le bac.** Le commanditaire a demandé de ne pas mettre les concours ouverts avec un DEUG. Il y en avait : ENCG, ENSA, ENSAM, FST et licence d'éducation. Ils sont retirés du site, des données et des rapports. Deux contrôles refusent leur retour.
- **Une date nouvelle s'ajoute, elle ne remplace pas.** L'élève voit la date de 2026 et celle de 2027 côte à côte, et sait laquelle est vraie pour lui.
- **Les dépôts d'hiver comptent pour l'année suivante.** ITSGC et IFPS ferment en décembre. Le site les signale maintenant, au lieu de les annoncer comme passés.
- **L'absence est écrite.** Pour 30 formations, aucune liste de pièces n'a été trouvée dans les documents lus : la fiche le dit et n'en propose pas.
- **Le privé reste « non confirmé » en entier** : il vient du seul guide. Le site n'en tire aucun conseil d'inscription.
- **Un contrôle automatique sur GitHub** refait le site après chaque modification et le donne à télécharger. Il ne publie rien.

## 3. Preuves
`python3 outils/mettre-a-jour.py`, le 2026-12-26 : 36 contrôles, tous réussis.

| Ce qui est contrôlé | Résultat |
|---|---|
| Faits affichés comparés aux fichiers, avec page et statut, en deux langues | 1 332 comparaisons, 0 écart |
| Pièces, places, coefficients, BTS, classes préparatoires, OFPPT, privé | 1 747 comparaisons, 0 écart |
| Admission selon la série, recalculée sans le site | 2 244 cas, 0 écart |
| Écrans à 320, 390 et 1280 px, en deux langues | 654 écrans, 0 défaut |
| Mention d'une entrée par DEUG ou autre diplôme après le bac | Aucune |
| Requêtes vers l'extérieur ; poids transmis | Aucune ; 152 Ko, pour 250 au plus |

- **Les essais ont été essayés** : 18 fautes glissées exprès dans une copie. Au premier passage, sur 15 fautes, 2 n'étaient pas vues (une filière de l'OFPPT oubliée, un lycée de BTS faux). Le contrôle compare maintenant ligne par ligne ; les 18 sont vues.
- **La mise à jour a été essayée dans des copies**, avec des dates inventées qui n'ont jamais touché le projet : printemps 2027, passage à l'année suivante, puis cinq erreurs de saisie. Les cinq sont refusées avec une phrase en français.
- **Relu une seconde fois sur les documents** : les 252 coefficients et les 31 lycées de BTS. Aucun écart.
- **Défauts trouvés pendant cette étape et corrigés** :
  - une date officielle de 2027 se serait affichée « non confirmé » ;
  - les alertes du dossier disaient « le 26 juillet » sans dire l'année ;
  - deux barres de places inégales paraissaient égales ;
  - le tableau des classes préparatoires débordait sur téléphone.

## 4. Faiblesses
1. **Aucun élève ne l'a essayé.** L'utilité et la clarté ne sont pas prouvées, donc pas notées.
2. **Aucune relecture humaine** des données ni de l'arabe.
3. **Aucune note de 2027** n'est dans les données. Le site aide à prévoir, pas à déposer.
4. 17 formations sont sans clôture en 2026, dont 13 sans aucune date connue.
5. Les notes ont été lues sur des copies d'un site privé ; les sites officiels ne s'ouvrent pas depuis cet environnement.
6. Les dates du bac 2027 viennent d'un site privé. Il cite l'arrêté n° 047.26, qui n'a pas été lu.
7. Villes du BTS, des classes préparatoires, des ISPITS et de l'OFPPT : seulement pour l'Oriental.
8. Essais dans un seul navigateur (Chromium), sans vrai téléphone ni vrai lecteur d'écran.
9. Personne d'autre n'a encore suivi le mode d'emploi.

## 5. La seule décision attendue
Accord, ou non, pour passer à l'étape 4, Épreuve.
