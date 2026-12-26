# Découverte : rapport de l'étape 1

2026-12-26. Document de travail, non officiel.

**En une phrase :** le guide est une bonne liste des formations, mais il ne suffit pas pour décider. 28 des 50 pages vérifiables contiennent au moins une erreur, et il ne donne aucune date.

## 1. Ce que vous pouvez essayer

Rien n'est dessiné : c'est la règle de cette étape. Vous pouvez vérifier mon travail, le guide en main.

1. **Page 48, BTS.** Le guide réserve 75 % des places aux bacs techniques et professionnels. Ouvrez la copie de la note 2026 (lien dans `donnees/sources.csv`), page 20.
2. **Page 38, beaux-arts.** Le guide ne cite que Tétouan. L'avis 2026, page 2, donne 15 places à Oujda.
3. **Une formation que vous connaissez bien.** Cherchez-la dans `donnees/faits.csv`. Chaque ligne donne la source, la page, l'année et le statut. Une erreur trouvée par vous vaut plus que dix contrôles faits par moi.

## 2. Ce que j'ai découvert

### Des dates qui se bloquent

- **Le rattrapage arrive un jour trop tard.** En 2026, ENCG, ENSA, ENSAM et médecine fermaient le 10 juillet. Selon la presse, les résultats du rattrapage sont sortis le 11 ([Médias24](https://medias24.com/2026/07/11/baccalaureat-2026-un-taux-de-reussite-de-816-1720737/)). L'élève devait candidater avant de savoir.
- **Sept concours militaires ou de gendarmerie fermaient avant l'examen du bac**, le 15 avril ou le 29 mai.
- **23 formations fermaient en un seul mois**, du 18 juin au 18 juillet.
- **Deux écrits à la même heure** : architecture et archéologie, le 26 juillet à 8 h 30.

### Des règles cachées dans les notes

- **Se taire, c'est refuser.** EST, FST, art et design : ne pas répondre à une proposition fait sortir l'élève de toute la procédure.
- **Un choix obtenu annule tous ceux classés après lui.** L'ordre des vœux est donc une décision, pas une formalité.
- **La série du bac peut peser plus que la note.** À la présélection pour enseigner au primaire, 12 en sciences expérimentales compte 18 ; 14 en lettres compte 16,8.
- **Une confirmation oubliée ferme la porte** : ENSC Kénitra, INAU.

### Des voies ignorées

- **6 267 places pour entrer plus tard**, après un DEUG, un DUT ou un BTS, dont 572 à Oujda. Un technicien spécialisé peut passer le concours de l'ENSAM. Une partie de ces places est partagée avec les classes préparatoires. Le guide n'en parle que pour une école.
- **39 filières de la licence d'éducation absentes du guide** : 4 193 places sur 17 629 en 2025.
- **Des voies ouvertes sans le bac**, avec le niveau de terminale : métiers de la santé (IFPS), arts traditionnels.

### Des élèves oubliés

- Ceux du rattrapage.
- Les littéraires : 25 formations ouvertes à la série lettres, contre 63 aux sciences physiques (sur 64 où la série est connue).
- Les bacheliers des années passées, les candidats libres, les plus de 21 ans.
- Tous les élèves hors de l'Oriental : le guide est régional.
- Ceux qui comptent sur une bourse : le guide n'en dit pas un mot.

## 3. Contradictions : les deux versions sont gardées

| Sujet | Le guide | La note officielle |
|---|---|---|
| BTS, part des bacs généraux | 25 % | Au moins la moitié dans 26 spécialités sur 31 (2026) |
| Pharmacie, élève de Berkane | Tanger | Oujda (2025 et 2026) |
| Médecine dentaire, Oujda | Rabat | Fès (2025 et 2026) |
| Architecture, âge | 22 ans au plus | 24 ans au plus (2026) |
| Beaux-arts | Tétouan seulement | Quatre villes, dont Oujda (2026) |
| Santé, ISPITS | 10 villes sur 20 fausses | Voir `ispits-oriental.csv` |
| Faculté de Nador | Tout le Maroc | Oriental et Al Hoceima pour les troncs communs (2026) |

Le détail complet est dans `donnees/comparaison-guide.md`.

## 4. Ce qui manque

- **Aucune note 2027 n'est parue.** Les dates de 2026 servent à prévoir, jamais à candidater.
- 19 formations sur 66 n'ont aucune date de clôture connue.
- 17 formations ne sont connues que par le guide, et une par un site privé.
- Les pièces des dossiers ne sont pas relevées. Je le ferai à l'étape 3, avec les notes de l'année.
- Bourse Minhaty : deux sites privés se contredisent (30 septembre ou 18 octobre 2026).
- **À vérifier tout de suite : IFPS, métiers de la santé.** En 2025, les candidatures allaient du 15 au 24 décembre. Je n'ai pas trouvé la note 2026.

## 5. Décisions prises, et pourquoi

- **La note officielle la plus récente commande**, avec son année affichée. C'est votre décision ; les 28 pages fausses la confirment.
- **Aucune donnée n'est dite « confirmée ».** 516 lignes portent « année précédente », les autres « incertaine » ou « absente ».
- **La série du bac devient obligatoire** dans chaque fiche. Une série oubliée ferait disparaître une voie sans que l'élève le sache.
- **Les seuils des pages 93 et 94 ne seront pas présentés comme des notes à atteindre.** Ils sont anciens et incomplets.
- **J'ai travaillé seul.** Vous aviez arrêté les agents de lecture ; je ne les ai pas relancés.

## 6. Preuves

- 118 pages sur 118 au registre (`donnees/registre-pages.csv`).
- 622 faits, 66 formations, 63 sources. Chaque valeur est lue à l'œil, puis par la machine ou à l'œil une seconde fois ; 9 lignes viennent seulement de sites privés.
- Contrôle au hasard : 40 justes sur 40.
- **Mais deux erreurs vues à côté du tirage.** J'ai donc refait le contrôle des textes explicatifs, et j'en ai trouvé d'autres. Tout est corrigé et raconté dans `donnees/controle-40.md`.
- 18 fautes volontaires sur 18 détectées par le vérificateur.

## 7. Faiblesses

- **Je me relis moi-même.** Deux erreurs avaient échappé à mes propres contrôles. La relecture d'une autre personne est indispensable avant toute mise en ligne.
- **Les notes viennent de copies** sur un site privé, tawjih.info. Les sites officiels ne s'ouvrent pas depuis mon outil.
- Les dates du bac viennent d'extraits de presse, pas des articles entiers.
- Quand une note dit seulement « bac scientifique », la liste des séries est mon interprétation. La fiche le signale.
- Les villes et les lycées sont ceux de l'Oriental.

## 8. La seule décision attendue

**Me donnez-vous votre accord pour commencer l'étape 2, la Vision ?**

J'y chercherai l'idée du site, puis je construirai une seule expérience complète, en arabe et en français. Je m'arrêterai de nouveau pour vous la montrer. Rien ne sera mis en ligne.
