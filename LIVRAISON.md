# Étape 5, Livraison : rapport

2026-12-26. **Rien n'est mis en ligne.** Travail fait par une seule intelligence artificielle, sans agents.

## 1. Ce qui est remis, et ce qu'on peut essayer

| Fichier | À quoi il sert | Pour qui |
|---|---|---|
| `site-essai.html` | Le même site avec 12 formations sur 66, et une barre pour approuver ou demander une modification, écran par écran | Vous, et les personnes de votre choix |
| `index.html` | Le site complet, en arabe et en français. S'ouvre sans connexion | Élève, famille |
| `demonstration.mp4` | Le site montré en 3 minutes, sans son, légendes dans les deux langues | Responsable |
| `DEMONSTRATION.md` | Les gestes et le texte à dire pour le montrer soi-même | Vous |
| `RELECTURE.xlsx` | Toutes les informations à relire, rangées par document, avec le lien et la page | Vous, un conseiller, un professeur d'arabe |
| `ESSAI-ELEVES.md` | Faire essayer le site par cinq élèves | Un professeur |
| `MISE-A-JOUR.md` | Changer les données chaque année, sans programmer | La personne qui met à jour |
| `MISE-EN-LIGNE.md` | Ce qui doit être vrai avant, puis comment faire | Vous |
| `donnees/` | 714 faits et leurs sources, en fichiers de tableur | Tous |

## 2. Décisions et raisons
- **La relecture humaine devient possible.** 214 dates, 326 conditions et 60 adresses à relire : sans outil, personne ne le ferait. Le classeur range tout par document, donne la page et compte ce qui reste.
- **Le site dit lui-même si une personne a relu.** Aujourd'hui, la page « Sources » écrit que non. Le jour venu, on écrit la date dans un fichier et la phrase change.
- **Une personne qui doute peut l'écrire.** Avant, le contrôle refusait de marquer « incertaine » une date lue dans une note officielle. Maintenant, le site affiche alors « non confirmé ».
- **La vidéo se refait par une commande** : l'année prochaine, elle montrera les nouvelles dates.
- **Un site d'essai court pour décider** (demande du commanditaire). 12 formations très différentes : concours, dossier, accès ouvert, date non confirmée, aucune date. 17 écrans à juger au lieu de 71. Un bandeau dit que les nombres ne comptent que ces 12. Rien n'est envoyé : les avis se copient.
- **Aucune voix ajoutée à la vidéo** : la personne qui présente parle elle-même, ou laisse lire.

## 3. Défauts trouvés en préparant la livraison, et corrigés
| Écran et geste | Ce qui se passait | Maintenant |
|---|---|---|
| Dossier, toucher le carré devant une pièce | Rien : le carré ne servait qu'à l'impression | La case se coche et reste cochée sur l'appareil |
| Dossier d'une élève marocaine | Le document réservé aux bacs étrangers avait sa case, comme les autres | Il reste écrit, sans case, sauf pour qui choisit « Autre bac, ou bac étranger » |
| Mise à jour, mettre une date officielle en doute | Refusé par le contrôle | Accepté, et montré à l'élève |
| Version arabe, lire un numéro à tiret | La note « 488-3 » s'affichait « 3-488 » : introuvable pour la famille | L'ordre du document est gardé, et un contrôle le vérifie sur tous les écrans |

## 4. Bilan du jury
Détail dans `EPREUVE.md`. Le jury et les dix élèves ont été joués par l'auteur.
- 13 défauts corrigés à l'étape 4, 4 à l'étape 5.
- Cinq notes atteignent leur seuil : tenue académique, pertinence, accès, solidité, légèreté.
- Sept restent au-dessous : exactitude, utilité, singularité, clarté, émotion, langue, durée. Aucune n'a été relevée ici, car aucune personne n'a encore essayé ni relu.

## 5. Preuves
- 57 contrôles réussis ; 3 133 comparaisons entre le site et les fichiers, 0 écart ; 654 écrans, 0 débordement.
- Trois navigateurs : Chromium, Firefox et WebKit (le moteur de Safari) : les 57 contrôles passent dans les trois, sur GitHub.
- Copie neuve : dépôt téléchargé, une commande lancée, 57 contrôles réussis, `index.html` identique octet pour octet à celui remis.
- Classeur : les 714 faits y sont tous, comparés un par un aux fichiers, 0 écart.
- Site d'essai : 17 écrans à 320, 390 et 1280 pixels dans les deux langues, 0 erreur, 0 débordement ; parcours complet, avis gardés après rechargement, texte copié.
- 43 fautes volontaires sur 43 vues, étapes 4 et 5 ensemble.
- Une date, une condition et une adresse officielles mises en doute dans une copie : tous les contrôles passent.

## 6. Faiblesses
1. **Aucune personne n'a relu les données ni l'arabe.** Une date fausse peut coûter une année à un élève.
2. **Aucun vrai élève n'a essayé.**
3. Aucune note de 2027. 17 formations sans clôture en 2026, dont 13 sans aucune date ; 28 sans liste de pièces.
4. Les liens officiels n'ont pas pu être ouverts d'ici. Feuille 3 du classeur : les toucher un par un.
5. Pas encore d'adresse pour signaler une erreur.
6. Villes du BTS, des prépas, des ISPITS et de l'OFPPT : étendues à tout le Maroc le 2026-12-27. Reste incomplet : la liste des 17 instituts ITSGC. Les facultés viennent d'un répertoire officiel d'avril 2025, complété par les sites des universités : la page dit que d'autres villes sont possibles.
7. L'élève sans aucune envie reste peu aidé : les documents ne parlent pas des métiers.

## 7. La seule décision attendue
Approuver le site, ou demander des modifications, avec `site-essai.html`.
**Mon avis sur la mise en ligne : attendre.** D'abord vos modifications, puis la relecture des feuilles 1, 2 et 3 de `RELECTURE.xlsx`.
