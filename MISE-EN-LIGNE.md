# Avant une mise en ligne

Rien n'est en ligne aujourd'hui. Cette liste dit ce qui doit être vrai avant, puis comment faire.

## 1. Ce qui doit être vrai avant
| | À vérifier | Qui | Comment |
|---|---|---|---|
| ☑ | **Dates, conditions et adresses relues sur les documents** | L'assistant, le 29 décembre 2026 | Journal du 2026-12-29. Une relecture par une personne reste un plus : `RELECTURE.xlsx`, facultatif |
| ☐ | **Arabe relu** | Une personne qui enseigne en arabe | Feuille 5 |
| ☐ | **Cinq élèves ont essayé** | Un professeur | `ESSAI-ELEVES.md`. Les cinq savent que les dates de l'année passée ne sont pas les prochaines |
| ☐ | **Recherche récente** | La personne qui met à jour | `MISE-A-JOUR.md`. En décembre : avis de l'IFPS et de l'ITSGC |
| ☐ | **Une adresse pour signaler une erreur** | Vous | Une adresse de courriel faite pour cela, pas la vôtre. Le site n'en a pas encore |
| ☐ | **Une personne responsable** des mises à jour, de mars à octobre | Vous | Sans elle, le site prévient l'élève après 45 jours, sur chaque page |
| ☐ | **Votre fonction** | Vous | Si vous le présentez dans un cadre professionnel, demander l'accord de votre administration. Ne jamais laisser croire que le site est officiel |

Les deux premières lignes sont indispensables. Une date fausse peut coûter une année à un élève.

## 2. Ce qui est déjà prêt
- Une page de 630 Ko et ses photos, chargées seulement quand on les voit. Le même site existe en un seul fichier, à ouvrir sans connexion.
- Aucun compte, aucun traceur, aucune donnée envoyée. L'hébergeur, lui, peut garder l'adresse technique des visiteurs, comme pour tout site.
- Aucun logo officiel. Les photos ont une licence libre ; leurs auteurs sont nommés dans « À propos ».

## 3. Comment faire, le jour où vous l'autorisez
Le plus simple est GitHub Pages, gratuit, avec le compte qui existe déjà.
1. Vous écrivez votre accord.
2. J'ajoute au dépôt un programme qui publie seulement `index.html`, ses photos et les pages faites par `node outils/pages.js` : une page simple par école et par langue, pour que les moteurs de recherche trouvent les écoles.
3. Sur GitHub, vous ouvrez Settings, puis Pages, et vous choisissez « GitHub Actions ».
4. Nous ouvrons l'adresse sur deux téléphones, en arabe et en français, et nous touchons les liens officiels.

**À savoir** : l'adresse gratuite contient le nom de votre compte GitHub, et tout le monde le verra. Pour l'éviter, il faut un nom de domaine, payant chaque année, ou un compte créé pour le projet.

## 4. Si une erreur est signalée
1. La vérifier dans le document officiel, le jour même.
2. Corriger la ligne dans `donnees/`. Le contrôle refait le site.
3. En cas de doute, mettre « Incertaine » dans la colonne Statut : l'information disparaît du site. Pour la date limite, le bac demandé et l'âge, le site écrit « À voir sur le site officiel de l'école ».
4. Si l'erreur est grave, retirer le site : Settings, Pages, « Unpublish site ». Il vaut mieux aucun site qu'une date fausse.
