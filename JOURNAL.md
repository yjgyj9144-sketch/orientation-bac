# Journal

## Fait
- 2026-12-25 : règles du projet enregistrées dans CLAUDE.md. Aucune conception commencée.
- 2026-12-25 : exigence visuelle du commanditaire ajoutée à CLAUDE.md.
- 2026-12-25 : accès réseau à www.men.gov.ma, www.enssup.gov.ma et www.cursussup.gov.ma autorisé par le commanditaire.
- 2026-12-25 : source principale reçue. Guide d'orientation après le bac, académie de l'Oriental, 5e édition, 2026, 118 pages, PDF créé le 2025-12-18, SHA-256 0fb8f48e6a5534252ee5b6c9a7fbfdbb56e8a978d2d9813c82c03f664f60fca5.
- 2026-12-25 : source de comparaison. Guide 2026 de l'académie Drâa-Tafilalet, 156 pages, PDF créé le 2026-01-22, SHA-256 9bc05769c19055cb5d0f2c4d5ec2b03f8e99a3a640fd98dd5530210148cab927, copie trouvée sur tawjih.info (hébergeur non officiel).
- 2026-12-25 : étape 1 commencée. Double lecture par 12 agents lancée, puis arrêtée. Aucun de leurs résultats n'est utilisé.
- 2026-12-25 : 34 pages du guide comparées aux notes et avis de concours de 2024, 2025 et 2026 (copies trouvées sur tawjih.info, hébergeur non officiel). Résultat : donnees/comparaison-guide.md. 16 pages contiennent au moins une erreur, lue deux fois par le même lecteur.
- 2026-12-26 : étape 1 terminée. 118 pages au registre ; 50 comparées à une copie de note ou d'avis officiel, 28 avec au moins une erreur. Rapport : DECOUVERTE.md. Détail : donnees/comparaison-guide.md, réécrit en entier.
- 2026-12-26 : données structurées en CSV (622 faits, 66 formations, 63 sources, coefficients, places, villes, BTS, classes préparatoires, formation professionnelle, privé, calendrier du bac).

- 2026-12-26 : étape 2. Site complet en arabe et en français (`site/index.html`), 660 faits, 28 contrôles automatiques. Rapport : VISION.md.

- 2026-12-26 : étape 3. Contenu complet (pièces, places, coefficients, spécialités, privé), dossier avec pièces à préparer, dates du bac 2027 non confirmées, mise à jour annuelle en une commande. 685 faits, 82 sources, 36 contrôles. Rapport : CONSTRUCTION.md.
- 2026-12-26 : étape 4. Dix élèves et un jury joués par l'auteur, sans agents ; 13 défauts corrigés. 714 faits, 83 sources, 53 contrôles. Rapport : EPREUVE.md. Fiche d'essai : ESSAI-ELEVES.md.
- 2026-12-26 : étape 5. Classeur de relecture humaine, démonstration de 3 minutes, liste avant mise en ligne, quatre défauts corrigés (cases des pièces, bac étranger, doute refusé, numéros retournés en arabe). 57 contrôles. Rapport : LIVRAISON.md.
- 2026-12-26 : à la demande du commanditaire, site d'essai de 12 formations avec une barre d'avis (`outils/essai.py`). Le site complet n'a pas changé.

## Premiers constats sur la source (vus à l'œil sauf mention contraire)
- p. 4 et 117 : le guide dit lui-même qu'il reprend les notes et annonces de la saison précédente et demande de suivre celles de la saison en cours. La plupart des pages citent une source 2025/2026 ; p. 84 et 90 : 2024/2025 ; p. 108-116 : 2024/2025.
- Aucune date d'ouverture ou de clôture des candidatures trouvée par recherche dans le texte des 118 pages ; le guide écrit « dans les délais fixés ». À confirmer par la lecture visuelle.
- p. 93-94 : seuils 2022-2025, incomplets pour 2025 (ENSA, ENCG, ESCK), parfois anciens (2017, 2019). Le guide précise qu'ils sont indicatifs et baissent sur les listes d'attente.
- p. 75 : frais de 15 000 DH par an en deux versements, dont un premier de 12 500 DH ; p. 41 : 25 000 DH avec le même premier versement. Copie probable, à vérifier auprès de l'ESITH.
- p. 16 : la note citée est datée du 18 juin 2025 mais rattachée à 2024/2025. Son tableau géographique est celui de 2024 : voir donnees/comparaison-guide.md. Reste à éclaircir : p. 93 donne un seuil de pharmacie pour Fès.
- p. 51-55 et 61-67 : contenu propre à l'Oriental (université d'Oujda, formation professionnelle). Un élève d'une autre région n'y trouve pas ses établissements proches.
- Aucune édition 2027 trouvée en ligne au 2026-12-25.

## Prouvé
- 2026-12-25 : malgré l'autorisation, ces trois sites ne s'ouvrent pas depuis la session. Quatre essais par site : le tunnel est accepté, puis la connexion est coupée après environ 13 s, avant toute page. Le site témoin pypi.org répond. Cause exacte inconnue. L'outil de lecture de pages web échoue aussi (nom de domaine introuvable). La recherche web donne des extraits de leurs pages.
- 2026-12-25 : pages 7, 16 et 20, le guide applique la règle de 2024 sous une référence de 2025. Vérifié sur les notes des deux années.
- 2026-12-25 : plateforme nationale de candidature. Les notes 2025 et 2026 (ENCG, médecine, licence d'éducation, art et design) donnent www.cursussup.gov.ma. La contradiction avec « Tawjihi » est tranchée.

- 2026-12-26 : contrôle de 40 informations au hasard, 40 justes. Deux erreurs vues à côté du tirage : contrôle des textes explicatifs refait en entier sur les images. Causes et corrections : donnees/controle-40.md.
- 2026-12-26 : outils/essayer.js, 28 contrôles réussis ; 5 fautes volontaires sur 5 détectées, dont une seulement après correction du test (admission selon la série).
- 2026-12-26 : outils/verifier.py ne trouve aucune erreur ; 18 fautes volontaires sur 18 détectées.
- 2026-12-26 : 18 fautes volontaires dans le site sur 18 détectées, dont 2 seulement après correction des essais. Mise à jour 2027 simulée dans une copie, avec des dates inventées jamais recopiées ici ; cinq erreurs de saisie sur cinq refusées.
- 2026-12-26 : seconde lecture sur les notes des 252 coefficients et des 31 lycées de BTS, aucun écart.
- 2026-12-26 : 214 dates officielles relues une troisième fois, aucune erreur. 38 fautes volontaires sur 38 vues. Mises à jour de printemps et d'automne simulées : elles passent, après correction de trois essais qui refusaient à tort des dates justes.
- 2026-12-26 : un tri qui ne règle pas les égalités change d'ordre selon le navigateur (vu dans Firefox). Six tris corrigés, un contrôle ajouté.

## Décisions
- 2026-12-25 : sauvegarde sur un dépôt GitHub public, accepté par le commanditaire. Son nom et sa fonction sont retirés des fichiers. Cet accord concerne les fichiers de travail, pas la mise en ligne du site.
- Ne pas envoyer le PDF source dans ce dépôt public sans vérifier le droit de le diffuser.
- Tawjihnet (non officiel) et Wikimedia (images, utiles après le PDF) ne sont pas demandés pour l'instant. Pour toute image Wikimedia : vérifier la licence et citer l'auteur si elle l'exige.
- Un extrait de recherche web est une piste, jamais une donnée vérifiée.
- 2026-12-25 : contrôle renforcé des données critiques (deux lectures séparées de chacune, puis relecture humaine avant livraison), car un échantillon de 40 peut laisser passer une date fausse. Détail dans CLAUDE.md.
- 2026-12-25 : règle de source choisie par le commanditaire. Les règles du site viennent des notes officielles de l'année ; le guide sert de liste des formations. Détail dans CLAUDE.md.
- 2026-12-26 : aucune donnée n'est dite « confirmée » tant qu'une note 2027 n'est pas lue. Une note 2024 à 2026 donne « Année précédente » ; un site privé ou le guide seul donne « Incertaine ».
- 2026-12-26 : chaque formation doit avoir une ligne « séries », même « non donnée » : une série oubliée cacherait une voie à l'élève.
- 2026-12-26 : les seuils des pages 93 et 94 du guide ne seront jamais montrés comme des notes à atteindre.
- 2026-12-26 : la version « calendrier à arracher » est abandonnée à la demande du commanditaire : la plateforme doit être professionnelle et académique, pas un jeu. Copie dans essais/d-feuilles.html.
- 2026-12-26 : police IBM Plex Sans Arabic (OFL), dessinée pour l'arabe et le latin ensemble. Aucune image produite par une intelligence artificielle, aucune photo.
- 2026-12-26 : le site dit lui-même que la lecture des données a été faite avec l'aide d'une intelligence artificielle et qu'une relecture humaine reste à faire.

- 2026-12-26 : consigne du commanditaire, seulement l'entrée après le bac. Les concours ouverts avec un DEUG ou un autre diplôme du supérieur sont retirés des données, du site et des rapports. Règle écrite dans CLAUDE.md, gardée par deux contrôles.
- 2026-12-26 : `places-2026.csv` devient `places.csv` ; les années sont dans `reglages.csv`.
- 2026-12-26 : le contrôle GitHub donne le site à télécharger et ne publie rien. GitHub Pages n'est pas activé.

- 2026-12-26 : le statut « Incertaine » est permis même pour une note officielle, pour qu'une personne qui doute puisse l'écrire. Une donnée plus prudente n'est jamais refusée.
- 2026-12-26 : la vidéo et le classeur sont fabriqués par des programmes et ne sont pas gardés dans le dépôt (`livraison/`).

## Points ouverts
- Sites officiels illisibles depuis la session. Les notes viennent de copies sur un site privé : à relire sur le site officiel avant toute publication.
- Les notes 2027 ne sont pas parues. Les dates 2026 servent seulement à prévoir.
- IFPS et ITSGC : fenêtre habituelle en décembre, aucun avis de décembre 2026 trouvé (recherches du 2026-12-26). Un site privé écrit la même chose pour l'IFPS au 8 décembre 2026. À revérifier souvent.
- 13 formations sans aucune date de clôture ; 28 sans liste de pièces ; bourse Minhaty contradictoire.
- Dates du bac 2026 connues par des extraits de presse, celles de 2027 par un site privé. Arrêté n° 047.26 à lire.
- Relecture humaine par une autre personne : pas encore faite.

## Prochaine action exacte
- 2026-12-27 : nouveau site sur la branche `nouveau-site`, style approuvé (« Garder ce style »). Spécialités ajoutées : ENCG, EST par ville, ISSS, ISITT, IFTL, forces armées, IAV, IFMBTP, ESITH, IFTSAU, AAT. Il manque ENSC, INAU, ISIC, EDHH, IMSLEC, IRTSEF.
- 2026-12-27 : filières des 13 ENSA et des 3 ENSAM dans `ingenieurs-filieres.csv` (120 lignes). Page de l'école ouverte et lue pour Al Hoceima, Kénitra, Béni Mellal, El Jadida, Marrakech, Safi, Agadir, Meknès et Casablanca. Pour Oujda, Tanger, Tétouan, Fès, Khouribga, Berrechid et Rabat, le site ne s'ouvre pas depuis la session : les noms viennent d'extraits donnés par la recherche sur le site de l'école, à relire. Tétouan : 6 filières trouvées sur 10 annoncées, le site l'écrit. Berrechid : les pages de l'école ne donnent pas toutes le même nombre ; la page du cycle ingénieur en donne 6. Le site écrit « À confirmer auprès de l'école » pour toutes ces listes.
- 2026-12-27 : à la demande du commanditaire (« générer le site sur ce PDF »), la page d'une école reprend les six cadres du guide, dans le même ordre : objectifs, formation et diplôme, conditions, candidature, accès, adresses. Tout se lit sur une page ; seuls la carte, les spécialités, les seuils, les dates et les sources s'ouvrent au clic. Sites des écoles dans `adresses.csv` : ceux du guide, corrigés d'après les notes 2026 (voir comparaison-guide.md, partie 2). Page « Seuils des écoles », comme les pages 93 et 94 du guide. Les recherches sur Internet sont arrêtées à sa demande.
- 2026-12-27 : la page d'une école devient le parcours de l'élève, « du bac au métier », en cinq étapes datées. Les années (début, diplôme au plus tôt) sont calculées à partir de l'année du bac et de la durée, jamais écrites à la main. Une date passée est toujours suivie de « Dates de l'année suivante : pas encore connues ». « Votre bac est accepté » ne s'affiche sans réserve que si toutes les spécialités l'acceptent ; sinon « dans certaines spécialités ».
- 2026-12-27 : mode de sélection écrit pour 57 formations : 40 d'après un avis officiel (2026, ou 2025 et 2024 quand c'est écrit), 17 d'après le guide seul (« à confirmer »). Écart trouvé : ENIADB, le guide cite l'informatique et l'oral, l'avis 2026 cite mathématiques et physique, sans oral ; l'avis est retenu. Il manque encore : sélection de l'OFPPT ; diplôme de sof-fa, fa-mokhaznis, gendarmerie, INBA, AAT, IFMBTP ; durée de l'ISTP, fa-mokhaznis, AAT, IMSLEC, ISMTL ; spécialités de l'ENSC, l'INAU, l'ISIC, l'EDHH, l'IRTSEF ; dates de 13 écoles.
- 2026-12-27 : seconde lecture des modes de sélection sur l'image des documents, puis lecture des 66 pages. Erreurs corrigées : ISMC, AAT, ISS Settat ; armées (air, marine, terre), où l'avis parle seulement de la présélection sur la moyenne, pas d'un classement final ; date d'écrit de l'ITSGRT retirée, car le guide parle d'un oral ; métiers « ingénieur » après la FST et les CPGE, désormais suivis de « après un cycle ingénieur ».
- 2026-12-27 : adresse d'inscription retirée pour ITSA Zraib, CHA, IRTSEF, ITSHM, ITSGRT, ITSMAER et ITSAT. Le guide écrit trois adresses, deux sites privés en écrivent une quatrième (`concours.agriculture-fpa.ma`), et aucune ne s'ouvre depuis la session. Le site dit de demander la bonne à l'institut. À compléter dès qu'un avis officiel la donne.
- 2026-12-27 : page d'une école réécrite en six phrases à la première personne, à la demande du commanditaire (idée du parcours approuvée, écriture et cases sombres jugées faibles). Les phrases sont composées par `PHRASES` dans `app.js` ; elles ont été relues pour les 66 écoles, dans les deux langues. Corrigé au passage : BTS, ISMAC et IRFCJS disaient « toutes les séries » alors que la réponse dépend de la spécialité ; EDHH n'affichait que la date de l'oral. En attente de l'accord du commanditaire sur cette forme.
- 2026-12-27 : version en six phrases **refusée** (« le style précédent était plus beau »). Retour aux cinq étapes, puis amélioration demandée : une couleur vive par domaine (accueil, bandeau, étapes, carte, fenêtres, listes), réponse importante en couleur, échéance en rouge, secondaire en gris-bleu, boutons visibles. Corrigé : précision écrite deux fois dans la fenêtre d'inscription, année de l'avis répétée. Contrôles : 900 fenêtres sans défaut, 232 écrans avec un contraste d'au moins 4,5, 1056 vues sans texte répété ; une faute volontaire est détectée par les deux premiers. En attente de l'accord.
- 2026-12-27 : années calculées retirées des étapes 1, 4 et 5, à la demande du commanditaire (« aucun rôle »). La durée des études reste. 132 pages contrôlées.
- 2026-12-27 : dates sans l'année ; liste de toutes les écoles ; carte en relief calculée sans bibliothèque ; pages Métiers, Seuils, Privé, Ma liste mises aux couleurs des domaines ; le retour ramène l'élève au même endroit de la liste.
  **Erreur corrigée** : la période de confirmation d'INAU et d'ENSC Kénitra (« sans confirmation, pas de concours ») était dans `faits.csv` mais le site ne l'affichait pas. Tous les champs du fichier ont été recherchés dans le code : c'était le seul oublié. Corrigé aussi : nom arabe des facultés de médecine, « Ma liste » qui débordait sur téléphone en arabe.
  Contrôles : 66 écoles ouvertes une par une depuis la liste, 44 épingles, 234 dates comparées au fichier, 900 fenêtres, 232 écrans pour le contraste.
- 2026-12-27 : nouvelle façade, carte par domaine sur l'accueil, page des dates d'inscription. Le site du CRMEF Casablanca-Settat a servi d'exemple d'organisation ; rien n'en est copié.
  Corrigé : flèches de la grande photo après la dernière image, menu cassé sur tablette, débordement à 320 px, épingles de villes voisines qui se cachaient (elles penchent, le pied reste sur la ville).
  Contrôles : 436 épingles cliquées, 212 lignes de dates et leurs barres comparées à `faits.csv`, 14 largeurs d'écran, 900 fenêtres.
- 2026-12-27 : **erreur grave trouvée par le commanditaire** : prépas, BTS, ISPITS et OFPPT n'apparaissaient que dans les villes de l'Oriental. Cause : listes recopiées du guide régional, puis un filtre dans le code ; les essais comparaient le site à nos propres fichiers, donc ne pouvaient pas voir l'oubli.
  Corrigé : `centres.csv` (870 lignes) relevé dans les notes nationales : prépas 24 villes et 4979 places, BTS 40 villes et 31 spécialités, ISPITS 25 villes et 4985 places, IFPS, IFTSAU, IFMEREE, ISTP, ENCG, ENSA, médecine, pharmacie, dentaire, 12 universités ; OFPPT 123 villes et 130 filières, lues sur www.myway.ac.ma. L'élève choisit sa province ; les autres villes restent visibles, au clic. `ump` devient `universite`.
  Preuves : les totaux des notes sont retrouvés ; chaque spécialité a un centre pour les 82 provinces et directions ; 11 fautes volontaires vues par `verifier.py` ; 82 provinces choisies une par une à l'écran, dans les deux langues, 10536 centres comparés à une seconde lecture de `centres.csv`, 0 écart ; la même comparaison sur une page faussée donne 7462 écarts.
  Limites : ITSGC, 10 villes trouvées pour 17 instituts, c'est écrit dans la page ; facultés polydisciplinaires hors des sièges connues par des sites privés, « à confirmer » ; site de l'enseignement supérieur fermé depuis la session.
  Corrigé aussi : présélection de l'IFTSAU de 2025 affichée après l'épreuve de 2026 ; deux adresses collées sur la feuille imprimée.
- 2026-12-27 : **site général**, à la demande du commanditaire. Il a vu trois défauts : affichage selon une province, titre « L'université et l'enseignement » sans sens, trait El Jadida – Agadir incompréhensible. Ce trait venait d'une règle exacte (note n° 05/116, page 18 : deux filières de l'Université Ibn Zohr reçoivent la région Casablanca-Settat), mal présentée. Le choix de province et les traits sont retirés, ainsi que les « votre » et « vos ».
  Les facultés ont leurs pages : FSJES 19 villes, FLSH 15, FS 12, FP 9, d'après le répertoire de l'AMCI (avril 2025) et les sites des universités ; Béni Mellal et Safi ont de nouvelles facultés. 69 écoles.
  **Deux versions gardées** : le commanditaire écrit que les facultés sont ouvertes à tous ; les textes officiels ajoutent deux limites, écrites en une phrase chacune. L'université dépend de la province du bac (note n° 05/116, page 1) ; la série et les notes peuvent compter (arrêté n° 1890.25, article ن د 4), et les sciences demandent un bac scientifique ou technique (site de l'Université Ibn Zohr, à confirmer pour les autres).
  Trouvé par l'essai et corrigé : la fenêtre de l'ENCG ne montrait plus les provinces de chaque ville ; elle le fait de nouveau.
  Contrôles : 1632 centres et 1082 listes de provinces relus à l'écran et comparés à `centres.csv` dans les deux langues, 440 lignes de facultés, 1522 pages et fenêtres sans mot personnel ; trois fautes mises exprès dans la page et quatre dans les données, toutes vues. Sites des universités : cinq ouverts (Oujda, Kénitra, Agadir, Settat, Béni Mellal) ; sept pas ouverts d'ici.
- 2026-12-29 : informations manquantes cherchées sur les sites des écoles. Remplacé « à confirmer » par une donnée lue à la source : AAT (durée, diplôme, 12 places, sélection, bourse), ENSC de Kénitra (durée, trois spécialités), ISIC (durée), ESITH licence et technicien spécialisé (sélection, frais, épreuves, dates de la licence, site d'inscription), ENA (durée, rapport de la Cour des comptes publié par elle, page 3).
  **Deux versions gardées** : INBA, le guide (page 38) écrit 4 ans ; le ministère écrit « trois filières de formation en licence » et un extrait du décret 2.22.224 dit six semestres. Affiché : 3 ans, à confirmer. ESITH technicien spécialisé : la page de l'école donne encore les dates de 2023 ; elles ne sont pas reprises.
  Pas ouvert d'ici : adala.justice.gov.ma, ifps.sante.gov.ma, www.equipement.gov.ma, recrutement.fa.gov.ma, www.gendarmerie.ma, www.ofppt.ma, fmd.um5.ac.ma, www.fmpm.uca.ma, www.inau.ac.ma, www.edhh.ac.ma, concours-ismtl.ma. Restent donc absents : liste des 17 ITSGC, spécialités de l'INAU et d'EDHH, durée et diplôme des mokhaznis, diplôme de la gendarmerie.
  Contrôles : 1632 centres, 1522 pages, 978 épingles, 212 lignes de dates, 316 fenêtres en trois largeurs, 252 écrans pour le contraste, 1104 vues sans doublon.
- 2026-12-29 : **règle d'affichage du commanditaire** : « Une information pas sûre ou pas trouvée ne s'affiche pas, la ligne disparaît. Exception : date limite, bac demandé et âge. S'ils ne sont pas sûrs, écrire « À voir sur le site officiel de l'école ». Ne cherche plus les spécialités et les seuils manquants. »
  Appliquée à tout le site, dans les deux langues : 136 faits sur 797 ne sont plus envoyés à la page. La date limite renvoie au site officiel pour 25 écoles, le bac demandé pour 21, l'âge pour 35. Une valeur ancienne n'est pas montrée quand la plus récente est douteuse (IFTSAU, sous-officiers de l'armée de terre, ESBA). ITSGC n'a plus de villes : la liste est incomplète.
  **Écoles privées retirées du site** : les 292 établissements viennent seulement du guide régional. Les trois fichiers `prive-*.csv` sont gardés et contrôlés ; il faut la liste officielle du ministère pour les remettre. Il reste 11 domaines.
  **À décider** : 14 écoles disent « À voir sur le site officiel » sans que le site connaisse cette adresse : itsgc, sof-fa, esba, ifmbtp, ismc, enam, itsa-zraib, cha, irtsef, itshm, itsgrt, itsmaer, itsat, ims-kenitra.
  `outils/essayer.js` réécrit pour le nouveau site, en six parties qui se lancent ensemble. Il contrôle aussi la règle : aucun fait douteux montré, les trois exceptions à leur place, aucun mot de doute. 41 pages rendues fausses exprès : toutes signalées. Il a trouvé et fait corriger des boutons trop petits, un contraste faible et une page de ville vide (Imouzzer Kandar). Les fausses alertes de la carte venaient de l'essai, qui cliquait avant que la carte soit redessinée.
  Mise à jour annuelle simulée dans deux copies (2027 et 2028, dates inventées pour l'essai et jetées) : données, construction et essais réussis. Outils de l'ancien site retirés : `essai.py`, `demonstration.js`.
- Ensuite : réponse du commanditaire sur la forme, puis fusion dans `main`. Les lignes ci-dessous datent de l'ancien site.
- ARRÊT de l'étape 5, avant toute mise en ligne. Le commanditaire doit approuver ou demander des modifications avec `site-essai.html` ; il colle son texte « Mes avis » dans la conversation. Traiter chaque « À modifier », chercher toute la famille du défaut, refaire l'essai. Avis donné pour la mise en ligne : attendre la relecture humaine des feuilles 1, 2 et 3 de RELECTURE.xlsx.
- Quand le classeur revient rempli : corriger chaque « non » et chaque « doute » dans `donnees/`, relancer la commande, puis écrire la date dans « relecture humaine ».
- Si l'accord de mise en ligne est donné par écrit : suivre MISE-EN-LIGNE.md, partie 3.
