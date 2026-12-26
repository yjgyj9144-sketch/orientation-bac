# Étape 2, Vision : rapport

2026-12-26. Nom de travail : **Repères post-bac** / **معالم ما بعد البكالوريا**. Rien n'est mis en ligne.

## 1. Ce qu'on peut essayer
Ouvrir `site/index.html` dans un navigateur, sur téléphone ou ordinateur, même sans connexion.
1. **Calendrier** : choisir une série, une province, un domaine. Chaque formation est une ligne datée, posée face aux dates du bac. Le même contenu existe en tableau.
2. **Fiche** de chaque formation : dates, conditions, sélection, règles, places, candidatures encore ouvertes en cas de réponse négative, références numérotées avec la page.
3. **Comparer** les formations ajoutées au dossier.
4. **Mon dossier** : prochaine action, points à surveiller, plan à imprimer, rappels pour l'agenda, envoi à la famille.
5. **Sources** : règle de preuve, contrôle, limites, façon de citer, 54 documents.

L'arabe et le français ont les mêmes pages et les mêmes fonctions.

## 2. Décisions et raisons
- **Le site évident, refusé** : photo d'étudiants souriants, cartes par domaine, formulaire de moyenne, test de personnalité.
- **La tension** : au Maroc, l'élève doit frapper aux portes avant de savoir s'il a la clé, et ne pas répondre ferme la porte à sa place.
- **Le pari** : ranger l'orientation par le **temps**, pas par école. Une seule figure montre ce que des notes séparées ne laissent pas voir : en 2026, 18 candidatures datées sur 41 fermaient avant les résultats du rattrapage.
- **Changement demandé par le commanditaire** : une première version complète faisait arracher les feuilles d'un calendrier et rejouer l'été 2026. Elle a été jugée trop proche d'un jeu. Tout ce qui jouait est supprimé ; données, règles et calculs sont gardés. La forme suit maintenant les usages d'un travail de recherche : figure légendée, références, méthode, limites.
- **Dessins** : un outil de chaque métier, même trait et mêmes deux bleus partout, pour qu'aucune voie ne soit moins bien illustrée. Aucune photo : aucune n'avait à la fois un droit sûr et un contexte marocain vérifié.
- **« Site non officiel » est en haut de chaque page.** Plus la forme est sérieuse, plus on peut s'y tromper.

### Le risque
Les notes de 2027 ne sont pas dans les données. Le site prépare, il ne remplace pas la note de l'année. Si personne ne met les données à jour au printemps, il devient trompeur.

### Idées abandonnées
18 idées, 4 essais qui fonctionnent, dans `essais/` : A le temps, B l'ordre des vœux (séguia), C le lieu (station de taxis), D le calendrier à arracher. C ressemblait à un annuaire. B est devenu une règle dans les fiches. A a donné le chronogramme.

## 3. Preuves
`node outils/essayer.js` : 28 contrôles, tous réussis le 2026-12-26.

| Ce qui est contrôlé | Résultat |
|---|---|
| Valeurs des fiches comparées aux fichiers, avec page et statut, en deux langues | 1 262 comparaisons, 0 écart |
| Admission selon la série, recalculée sans le site | 2 244 cas, 0 écart |
| Clôtures du chronogramme et du tableau ; position des barres | 41 formations, 0 écart |
| Écrans à 320, 390 et 1280 px : débordement, contraste, taille des commandes, titres et champs nommés | 636 écrans, 0 défaut |
| Parcours au clavier en arabe, retour, rechargement, effacement, mémoire refusée, impression | Réussi |
| Français dans la version arabe, hors sigles et adresses | Aucun |
| Requêtes vers l'extérieur | Aucune |
| Poids transmis | 119 Ko, pour 250 au plus |

- **Le contrôle a été contrôlé** : 5 fautes volontaires. La cinquième, une école ouverte à toutes les séries, est d'abord passée. Le test se fiait au site. Il recalcule maintenant l'admission depuis les fichiers, et la faute est détectée.
- **Onze profils parcourus** : pour chacun, la liste, les villes et la prochaine action ont été lues.
- **Défauts trouvés et corrigés en route** : dates de l'OFPPT affichées sans « non confirmé » ; impression arabe coupée ; épreuves de deux jours oubliées dans les conflits (ISPITS avec ENA et INSAP, le 26 juillet) ; bourse Minhaty absente du site ; méthode de contrôle mal décrite.

### Découverte de cette étape
Huit notes de 2026 (10 formations : ENCG, ENSA, ENSAM, EST, FST, médecine, pharmacie, dentaire, ENSAD, licence d'éducation) demandent d'être **inscrit en terminale**, pas d'avoir déjà le bac. Un élève au rattrapage pouvait donc déposer avant ses résultats.

## 4. Faiblesses
1. **Aucun élève ne l'a essayé.** L'utilité et la singularité ne sont pas prouvées, donc pas notées.
2. **Relecture humaine à faire** : les données et l'arabe ont été préparés avec l'aide d'une intelligence artificielle.
3. 25 formations sur 66 sont sans clôture 2026, dont 19 sans aucune date connue.
4. Les notes ont été lues sur des copies d'un site privé. Les dates du bac viennent de la presse.
5. Les villes d'affectation n'existent que pour l'Oriental.
6. Les pièces à fournir pour chaque dossier ne sont pas relevées.
7. Essais faits dans un seul navigateur (Chromium), pas sur un vrai téléphone ni avec un vrai lecteur d'écran.

## 5. La seule décision attendue
Accord, ou non, sur cette direction pour passer à l'étape 3, Construction.
