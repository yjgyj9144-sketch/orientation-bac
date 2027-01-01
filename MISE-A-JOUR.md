# Mettre le site à jour, sans programmer

Pour la personne qui s'occupe des données. Il faut un tableur et un compte GitHub. Compter une demi-heure pour la première note, moins ensuite.

## La règle à retenir
- **Une date nouvelle : ajouter une ligne.** L'ancienne reste dans le fichier. Le site montre seulement la plus récente, sans écrire l'année.
- **Une autre information qui change** (places, conditions, pièces) : **remplacer la ligne**, avec sa nouvelle source, sa page et son année.
- **Rien sans document.** Une date lue sur un site privé s'inscrit, mais avec le statut « Incertaine » : le site ne l'affiche pas. La ligne disparaît. Pour la date limite, le bac demandé et l'âge, il écrit « À voir sur le site officiel de l'école ».
- **Seulement l'entrée après le bac.** Aucun concours ouvert avec un DEUG, un DUT, un BTS, une licence ou un autre diplôme obtenu après le bac. Le contrôle refuse ces lignes.

## Le calendrier de l'année
| Quand | Quoi faire |
|---|---|
| Novembre et décembre | Chercher les avis qui sortent tôt : IFPS, ITSGC. Leur dépôt dure parfois dix jours |
| Mars à juillet | Une fois par semaine, chercher les notes nouvelles. Chaque note trouvée : étapes 1 à 4 ci-dessous |
| Dès que le ministère publie les dates du bac | Corriger les quatre lignes de l'année dans `calendrier-bac.csv` |
| Octobre | Changer d'année (voir plus bas) |

## Une note vient de paraître : quatre étapes

**1. La lire deux fois.** Une première fois pour relever les dates, une seconde sans regarder ses premières réponses. Comparer. La machine voit une date impossible ; elle ne voit pas une date fausse mais possible.

**2. L'ajouter dans `sources.csv`.** Copier la ligne de la même école pour l'année précédente, puis changer : l'identifiant (`note-2027-encg`), le titre, le numéro, la date, l'année et l'adresse.

**3. Ajouter les dates dans `faits.csv`.** Une ligne pour l'ouverture, une pour la clôture, une pour chaque épreuve.

| Colonne | Exemple |
|---|---|
| Formation | encg |
| Champ | clôture |
| Valeur | 09/07/2027 (ou 2027-07-09) |
| Année | 2027 |
| Source | note-2027-encg |
| Page de la source | 5 |
| Preuve | 1 : note officielle ; 2 : site privé ou presse ; 3 : guide |
| Statut | « Confirmée » pour la note de l'année ; « Année précédente » pour une note plus ancienne ; « Incertaine » pour une preuve 2 ou 3, ou dès qu'une personne doute : le site n'affiche alors pas l'information, ni la valeur plus ancienne du même champ |

L'exemple montre la forme. Ce n'est pas une vraie date.

**Bac demandé : n'écrire que les séries nommées dans l'avis.** Si l'avis dit seulement « bac scientifique », écrire ces mots dans « Précision ». Ajouter une seconde ligne « séries » avec les séries en doute, le statut « Incertaine » et une « Précision » vide : le site les nomme sous « L'avis ne précise pas si ces bacs sont acceptés ».

**Âge.** Si l'avis ne fixe aucune limite, écrire le champ « âge libre ». « Moins de 25 ans » s'écrit 24, avec « Moins de 25 ans … » dans « Précision ».

**Date écrite de deux façons.** Garder la plus proche, et citer les mots de l'avis dans « Précision ».

**Photo.** Une école dont le métier est loin de la photo de son domaine a la sienne : son identifiant dans la colonne « Écoles » de `photos.csv`.

**Texte de loi ou répertoire.** Dans `sources.csv`, la nature « Texte en vigueur », « Répertoire officiel » ou « Règlement officiel » évite que le site le présente comme un ancien avis.

Quand l'avis donne une date de concours sans dire si l'épreuve est écrite ou orale : champ « concours début », et « concours fin » s'il dure plusieurs jours. Quand deux avis parlent de deux spécialités différentes, écrire la spécialité au début de « Précision », pour l'ouverture comme pour la clôture : le site montre alors les deux.

Deux champs donnent une adresse. « adresse de candidature » : la page où l'élève s'inscrit. « site officiel » : le site de l'école, ou de l'administration qui la gère ; il faut alors le dire dans « Précision ». Quand cette adresse est remplie, la phrase « À voir sur le site officiel de l'école » devient un lien. Sans cette adresse, la phrase ouvre la liste des sites, ville par ville (`adresses.csv`), ou le site d'inscription.

**Règles : ce qui fait perdre une candidature ou une place.** Lire toute la note, pas seulement les dates. Chaque règle est une ligne « règle », avec une phrase courte, dite une seule fois. La colonne « Rubrique » choisit sa place :

| Rubrique | Ce qu'on y met |
|---|---|
| Conditions | Qui peut se présenter : nationalité, mention, vue, permis |
| Candidature | Ce qui annule ou fige la candidature : choix, paiement, fausse information, convocation |
| Sélection | Ce qu'il faut savoir des épreuves |
| Dates | Une précision sur les dates |
| Après les résultats | Ce que l'admis doit faire, et sous quel délai |
| Présentation | Internat, langue des cours, bourse |
| Où étudier | Un cas rare lié à la province, comme le lycée militaire |

**Liste d'attente.** « liste d'attente début » et « liste d'attente fin » donnent les jours d'inscription de ceux qui montent de la liste. « inscription début » et « inscription fin » sont réservées à la liste principale.

**4. Dans `reglages.csv`, écrire la date du jour** à « dernière recherche ». La changer aussi quand la recherche n'a rien donné : après 45 jours sans changement, une phrase en haut de chaque page demande à l'élève de tout vérifier sur le site officiel.

Si l'adresse nouvelle commence par `https`, l'ajouter à « sites en https » dans `reglages.csv`. Essayer le lien sur un téléphone.

Si la note contient un texte nouveau, écrire aussi sa version arabe dans `traductions.csv`. Sinon la construction s'arrête et donne la phrase qui manque.

## Enregistrer et obtenir le site

**Sans rien installer, par GitHub**
1. Ouvrir le fichier dans `donnees/`, cliquer sur le crayon, corriger, enregistrer. Pour un fichier préparé au tableur : bouton « Add file », puis « Upload files ».
2. Ouvrir l'onglet « Actions ». Le contrôle démarre seul et dure quelques minutes.
3. Vert : ouvrir la ligne et télécharger `site`, en bas de page. Il contient `reperes-post-bac.html`, le site complet en un seul fichier. À côté, `relecture` contient le classeur `RELECTURE.xlsx`, refait avec les nouvelles données.
4. Rouge : ouvrir la ligne et lire la phrase qui commence par `ERREUR` ou `ÉCHEC`. Elle donne le fichier et la ligne à corriger.

Ce contrôle **ne met rien en ligne**. La mise en ligne reste une décision à part.

**Sur un ordinateur équipé de Python**

```bash
python3 outils/mettre-a-jour.py
```

Si un essai échoue, l'ancien site est remis en place. Le contrôle sur GitHub essaie aussi le site dans Firefox et dans WebKit, le moteur de Safari.

**Avec le tableur** : ouvrir en UTF-8, avec le point-virgule comme séparateur, et enregistrer sous « CSV UTF-8 ». Si l'arabe devient illisible, ne pas enregistrer. Les dates écrites `09/07/2027` sont acceptées. Ne pas renommer les colonnes.

## En octobre : changer d'année
Seulement quand la saison est finie et qu'au moins 15 clôtures officielles de l'année sont dans `faits.csv`. Dans `reglages.csv` :
- « année des notes » : 2027 ;
- « année préparée » : 2028.

Ajouter les quatre lignes de 2028 dans `calendrier-bac.csv`. Si elles ne sont pas encore publiées, ne rien inventer : le site écrit lui-même qu'elles manquent. Les pages, les dates et les comptes changent seuls. Si les notes de l'année manquent, le contrôle refuse le changement.

## À quoi sert chaque fichier de `donnees/`
| Fichier | Contenu |
|---|---|
| `faits.csv` | Dates, conditions, séries, règles, coûts : le plus important |
| `sources.csv` | Les documents, avec numéro, date et adresse |
| `reglages.csv` | Les deux années, le jour de la dernière recherche, le jour de la relecture par une personne, les sites en `https` |
| `calendrier-bac.csv` | Examens et résultats du bac |
| `pieces.csv` | Pièces à fournir |
| `places.csv`, `licence-education-places.csv` | Places par ville et par filière |
| `adresses.csv` | Site de chaque école, ville par ville |
| `est-filieres.csv` | Filières et places de chaque EST, d'après la note officielle |
| `ingenieurs-filieres.csv` | Filières de chaque ENSA et de chaque ENSAM, d'après le site de l'école. Dans la dernière colonne, `Incomplète` affiche « Liste incomplète » aux élèves |
| `presentations.csv` | Texte de présentation, diplôme et spécialités de chaque école, séparées par ` / `. Un tiret `-` cache la ligne « Spécialités » |
| `seuils.csv` | Seuils approximatifs des années passées |
| `coefficients.csv` | Poids de chaque série dans la présélection |
| `centres.csv` | **Quel centre reçoit quel élève**, dans tout le Maroc : prépas, BTS, ISPITS, IFPS, ENCG, ENSA, médecine, universités… Une ligne par centre et par spécialité |
| `facultes.csv` | Les facultés (`fsjes`, `flsh`, `fs`, `fp`), une ligne par ville : université, nom exact quand il est différent, page officielle qui le prouve. À relire chaque année : des facultés sont créées ou divisées |
| `universites.csv` | Les douze universités publiques, la ville du siège et le site |
| `provinces.csv` | Les 12 régions et leurs provinces. Casablanca y compte pour ses 8 directions |
| `bts-specialites.csv`, `cpge-filieres.csv`, `ispits-specialites.csv` | Séries admises et règles de chaque spécialité |
| `ofppt-filieres.csv`, `ofppt-villes.csv` | Filières de l'OFPPT et villes où elles existent, d'après www.myway.ac.ma |
| `prive-*.csv` | Enseignement supérieur privé, d'après le guide seulement. Gardé ici, mais pas affiché sur le site : il faut d'abord la liste officielle du ministère |
| `traductions.csv` | Chaque texte français et sa version arabe |
| `mots-recherche.csv` | Les mots que l'élève tape (« avocat ») et le mot du site à chercher aussi (« droit »), en français et en arabe |
| `formations.csv`, `series.csv`, `domaines.csv` | Les listes de base : y toucher rarement |

## Remplir la colonne « Élèves de » de `centres.csv`
- Tout le pays : `Tout le Maroc`.
- Une région entière : son nom, comme dans `provinces.csv`. Deux régions : `Souss-Massa ; Guelmim-Oued Noun`.
- Quelques provinces : `Fès-Meknès : Taza, Taounate`.
- Ne jamais recopier une liste régionale : elle cache les autres villes. `verifier.py` s'arrête si une seule province du Maroc n'a pas de centre.

## Avant de donner le nouveau site à quelqu'un
1. Ouvrir la fiche de chaque formation modifiée, en français **et** en arabe.
2. Comparer chaque date avec la note, une dernière fois.
3. Faire relire les dates par une autre personne, avec `RELECTURE.xlsx`. Une erreur d'un jour peut coûter une année à un élève.
4. Quand les feuilles 1, 2 et 3 sont relues en entier, écrire la date à « relecture humaine » dans `reglages.csv` : la page « Sources » le dira. L'effacer dès qu'une date change.

Avant de mettre le site en ligne : `MISE-EN-LIGNE.md`.
