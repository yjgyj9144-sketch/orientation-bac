# Contrôle de 40 informations au hasard

2026-12-26. Tirage automatique parmi toutes les données, puis comparaison avec l'image de la page source.

## Résultat du tirage

**40 justes sur 40.** 22 ont été lues sur l'image avant de voir la valeur enregistrée. 18 ont été comparées directement.

## Deux erreurs trouvées à côté du tirage

En regardant les pages, j'ai vu deux erreurs dans des textes écrits à la main, la colonne « Précision » :

1. Classes préparatoires : la clôture était dite « avant les résultats du bac ». Faux : résultats le 17 juin, clôture le 22.
2. Sous-officiers de l'armée de terre : « aucune série demandée ». Faux : cinq spécialités veulent un bac scientifique.

La règle du projet est claire : plus d'une erreur, on corrige la méthode et on refait tout le contrôle. C'est fait.

## Cause

La machine vérifiait qu'une valeur écrite se trouve dans la page. Elle ne vérifiait ni les précisions, ni ce qui manque.

## Contrôle refait

J'ai relu sur les images toutes les précisions, toutes les règles, le fichier des passerelles et les 24 villes des ISPITS (24 justes). Corrections :

| Donnée | Avant | Après |
|---|---|---|
| ITSAT Tétouan, séries | Trois séries | Six : les sciences mathématiques A et B et le bac professionnel agricole manquaient |
| Licence d'éducation, 2e et 3e année | Places « non données » | 2 817, dont 272 à Oujda |
| Université d'Oujda, Nador | « Oriental et Al Hoceima seulement » | Vrai pour les troncs communs ; les autres filières sont ouvertes à tout le Maroc |
| IRTSEF, taille | Hommes 1,70 m | Une seule taille dans le guide, pour tous |
| INBA, naissance | « Après le 16 juillet 2002 » | Le 16 juillet 2002 ou après |
| Sous-officiers terre, âge | À la date du concours | Au 16 août 2024 dans l'avis |
| IRFCJS | Comparaison à l'envers : l'avis lu (2024) est plus ancien que le guide | « À confirmer » |
| ESITH, licence | Deux séries en moins | Liste dite « non donnée » par le guide |
| Bourse des lectures coraniques | Avis 2025 | Avis 2026 |
| Numéros de page | Première page où la valeur apparaît | Page qui énonce la règle (19 lignes) |

Compléments : séries des 30 formations où elles manquaient ; dates 2024 de l'IFTL.

## Pour que cela ne revienne pas

- Le vérificateur refuse maintenant une formation sans ligne « séries » et un « avant les résultats du bac » faux.
- Un second contrôle cherche les séries citées dans la page et absentes de la fiche : 49 fiches passées, 7 écarts, tous expliqués à l'œil (par exemple « ressources humaines » pris pour « sciences humaines »).
- 18 fautes volontaires glissées dans les données : 18 détectées.

## Limite

Tout a été relu par le même auteur, à l'œil et à la machine. Ce contrôle ne remplace pas la relecture d'une autre personne.

## Les 40 informations

| N° | Fichier | Information tirée |
|---|---|---|
| 1 | faits.csv | isic ; durée ; 3 ans ; guide-2026 ; 36 |
| 2 | faits.csv | itsgc ; épreuves ; QCM (3 h, coefficient 3) et oral (coefficient 2) ; guide-2026 ; 23 |
| 3 | coefficients.csv | licence-education / Primaire, amazighe ; ORIG ; 1,2 ; note-2026-licence-education ; 10 |
| 4 | places-2026.csv | est ; Safi ; 660 ; note-2026-est ; 2 |
| 5 | ofppt-oriental.csv | Nador ; ITA Al Aaroui ; non ; Technicien spécialisé ; Gestion des entreprises ; non ; 62 |
| 6 | coefficients.csv | fst / Génie mécanique et systèmes industriels ; PRO-AERO ; 1 ; note-2026-fst ; 6 |
| 7 | faits.csv | ispits ; sélection ; 75 % examen national + 25 % examen régional ; note-2026-ispits ; 2 |
| 8 | faits.csv | licence-education ; âge maximum ; 21 ; note-2026-licence-education ; 3 |
| 9 | faits.csv | inau ; oral début ; 2026-09-21 ; avis-2026-inau ; 2 |
| 10 | coefficients.csv | est / Mesures physiques, métrologie ; SM-A ; 1,4 ; note-2026-est ; 12 |
| 11 | prive-*.csv | 39 ; Ecole des Nouvelles Sciences et Ingénierie -ENSIT -Tanger ; 2.24.482 du 26 août 2024 ; 2022/2023 ; 2026/2027 ; à vérifier ; 98 |
| 12 | faits.csv | est ; adresse de candidature ; www.cursussup.gov.ma ; note-2026-est ; 4 |
| 13 | prive-*.csv | 35 ; Ecole des Hautes Etudes Commerciales et Informatiques -Casablanca (HECI- Casablanca) ; 2.23.691 du 14 septembre 2023 ; 2021/2022 ; 2025/2026 ; à vérifier ; 98 |
| 14 | coefficients.csv | licence-education / Secondaire : éducation physique et sportive ; SAGR ; 1,5 ; note-2026-licence-education ; 11 |
| 15 | coefficients.csv | fst / Génie mécanique et systèmes industriels ; PRO-STRM ; 1 ; note-2026-fst ; 6 |
| 16 | coefficients.csv | licence-education / Secondaire : français, anglais ; STM ; 1,2 ; note-2026-licence-education ; 10 |
| 17 | faits.csv | ensa ; séries ; SM-A, SM-B, SP, SVT, SAGR, STE, STM, PRO-AERO, PRO-FABM, PRO-MAIN, PRO-ELEC, PRO-MIR, PRO-SEN, PRO-AUTO, PRO-STRM, PRO-DESB, PRO-CHAN, PRO-LOG, PRO-ENR… |
| 18 | coefficients.csv | licence-education / Primaire, bilingue ; SM-B ; 1,5 ; note-2026-licence-education ; 10 |
| 19 | ofppt-oriental.csv | Nador ; ISTA Nador ; oui ; Technicien ; Arts culinaires ; non ; 66 |
| 20 | faits.csv | iftsau ; écrit ; 2025-09-21 ; note-2025-iftsau ; 1 |
| 21 | faits.csv | ispits ; note éliminatoire ; 5 ; note-2026-ispits ; 3 |
| 22 | ofppt-oriental.csv | Nador ; Cité des métiers et des compétences, Nador ; oui ; Technicien ; Bâtiment ; oui ; 66 |
| 23 | faits.csv | inba ; clôture ; 2026-07-14 ; avis-2026-inba ; 3 |
| 24 | faits.csv | ena ; clôture ; 2026-07-13 ; avis-2026-ena ; 2 |
| 25 | bts-oriental.csv | Maintenance industrielle ; lycée, ville, parts ; Ibn Sina, Kénitra, 50 ; note-2026-bts ; 10 |
| 26 | ofppt-oriental.csv | Berkane ; ISTA Berkane ; oui ; Technicien ; Technicien Comptable d'Entreprises ; non ; 65 |
| 27 | faits.csv | ensad ; règle ; Deux filières ouvertes ; note-2026-ensad ; 4 |
| 28 | ofppt-oriental.csv | Oujda ; Institut de formation dans les métiers de la santé et de l'action sociale, Oujda ; non ; Technicien spécialisé ; Radiologie diagnostique ; oui ; 63 |
| 29 | ofppt-oriental.csv | Oujda ; Complexe des métiers des nouvelles technologies de l'information, de l'offshoring et de l'électronique, Oujda ; non ; Technicien spécialisé ; Mécatronique ; no… |
| 30 | ofppt-oriental.csv | Oujda ; Institut spécialisé de l'hôtellerie et de la restauration Omar Ben Omar, Oujda ; non ; Technicien spécialisé ; Agences de voyages ; non ; 63 |
| 31 | ofppt-oriental.csv | Oujda ; Centre de formation et d'insertion des jeunes Ahl Angad, Oujda ; non ; Technicien spécialisé ; Gestion des entreprises ; non ; 63 |
| 32 | faits.csv | sof-terre ; année du bac ; Année du concours ou deux années précédentes ; avis-2024-sof-terre ; 1 |
| 33 | prive-*.csv | 15 ; Ecole Supérieure en Ingénierie de l'Information, Télécoms, Management et Génie Civil –ESTEM- Casablanca ; 2.18.923 du 25 septembre 2020 2.21.945 du 25 janvier 202… |
| 34 | faits.csv | arm ; âge minimum ; 18 ; avis-2026-arm ; 1 |
| 35 | faits.csv | ifps ; clôture ; 2025-12-24 ; note-2025-ifps ; 2 |
| 36 | faits.csv | gendarmerie ; adresse de candidature ; recrutement.gr.ma ; avis-2026-gendarmerie ; 1 |
| 37 | faits.csv | ispits ; année du bac ; Année du concours ou année précédente ; note-2026-ispits ; 2 |
| 38 | places-2026.csv | medecine ; Fès ; 650 ; note-2026-medecine ; 2 |
| 39 | faits.csv | imslec ; règle ; Bourse de 2 000 DH par mois pour les étudiants admis ; avis-2025-imslec ; 1 |
| 40 | faits.csv | ensa ; présélection ; 2026-07-16 ; note-2026-ensa ; 5 |
