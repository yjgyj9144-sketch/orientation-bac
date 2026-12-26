# Démonstration de 3 minutes

Deux façons de faire :
- **montrer la vidéo** `demonstration.mp4` : 3 minutes, sans son, légendes en français et en arabe ;
- **faire les gestes soi-même** sur `index.html`, en disant le texte ci-dessous. La vidéo suit le même ordre.

La vidéo est faite de captures du vrai site. Rien n'est retouché. L'élève est inventée pour l'exemple : aucune personne réelle.

| Temps | Geste | À dire |
|---|---|---|
| 0:00 | Ouvrir le site, descendre un peu | Une candidature peut fermer avant la fin du bac. En 2026, dans les documents officiels lus, 18 candidatures sur 40 fermaient avant les résultats du rattrapage. Attendre ses résultats pouvait donc fermer des portes. |
| 0:18 | Série : SVT. Province : Nador. Domaine : Santé | Voici une élève de SVT à Nador, attirée par la santé. Elle fait trois choix. Aucun compte, aucun nom demandé. Ses réponses restent sur son téléphone. |
| 0:42 | Descendre jusqu'au chronogramme | Elle voit six formations. Chaque barre est une période de dépôt. Les traits numérotés sont les dates du bac. |
| 1:00 | Ouvrir « Facultés de médecine », puis descendre | Chaque date porte le numéro du document et la page. On peut vérifier. Plus bas, le site prévient : l'ISPITS fermait le 13 juillet, avant la réponse de médecine, le 21. Il fallait déposer sans attendre. |
| 1:28 | Ajouter au dossier, ajouter ISPITS, ouvrir le dossier | Son dossier donne une seule prochaine action, avec une période. La date de 2027 n'est pas connue : le site l'écrit. Il dit « vérifier », jamais « dernier jour ». |
| 1:54 | Cocher deux pièces | Elle coche les pièces qu'elle a déjà. Elle peut imprimer la liste ou l'envoyer à sa famille. |
| 2:12 | Toucher « العربية », puis revenir | Tout existe en arabe, avec les mêmes dates et les mêmes sources. |
| 2:28 | Série : Lettres. Chercher « médecine » | Un élève de Lettres cherche médecine. Le site ne renvoie pas une page vide : il donne la raison, puis ce qui lui est ouvert dans la santé. |
| 2:46 | Ouvrir « Sources » | Enfin, le site écrit ses limites. Il n'est pas officiel. La note du ministère ou de l'école reste la seule qui décide. |

## Si on vous pose une question
- **« Ces dates sont-elles celles de 2027 ? »** Non. Ce sont celles de 2026. Elles aident à prévoir la période.
- **« Est-ce un site du ministère ? »** Non, et c'est écrit en haut de chaque page.
- **« Les données sont-elles sûres ? »** Chaque date officielle a été contrôlée trois fois par une intelligence artificielle. La relecture par une personne reste à faire : voir `RELECTURE.xlsx`.
- **« Que faites-vous des données des élèves ? »** Rien n'est envoyé. Tout reste sur l'appareil, et un bouton efface tout.
- **« Qui le mettra à jour ? »** Une personne avec un tableur. Il n'y a pas à programmer : voir `MISE-A-JOUR.md`.

Refaire la vidéo après un changement de données, sur un ordinateur équipé :

```bash
node outils/demonstration.js
```
