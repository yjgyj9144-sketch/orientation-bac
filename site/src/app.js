'use strict';
/* ---------- textes : [français, arabe] ---------- */
const T = {
  nom: ['Repères post-bac', 'معالم ما بعد البكالوريا'], autre: ['العربية', 'Français'], saut: ['Aller au contenu', 'الانتقال إلى المحتوى'], nonOff: ['site non officiel', 'موقع غير رسمي'], menu: ['Navigation principale', 'القائمة الرئيسية'],
  nCal: ['Calendrier', 'اليومية'], nComp: ['Comparer', 'مقارنة'], nDos: ['Mon dossier', 'ملفي'], nMet: ['Sources', 'المصادر'], retenues: ['{0} dans le dossier', '{0} في الملف'],
  pied: ["Site non officiel, sans lien avec un ministère ou une école. Les dates et les règles de 2026 viennent de copies de notes et d'avis, avec la page indiquée. Avant toute démarche, vérifier la note de l'année sur le site officiel.",
    'موقع غير رسمي، لا علاقة له بأي وزارة أو مؤسسة. تواريخ وقواعد 2026 مأخوذة من نسخ المذكرات والإعلانات، مع ذكر الصفحة. قبل أي خطوة يجب التحقق من مذكرة السنة في الموقع الرسمي.'],
  prive: ['Ni compte, ni traceur. Les choix restent sur cet appareil.', 'بدون حساب وبدون تتبع. الاختيارات تبقى في هذا الجهاز.'], effacer: ['Effacer mes choix', 'مسح اختياراتي'],
  titre: ['En 2026, {0} candidatures sur {1} fermaient avant les résultats du rattrapage.', 'في 2026، أُغلق الترشيح في {0} من أصل {1} قبل ظهور نتائج الدورة الاستدراكية.'],
  chapo: ["Chaque candidature face aux dates du baccalauréat. Ces dates sont passées : elles servent à préparer {0}, dont les notes ne sont pas encore dans ces données.", 'كل ترشيح أمام تواريخ البكالوريا. هذه التواريخ انتهت، والغرض منها الاستعداد لسنة {0} التي لا توجد مذكراتها بعد في هذه المعطيات.'],
  // filtres
  fil: ['Mon profil', 'وضعيتي'], fSerie: ['Série du bac', 'شعبة البكالوريا'], fProv: ['Province', 'الإقليم'], fDom: ['Domaine', 'المجال'], fSit: ['Situation', 'الوضعية'], fCher: ['Rechercher', 'بحث'],
  tSerie: ['Toutes les séries', 'كل الشعب'], tProv: ['Non précisée', 'غير محدد'], tDom: ['Tous les domaines', 'كل المجالات'], general: ['Bac général et technologique', 'البكالوريا العامة والتكنولوجية'], pro: ['Bac professionnel', 'البكالوريا المهنية'], autreBac: ['Autre bac, ou bac étranger', 'بكالوريا أخرى أو أجنبية'], oriental: ["Région de l'Oriental", 'جهة الشرق'], ailleurs: ['Autre région du Maroc', 'جهة أخرى بالمغرب'],
  s_: ['Cas général', 'الحالة العامة'], s_ratt: ['Rattrapage', 'الدورة الاستدراكية'], s_sans: ['Sans le bac', 'بدون بكالوريا'],
  lecture0: ['{0}, dont {1} avec une date de clôture en 2026.', '{0}، منها {1} بتاريخ إغلاق في 2026.'], serPro: ['{0} séries professionnelles', '{0} شعبة مهنية'],
  lecture: ['{0} pour ce profil, dont {1} avec une date de clôture en 2026.', '{0} حسب هذه الوضعية، منها {1} بتاريخ إغلاق في 2026.'], lecture2: ['{0} fermaient avant les résultats du rattrapage.', '{0} أُغلق فيها الترشيح قبل نتائج الدورة الاستدراكية.'], lecture2u: ['Une fermait avant les résultats du rattrapage.', 'تكوين واحد أُغلق فيه الترشيح قبل نتائج الدورة الاستدراكية.'], lecture20: ['Aucune ne fermait avant les résultats du rattrapage.', 'لم يُغلق أي ترشيح قبل نتائج الدورة الاستدراكية.'],
  zone: ["Les villes d'affectation des autres régions ne sont pas encore dans ces données.", 'مدن التوجيه الخاصة بالجهات الأخرى غير متوفرة بعد في هذه المعطيات.'], vide: ['Aucune formation ne correspond à cette recherche.', 'لا يوجد تكوين مطابق لهذا البحث.'], raz: ['Tout afficher', 'عرض الكل'],
  // figure
  fig: ['Candidatures, épreuves et résultats en {0}', 'الترشيحات والاختبارات والنتائج في {0}'], graphe: ['Chronogramme', 'مخطط زمني'], tableau: ['Tableau', 'جدول'], vue: ['Présentation', 'طريقة العرض'],
  lDep: ['Dépôt des candidatures', 'فترة الترشيح'], lFin: ['Clôture seule connue', 'تاريخ الإغلاق فقط'], lInc: ['Date non confirmée', 'تاريخ غير مؤكد'], lEcr: ['Épreuve', 'الاختبار'], lRes: ['Résultats', 'النتائج'],
  rep: [['Examen national', 'Résultats, première session', 'Rattrapage', 'Résultats du rattrapage'], ['الامتحان الوطني', 'نتائج الدورة العادية', 'الدورة الاستدراكية', 'نتائج الدورة الاستدراكية']], repN: ['Dates du bac : presse, non confirmées.', 'تواريخ البكالوريا: عن الصحافة، غير مؤكدة.'],
  colF: ['Formation', 'التكوين'], colFin: ['Clôture', 'الإغلاق'], retenir: ['Ajouter {0} au dossier', 'إضافة {0} إلى الملف'], ajout: ['Ajouter au dossier', 'إضافة إلى الملف'], ajoute: ['Dans le dossier', 'موجود في الملف'], jusque: ["jusqu'au {0}", 'إلى غاية {0}'],
  avant: ['Dépôt possible avant les résultats du bac', 'يمكن الترشيح قبل نتائج البكالوريا'], prem: ['Première session exigée', 'يشترط النجاح في الدورة العادية'], serieV: ['Série à vérifier : la source ne donne pas de liste', 'يجب التحقق من الشعبة: المصدر لا يذكر اللائحة'], nonConf: ['non confirmé', 'غير مؤكد'],
  sdT: ['Sans date de clôture publiée en {0}', 'بدون تاريخ إغلاق منشور في {0}'], sdS: ["Ces formations existent. Aucune date de {0} n'a été trouvée dans les sources lues.", 'هذه التكوينات موجودة. لم يُعثر على أي تاريخ لسنة {0} في المصادر المقروءة.'], dernier: ['Dernière clôture connue : {0}', 'آخر تاريخ إغلاق معروف: {0}'], aucune: ['Aucune date connue', 'لا يوجد تاريخ معروف'],
  // vigilance
  vigT: ['Ce que montrent les notes de {0}', 'ما تبينه مذكرات {0}'],
  v1: ['Déposer sans attendre les résultats', 'الترشيح دون انتظار النتائج'], v1s: ["Ces notes demandent d'être inscrit en terminale, ou bachelier de l'année précédente. Le résultat du bac n'est pas exigé au moment du dépôt.", 'تشترط هذه المذكرات التسجيل بالسنة الثانية بكالوريا، أو الحصول على بكالوريا السنة السابقة. النتيجة غير مطلوبة عند الترشيح.'],
  v2: ['Répondre à chaque proposition', 'الجواب عن كل اقتراح'], v2s: ['Dans ces procédures, ne pas répondre à temps vaut refus définitif de toutes les places.', 'في هذه المساطر، عدم الجواب داخل الأجل يعتبر رفضا نهائيا لكل المقاعد.'],
  v3: ['Faire la seconde démarche', 'القيام بالخطوة الثانية'], v3s: ['Une confirmation de présence ou un dossier papier est demandé après le dépôt en ligne.', 'يُطلب تأكيد الحضور أو ملف ورقي بعد الترشيح عبر الإنترنت.'],
  v4: ['Repérer les épreuves du même jour', 'الانتباه إلى الاختبارات في اليوم نفسه'], v4s: ['En {0}, les épreuves de ces concours tombaient le même jour.', 'في {0}، جرت اختبارات هذه المباريات في اليوم نفسه.'],
  // fiche
  retour: ['Retour au calendrier', 'الرجوع إلى اليومية'], fDates: ['Dates de {0}', 'تواريخ {0}'], fDates0: ['Dates connues', 'التواريخ المعروفة'], fCond: ["Conditions d'accès", 'شروط الولوج'], fSel: ['Sélection', 'الانتقاء'], fPrat: ['Places, durée et coût', 'المقاعد والمدة والتكلفة'], fReg: ['Règles à connaître', 'قواعد يجب معرفتها'], fRef: ['Références', 'المراجع'], fSuite: ['En cas de réponse négative', 'في حالة جواب سلبي'], fSuiteS: ['Candidatures encore ouvertes après le {0}, pour le même profil.', 'ترشيحات بقيت مفتوحة بعد {0}، حسب الوضعية نفسها.'], fPas: ['Autres voies d\'entrée', 'مسالك أخرى للولوج'], fSpec: ['Spécialités', 'التخصصات'], fNiv: ['Niveau exigé', 'المستوى المطلوب'],
  ouPour: ['Villes, pour {0}', 'المدن، بالنسبة إلى {0}'], admis: ['Série {0} : admise', 'شعبة {0}: مقبولة'], nonAdmis: ['Série {0} : non admise', 'شعبة {0}: غير مقبولة'], page: ['p. {0}', 'ص {0}'], copie: ['Copie lue (site privé)', 'النسخة المقروءة (موقع خاص)'], du: ['du {0} au {1}', 'من {0} إلى {1}'], sepDate: ['{0} → {1}', '{0} ← {1}'], pasDate: ['non donnée', 'غير مذكور'], illus: ['Outil du métier : {0}', 'من أدوات المهنة: {0}'], verif: ['À vérifier sur', 'للتحقق'],
  passL: ['{0}, avec : {1}', '{0}، بواسطة: {1}'], passP: ['{0} places en 2026', '{0} مقعد في 2026'], passO: ['dont {0} à Oujda', 'منها {0} بوجدة'],
  // comparer
  compT: ['Comparer les formations', 'مقارنة التكوينات'], compV: ['Le tableau se remplit avec les formations ajoutées au dossier depuis le calendrier.', 'يُملأ هذا الجدول بالتكوينات المضافة إلى الملف من اليومية.'], compS: ['« non donnée » signifie que la source lue ne contient pas l\'information.', '« غير مذكور » تعني أن المصدر المقروء لا يتضمن المعلومة.'], oter: ['Retirer', 'إزالة'], voirCal: ['Ouvrir le calendrier', 'فتح اليومية'], critere: ['Critère', 'المعيار'],
  // dossier
  dosT: ['Mon dossier pour {0}', 'ملفي لسنة {0}'], dosV: ['Le dossier est vide. Ajouter une ou plusieurs formations depuis le calendrier : il en sortira un plan daté, à imprimer ou à envoyer.', 'الملف فارغ. بعد إضافة تكوين أو أكثر من اليومية، يظهر هنا مخطط بالتواريخ للطباعة أو الإرسال.'],
  proch: ['Prochaine action', 'الخطوة القادمة'], auj: ["Dès aujourd'hui", 'ابتداء من اليوم'], quand: ['Vers le {0}', 'حوالي {0}'], quoi: ['Ouvrir {0} et chercher la note de {1} pour : {2}.', 'فتح {0} والبحث عن مذكرة {1} الخاصة بـ: {2}.'], quoi0: ["Chercher l'adresse officielle et la note de {0} pour : {1}.", 'البحث عن الموقع الرسمي وعن مذكرة {0} الخاصة بـ: {1}.'],
  p1: ["En 2026, le dépôt allait du {0} au {1}. La date de {2} n'est pas connue ici.", 'في 2026، امتد الترشيح من {0} إلى {1}. تاريخ {2} غير معروف هنا.'], p2: ["En 2026, le dépôt fermait le {0}. La recherche commence trois semaines plus tôt. La date de {1} n'est pas connue ici.", 'في 2026، أُغلق الترشيح يوم {0}. يبدأ البحث قبل ذلك بثلاثة أسابيع. تاريخ {1} غير معروف هنا.'],
  rappel: ['Ajouter les rappels à mon agenda', 'إضافة التذكيرات إلى يوميتي'], rappelN: ['{0}. Chaque rappel dit « vérifier », jamais « dernier jour ».', '{0}. كل تذكير يقول « تحقق » ولا يقول أبدا « آخر يوم ».'],
  aSurv: ['Points à surveiller', 'نقط تستدعي الانتباه'], conflit: ['Le {0} : épreuves le même jour pour {1}. Vérifier les convocations avant de choisir.', 'يوم {0}: اختبارات في اليوم نفسه بالنسبة إلى {1}. يجب التحقق من الاستدعاءات قبل الاختيار.'], conf: ['{0} : confirmer sa présence avant le {1}, sinon la candidature est perdue.', '{0}: يجب تأكيد الحضور قبل {1}، وإلا يضيع الترشيح.'], papier: ['{0} : dossier papier demandé en plus, avant le {1}.', '{0}: يلزم أيضا ملف ورقي قبل {1}.'], silence: ['{0} : ne pas répondre à une proposition vaut refus définitif.', '{0}: عدم الجواب عن اقتراح يعتبر رفضا نهائيا.'], premD: ['{0} : mention exigée à la première session.', '{0}: تُشترط الميزة في الدورة العادية.'],
  poids: ["Poids des examens dans la présélection", 'وزن الامتحانات في الانتقاء الأولي'], nat: ['Examen national', 'الامتحان الوطني'], reg: ['Régional', 'الجهوي'], poidsS: ['Règle de 2026 pour {0}.', 'قاعدة 2026 بالنسبة إلى {0}.'],
  planT: ['Plan de candidature', 'مخطط الترشيح'], planS: ["La colonne {0} reste vide : elle se complète à la main, quand la note de l'année paraît.", 'خانة {0} فارغة: تُملأ باليد عند صدور مذكرة السنة.'], cF: ['Formation', 'التكوين'], cOu: ['Où déposer', 'مكان الترشيح'], c26: ['Dépôt en 2026', 'الترشيح في 2026'], c27: ['Dépôt en {0}', 'الترشيح في {0}'], fermait: ['clôture le {0}', 'الإغلاق يوم {0}'], sansDate: ['pas de date', 'بدون تاريخ'], ncP: ['Ces dates de 2026 ne sont pas confirmées.', 'تواريخ 2026 هذه غير مؤكدة.'], adresseN: ['adresse non donnée', 'العنوان غير مذكور'],
  aides: ['Logement et bourse', 'السكن والمنحة'], bourse: ['Bourse Minhaty', 'منحة منحتي'], selonSites: ['30 septembre ou 18 octobre, selon les sites', '30 شتنبر أو 18 أكتوبر، حسب المواقع'],
  logement: ['Chambre universitaire', 'السكن الجامعي'], imprimer: ['Imprimer', 'طباعة'], envoyer: ['Envoyer à ma famille', 'إرسال إلى عائلتي'], copieOk: ['Texte copié. Il reste à le coller dans un message.', 'تم نسخ النص. يكفي لصقه في رسالة.'], copieKo: ["L'envoi n'a pas abouti. L'impression reste possible.", 'تعذر الإرسال. الطباعة ما زالت ممكنة.'],
  // méthode
  metT: ['Méthode et sources', 'المنهجية والمصادر'], m1: ['Objet', 'الموضوع'], m1s: ["Ce site rassemble {0} informations sur {1} formations accessibles après le baccalauréat, à partir d'un guide régional d'orientation et de {2} notes, avis et pages d'écoles.", 'يجمع هذا الموقع {0} معلومة حول {1} تكوينا متاحا بعد البكالوريا، انطلاقا من دليل جهوي للتوجيه ومن {2} مذكرة وإعلانا وصفحة.'],
  m2: ['Règle de preuve', 'قاعدة الإثبات'], m2s: ["Les dates, conditions, villes et places viennent du document le plus récent émis par l'administration ou l'école. Le guide sert à dresser la liste des formations. Quand les deux se contredisent, la note est affichée et l'écart est consigné dans les données du projet. Ce que seul le guide ou un site privé affirme porte la mention « non confirmé ».", 'التواريخ والشروط والمدن والمقاعد مأخوذة من أحدث وثيقة صادرة عن الإدارة أو المؤسسة. الدليل يُستعمل لحصر لائحة التكوينات. عند التعارض تُعرض المذكرة ويُسجل الفرق في معطيات المشروع. كل ما ينفرد به الدليل أو موقع خاص يحمل عبارة « غير مؤكد ».'],
  m3: ['Contrôle', 'المراقبة'], m3s: ["Les informations critiques (dates, âge, séries, moyennes) ont été lues deux fois : à l'œil sur l'image de la page, puis par un programme de reconnaissance de texte. Un autre programme compare chaque valeur affichée au fichier de données.", 'المعلومات الحاسمة (التواريخ، السن، الشعب، المعدلات) قُرئت مرتين: بالعين على صورة الصفحة، ثم ببرنامج للتعرف على النص. ويقارن برنامج آخر كل قيمة معروضة بملف المعطيات.'],
  m4: ['Limites', 'الحدود'], m4l: [["Les notes ont été lues sur des copies publiées par un site privé : la note originale fait foi.", "Aucune note de {0} n'est encore intégrée.", "Les villes d'affectation ne sont renseignées que pour l'Oriental.", "Les dates du baccalauréat viennent de la presse.", "La lecture et la saisie ont été faites avec l'aide d'une intelligence artificielle. La relecture complète par une personne reste à faire.", "Une erreur reste possible. Le site ne remplace ni la note officielle, ni un conseiller d'orientation."], ['قُرئت المذكرات في نسخ منشورة بموقع خاص: المذكرة الأصلية هي المرجع.', 'لم تُدرج بعد أي مذكرة لسنة {0}.', 'مدن التوجيه متوفرة بالنسبة لجهة الشرق فقط.', 'تواريخ البكالوريا مأخوذة عن الصحافة.', 'تمت القراءة وإدخال المعطيات بمساعدة الذكاء الاصطناعي. المراجعة الكاملة من طرف شخص لم تُنجز بعد.', 'الخطأ يبقى ممكنا. لا يعوض الموقع المذكرة الرسمية ولا المستشار في التوجيه.']],
  m5: ['Citer ce travail', 'الإحالة على هذا العمل'], m5s: ['Repères post-bac. Calendrier et conditions des formations accessibles après le baccalauréat au Maroc, données de 2026, version du {0}.', 'معالم ما بعد البكالوريا. تواريخ وشروط التكوينات المتاحة بعد البكالوريا بالمغرب، معطيات 2026، نسخة {0}.'], m6: ['Documents lus', 'الوثائق المقروءة'], num: ['n° {0}', 'رقم {0}'], et: [' et ', ' و'], plus: ['{0} et {1} autres', '{0} و{1} غيرها'], guide: ['guide', 'الدليل'], sitePrive: ['site privé', 'موقع خاص'],
};
const CH = { 'ouverture': ['Ouverture du dépôt', 'فتح الترشيح'], 'clôture': ['Clôture du dépôt', 'إغلاق الترشيح'], 'dossier papier limite': ['Dossier papier, limite', 'آخر أجل للملف الورقي'], 'présélection': ['Présélection', 'الانتقاء الأولي'], 'convocation': ['Convocation', 'الاستدعاء'], 'confirmation début': ['Confirmation, début', 'بداية التأكيد'], 'confirmation fin': ['Confirmation, fin', 'نهاية التأكيد'], 'écrit': ['Épreuve écrite', 'الاختبار الكتابي'], 'oral début': ['Oral, début', 'بداية الشفوي'], 'oral fin': ['Oral, fin', 'نهاية الشفوي'], 'résultats': ['Résultats', 'النتائج'], 'inscription début': ['Inscription, début', 'بداية التسجيل'], 'inscription fin': ['Inscription, fin', 'نهاية التسجيل'], "liste d'attente fin": ["Liste d'attente, fin", 'نهاية لائحة الانتظار'],
  'séries': ['Séries admises', 'الشعب المقبولة'], 'qui peut déposer': ['Qui peut déposer', 'من يمكنه الترشيح'], 'année du bac': ['Année du bac', 'سنة البكالوريا'], 'âge minimum': ['Âge minimum', 'السن الأدنى'], 'âge maximum': ['Âge maximum', 'السن الأقصى'], 'moyenne minimale': ['Moyenne minimale', 'المعدل الأدنى'], 'taille hommes': ['Taille, hommes', 'القامة، الذكور'], 'taille femmes': ['Taille, femmes', 'القامة، الإناث'],
  'sélection': ['Mode de sélection', 'طريقة الانتقاء'], 'note éliminatoire': ['Note éliminatoire', 'النقطة الإقصائية'], 'nombre de choix': ['Nombre de choix', 'عدد الاختيارات'], 'places': ['Places', 'المقاعد'], 'durée': ['Durée', 'المدة'], 'frais de dossier': ['Frais de dossier', 'مصاريف الملف'], 'coût annuel': ['Coût par an', 'التكلفة السنوية'], "villes de l'Oriental": ["Villes, pour l'Oriental", 'المدن بالنسبة لجهة الشرق'], 'adresse de candidature': ['Adresse de dépôt', 'عنوان الترشيح'], 'règle': ['Règle', 'قاعدة'] };
const C_ = Object.keys(CH), DATES = C_.slice(0, 14), COND = C_.slice(14, 22), SEL = C_.slice(22, 25), PRAT = C_.slice(25, 31);
const NAT = { 'Note ministérielle': 'مذكرة وزارية', 'Avis de concours': 'إعلان مباراة', "Texte d'un site privé": 'نص من موقع خاص', 'Guide régional': 'دليل جهوي' };
const NIV = { 'Bac': ['Baccalauréat', 'البكالوريا'], 'Bac ou niveau bac': ['Baccalauréat, ou niveau terminale selon le diplôme', 'البكالوريا، أو مستوى السنة الختامية حسب الدبلوم'], 'Niveau bac': ['Niveau terminale, sans le bac', 'مستوى السنة الختامية، بدون بكالوريا'], 'Sans bac': ['Sans le bac', 'بدون بكالوريا'] };
const MOIS = [['janvier', 'يناير', 'janv.'], ['février', 'فبراير', 'févr.'], ['mars', 'مارس', 'mars'], ['avril', 'أبريل', 'avr.'], ['mai', 'ماي', 'mai'], ['juin', 'يونيو', 'juin'], ['juillet', 'يوليوز', 'juil.'], ['août', 'غشت', 'août'], ['septembre', 'شتنبر', 'sept.'], ['octobre', 'أكتوبر', 'oct.'], ['novembre', 'نونبر', 'nov.'], ['décembre', 'دجنبر', 'déc.']];

/* ---------- état ---------- */
const CLE = 'reperes-post-bac', VIDE = () => ({ l: '', serie: '', prov: '', dom: '', sit: '', r: [], vue: 'graphe' });
let S = VIDE(), Q = '';
try { S = Object.assign(S, JSON.parse(localStorage.getItem(CLE) || '{}')); } catch (e) { /* mémoire refusée : la page marche quand même */ }
if (!S.l) S.l = /^ar/.test(navigator.language || '') ? 'ar' : 'fr';
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { /* idem */ } };
const F = D.F, AN = '2026', PROCH = +AN + 1, TOUTES = Object.keys(F), $ = i => document.getElementById(i);
const [EX, R1, RT, R2] = D.B;

/* ---------- langue ---------- */
const k = () => S.l === 'ar' ? 1 : 0;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const fin = s => k() ? s : s.replace(/« /g, '«\u00a0').replace(/ ([»:;?!%])/g, '\u00a0$1').replace(/(\d) (?=DH|h\b|m\b|\d{3}\b)/g, '$1\u00a0');
const t = (c, ...a) => a.reduce((s, x, i) => s.split('{' + i + '}').join(x), fin(T[c][k()]));
const x = v => { const e = D.X[v]; return fin(e ? e[k()] : v); };
const dp = () => k() ? ': ' : '\u00a0: ', vg = () => k() ? '، ' : ', ';
const lat = s => `<bdi dir="ltr" lang="fr">${esc(s).replace(/\./g, '<wbr>.')}</bdi>`;
const nb = n => String(n).replace(/\B(?=(\d{3})+$)/g, k() ? '' : '\u00a0');
const compte = (n, fr, ar) => k() ? (n === 1 ? ar[0] : n === 2 ? ar[1] : (n % 100 > 2 && n % 100 < 11) ? n + ' ' + ar[2] : n + ' ' + ar[3]) : (n === 0 ? 'aucun' + fr[2] + ' ' + fr[0].split(' ')[1] : n === 1 ? fr[0] : n + ' ' + fr[1]);
const formations = n => k() && !n ? 'لا يوجد تكوين' : compte(n, ['une formation', 'formations', 'e'], ['تكوين واحد', 'تكوينان', 'تكوينات', 'تكوينا']);
const maj = s => s.charAt(0).toUpperCase() + s.slice(1);
const jour = iso => { const [, m, j] = iso.split('-').map(Number); return (k() ? j : j === 1 ? '1er' : j) + (k() ? ' ' : '\u00a0') + MOIS[m - 1][k()]; };
const periode = (a, b) => a === b ? jour(a) : a.slice(0, 7) === b.slice(0, 7) ? (k() ? `من ${+a.slice(8)} إلى ${+b.slice(8)} ` : `${+a.slice(8)}–${+b.slice(8)}\u00a0`) + MOIS[+a.slice(5, 7) - 1][k()] : jour(a) + ' – ' + jour(b);
const jourAn = iso => jour(iso) + ' ' + iso.slice(0, 4);
const nom = i => F[i].n[k()];
const sigle = i => F[i].sigle && !/,/.test(F[i].sigle) && !/^FM[PD]$/.test(F[i].sigle) ? F[i].sigle : '';
const court = i => sigle(i) || nom(i);
const liste = (l, max = 6) => { const c = l.length > max + 1, n = l.slice(0, c ? max : l.length).map(i => esc(court(i))); if (c) return t('plus', n.join(vg()), l.length - max); return n.length < 2 ? n[0] || '' : n.slice(0, -1).join(vg()) + t('et') + n[n.length - 1]; };
const liens = l => `<ul class="liens">${l.map(i => `<li><a href="#f-${i}">${esc(court(i))}</a></li>`).join('')}</ul>`;

/* ---------- données ---------- */
const DATE = /^\d{4}-\d\d-\d\d$/;
const fait = (i, c) => (F[i].f[c] || [])[0];
const vdate = (i, c) => (F[i].f[c] || []).find(v => v[0].startsWith(AN + '-'));
const date = (i, c) => { const v = vdate(i, c); return v ? v[0] : null; };
const sur = i => ['ouverture', 'clôture'].every(c => { const v = vdate(i, c); return !v || v[5] === 'A'; });
const sansBac = i => F[i].niveau !== 'Bac';
const admise = i => !S.serie || S.serie === 'autre' || !F[i].series ? null : F[i].series.includes(S.serie);
const oriental = () => S.prov && S.prov !== 'ailleurs';
const regle = (i, re) => (F[i].f['règle'] || []).find(r => re.test(r[0]));
const premiere = i => regle(i, /première session/), sourceDe = (i, c) => { const v = vdate(i, c); return v ? v[3] + v[0] : i; };
const plat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '').replace(/[أإآ]/g, 'ا');
const cherche = i => !Q.trim() || plat(Q).split(/\s+/).every(m => plat([F[i].sigle, ...F[i].n, x(F[i].ou), ...D.DOM[F[i].dom]].join(' ')).includes(m));
const ouvertes = () => TOUTES.filter(i => admise(i) !== false && (S.sit !== 'sans' || sansBac(i)));
const visibles = () => ouvertes().filter(i => (S.dom === '' || F[i].dom === +S.dom) && cherche(i));
const parCloture = l => l.filter(i => date(i, 'clôture')).sort((a, b) => date(a, 'clôture') < date(b, 'clôture') ? -1 : 1);
const retenues = () => S.r.filter(i => F[i]);
const DATEES = parCloture(TOUTES), AVANT = l => l.filter(i => date(i, 'clôture') < R2[0]);
/* jours d'épreuve : « 25 et 26 juillet » ou « Du 16 au 18 juillet » dans la précision allonge l'épreuve */
const joursEcrit = i => { const v = vdate(i, 'écrit'); if (!v) return []; const m = /(?:et|au) (\d{1,2}) [a-zéû]+$/.exec(v[1]), a = +v[0].slice(8), z = m ? +m[1] : a, o = []; for (let j = a; j <= Math.max(a, z); j++) o.push(v[0].slice(0, 8) + String(j).padStart(2, '0')); return o; };
const memeJour = l => { const g = {}; l.forEach(i => joursEcrit(i).forEach(d => (g[d] = g[d] || []).push(i))); return Object.entries(g).filter(([, s]) => new Set(s.map(i => vdate(i, 'écrit')[3])).size > 1).sort(); };

/* ---------- écriture des valeurs ---------- */
const dessin = (o, cl = '') => `<svg class="dessin ${cl}" viewBox="0 0 96 96" aria-hidden="true">${O[o][0]}</svg>`;
const statut = v => v[5] === 'A' ? '' : ` <em>${t('nonConf')}</em>`;
const ans = n => k() ? compte(+n, ['', ''], ['سنة واحدة', 'سنتان', 'سنوات', 'سنة']) : n + (+n === 1 ? ' an' : ' ans');
const nomsSeries = v => v.split(', ').map(z => { const n = esc(D.S[z] ? D.S[z][k()] : z === 'PRO' ? t('pro') : t('tSerie')); return z === S.serie ? `<b>${n}</b>` : n; }).join(vg());
const seriesCourt = i => { const l = F[i].series; if (!l) return ''; if (l.length === Object.keys(D.S).length) return t('tSerie'); const g = l.filter(c => !c.startsWith('PRO-')), p = l.length - g.length; return nomsSeries(g.join(', ')) + (p ? (g.length ? t('et') : '') + (p < 3 ? nomsSeries(l.filter(c => c.startsWith('PRO-')).join(', ')) : t('serPro', p)) : ''); };
function valeur(c, v) {
  const p = v[1] ? esc(x(v[1])) : '', a = p ? `. ${p}` : '';
  if (DATE.test(v[0])) return `<b>${jourAn(v[0])}</b>` + a;
  if (c === 'séries') return (v[0] ? nomsSeries(v[0]) : '') + (p ? (v[0] ? a : p) : '');
  if (/âge/.test(c)) return `<b>${ans(v[0])}</b>` + a;
  if (c === 'durée') return `<b>${ans(parseInt(v[0]))}</b>`;
  if (/moyenne|éliminatoire/.test(c)) return `<b><bdi dir="ltr">${esc(v[0])}/20</bdi></b>` + a;
  if (/taille/.test(c)) return `<b>${v[0]}\u00a0${k() ? 'م' : 'm'}</b>` + a;
  if (/frais|coût/.test(c)) return `<b>${nb(v[0])}</b> ${p}`;
  if (c === 'adresse de candidature') return `<b>${lat(v[0])}</b>` + a;
  if (c === 'places') return `<b>${nb(v[0])}</b>` + a;
  return (v[0] ? `<b>${esc(x(v[0]))}</b>` : '') + (p ? (v[0] ? a : p) : '');
}
const depot = (o, c) => { const n = s => `<span class="nd">${s}</span>`; return o && c ? t('sepDate', n(jour(o)), n(jour(c))) : c ? t('fermait', n(jour(c))) : t('sansDate'); };

/* ---------- figure : chronogramme ---------- */
const J = iso => Date.UTC(...iso.split('-').map((n, i) => i === 1 ? n - 1 : +n)) / 864e5;
function echelle(l) {
  const d = [EX[0], R2[0], ...l.flatMap(i => ['ouverture', 'clôture', 'écrit', 'résultats'].map(c => date(i, c)).filter(Boolean))].sort();
  const m0 = +d[0].slice(5, 7), m1 = Math.max(m0 + 3, +d[d.length - 1].slice(5, 7)), a = J(`${AN}-${String(m0).padStart(2, '0')}-01`), z = Date.UTC(+AN, m1, 1) / 864e5, p = d => ((J(d) - a) / (z - a) * 100).toFixed(2);
  return { m0, m1, p, w: (d, e) => ((J(e) - J(d) + 1) / (z - a) * 100).toFixed(2), mois: m => p(`${AN}-${String(m).padStart(2, '0')}-01`) };
}
function reperes(E) {
  let h = ''; for (let m = E.m0; m <= E.m1; m++) h += `<i class="mois" style="inset-inline-start:${E.mois(m)}%"></i>`;
  [EX, RT].forEach(b => { h += `<i class="bande" style="inset-inline-start:${E.p(b[0])}%;width:${E.w(b[0], b[1])}%"></i>`; });
  [R1, R2].forEach((b, n) => { h += `<i class="trait${n ? ' fort' : ''}" style="inset-inline-start:${E.p(b[0])}%"></i>`; }); return h;
}
function axe(E) {
  let h = ''; for (let m = E.m0; m <= E.m1; m++) h += `<span style="inset-inline-start:${E.mois(m)}%">${k() ? MOIS[m - 1][1] : MOIS[m - 1][2]}</span>`;
  return `<div class="axe" aria-hidden="true"><div>${h}${[EX, R1, RT, R2].map((b, n) => `<b style="inset-inline-start:${E.p(b[0])}%">${n + 1}</b>`).join('')}</div></div>`;
}
function piste(i, E) {
  const o = date(i, 'ouverture'), c = date(i, 'clôture'), e = date(i, 'écrit'), r = date(i, 'résultats'), inc = sur(i) ? '' : ' inc'; let h = '';
  const b = (cl, s, txt) => `<i class="${cl}" style="${s}" data-b="${esc(txt)}"></i>`;
  if (o && c) h += b('dep' + inc, `inset-inline-start:${E.p(o)}%;width:${E.w(o, c)}%`, `${t('lDep')}${dp()}${jour(o)} ${k() ? '←' : '→'} ${jour(c)}`); else if (c) h += b('fin' + inc, `inset-inline-start:${E.p(c)}%`, `${t('colFin')}${dp()}${jour(c)}`);
  if (e) h += b('ecr', `inset-inline-start:${E.p(e)}%`, `${t('lEcr')}${dp()}${jour(e)}`);
  if (r) h += b('res', `inset-inline-start:${E.p(r)}%`, `${t('lRes')}${dp()}${jour(r)}`);
  return h;
}
const coche = i => `<label class="coche"><input type="checkbox" data-r="${i}"${S.r.includes(i) ? ' checked' : ''}><span class="vh">${t('retenir', esc(court(i)))}</span></label>`;
function notes(i) {
  const n = []; if (!sur(i)) n.push(`<em>${t('nonConf')}</em>`);
  if (S.serie && admise(i) === null) n.push(`<em>${t('serieV')}</em>`);
  if (S.sit === 'ratt') { if (premiere(i)) n.push(`<em>${t('prem')}</em>`); else if (fait(i, 'qui peut déposer') && date(i, 'clôture') < R2[0]) n.push(`<strong>${t('avant')}</strong>`); }
  return n.length ? `<span class="notes">${n.join(' · ')}</span>` : '';
}
function figure(l) {
  const E = echelle(l), dit = i => { const o = date(i, 'ouverture'), c = date(i, 'clôture'), e = date(i, 'écrit'), r = date(i, 'résultats'); return [o && t('lDep') + dp() + t('du', jour(o), jour(c)), !o && t('colFin') + dp() + jour(c), e && t('lEcr') + dp() + jour(e), r && t('lRes') + dp() + jour(r)].filter(Boolean).join('. '); };
  if (S.vue === 'table') return `<div class="cadre" tabindex="0" role="region" aria-label="${t('tableau')}"><table class="donnees"><thead><tr><th scope="col">${t('colF')}</th>${['ouverture', 'clôture', 'écrit', 'résultats'].map(c => `<th scope="col">${CH[c][k()]}</th>`).join('')}</tr></thead><tbody>${l.map(i => `<tr><th scope="row"><a href="#f-${i}">${esc(nom(i))}${sigle(i) ? ' ' + lat(sigle(i)) : ''}</a>${notes(i)}</th>${['ouverture', 'clôture', 'écrit', 'résultats'].map(c => `<td>${date(i, c) ? jour(date(i, c)) : `<span class="abs">${t('pasDate')}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  return `${axe(E)}<div class="grille"><div class="fond" aria-hidden="true">${reperes(E)}</div><ol>${l.map(i => `<li>${coche(i)}${dessin(F[i].o)}<a href="#f-${i}"><span class="lib"><b>${esc(court(i))}</b>${sigle(i) ? `<span>${esc(nom(i))}</span>` : ''}${notes(i)}</span><span class="vh">${dit(i)}</span></a><div class="piste" aria-hidden="true">${piste(i, E)}</div><span class="clo" aria-hidden="true">${jour(date(i, 'clôture'))}</span></li>`).join('')}</ol></div>`;
}
const legende = () => `<div class="leg"><ul class="legende">${[['dep', 'lDep'], ['fin', 'lFin'], ['dep inc', 'lInc'], ['ecr', 'lEcr'], ['res', 'lRes']].map(([c, l]) => `<li><i class="${c}"></i>${t(l)}</li>`).join('')}</ul><ol class="cles">${T.rep[k()].map((r, n) => `<li><b>${n + 1}</b> ${r}${vg()}<span class="nd">${periode(...[EX, R1, RT, R2][n])}</span></li>`).join('')}<li class="src">${t('repN')}</li></ol></div>`;

/* ---------- pages ---------- */
const opt = (v, l, a) => `<option value="${v}"${String(a) === String(v) ? ' selected' : ''}>${esc(l)}</option>`;
const champ = (c, l, o) => `<label class="champ"><span>${t(l)}</span><select data-f="${c}">${o}</select></label>`;
function filtres() {
  const s = Object.entries(D.S), g = s.filter(([, v]) => v[2] !== 'Bac professionnel'), p = s.filter(([, v]) => v[2] === 'Bac professionnel'), o = l => l.map(([c, v]) => opt(c, v[k()], S.serie)).join('');
  return `<form class="filtres" role="search" aria-label="${t('fil')}">${champ('serie', 'fSerie', opt('', t('tSerie'), S.serie) + `<optgroup label="${t('general')}">${o(g)}</optgroup><optgroup label="${t('pro')}">${o(p)}</optgroup>` + opt('autre', t('autreBac'), S.serie))}
  ${champ('prov', 'fProv', opt('', t('tProv'), S.prov) + `<optgroup label="${t('oriental')}">${D.PR.map(v => opt(v[0], v[1 + k()], S.prov)).join('')}</optgroup>` + opt('ailleurs', t('ailleurs'), S.prov))}
  ${champ('dom', 'fDom', opt('', t('tDom'), S.dom) + D.DOM.map((d, n) => opt(n, d[k()], S.dom)).join(''))}${champ('sit', 'fSit', ['', 'ratt', 'sans'].map(v => opt(v, t(v ? 's_' + v : 's_'), S.sit)).join(''))}
  <label class="champ large"><span>${t('fCher')}</span><input type="search" data-q value="${esc(Q)}" autocomplete="off" enterkeyhint="search"></label></form>`;
}
function resultat() {
  const V = visibles(), l = parCloture(V), sd = V.filter(i => !date(i, 'clôture')), a = AVANT(l).length;
  return `<p class="lecture" id="lecture" role="status">${!V.length ? t('vide') : maj(t(S.serie || S.prov || S.dom !== '' || S.sit || Q ? 'lecture' : 'lecture0', formations(V.length), l.length)) + ' ' + (S.sit === 'sans' ? '' : a > 1 ? t('lecture2', a) : t(a ? 'lecture2u' : 'lecture20'))}${S.prov === 'ailleurs' ? ' ' + t('zone') : ''}</p>${!V.length ? `<button type="button" class="b" data-a="raz">${t('raz')}</button>` : ''}
  ${l.length ? `<figure><figcaption><h2>${t('fig', AN)}</h2><div class="bascule" role="group" aria-label="${t('vue')}">${['graphe', 'table'].map(v => `<button type="button" data-a="vue" data-v="${v}" aria-pressed="${S.vue === v}">${t(v === 'graphe' ? 'graphe' : 'tableau')}</button>`).join('')}</div></figcaption>${S.vue === 'graphe' ? legende() : ''}${figure(l)}</figure>` : ''}
  ${sd.length ? `<section class="sansdate"><h2>${t('sdT', AN)} (${sd.length})</h2><p>${t('sdS', AN)}</p><ul>${sd.map(i => { const c = (F[i].f['clôture'] || []).find(v => DATE.test(v[0])); return `<li>${coche(i)}${dessin(F[i].o)}<a href="#f-${i}"><b>${esc(court(i))}</b>${sigle(i) ? ` <span>${esc(nom(i))}</span>` : ''}<small>${c ? t('dernier', jourAn(c[0])) : t('aucune')}</small></a></li>`; }).join('')}</ul></section>` : ''}`;
}
function vigilance() {
  const q = TOUTES.filter(i => fait(i, 'qui peut déposer')), s = TOUTES.filter(i => regle(i, /vaut refus/)), d = TOUTES.filter(i => date(i, 'confirmation fin') || date(i, 'dossier papier limite')), m = memeJour(TOUTES);
  return `<section class="vigilance"><h2>${t('vigT', AN)}</h2><div><article><h3>${t('v1')}</h3><p>${t('v1s')}</p>${liens(q)}</article><article><h3>${t('v2')}</h3><p>${t('v2s')}</p>${liens(s)}</article><article><h3>${t('v3')}</h3><p>${t('v3s')}</p>${liens(d)}</article><article><h3>${t('v4')}</h3><p>${t('v4s', AN)}</p><ul class="jours">${m.map(([j, l]) => `<li><b>${jour(j)}</b> ${liste(l)}</li>`).join('')}</ul></article></div></section>`;
}
const accueil = () => `<div class="ouverture"><h1>${t('titre', AVANT(DATEES).length, k() ? DATEES.length + ' تكوينا' : DATEES.length)}</h1><p>${t('chapo', PROCH)}</p></div>${filtres()}<div id="resultat">${resultat()}</div>${vigilance()}`;

/* références numérotées d'une page */
function References() {
  const l = []; const n = s => { let p = l.indexOf(s); if (p < 0) p = l.push(s) - 1; return p + 1; };
  return { n, ref: v => `<span class="ref"><a href="#ref-${n(v[3])}" data-ref="${n(v[3])}">[${n(v[3])}]</a>${v[4] ? ' ' + t('page', v[4]) : ''}</span>`, html: () => `<ol class="biblio">${l.map((s, p) => `<li id="ref-${p + 1}" tabindex="-1">${biblio(s)}</li>`).join('')}</ol>` };
}
function biblio(s) {
  const d = D.src[s]; if (!d) return esc(s);
  const de = TOUTES.filter(i => Object.values(F[i].f).some(l => l.some(v => v[3] === s)));
  const ti = k() ? NAT[d[3]] + (de.length && de.length < 9 ? dp() + liste(de) : '') : esc(d[0]);
  return `<b>${ti}</b>. ${esc(d[4 + k()])}${d[6] ? vg() + t('num', `<bdi dir="ltr">${esc(d[6])}</bdi>`) : ''}${vg()}${d[7] ? jourAn(d[7]) : d[2]}.${/^http/.test(d[1]) ? ` <a href="${esc(d[1])}" target="_blank" rel="noopener noreferrer">${t('copie')}</a>` : ''}`;
}
function rangs(i, C, R) {
  return C.flatMap(c => ((F[i] || D.aide[i]).f[c] || []).map(v => [c, v])).filter(([c, v]) => v[0] || v[1]).map(([c, v]) => `<div><dt>${CH[c][k()]}</dt><dd>${valeur(c, v)}${statut(v)} ${R.ref(v)}</dd></div>`).join('');
}
const partie = (h, c, id) => c ? `<section><h2>${h}</h2>${c}</section>` : '';
function fiche(i) {
  const R = References(), f = F[i], o = O[f.o], dats = DATES.flatMap(c => (f.f[c] || []).map(v => [c, v])).filter(([, v]) => DATE.test(v[0])).sort((a, b) => a[1][0] < b[1][0] ? -1 : a[1][0] > b[1][0] ? 1 : DATES.indexOf(a[0]) - DATES.indexOf(b[0]));
  const an = dats.length && dats.every(([, v]) => v[0].startsWith(AN)), autres = DATES.flatMap(c => (f.f[c] || []).map(v => [c, v])).filter(([, v]) => !DATE.test(v[0]) && (v[0] || v[1]));
  const c = date(i, 'clôture'), r = date(i, 'résultats') || c, E = c && echelle([i]);
  const ap = r ? parCloture(ouvertes()).filter(z => date(z, 'clôture') > r && z !== i) : [], pas = D.P.filter(p => p[0] === i), a = admise(i), ad = fait(i, 'adresse de candidature');
  const sp = i === 'ispits' ? D.I.filter(s => (!S.serie || S.serie === 'autre' || s[1].includes(S.serie)) && s[2] !== 'Non proposée') : [];
  const ville = fait(i, "villes de l'Oriental");
  const dl = h => h && `<dl>${h}</dl>`, regles = (f.f['règle'] || []);
  const corps = `${partie(an ? t('fDates', AN) : t('fDates0'), (c ? `<div class="mini" aria-hidden="true">${axe(E)}<div class="grille"><div class="fond">${reperes(E)}</div><div class="piste">${piste(i, E)}</div></div><p class="src">${T.rep[k()].map((z, n) => `<b>${n + 1}</b> ${z}`).join(' · ')}</p></div>` : '') + dl(dats.map(([c, v]) => `<div class="${c === 'clôture' ? 'cle' : ''}"><dt>${CH[c][k()]}</dt><dd>${valeur(c, v)}${statut(v)} ${R.ref(v)}</dd></div>`).join('') + autres.map(([c, v]) => `<div><dt>${CH[c][k()]}</dt><dd>${valeur(c, v)}${statut(v)} ${R.ref(v)}</dd></div>`).join('')))}
  ${partie(t('fCond'), `<dl><div><dt>${t('fNiv')}</dt><dd><b>${NIV[f.niveau][k()]}</b></dd></div>${rangs(i, COND, R)}</dl>`)}${partie(t('fSel'), dl(rangs(i, SEL, R)))}
  ${partie(t('fReg'), regles.length && `<ul class="regles">${regles.map(v => `<li>${esc(x(v[0]))}${v[1] ? '. ' + esc(x(v[1])) : ''}${statut(v)} ${R.ref(v)}</li>`).join('')}</ul>`)}
  ${partie(t('fPrat'), dl(rangs(i, PRAT, R)))}
  ${partie(t('fSpec'), sp.length && `<table class="donnees"><tbody>${sp.map(s => `<tr><th scope="row">${esc(s[0][k()])}</th>${oriental() || !S.prov ? `<td>${esc(x(s[2]))} <span class="ref">${t('page', s[3])}</span></td>` : ''}</tr>`).join('')}</tbody></table>`)}
  ${partie(t('fPas'), pas.length && `<ul class="regles">${pas.map(p => `<li>${t('passL', `<b>${esc(x(p[1]))}</b>`, esc(x(p[2])))}. ${p[3] ? t('passP', nb(p[3])) + (p[4] ? vg() + t('passO', p[4]) : '') + '. ' : ''}<span class="ref"><a href="#ref-${R.n(p[6])}" data-ref="${R.n(p[6])}">[${R.n(p[6])}]</a> ${t('page', p[5])}</span></li>`).join('')}</ul>`)}
  ${partie(t('fSuite'), ap.length && `<p>${t('fSuiteS', jour(r))}</p><ul class="suite">${ap.map(z => `<li><a href="#f-${z}">${esc(court(z))}</a> <span>${t('jusque', jour(date(z, 'clôture')))}${sur(z) ? '' : ` <em>${t('nonConf')}</em>`}</span></li>`).join('')}</ul>`)}`;
  return `<article class="fiche"><a class="retour" href="#">${t('retour')}</a><header><div><p class="dom">${esc(D.DOM[f.dom][k()])}</p><h1>${esc(nom(i))}${f.sigle ? ` <span class="sigle">${lat(f.sigle)}</span>` : ''}</h1><p class="ou">${esc(x(oriental() && ville ? ville[0] : f.ou))}</p>
  ${S.serie && S.serie !== 'autre' ? `<p class="adm ${a === false ? 'non' : a ? 'oui' : ''}">${a === null ? t('serieV') : t(a ? 'admis' : 'nonAdmis', esc(D.S[S.serie][k()]))}</p>` : ''}<p class="act"><button type="button" class="b plein" data-a="dossier" data-i="${i}" aria-pressed="${S.r.includes(i)}">${t(S.r.includes(i) ? 'ajoute' : 'ajout')}</button>${ad ? `<span>${t('verif')} ${lat(ad[0])}</span>` : ''}</p></div>
  <figure class="planche">${dessin(f.o)}<figcaption>${t('illus', esc(k() ? o[2] : o[1].toLowerCase()))}</figcaption></figure></header><div class="corps">${corps}</div><section class="refs"><h2>${t('fRef')}</h2>${R.html()}</section></article>`;
}
function comparer() {
  const l = retenues(); if (!l.length) return `<h1>${t('compT')}</h1><p class="chapo">${t('compV')}</p><p><a class="b plein" href="#">${t('voirCal')}</a></p>`;
  const R = References(), L = ['ouverture', 'clôture', 'écrit', 'résultats', 'séries', 'qui peut déposer', 'âge maximum', 'âge minimum', 'moyenne minimale', 'taille hommes', 'taille femmes', 'sélection', 'note éliminatoire', 'places', 'durée', 'frais de dossier', 'coût annuel', ...(oriental() || !S.prov ? ["villes de l'Oriental"] : []), 'adresse de candidature'].filter(c => l.some(i => (F[i].f[c] || []).some(v => v[0] || v[1])));
  return `<h1>${t('compT')}</h1><p class="chapo">${t('compS')}</p><div class="cadre" tabindex="0" role="region" aria-label="${t('compT')}"><table class="donnees comp"><thead><tr><th scope="col"><span class="vh">${t('critere')}</span></th>${l.map(i => `<th scope="col">${dessin(F[i].o)}<a href="#f-${i}">${esc(nom(i))}${sigle(i) ? ' ' + lat(sigle(i)) : ''}</a><button type="button" class="lien" data-a="oter" data-i="${i}">${t('oter')}<span class="vh"> ${esc(court(i))}</span></button></th>`).join('')}</tr></thead><tbody>${L.map(c => `<tr><th scope="row">${CH[c][k()]}</th>${l.map(i => { const v = (F[i].f[c] || []).filter(v => v[0] || v[1]); return `<td>${c === 'séries' && F[i].series ? seriesCourt(i) + v.filter(v => !v[0]).map(v => '. ' + valeur(c, v)).join('') + ' ' + R.ref(v[0]) : v.length ? v.map(v => valeur(c, v) + statut(v) + ' ' + R.ref(v)).join('<br>') : `<span class="abs">${t('pasDate')}</span>`}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div><section class="refs"><h2>${t('fRef')}</h2>${R.html()}</section>`;
}

/* ---------- dossier ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const auj = () => iso(new Date()), moins = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() - n); return iso(d); };
function plan() {
  const g = {}; retenues().forEach(i => { const z = date(i, 'clôture') ? sourceDe(i, 'clôture') : i; (g[z] = g[z] || []).push(i); });
  return Object.values(g).map(g => { const i = g[0], o = date(i, 'ouverture'), c = date(i, 'clôture'), a = g.map(i => fait(i, 'adresse de candidature')).find(Boolean), v = o || (c && moins(c, 21)); return { i, ids: g, n: g.length > 1 ? maj(g.map(nom).join(vg())) : nom(i), o, c, a: a && a[0], sur: sur(i), v: v && PROCH + v.slice(4) }; }).sort((a, b) => (a.v || '9') < (b.v || '9') ? -1 : 1);
}
const pourquoi = z => z.o ? t('p1', jour(z.o), jour(z.c), PROCH) : t('p2', jour(z.c), PROCH);
function dossier() {
  const e = plan(); if (!e.length) return `<h1>${t('dosT', PROCH)}</h1><p class="chapo">${t('dosV')}</p><p><a class="b plein" href="#">${t('voirCal')}</a></p>`;
  const a = e.find(z => z.v), m = a ? e.filter(z => z.v === a.v && z.a === a.a) : [], ids = e.flatMap(z => z.ids), pes = ids.filter(i => (F[i].f['sélection'] || []).some(v => /^\(?75 %/.test(v[0]))), al = [];
  memeJour(ids).forEach(([d, l]) => al.push(t('conflit', jour(d), liste(l))));
  ids.forEach(i => { const n = esc(court(i)), cf = date(i, 'confirmation fin'), pa = date(i, 'dossier papier limite'); if (cf) al.push(t('conf', n, jour(cf))); if (pa) al.push(t('papier', n, jour(pa))); if (regle(i, /vaut refus/)) al.push(t('silence', n)); if (premiere(i)) al.push(t('premD', n)); });
  const R = References(), lo = D.aide['logement-universitaire'].f, dt = z => z.c && !z.sur ? ` <em>${t('nonConf')}</em>` : '';
  const ligne = (n, adr, o, c, q = '', i) => `<tr><th scope="row"><span>${n}</span>${i ? ` <button type="button" class="lien ecran" data-a="oterG" data-i="${i}">${t('oter')}</button>` : ''}</th><td>${adr ? lat(adr) : t('adresseN')}</td><td>${depot(o, c)}${q}</td><td class="main"><span class="et">${t('c27', PROCH)}</span></td></tr>`;
  return `<h1>${t('dosT', PROCH)}</h1>${a ? `<section class="action"><h2>${t('proch')}</h2><p class="quand">${a.v < auj() ? t('auj') : t('quand', jourAn(a.v))}</p><div><p class="quoi">${a.a ? t('quoi', lat(a.a), PROCH, liste(m.flatMap(z => z.ids))) : t('quoi0', PROCH, liste(m.flatMap(z => z.ids)))}</p><p>${pourquoi(a)}${a.sur ? '' : ` <em>${t('ncP')}</em>`}</p><p><button type="button" class="b plein" data-a="ics">${t('rappel')}</button></p><p class="src">${maj(t('rappelN', compte(e.filter(z => z.v).length, ['un rappel', 'rappels', ''], ['تذكير واحد', 'تذكيران', 'تذكيرات', 'تذكيرا'])))}</p></div></section>` : ''}
  ${al.length ? `<section class="alertes"><h2>${t('aSurv')}</h2><ul>${al.map(s => `<li>${s}</li>`).join('')}</ul></section>` : ''}
  <section class="plan"><h2>${t('planT')}</h2><p class="ecran">${t('planS', PROCH)}</p><table class="donnees"><thead><tr><th scope="col">${t('cF')}</th><th scope="col">${t('cOu')}</th><th scope="col">${t('c26')}</th><th scope="col">${t('c27', PROCH)}</th></tr></thead><tbody>${e.map(z => ligne(esc(z.n), z.a, z.o, z.c, dt(z) + (z.c ? ' ' + R.ref(vdate(z.i, 'clôture')) : ''), z.ids.join(','))).join('')}${ligne(t('logement'), lo['adresse de candidature'][0][0], lo['ouverture'][0][0], lo['clôture'][0][0], ' ' + R.ref(lo['clôture'][0]))}<tr><th scope="row"><span>${t('bourse')}</span></th><td>${lat('www.minhaty.ma')}</td><td>${t('selonSites')} <em>${t('nonConf')}</em> ${R.ref(D.aide.minhaty.f['clôture'][0])}</td><td class="main"><span class="et">${t('c27', PROCH)}</span></td></tr></tbody></table><p class="impr">${t('pied')}</p><p class="act ecran"><button type="button" class="b" data-a="imprimer">${t('imprimer')}</button><button type="button" class="b" data-a="partager">${t('envoyer')}</button></p><p id="partage" role="status"></p></section>
  ${pes.length ? `<section class="poids ecran"><h2>${t('poids')}</h2><div class="barre"><span>${t('nat')} <b>75${k() ? '' : '\u00a0'}%</b></span><span>${t('reg')} <b>25${k() ? '' : '\u00a0'}%</b></span></div><p>${t('poidsS', liste(pes))}</p></section>` : ''}
  <section class="aides ecran"><h2>${t('aides')}</h2><div><div><h3>${t('logement')}</h3><dl>${rangs('logement-universitaire', C_, R)}</dl></div><div><h3>${t('bourse')}</h3><dl>${rangs('minhaty', C_, R)}</dl></div></div></section><section class="refs"><h2>${t('fRef')}</h2>${R.html()}</section>`;
}
function ics() {
  const e = plan(), p = s => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n'), n = auj().replace(/-/g, '') + 'T080000Z';
  const plier = l => { const o = []; let c = '', b = 0; for (const h of l) { const n = new TextEncoder().encode(h).length; if (b + n > 73) { o.push(c); c = ' '; b = 1; } c += h; b += n; } o.push(c); return o.join('\r\n'); };
  const ev = e.filter(z => z.v).map(z => { const j = z.v < auj() ? auj() : z.v; return ['BEGIN:VEVENT', 'UID:' + z.i + '-' + PROCH + '@reperes-post-bac', 'DTSTAMP:' + n, 'DTSTART;VALUE=DATE:' + j.replace(/-/g, ''), 'DTEND;VALUE=DATE:' + moins(j, -1).replace(/-/g, ''), 'SUMMARY:' + p((k() ? 'التحقق من مذكرة ' + PROCH + ': ' : 'Vérifier la note ' + PROCH + ' : ') + z.n), 'DESCRIPTION:' + p((z.a || '') + '\n' + pourquoi(z) + (z.sur ? '' : ' ' + t('ncP'))), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + p(z.n), 'TRIGGER:PT9H', 'END:VALARM', 'END:VEVENT'].map(plier).join('\r\n'); });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//reperes-post-bac//FR', 'CALSCALE:GREGORIAN', ...ev, 'END:VCALENDAR', ''].join('\r\n');
}
const message = () => t('dosT', PROCH) + '\n' + plan().map(z => `• ${z.n}\n  ${z.a || t('adresseN')}\n  ${t('c26')}${dp()}${depot(z.o, z.c).replace(/<[^>]+>/g, '')}${z.c && !z.sur ? ' (' + t('nonConf') + ')' : ''}`).join('\n') + '\n\n' + t('pied');

function methode() {
  const s = Object.keys(D.src).sort((a, b) => D.src[b][2] - D.src[a][2]), n = s.length;
  return `<div class="texte"><h1>${t('metT')}</h1>${[['m1', t('m1s', nb(D.nf), TOUTES.length, n - 1)], ['m2', t('m2s')], ['m3', t('m3s')]].map(([h, p]) => `<h2>${t(h)}</h2><p>${p}</p>`).join('')}<h2>${t('m4')}</h2><ul class="regles">${T.m4l[k()].map(l => `<li>${fin(l).replace('{0}', PROCH)}</li>`).join('')}</ul><h2>${t('m5')}</h2><p class="citer">${t('m5s', jourAn(D.jour))}</p></div><section class="refs"><h2>${t('m6')} (${n})</h2><ol class="biblio">${s.map(z => `<li>${biblio(z)}</li>`).join('')}</ol></section>`;
}

/* ---------- affichage ---------- */
let lieu = null, posCal = 0;
const PAGES = { '': accueil, comparer, dossier, methode };
function entete(h) {
  const n = retenues().length, a = (u, l, q) => `<a href="#${u}"${h === u || (u === '' && h.startsWith('f-')) ? ' aria-current="page"' : ''}>${t(l)}${q && n ? `<span class="nb" aria-label="${t('retenues', formations(n))}">${n}</span>` : ''}</a>`;
  $('tete').innerHTML = `<div><a class="nom" href="#">${t('nom')}<small>${t('nonOff')}</small></a><button type="button" class="langue" data-a="langue" lang="${k() ? 'fr' : 'ar'}">${T.autre[k()]}</button><nav aria-label="${t('menu')}">${a('', 'nCal')}${a('comparer', 'nComp')}${a('dossier', 'nDos', 1)}${a('methode', 'nMet')}</nav></div>`;
}
function voir(focus) {
  let h = decodeURIComponent(location.hash.slice(1)); if (h.startsWith('ref-') || h === 'contenu') return;
  if (!(h in PAGES) && !(h.startsWith('f-') && F[h.slice(2)])) h = '';
  document.documentElement.lang = S.l; document.documentElement.dir = k() ? 'rtl' : 'ltr'; document.querySelector('.saut').textContent = t('saut');
  entete(h); $('contenu').className = 'p-' + (h.startsWith('f-') ? 'fiche' : h || 'accueil'); $('contenu').innerHTML = h.startsWith('f-') ? fiche(h.slice(2)) : PAGES[h]();
  $('pied').innerHTML = `<div><p><b>${t('pied')}</b></p><p>${t('prive')}</p><button type="button" class="lien" data-a="effacer">${t('effacer')}</button></div>`; $('bulle').hidden = true;
  document.title = (h.startsWith('f-') ? nom(h.slice(2)) : h ? $('contenu').querySelector('h1').textContent : T.nom[0] + ' · ' + T.nom[1]);
  if (focus) { scrollTo(0, h === '' && lieu && lieu.startsWith('f-') ? posCal : 0); $('contenu').focus({ preventScroll: true }); }
  lieu = h;
}
const actu = () => { const r = $('resultat'); if (r) r.innerHTML = resultat(); };
const mettre = (i, on) => { S.r = S.r.filter(z => z !== i); if (on) S.r.push(i); garder(); entete(lieu); };
const G = {
  langue: () => { S.l = k() ? 'fr' : 'ar'; garder(); const y = scrollY; voir(); scrollTo(0, y); document.querySelector('.langue').focus({ preventScroll: true }); },
  effacer: () => { const l = S.l; S = VIDE(); S.l = l; Q = ''; try { localStorage.removeItem(CLE); } catch (e) { /* rien à effacer */ } if (location.hash.slice(1)) location.hash = ''; else voir(1); },
  raz: () => { S.serie = S.dom = S.sit = ''; Q = ''; garder(); voir(1); },
  vue: b => { S.vue = b.dataset.v; garder(); actu(); document.querySelector(`[data-v=${S.vue}]`).focus({ preventScroll: true }); },
  dossier: b => { const i = b.dataset.i, on = !S.r.includes(i); mettre(i, on); b.setAttribute('aria-pressed', on); b.textContent = t(on ? 'ajoute' : 'ajout'); },
  oter: b => { mettre(b.dataset.i, false); voir(); $('contenu').focus({ preventScroll: true }); },
  oterG: b => { b.dataset.i.split(',').forEach(i => mettre(i, false)); voir(); $('contenu').focus({ preventScroll: true }); },
  imprimer: () => print(),
  ics: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics()], { type: 'text/calendar' })); a.download = 'candidatures-' + PROCH + '.ics'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); },
  partager: async () => { const m = message(); try { if (navigator.share) return await navigator.share({ text: m }); await navigator.clipboard.writeText(m); $('partage').textContent = t('copieOk'); } catch (e) { if (e.name !== 'AbortError') $('partage').textContent = t('copieKo'); } },
};
document.addEventListener('click', e => {
  const r = e.target.closest('[data-ref],.saut'); if (r) { e.preventDefault(); const c = r.dataset.ref ? $('ref-' + r.dataset.ref) : $('contenu'); c.scrollIntoView({ block: 'center' }); c.focus({ preventScroll: true }); return; }
  const b = e.target.closest('[data-a]'); if (b) return G[b.dataset.a](b);
  if (e.target.closest('a[href^="#f-"]') && lieu === '') posCal = scrollY;
});
document.addEventListener('change', e => { const c = e.target; if (c.dataset.f) { S[c.dataset.f] = c.value; garder(); actu(); } else if (c.dataset.r) mettre(c.dataset.r, c.checked); });
document.addEventListener('input', e => { if ('q' in e.target.dataset) { Q = e.target.value; actu(); } });
document.addEventListener('submit', e => e.preventDefault());
document.addEventListener('pointerover', e => { const m = e.target.closest && e.target.closest('[data-b]'), b = $('bulle'); if (!m || e.pointerType === 'touch') { b.hidden = true; return; } b.textContent = m.dataset.b; b.hidden = false; const r = m.getBoundingClientRect(), w = b.offsetWidth; b.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; b.style.top = r.top - b.offsetHeight - 8 + 'px'; });
addEventListener('scroll', () => { $('bulle').hidden = true; }, { passive: true });
addEventListener('hashchange', () => voir(1));
voir();
