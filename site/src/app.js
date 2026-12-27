'use strict';
/* ---------- textes : [français, arabe] ---------- */
const T = {
  nom: ['Repères post-bac', 'معالم ما بعد البكالوريا'], autre: ['العربية', 'Français'], saut: ['Aller au contenu', 'الانتقال إلى المحتوى'],
  h1: ['Que faire après le bac ? Choisissez un domaine.', 'ماذا بعد البكالوريا؟ اختر مجالا.'], sous: ['Trouvez votre école : lieu, durée, diplôme, conditions, seuils.', 'ابحث عن مدرستك: المكان والمدة والدبلوم والشروط والعتبات.'],
  cher: ['Chercher une école, un métier ou une ville', 'ابحث عن مدرسة أو مهنة أو مدينة'], cherEx: ['Exemple : ENSA, infirmier, Agadir', 'مثال: ENSA، ممرض، أكادير'], monBac: ['Mon bac', 'شعبتي'], tousBacs: ['Toutes les séries', 'كل الشعب'], pros: ['Bac professionnel', 'البكالوريا المهنية'], gens: ['Bac général et technologique', 'البكالوريا العامة والتكنولوجية'],
  nDom: ['Domaines', 'المجالات'], nMet: ['Métiers', 'المهن'], nVil: ['Villes', 'المدن'], nLis: ['Ma liste', 'لائحتي'], navL: ['Navigation', 'التصفح'], hDom: ['Choisir un domaine', 'اختر مجالا'], hMet: ['Découvrir un métier', 'اكتشف مهنة'], hMetS: ['Cliquez sur un métier pour voir les écoles qui y mènent.', 'انقر على مهنة لترى المدارس التي تؤدي إليها.'], tousM: ['Voir les {0} métiers', 'عرض {0} مهنة'], mEc: ['Les écoles pour ce métier', 'مدارس هذه المهنة'], mAu: ['Métiers proches', 'مهن قريبة'], mDom: ['Métiers de ce domaine', 'مهن هذا المجال'], mFi: ['Métiers possibles après', 'مهن ممكنة بعد الدراسة'], lesE: ['Les écoles', 'المدارس'], garder: ['Ajouter à ma liste', 'إضافة إلى لائحتي'], garde: ['Dans ma liste', 'في لائحتي'], lisV: ['Votre liste est vide. Sur une école, cliquez sur « Ajouter à ma liste ».', 'لائحتك فارغة. في صفحة المدرسة، انقر على «إضافة إلى لائحتي».'], lisS: ['Cette liste reste sur votre appareil.', 'تبقى هذه اللائحة في جهازك.'], voir: ['Voir', 'عرض'], credits: ['Photos', 'الصور'], metiers: [['1 métier', 'métiers'], ['مهنة واحدة', 'مهنتان', 'مهن', 'مهنة']], seuilC: ['Seuil {0}', 'العتبة {0}'],
  ecole: ['École', 'المدرسة'], pasEnc: ['Dernière session. Dates de {0} : pas encore connues', 'آخر دورة. تواريخ {0}: غير معروفة بعد'], seuilsN: ['Seuils approximatifs.', 'عتبات تقريبية.'], fSeuil: ['Seuil', 'العتبة'], etAutres: ['et {0} autres', 'و{0} أخرى'], depuis: ['pour votre province : {0}', 'لتلاميذ {0}'], inscr: ['Inscription', 'التسجيل'], cliquez: ['Cliquez sur une école pour voir ses informations.', 'انقر على مدرسة لترى معلوماتها.'], compare: ['Comparer mes écoles', 'مقارنة مدارسي'], retirer: ['Retirer', 'حذف'], photosS: ['Les photos illustrent les domaines. Elles ne montrent pas les écoles.', 'الصور توضح المجالات فقط، ولا تظهر المدارس.'],
  vCarte: ['Voir la carte', 'عرض الخريطة'], vPlus: ['Voir le détail', 'عرض التفاصيل'], vSpe: ['Voir les spécialités', 'عرض التخصصات'], vBac: ['Voir les conditions', 'عرض الشروط'], vSeuils: ['Voir les seuils', 'عرض العتبات'], vCalc: ['Calculer ma moyenne', 'حساب معدلي'], vIns: ['Dates et papiers', 'التواريخ والوثائق'],
  accueil: ['Accueil', 'الرئيسية'], resultats: ['Résultats', 'النتائج'], rien: ['Aucune école trouvée. Essayez un autre mot.', 'لا توجد نتيجة. جرب كلمة أخرى.'],
  parVille: ['Les écoles par ville', 'المدارس حسب المدينة'], villeH: ['Étudier à {0}', 'الدراسة في {0}'], villeS: ['Écoles de ce site présentes dans cette ville. Il peut en exister d’autres.', 'مدارس هذا الموقع الموجودة في هذه المدينة. قد توجد مدارس أخرى.'],
  ok: ['Votre bac est accepté', 'شعبتك مقبولة'], okSp: ['Votre bac est accepté dans certaines spécialités', 'شعبتك مقبولة في بعض التخصصات'], non: ['Votre bac n’est pas cité', 'شعبتك غير مذكورة'], sansB: ['Possible sans le bac', 'ممكن بدون بكالوريا'],
  fCarte: ['Lieu', 'المكان'], fEtudes: ['Les études', 'الدراسة'], fBac: ['Conditions', 'الشروط'], fSeuils: ['Derniers seuils', 'آخر العتبات'], fSpe: ['Spécialités', 'التخصصات'], fSel: ['Sélection', 'الانتقاء'], fIns: ['S’inscrire', 'التسجيل'], fSrc: ['Sources', 'المصادر'],
  ouvrir: ['Ouvrir', 'فتح'], fermer: ['Fermer', 'إغلاق'], suivant: ['Suivant : {0}', 'التالي: {0}'], autres: ['Dans le même domaine', 'في المجال نفسه'], imprimer: ['Imprimer la fiche', 'طباعة البطاقة'],
  places: ['Places en première année, en {0}', 'مقاعد السنة الأولى في {0}'], place: ['{0} places', '{0} مقعد'], adresse: ['Adresse', 'العنوان'], pasVille: ['Le lieu dépend de la spécialité ou de l’affectation.', 'يتغير المكان حسب التخصص أو التعيين.'], variable: ['Lieu variable', 'مكان متغير'],
  duree: ['Durée', 'المدة'], diplome: ['Diplôme', 'الدبلوم'], cout: ['Frais par an', 'المصاريف السنوية'], inconnu: ['Pas trouvé dans nos sources', 'غير موجود في مصادرنا'], aSavoir: ['À savoir', 'للعلم'],
  bacs: ['Bac demandé', 'البكالوريا المطلوبة'], anBac: ['Année du bac', 'سنة البكالوريا'], age: ['Âge', 'السن'], moy: ['Moyenne minimale', 'المعدل الأدنى'], taille: ['Taille minimale', 'القامة الدنيا'], tH: ['garçons {0} m', 'الذكور {0} م'], tF: ['filles {0} m', 'الإناث {0} م'], ageMM: ['de {0} à {1} ans', 'من {0} إلى {1} سنة'], ageM: ['{0} ans au plus', '{0} سنة على الأكثر'], agem: ['{0} ans au moins', '{0} سنة على الأقل'], autresC: ['Autres conditions', 'شروط أخرى'], niveauB: ['Ouvert sans le bac', 'مفتوح بدون بكالوريا'], niveau: ['Niveau bac', 'مستوى البكالوريا'], bacOuN: ['Bac ou niveau bac', 'البكالوريا أو مستواها'], serVoir: ['Selon la spécialité', 'حسب التخصص'],
  seuilsS: ['Seuils approximatifs : ils changent chaque année.', 'عتبات تقريبية: تتغير كل سنة.'], approx: ['approximatif', 'تقريبي'], seuilAn: ['en {0}', 'في {0}'], seuilNon: ['Aucun seuil trouvé', 'لم نجد أي عتبة'], a: ['{0} à {1}', 'من {0} إلى {1}'],
  calcH: ['Ma moyenne de sélection', 'معدل الانتقاء الخاص بي'], nat: ['Examen national', 'الامتحان الوطني'], reg: ['Examen régional', 'الامتحان الجهوي'], calcF: ['75 % national + 25 % régional', '75% للوطني + 25% للجهوي'], calcE: ['Une note est entre 0 et 20.', 'النقطة بين 0 و20.'],
  methode: ['Méthode', 'الطريقة'], calcul: ['Calcul de la note', 'حساب النقطة'], epreuves: ['Épreuves', 'الاختبارات'], elim: ['Note éliminatoire', 'النقطة الإقصائية'], coef: ['Coefficient de chaque bac', 'معامل كل شعبة'], voirAvis: ['Voir l’avis officiel', 'انظر الإعلان الرسمي'], dossier: ['Sur dossier', 'حسب الملف'], concours: ['Concours', 'مباراة'], libre: ['Accès ouvert', 'ولوج مفتوح'],
  site: ['Site d’inscription', 'موقع التسجيل'], siteNon: ['Site non trouvé', 'الموقع غير متوفر'], nouvelle: ['nouvelle fenêtre', 'نافذة جديدة'], dates: ['Les dates', 'التواريخ'], datesS: ['Dernière session connue. Pour {0}, attendez la note officielle.', 'آخر دورة معروفة. بالنسبة إلى {0}، انتظر المذكرة الرسمية.'], datesS2: ['Vérifiez toujours la date sur le site officiel.', 'تحقق دائما من التاريخ في الموقع الرسمي.'], datesNon: ['Dates pas trouvées dans nos sources.', 'لم نجد التواريخ في مصادرنا.'], jusqu: ['Jusqu’au {0}', 'إلى غاية {0}'], frais: ['Frais de dossier', 'مصاريف الملف'], choix: ['Nombre de choix', 'عدد الاختيارات'], papiers: ['Papiers à préparer', 'الوثائق المطلوبة'], apres: ['Après les résultats', 'بعد النتائج'], qui: ['Qui peut s’inscrire', 'من يمكنه التسجيل'],
  dIns: ['Inscription au concours', 'الترشيح'], dPre: ['Liste des présélectionnés', 'لائحة المنتقين'], dConv: ['Convocation', 'الاستدعاء'], dConf: ['Confirmation', 'تأكيد الترشيح'], dEcr: ['Épreuve écrite', 'الاختبار الكتابي'], dOral: ['Oral', 'الاختبار الشفوي'], dRes: ['Résultats', 'النتائج'], dInsD: ['Dépôt du dossier à l’école', 'إيداع الملف بالمدرسة'], dAme: ['Dernier jour pour améliorer son choix', 'آخر أجل لتحسين الاختيار'], dAtt: ['Fin de la liste d’attente', 'نهاية لائحة الانتظار'], dPap: ['Dernier jour du dossier papier', 'آخر أجل للملف الورقي'], dOuv: ['Ouverture des inscriptions', 'انطلاق التسجيل'], dClo: ['Dernier jour pour s’inscrire', 'آخر أجل للتسجيل'],
  nTous: ['Toutes les écoles', 'كل المدارس'], tousS: ['{0} écoles sur ce site. Cliquez sur une école pour voir ses détails.', '{0} مدرسة في هذا الموقع. اضغط على مدرسة لترى تفاصيلها.'], cherL: ['Chercher dans la liste', 'ابحث في اللائحة'],
  c3: ['Faites glisser la carte pour la tourner.', 'اسحب الخريطة لتدويرها.'], c3h: ['Plus l’épingle est haute, plus la ville a d’écoles.', 'كلما كان الدبوس أعلى، كان عدد المدارس في المدينة أكبر.'],
  nDat: ['Dates', 'التواريخ'], datesT: ['Quand s’inscrire ?', 'متى أسجل؟'], datesV: ['Voir toutes les dates d’inscription', 'عرض كل تواريخ التسجيل'], sansD: ['Dates pas trouvées dans nos sources', 'تواريخ لم نجدها في مصادرنا'],
  atS: ['Choisissez un domaine : la carte garde seulement les villes qui ont ces écoles.', 'اختر مجالا: تحتفظ الخريطة فقط بالمدن التي توجد فيها مدارسه.'], tousDo: ['Tous les domaines', 'كل المجالات'], retV: ['Toutes les villes', 'كل المدن'], heroP: ['Les écoles, les conditions, les dates.', 'المدارس والشروط والتواريخ.'],
  nonOff: ['Après le bac au Maroc. Site non officiel.', 'ما بعد البكالوريا في المغرب. موقع غير رسمي.'], menu: ['Menu', 'القائمة'], h1c: ['Que faire après le bac ?', 'ماذا بعد البكالوريا؟'], choixD: ['Choisissez un domaine', 'اختر مجالا'], voirEc: ['Voir les écoles', 'عرض المدارس'],
  vuePrec: ['Image précédente', 'الصورة السابقة'], vueSuiv: ['Image suivante', 'الصورة التالية'], alerte: ['Dernière session : ces inscriptions ont fermé avant les résultats du bac', 'آخر دورة: أغلق التسجيل هنا قبل نتائج البكالوريا'],
  cEc: ['écoles', 'مدرسة'], cMe: ['métiers', 'مهنة'], cVi: ['villes', 'مدينة'], cPr: ['établissements privés', 'مؤسسة خاصة'], liens: ['Liens utiles', 'روابط مفيدة'], info: ['Informations', 'معلومات'],
  parc: ['Votre parcours, du bac au métier', 'مسارك من البكالوريا إلى المهنة'], e1: ['Votre bac', 'شعبتك'], e2: ['L’inscription', 'الترشيح'], e3: ['La sélection', 'الانتقاء'], e4: ['Les études', 'الدراسة'], e5: ['Le diplôme et le métier', 'الدبلوم والمهنة'], ouE: ['Où étudier', 'أين تدرس'],
  monBacQ: ['Votre bac est-il accepté ?', 'هل شعبتك مقبولة؟'], choisir: ['Choisissez votre série', 'اختر شعبتك'], vSer: ['Voir toutes les séries', 'عرض كل الشعب'], ecritLe: ['Écrit : {0}', 'الكتابي: {0}'], oralLe: ['Oral : {0}', 'الشفوي: {0}'], apI: ['après un cycle ingénieur', 'بعد سلك المهندسين'], plusD: ['Plusieurs dates', 'عدة تواريخ'], dateNC: ['Date pas trouvée', 'التاريخ غير متوفر'], vSel: ['Voir le détail de la sélection', 'عرض تفاصيل الانتقاء'],
  periode: ['Période', 'الفترة'], datesP: ['Voir toutes les dates et les papiers', 'عرض كل التواريخ والوثائق'], hSeu: ['Seuils des écoles', 'عتبات الانتقاء'], vSeuT: ['Voir les seuils de toutes les écoles', 'عرض عتبات كل المدارس'],
  nc: ['à confirmer', 'يجب التأكد'], ncT: ['À confirmer auprès de l’école.', 'يجب التأكد لدى المدرسة.'], avisDe: ['avis de {0}', 'إعلان {0}'],
  speAnc: ['Liste de {0} : à vérifier auprès de l’école.', 'لائحة سنة {0}: يجب التأكد لدى المدرسة.'], speEcole: ['Chaque école publie sa liste sur son site.', 'تنشر كل مدرسة لائحتها في موقعها.'], estSpe: ['Différentes selon la ville', 'تختلف حسب المدينة'], inc: ['Liste incomplète.', 'اللائحة غير كاملة.'],
  m0: ['Pour le concours', 'للترشيح'], m1: ['Le jour de l’épreuve', 'يوم الاختبار'], m2: ['Pour l’inscription, si admis', 'للتسجيل عند النجاح'],
  lycee: ['Lycée', 'الثانوية'], ville: ['Ville', 'المدينة'], ts: ['Avec le bac : technicien spécialisé', 'بالبكالوريا: تقني متخصص'], tech: ['Sans le bac : technicien', 'بدون بكالوريا: تقني'], internat: ['internat', 'داخلية'],
  srcS: ['Vérifiez toujours sur le site officiel avant de vous inscrire.', 'تحقق دائما من الموقع الرسمي قبل التسجيل.'], srcA: ['Document officiel', 'وثيقة رسمية'], srcI: ['Source non officielle, à confirmer', 'مصدر غير رسمي، يجب التأكد'], num: ['n° {0}', 'رقم {0}'], page: ['page {0}', 'الصفحة {0}'], copie: ['Lire la copie', 'قراءة النسخة'],
  dPrive: ['Écoles privées', 'المدارس الخاصة'], dAide: ['Bourse et logement', 'المنحة والسكن'], prC: ['Autorisée ne veut pas dire reconnue. Seule une école reconnue par l’État donne un diplôme équivalent à un diplôme national.', 'مرخص لها لا يعني معترفا بها. المدرسة المعترف بها من طرف الدولة هي وحدها التي تمنح شهادة معادلة للشهادة الوطنية.'], prR: ['Reconnues par l’État', 'معترف بها من طرف الدولة'], prU: ['Universités privées', 'الجامعات الخاصة'], prE: ['Écoles autorisées', 'مدارس مرخص لها'], prS: ['Liste à confirmer auprès du ministère.', 'لائحة يجب التأكد منها لدى الوزارة.'], prJ: ['reconnue jusqu’en {0}', 'معترف بها إلى {0}'], prD: ['autorisée en {0}', 'مرخص لها سنة {0}'], prV: ['reconnaissance à vérifier (fin prévue {0})', 'يجب التحقق من الاعتراف (نهايته المتوقعة {0})'], prQ: ['Nom ou ville', 'الاسم أو المدينة'],
  minhaty: ['Bourse Minhaty', 'منحة منحتي'], logement: ['Cité universitaire', 'الحي الجامعي'], minhatyS: ['Une bourse de l’État pour les étudiants.', 'منحة من الدولة للطلبة.'], logementS: ['Une chambre près de l’université.', 'غرفة قرب الجامعة.'],
  pied: ['Site non officiel. Données de @AN, à vérifier avant toute inscription.', 'موقع غير رسمي. معطيات @AN، يجب التحقق منها قبل أي تسجيل.'], apropos: ['À propos', 'حول الموقع'],
  perime: ['Ces données datent du {0}. Vérifiez tout sur le site officiel.', 'هذه المعطيات تعود إلى {0}. تحقق من كل شيء في الموقع الرسمي.'],
  ap: [['Ce site aide les élèves à trouver une école après le bac. Il n’est lié à aucun ministère ni à aucune école.', 'Les dates, conditions et places viennent des notes officielles les plus récentes que nous avons lues, le plus souvent sur des copies. Les autres informations viennent d’un guide d’orientation ou de sites privés : elles portent la mention « à confirmer ».', 'Les dates de {0} ne sont pas encore connues.', 'Ce site couvre tout le Maroc. Pour certaines écoles, la ville dépend de votre province : choisissez-la dans « Ma province ».', 'Aucun compte, aucun traceur. Votre série de bac et votre province restent sur votre appareil.', 'Les textes sur les métiers sont écrits par ce site.'], ['يساعد هذا الموقع التلاميذ على إيجاد مدرسة بعد البكالوريا. لا علاقة له بأي وزارة أو مدرسة.', 'التواريخ والشروط والمقاعد مأخوذة من أحدث المذكرات الرسمية التي قرأناها، وغالبا من نسخ منها. باقي المعلومات مأخوذة من دليل للتوجيه أو من مواقع خاصة، وتحمل عبارة «يجب التأكد».', 'تواريخ {0} غير معروفة بعد.', 'يشمل هذا الموقع كل المغرب. في بعض المدارس، تتغير المدينة حسب إقليمك: اختره في خانة «إقليمي».', 'بدون حساب وبدون تتبع. شعبتك وإقليمك يبقيان في جهازك.', 'نصوص المهن من تحرير هذا الموقع.']],
  reluN: ['Une personne n’a pas encore relu toutes les données.', 'لم يراجع شخص بعد كل المعطيات.'], relu: ['Données relues par une personne le {0}.', 'راجع شخص المعطيات يوم {0}.'],
  prov: ['Ma province', 'إقليمي'], provQ: ['Votre province', 'إقليمك'], provC: ['Choisissez votre province', 'اختر إقليمك'], provT: ['Toutes les provinces', 'كل الأقاليم'],
  rBac: ['Vos villes dépendent de la province où vous avez obtenu le bac.', 'تتحدد مدنك حسب الإقليم الذي حصلت فيه على البكالوريا.'], rRes: ['Vos villes dépendent de la province où vous habitez.', 'تتحدد مدنك حسب الإقليم الذي تسكن فيه.'], rZon: ['Chaque centre reçoit seulement les élèves de certaines provinces.', 'يستقبل كل مركز تلاميذ أقاليم محددة فقط.'],
  vosV: ['Villes pour votre province : {0}', 'مدن تلاميذ {0}'], autV: ['Autres villes, pour d’autres provinces', 'مدن أخرى، لأقاليم أخرى'], elev: ['Élèves de : {0}', 'تلاميذ: {0}'], toutM: ['Ouvert à tout le Maroc', 'مفتوح لكل المغرب'], sauf: ['{0}, sauf {1}', '{0}، ما عدا {1}'], tousCe: ['Voir tous les centres', 'عرض كل المراكز'],
  incV: ['Liste incomplète : d’autres villes ont aussi cette école.', 'لائحة غير كاملة: توجد هذه المدرسة في مدن أخرى أيضا.'], partP: ['Part des places', 'حصة المقاعد'], partT: ['{0} % pour les bacs techniques et professionnels, {1} % pour les autres bacs', '{0}% للبكالوريا التقنية والمهنية، {1}% لباقي الشعب'], epSp: ['Épreuve de la spécialité', 'اختبار التخصص'], epPl: ['Un écrit ou un oral est possible en plus du dossier.', 'يمكن إجراء اختبار كتابي أو شفوي إضافة إلى الملف.'],
  univT: ['Vos universités', 'جامعاتك'], univA: ['Les 12 universités', 'الجامعات الاثنتا عشرة'], univN: ['Filières ouvertes à tout le Maroc', 'مسالك مفتوحة لكل المغرب'], univC: ['Choisissez votre province pour voir votre université et ses filières.', 'اختر إقليمك لترى جامعتك ومسالكها.'],
  ofVil: ['Votre ville', 'مدينتك'], ofTou: ['Toutes les villes', 'كل المدن'], ofBtn: ['Choisir une ville et voir ses filières', 'اختر مدينة لترى شعبها'], ofBac: ['Le tableau officiel de l’année confirme les bacs acceptés.', 'يؤكد جدول السنة الرسمي شعب البكالوريا المقبولة.'], ofNb: ['{0} filières avec le bac, {1} sans le bac, dans {2}', '{0} شعبة بالبكالوريا، {1} بدون بكالوريا، في {2}'],
  spes: [['1 spécialité', 'spécialités'], ['تخصص واحد', 'تخصصان', 'تخصصات', 'تخصصا']], fili: [['1 filière', 'filières'], ['مسلك واحد', 'مسلكان', 'مسالك', 'مسلكا']], centr: [['1 centre', 'centres'], ['مركز واحد', 'مركزان', 'مراكز', 'مركزا']],
  ecoles: [['1 école', 'écoles'], ['مدرسة واحدة', 'مدرستان', 'مدارس', 'مدرسة']], villes: [['1 ville', 'villes'], ['مدينة واحدة', 'مدينتان', 'مدن', 'مدينة']], series: [['1 série de bac', 'séries de bac'], ['شعبة واحدة', 'شعبتان', 'شعب', 'شعبة']], etabs: [['1 établissement', 'établissements'], ['مؤسسة واحدة', 'مؤسستان', 'مؤسسات', 'مؤسسة']]
};
const MOIS = [['janvier', 'يناير'], ['février', 'فبراير'], ['mars', 'مارس'], ['avril', 'أبريل'], ['mai', 'ماي'], ['juin', 'يونيو'], ['juillet', 'يوليوز'], ['août', 'غشت'], ['septembre', 'شتنبر'], ['octobre', 'أكتوبر'], ['novembre', 'نونبر'], ['décembre', 'دجنبر']];
const AN = '@AN', PROCH = String(+AN + 1);

/* ---------- outils ---------- */
const $ = i => document.getElementById(i), F = D.F, S = D.S;
let LG = 0; const k = () => LG;
const lireL = c => { try { return localStorage.getItem('rpb.' + c); } catch (e) { return null; } }, garder = (c, v) => { try { v ? localStorage.setItem('rpb.' + c, v) : localStorage.removeItem('rpb.' + c); } catch (e) { } };
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
/* en arabe, « 488-3 » s'afficherait « 3-488 » : le nombre à tiret est isolé pour garder l'ordre du document */
const isole = s => String(s).replace(/\d+(?:[-–]\d+)+/g, '\u2066$&\u2069');
const fin = s => k() ? isole(s) : String(s).replace(/« /g, '«\u00a0').replace(/ ([»:;?!%])/g, '\u00a0$1').replace(/(\d) (?=DH|h\b|m\b|ans\b|\d{3}\b)/g, '$1\u00a0');
const t = (c, ...a) => a.reduce((s, x, i) => s.split('{' + i + '}').join(x), fin(T[c][k()]));
/* « au 31 décembre 2026 » s'affiche « au 31 décembre » ; une date de naissance garde son année */
const ANNEE = new RegExp(`((?:\\d{1,2}|1er|de|فاتح|متم) (?:${MOIS.flat().join('|')})) (?:${AN}|${PROCH})(?!\\d)|(?:, en|، في) ${AN}$`, 'g');
const sansAn = s => /né le|مزداد/.test(s) ? s : s.replace(ANNEE, '$1');
const bi = e => fin(e[k()]), x = v => { const e = D.X[v]; return fin(sansAn(String(e ? e[k()] : v))); };
const lat = s => `<bdi dir="ltr" lang="fr">${esc(s).replace(/\./g, '<wbr>.')}</bdi>`;
const nb = n => String(n).replace(/\B(?=(\d{3})+$)/g, k() ? '' : '\u00a0');
const compte = (c, n) => { const [f, a] = T[c]; return k() ? (n === 1 ? a[0] : n === 2 ? a[1] : (n % 100 > 2 && n % 100 < 11) ? n + ' ' + a[2] : n + ' ' + a[3]) : n === 1 ? f[0] : n + '\u00a0' + f[1]; };
const plat = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[’']/g, ' ');
/* les dates s'affichent sans l'année ; an = 1 la garde (date d'un avis, date des données) */
const jour = (iso, an) => { const [a, m, j] = iso.split('-').map(Number); return (k() ? `${j} ${MOIS[m - 1][1]}` : `${j === 1 ? '1er' : j}\u00a0${MOIS[m - 1][0]}`) + (an ? ' ' + a : ''); };
const periode = (a, b) => { if (a === b) return jour(a); const n = z => !k() && +z.slice(8) === 1 ? '1er' : +z.slice(8), d = a.slice(0, 7) === b.slice(0, 7) ? n(a) : jour(a); return k() ? `من ${d} إلى ${jour(b)}` : `du ${d} au ${jour(b)}`; };
const DATE = /^\d{4}-\d\d-\d\d$/, vg = () => k() ? '، ' : ', ';

/* ---------- domaines ---------- */
const CLES = [...'gsbmacupfjrh'];
const ROUTE = ['grandes-ecoles', 'sante', 'batiment', 'armee', 'arts', 'prepas-bts', 'universite', 'formation-pro', 'agriculture', 'sport', 'prive', 'bourse'];
const TOUTES = Object.keys(F), DOMS = CLES.map((c, n) => ({ c, n, r: ROUTE[n], nom: n < 10 ? D.DOM[n] : T[n === 10 ? 'dPrive' : 'dAide'], l: n < 10 ? TOUTES.filter(i => F[i].dom === n) : [] }));
const nom = i => bi(F[i].n), sig = i => F[i].sigle && !/^FM[PD]$/.test(F[i].sigle) ? F[i].sigle : '', tit = i => sig(i) || nom(i);
const FA = { minhaty: { n: T.minhaty, s: T.minhatyS }, 'logement-universitaire': { n: T.logement, s: T.logementS } };
let BAC = '';
/* provinces, régions et centres : quelle ville reçoit quel élève */
const PROVS = D.ZP.flatMap(([, , l], n) => l.map(p => [p, n])), CE = D.CE; let PROV = -1;
const ZONES = D.ZZ.map(z => z.length ? new Set(z.flatMap(n => n < 0 ? PROVS.flatMap((p, i) => p[1] === -n - 1 ? [i] : []) : [n])) : null);
const ouvert = c => PROV < 0 || !ZONES[c[4]] || ZONES[c[4]].has(PROV), zonee = i => !!CE[i] && CE[i].c.some(c => ZONES[c[4]]), provN = () => bi(PROVS[PROV][0]);
/* à l'université, une filière « ouverte à tout le Maroc » ne dit pas quelle est l'université de l'élève */
const siens = i => CE[i].c.filter(c => ouvert(c) && (i !== 'universite' || ZONES[c[4]]));
const mesV = i => { if (PROV < 0 || !zonee(i)) return F[i].v; const n = {}, q = {}; siens(i).forEach(c => { n[c[2]] = (n[c[2]] || 0) + 1; q[c[2]] = (q[c[2]] || 0) + (c[3] || 0); }); return F[i].v.filter(v => n[v[0]]).map(v => [v[0], v[1] && (q[v[0]] || v[1])]).sort((a, b) => n[b[0]] - n[a[0]]); };
const zoneT = n => !ZONES[n] ? t('toutM') : t('elev', D.ZP.flatMap(([f, a, l], r) => { const de = PROVS.flatMap((p, i) => p[1] === r ? [i] : []), ok = de.filter(i => ZONES[n].has(i)), non = de.filter(i => !ZONES[n].has(i)), nr = bi([f, a]), L = z => z.map(i => bi(PROVS[i][0])).join(vg()); return !ok.length ? [] : [!non.length ? nr : non.length < 4 && ok.length > non.length ? t('sauf', nr, L(non)) : `${nr} (${L(ok)})`]; }).join(k() ? ' ؛ ' : ' ; '));
const choixProv = q => `<label class="champ"><span>${t(q ? 'provQ' : 'prov')}</span><select data-prov><option value="-1">${t(q ? 'provC' : 'provT')}</option>${D.ZP.map(([f, a], r) => `<optgroup label="${esc(bi([f, a]))}">${PROVS.map(([p, m], i) => m === r ? `<option value="${i}"${i === PROV ? ' selected' : ''}>${esc(bi(p))}</option>` : '').join('')}</optgroup>`).join('')}</select></label>`;
const accepte = i => !BAC || !F[i].series ? null : F[i].series.includes(BAC);

const parSp = (i, bac) => { const g = (F[i].f['séries'] || []).filter(e => e[0]); if (CE[i] && CE[i].s.some(s => s[1].length)) return !bac || CE[i].s.some(s => !s[1].includes(BAC)); return g.length > 1 && !(bac && g.every(e => codes(e[0]).includes(BAC))); };
/* « accepté » ne se dit sans réserve que si toutes les spécialités acceptent ce bac */
const verdict = (i, b) => { const a = accepte(i); if (a === null) return ''; const part = a && parSp(i, 1); return `<${b} class="${a ? 'oui' : 'pas'}">${t(part ? 'okSp' : a ? 'ok' : 'non')}</${b}>`; };

/* ---------- valeurs : tout ce qui n'est pas sûr le dit ---------- */
let VU = [0, 0], SRC = null;
const vu = e => { VU[e[5] === 'A' ? 0 : 1]++; };
const marque = e => { vu(e); return e[5] !== 'A' ? ` <span class="nc">${t('nc')}</span>` : e[2] < AN ? ` <span class="nc an">${t('avisDe', e[2])}</span>` : ''; };
const f = (d, c) => { const l = d.f[c] || []; if (l.length < 2) return l; const m = l.reduce((a, e) => e[2] > a ? e[2] : a, ''); const o = l.filter(e => e[2] === m); return o; };
/* l'année de l'avis est déjà dite par marque() : la précision ne la répète pas */
const prec = e => { let z = e[1] && !/^En \d{4} : bac /.test(e[1]) ? x(e[1]) : ''; if (e[5] === 'A' && e[2] < AN) z = z.replace(/(^|\. ?)(Avis de|إعلان) \d{4}\.?$/, ''); return z ? `<small>${esc(z)}</small>` : ''; };
const ligne = (c, h) => h ? `<div><dt>${t(c)}</dt><dd>${h}</dd></div>` : '';
const dl = (...l) => { const h = l.join(''); return h ? `<dl>${h}</dl>` : ''; };
const regles = (d, r) => (d.f['règle'] || []).filter(e => e[6] === r);
const ul = l => l.length ? `<ul class="pts">${l.map(e => `<li>${esc(x(e[0]))}${marque(e)}${prec(e)}</li>`).join('')}</ul>` : '';
const plier = (tt, h, ouvert) => h ? `<details${ouvert ? ' open' : ''}><summary>${tt}</summary><div>${h}</div></details>` : '';
const adr = e => { const u = e[0].split('/')[0], ok = e[5] === 'A'; return ok ? `<a class="site" href="http${D.ht.includes(u) ? 's' : ''}://${esc(e[0])}" target="_blank" rel="noopener noreferrer">${lat(e[0])}<span class="vh"> (${t('nouvelle')})</span></a>` : `<span class="site non">${lat(e[0])}</span>`; };

/* ---------- séries du bac ---------- */
const codes = v => v.split(', ').flatMap(c => c === 'TOUTES' ? Object.keys(S) : c === 'PRO' ? Object.keys(S).filter(z => z.startsWith('PRO-')) : [c]);
function noms(l0) {
  const l = l0.flatMap(codes);
  const tous = Object.keys(S), pro = tous.filter(c => c.startsWith('PRO-')); if (l.length >= tous.length) return [t('tousBacs')];
  const o = []; let r = [...l];
  if (r.includes('SM-A') && r.includes('SM-B')) { o.push(k() ? 'العلوم الرياضية أ وب' : 'Sciences mathématiques A et B'); r = r.filter(c => !/^SM-/.test(c)); }
  const tp = pro.every(c => r.includes(c)); if (tp) r = r.filter(c => !c.startsWith('PRO-'));
  r.forEach(c => o.push((c.startsWith('PRO-') ? (k() ? 'مهنية: ' : 'Pro\u00a0: ') : '') + bi(S[c]))); if (tp) o.push(k() ? 'كل الشعب المهنية' : 'Tous les bacs professionnels'); return o;
}
/* les bacs professionnels, souvent nombreux, s'ouvrent au clic */
const puces = l => { const h = z => `<ul class="puces">${z.map(n => `<li>${esc(n)}</li>`).join('')}</ul>`, c = l.flatMap(codes), pro = c.filter(z => z.startsWith('PRO-')), gen = c.filter(z => !z.startsWith('PRO-'));
  return pro.length < 4 || !gen.length || pro.length >= Object.keys(S).filter(z => z.startsWith('PRO-')).length ? h(noms(l)) : h(noms(gen)) + plier(`${t('pros')} (${pro.length})`, h(pro.map(z => bi(S[z])))); };

/* ---------- carte du Maroc ---------- */
function carte(l, { noms: N = false, lien = false } = {}) {
  const [w, h, d] = D.carte, pts = l.map(([v, n]) => ({ v, n, x: D.V[v][1], y: D.V[v][2] })), px = N ? 15 : 0, occ = pts.map(p => [p.x - 7, p.y - 7, p.x + 7, p.y + 7]); let e = '';
  if (N) for (const p of [...pts].sort((a, b) => (b.n || 0) - (a.n || 0))) {
    const s = k() ? D.V[p.v][0] : p.v, L = s.length * px * (k() ? .5 : .56) + 4;
    for (const [cx, cy] of [[p.x - L / 2 - 9, p.y], [p.x + L / 2 + 9, p.y], [p.x, p.y - 16], [p.x, p.y + 17], [p.x - L / 2 - 6, p.y - 12], [p.x + L / 2 + 6, p.y + 13], [p.x - L / 2 - 6, p.y + 13]]) {
      const b = [cx - L / 2, cy - 9, cx + L / 2, cy + 9]; if (b[0] < 2 || b[2] > w - 2 || occ.some(o => o[0] < b[2] && o[2] > b[0] && o[1] < b[3] && o[3] > b[1])) continue;
      occ.push(b); e += `<text x="${cx.toFixed(0)}" y="${(cy + 5).toFixed(0)}" text-anchor="middle">${esc(s)}</text>`; break;
    }
  }
  const m = p => `<circle cx="${p.x}" cy="${p.y}" r="${N ? 6.5 : 9}"/>`;
  return `<svg class="carte" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false"><path d="${d}"/>${pts.map(p => lien ? `<a href="#/ville/${encodeURIComponent(p.v)}" tabindex="-1" data-v="${esc(p.v)}"><circle class="zone" cx="${p.x}" cy="${p.y}" r="13"/>${m(p)}</a>` : m(p)).join('')}${e}</svg>`;
}

/* ---------- carte en relief : l'élève la tourne avec le doigt ou la souris ----------
   Aucun moteur 3D : les 119 points du contour sont projetés à la main, le dessin reste net et léger.
   La feuille à imprimer garde la carte plate. */
let PAPIER = false, VUE3 = false;
const TERRE = D.carte[2].match(/-?\d+(?:\.\d+)? -?\d+(?:\.\d+)?/g).map(p => p.split(' ').map(Number));
const SENS = Math.sign(TERRE.reduce((a, p, i) => { const q = TERRE[(i + 1) % TERRE.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0));
function relief(l, { at = false, fen = false, noms = true } = {}) {
  if (PAPIER) return carte(l, { noms });
  const dessin = `<svg class="carte relief${l.length > 50 ? ' serre' : ''}" viewBox="0 0 400 350" aria-hidden="true" focusable="false"></svg>`;
  return `<div class="c3" data-l="${esc(JSON.stringify(l.map(([v, n]) => [v, at ? n : 0])))}"${at ? ' data-at' : ''}>${fen ? `<button type="button" class="carteB" data-f="carte" aria-haspopup="dialog" aria-label="${t('vCarte')}">${dessin}</button>` : dessin}<p class="c3a">${t('c3')}${at ? `<br>${t('c3h')}` : ''}</p></div>`;
}
function monter(zone) {
  zone.querySelectorAll('.c3:not([data-ok])').forEach(boite => {
    boite.dataset.ok = 1;
    const svg = boite.querySelector('.relief'), at = 'at' in boite.dataset, REPOS = [-10, 48], E = 24;
    const pts = JSON.parse(boite.dataset.l).map(([v, n]) => ({ v, n, x: D.V[v][1], y: D.V[v][2], z: n ? 8 + 4 * n : 22, haut: n ? 8 + 4 * n : 22, off: false, nom: nomV(v) }));
    let [lacet, pente] = REPOS, prevu = 0, ordre = '', tetes = [], vise = -1;
    svg.innerHTML = `<path class="om"/><path class="mu"/><path class="m1"/><path class="m2"/><path class="so"/><g class="ep">${pts.map((p, i) => { const g = `<ellipse rx="4" ry="2.4"/><line/><circle class="zone" r="13"/><circle r="${pts.length > 50 ? 4.2 : pts.length > 20 ? 5 : 6.5}"/>`; return `<g data-i="${i}">${g}</g>`; }).join('')}</g><g class="no">${pts.map(p => `<text text-anchor="middle">${esc(p.nom)}</text>`).join('')}</g>`;
    const [om, mu, m1, m2, so] = svg.querySelectorAll('path'), ep = svg.querySelector('.ep'), no = [...svg.querySelectorAll('text')], G = pts.map((p, i) => ep.querySelector(`[data-i="${i}"]`));
    const att = (e, o) => { for (const c in o) e.setAttribute(c, o[c]); };
    const tracer = () => {
      prevu = 0; const a = lacet * Math.PI / 180, b = pente * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const brut = (x, y, z) => [(x - 200) * c - (y - 200) * s, ((x - 200) * s + (y - 200) * c) * cb - z * sb];
      const H = TERRE.map(p => brut(p[0], p[1], E)), B = TERRE.map(p => brut(p[0], p[1], 0)), T = pts.map(p => brut(p.x, p.y, E + p.z)), haut = pts.map(p => brut(p.x, p.y, E + p.haut));
      const X = [...H, ...B, ...haut].map(p => p[0]), Y = [...H, ...B, ...haut.map(p => [0, p[1] - 14])].map(p => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y);
      const k0 = Math.min(372 / (x1 - x0), 326 / (y1 - y0), 1.1), F = p => [200 + (p[0] - (x0 + x1) / 2) * k0, 173 + (p[1] - (y0 + y1) / 2) * k0], ch = p => p.map(q => q.map(z => z.toFixed(1)).join(' ')).join('L');
      const h = H.map(F), ba = B.map(F), murs = ['', '', ''];
      h.forEach((p, i) => { const j = (i + 1) % h.length, dx = h[j][0] - p[0], dy = (h[j][1] - p[1]) / cb, L = Math.hypot(dx, dy) || 1; if (dx * SENS >= 0) return; const m = 'M' + ch([p, h[j], ba[j], ba[i]]) + 'Z', lum = dy * SENS / L; murs[0] += m; if (lum < .35) murs[1] += m; if (lum < -.45) murs[2] += m; });
      om.setAttribute('d', 'M' + ch(ba.map(p => [p[0] + 5, p[1] + 9])) + 'Z'); mu.setAttribute('d', murs[0]); m1.setAttribute('d', murs[1]); m2.setAttribute('d', murs[2]); so.setAttribute('d', 'M' + ch(h) + 'Z');
      const P = pts.map((p, i) => ({ i, pied: F(brut(p.x, p.y, E)), tete: F(T[i]) }));
      /* deux têtes ne se cachent jamais : l'épingle penche un peu, son pied reste sur la ville */
      const V = P.filter(p => !pts[p.i].off), ec = pts.length > 50 ? 9.4 : pts.length > 20 ? 11 : 14; for (let n = 0, bou = true; n < 40 && bou; n++) { bou = false; for (let i = 1; i < V.length; i++) for (let j = 0; j < i; j++) { const p = V[i].tete, q = V[j].tete; let dx = p[0] - q[0], dy = p[1] - q[1], d = Math.hypot(dx, dy); if (d >= ec - .1) continue; if (d < .5) { dx = 1; dy = 0; d = 1; } const m = (ec - Math.min(d, ec)) / 2 / d || .5; p[0] += dx * m; p[1] += dy * m * .6; q[0] -= dx * m; q[1] -= dy * m * .6; bou = true; } }
      tetes = P.map(p => p.tete);
      P.forEach(({ i, pied, tete }) => { const [el, li, zo, ro] = G[i].children; att(el, { cx: pied[0].toFixed(1), cy: pied[1].toFixed(1) }); att(li, { x1: pied[0].toFixed(1), y1: pied[1].toFixed(1), x2: tete[0].toFixed(1), y2: tete[1].toFixed(1) }); [zo, ro].forEach(z => att(z, { cx: tete[0].toFixed(1), cy: tete[1].toFixed(1) })); });
      const suite = [...P].sort((p, q) => p.pied[1] - q.pied[1]).map(p => p.i); if (suite.join() !== ordre) { ordre = suite.join(); suite.forEach(i => ep.appendChild(G[i])); }
      /* un nom s'affiche seulement s'il ne touche ni une épingle ni un autre nom */
      const vus = P.filter(p => !pts[p.i].off), fort = i => i === vise || (at && pts[i].v === AT.v); P.forEach(p => { if (pts[p.i].off) no[p.i].setAttribute('visibility', 'hidden'); G[p.i].classList.toggle('vise', fort(p.i)); });
      const occ = vus.map(({ tete: q }) => [q[0] - 7, q[1] - 7, q[0] + 7, q[1] + 7]);
      [...vus].sort((p, q) => fort(q.i) - fort(p.i) || pts[q.i].n - pts[p.i].n || p.i - q.i).forEach(({ i, tete: q }) => {
        const L = pts[i].nom.length * (k() ? 7.8 : 8.5) + 4, w = L / 2 + 9, l = [[q[0], q[1] - 17], [q[0] - w, q[1]], [q[0] + w, q[1]], [q[0] - w + 3, q[1] - 11], [q[0] + w - 3, q[1] - 11], [q[0] - w + 3, q[1] + 12], [q[0] + w - 3, q[1] + 12]].map(z => [z, [z[0] - L / 2, z[1] - 9, z[0] + L / 2, z[1] + 9]]).find(([, r]) => r[0] > 1 && r[2] < 399 && r[1] > 0 && r[3] < 349 && (fort(i) || !occ.some(o => o[0] < r[2] && o[2] > r[0] && o[1] < r[3] && o[3] > r[1])));
        no[i].classList.toggle('vise', fort(i)); if (l) { occ.push(l[1]); att(no[i], { x: l[0][0].toFixed(1), y: (l[0][1] + 5).toFixed(1), visibility: 'visible' }); } else no[i].setAttribute('visibility', 'hidden');
      });
    };
    const redessiner = () => { if (!prevu) prevu = requestAnimationFrame(tracer); }, borne = (z, a, b) => Math.max(a, Math.min(b, z)), aller = (l, p) => { lacet = borne(l, -75, 75); pente = borne(p, 15, 66); redessiner(); };
    const glisser = (de, vers, ms) => { const t0 = performance.now(), pas = u => { if (!svg.isConnected || pris) return; const z = Math.min(1, (u - t0) / ms); aller(de + (vers - de) * (1 - (1 - z) ** 3), pente); if (z < 1) requestAnimationFrame(pas); }; requestAnimationFrame(pas); };
    const doux = !matchMedia('(prefers-reduced-motion: reduce)').matches; let pris = null, bouge = false;
    svg.addEventListener('pointerdown', e => { if (e.button) return; bouge = false; pris = [e.clientX, e.clientY, lacet, pente]; });
    svg.addEventListener('pointermove', e => { if (!pris) return; const dx = e.clientX - pris[0], dy = e.clientY - pris[1]; if (!bouge && Math.hypot(dx, dy) < 5) return; if (!bouge) { bouge = true; svg.setPointerCapture(e.pointerId); } aller(pris[2] - dx * .35, e.pointerType === 'touch' ? pris[3] : pris[3] - dy * .25); });
    /* des villes voisines se touchent : le clic et le survol prennent l'épingle la plus proche, jamais celle du dessus */
    const proche = e => { const r = svg.getBoundingClientRect(), X = (e.clientX - r.left) * 400 / r.width, Y = (e.clientY - r.top) * 350 / r.height; let i = -1, m = 17; tetes.forEach((q, j) => { if (pts[j].off) return; const z = Math.hypot(q[0] - X, q[1] - Y); if (z < m) { m = z; i = j; } }); return i; };
    svg.addEventListener('pointermove', e => { if (pris || e.pointerType === 'touch') return; const i = proche(e); if (i !== vise) { vise = i; redessiner(); } });
    ['pointerup', 'pointercancel'].forEach(n => svg.addEventListener(n, () => { pris = null; })); svg.addEventListener('dragstart', e => e.preventDefault());
    boite.addEventListener('click', e => { if (bouge) { e.preventDefault(); e.stopPropagation(); bouge = false; } else if (at && svg.contains(e.target)) { const i = proche(e); if (i >= 0) atVille(pts[i].v, true); } }, true);
    /* un domaine choisi : les épingles montent ou descendent jusqu'au nombre d'écoles de ce domaine */
    boite.regler = () => {
      const de = pts.map(p => p.z), vers = pts.map(p => { const n = dansAt(p.v).length; p.n = n; p.off = !n; return n ? 8 + 4 * n : 0; }), t0 = performance.now(); vise = -1; G.forEach((g, i) => g.classList.toggle('rien', pts[i].off));
      const pas = u => { if (!svg.isConnected) return; const z = doux ? Math.max(0, Math.min(1, (u - t0) / 550)) : 1; pts.forEach((p, i) => { p.z = de[i] + (vers[i] - de[i]) * (1 - (1 - z) ** 3); }); tracer(); if (z < 1) requestAnimationFrame(pas); }; requestAnimationFrame(pas);
    };
    if (at) { pts.forEach(p => { p.n = dansAt(p.v).length; p.off = !p.n; p.z = p.n ? 8 + 4 * p.n : 0; }); G.forEach((g, i) => g.classList.toggle('rien', pts[i].off)); }
    tracer();
    if (doux && !VUE3 && 'IntersectionObserver' in window) { const o = new IntersectionObserver(l => { if (l.some(z => z.isIntersecting)) { o.disconnect(); VUE3 = true; glisser(38, REPOS[0], 1100); } }, { threshold: .5 }); o.observe(svg); }
  });
}

/* ---------- contenu de chaque fenêtre ---------- */
const ruban = d => { const L = []; const un = (c, n) => { const l = f(d, c).filter(e => DATE.test(e[0])); l.forEach(e => L.push([e[0], '', n, e])); };
  const ou = f(d, 'ouverture').filter(e => DATE.test(e[0])), cl = f(d, 'clôture').filter(e => DATE.test(e[0]));
  if (ou.length === 1 && cl.length === 1 && ou[0][2] === cl[0][2]) L.push([ou[0][0], cl[0][0], 'dIns', cl[0][5] === 'I' ? cl[0] : ou[0][5] === 'I' ? ou[0] : cl[0], ou[0]]); else { un('ouverture', 'dOuv'); un('clôture', 'dClo'); }
  un('dossier papier limite', 'dPap'); un('présélection', 'dPre'); un('convocation', 'dConv'); un('écrit', 'dEcr');
  const pr = (a, b, n) => { const u = f(d, a).filter(e => DATE.test(e[0])), v = f(d, b).filter(e => DATE.test(e[0])); if (u.length === 1 && v.length === 1) L.push([u[0][0], v[0][0], n, v[0], u[0]]); else { u.forEach(e => L.push([e[0], '', n, e])); if (!u.length) v.forEach(e => L.push([e[0], '', n, e])); } };
  pr('confirmation début', 'confirmation fin', 'dConf'); pr('oral début', 'oral fin', 'dOral'); un('résultats', 'dRes'); pr('inscription début', 'inscription fin', 'dInsD'); un('amélioration des choix', 'dAme'); un("liste d'attente fin", 'dAtt');
  /* l'année n'est pas affichée : une date d'un avis plus ancien est rangée à sa place dans la session */
  const der = Math.max(...L.map(z => +z[3][2])), rang = z => (+z[0].slice(0, 4) + der - z[3][2]) + z[0].slice(4);
  /* une présélection d'un avis ancien ne peut pas suivre l'épreuve de la dernière session : elle n'est pas montrée */
  const ec = L.filter(z => z[2] === 'dEcr' && +z[3][2] === der).map(rang), tard = z => +z[3][2] < der && ['dPre', 'dConv'].includes(z[2]) && ec.some(q => rang(z) >= q);
  return L.filter(z => !tard(z)).sort((a, b) => rang(a) < rang(b) ? -1 : rang(a) > rang(b) ? 1 : 0); };
const calculable = d => (d.f['sélection'] || []).some(e => e[0] === '75 % examen national + 25 % examen régional');
const formation = i => F[i] || D.aide[i];

const tabSeuils = i => { const l = F[i].se, an = [...new Set(l.flatMap(s => s[1].map(q => q[0])))].sort().reverse();
  return `<table class="tab"><thead><tr><td></td>${an.map(y => `<th scope="col">${y}</th>`).join('')}</tr></thead><tbody>${l.map(([n, a]) => `<tr><th scope="row">${esc(bi(n))}</th>${an.map(y => { const q = a.find(z => z[0] === y); return `<td>${q ? `<bdi dir="ltr">${q[1]}</bdi>` : '–'}</td>`; }).join('')}</tr>`).join('')}</tbody></table>`; };
const FEN = {
  carte: ['fCarte', i => { const d = F[i]; if (!d.v.length) return `<p>${t('pasVille')}</p>`; const l = mesV(i), pl = d.v.some(v => v[1]), z = zonee(i);
    return `${z ? `<p class="note">${t(CE[i].r)}</p>${PAPIER ? '' : choixProv(1)}` : ''}<div class="duo"><div class="fond">${relief(l)}</div><div>${d.li ? `<p class="note">${t('incV')}</p>` : ''}${pl ? `<p class="gris">${t('places', (f(d, 'places')[0] || [0, 0, AN])[2])}</p>` : ''}${listeV(i, l, 1)}${d.ad ? dl(ligne('adresse', esc(bi(d.ad)))) : ''}</div></div>`; }],
  etudes: ['fEtudes', i => { const d = F[i], du = f(d, 'durée'), c = f(d, 'coût annuel');
    return `<p class="chapo">${esc(bi(d.pr))}</p>${dl(ligne('duree', du.length ? du.map(e => dureeT(e[0]) + marque(e)).join('<br>') : d.du ? esc(bi(d.du)) + guide() : `<span class="gris">${t('inconnu')}</span>`), ligne('diplome', d.di ? esc(bi(d.di)) + (du.some(e => e[5] === 'A') ? '' : guide()) : `<span class="gris">${t('inconnu')}</span>`), ligne('cout', c.map(e => nb(e[0]) + '\u00a0' + esc(x(e[1])) + marque(e)).join('<br>')))}${regles(d, 'Présentation').length ? `<h3>${t('aSavoir')}</h3>${ul(regles(d, 'Présentation'))}` : ''}`; }],
  bac: ['fBac', (i, court1) => { const d = formation(i), s = f(d, 'séries').filter(e => e[0]), mi = f(d, 'âge minimum'), ma = f(d, 'âge maximum'), g = (d.f['séries'] || []).filter(e => e[0]);
    const age = mi.length === 1 && ma.length === 1 ? t('ageMM', mi[0][0], ma[0][0]) + marque(ma[0]) + prec(ma[0]) : [...ma.map(e => t('ageM', e[0]) + marque(e) + prec(e)), ...mi.map(e => t('agem', e[0]) + marque(e) + prec(e))].join('<br>');
    const ta = ['hommes', 'femmes'].map((z, n) => (d.f['taille ' + z] || []).slice(-1).map(e => t(n ? 'tF' : 'tH', esc(e[0])) + marque(e))[0]).filter(Boolean).join('<br>');
    const ser = g.length ? (g.length === 1 ? puces(codes(g[0][0])) + marque(g[0]) + prec(g[0]) : g.map(e => `<h4>${esc(x(e[1]) || t('bacs'))}${marque(e)}</h4>${puces(codes(e[0]))}`).join('')) : F[i] ? `<p>${t('serVoir')}</p>` : '';
    const reste = dl(court1 ? ligne('bacs', court1) : '', ligne('anBac', f(d, 'année du bac').map(e => esc(x(e[0])) + marque(e) + prec(e)).join('<br>')), ligne('age', age), ligne('moy', f(d, 'moyenne minimale').map(e => `<bdi dir="ltr">${esc(e[0])}/20</bdi>` + marque(e) + prec(e)).join('<br>')), ligne('taille', ta));
    if (court1) return reste + ul(regles(d, 'Conditions'));
    return `${F[i] && d.niveau !== 'Bac' ? `<p class="fort">${t(d.niveau === 'Sans bac' ? 'niveauB' : d.niveau === 'Niveau bac' ? 'niveau' : 'bacOuN')}</p>` : ''}${ser ? `<h3>${t('bacs')}</h3>${ser}` : ''}${reste}${regles(d, 'Conditions').length ? `<h3>${t('autresC')}</h3>${ul(regles(d, 'Conditions'))}` : ''}`; }],
  seuils: ['fSeuils', i => { const d = F[i], tab = d.se ? `<p>${t('seuilsS')}</p>${tabSeuils(i)}` : `<p>${t('seuilNon')}.</p>`;
    return tab + (calculable(d) ? `<form class="calc" id="calc"><h3>${t('calcH')}</h3><p class="gris">${t('calcF')}</p><div><label>${t('nat')}<input name="n" inputmode="decimal" autocomplete="off" maxlength="5"></label><label>${t('reg')}<input name="r" inputmode="decimal" autocomplete="off" maxlength="5"></label><output aria-live="polite">–</output></div></form>` : ''); }],
  spe: ['fSpe', i => specialites(i)],
  sel: ['fSel', i => { const d = F[i], s = f(d, 'sélection'), e2 = f(d, 'épreuves'), co = d.co || {};
    return `${dl(ligne('methode', selT(i) || t('voirAvis')), ligne('calcul', s.filter(e => /%|×/.test(e[0])).map(e => esc(x(e[0])) + marque(e)).join('<br>')), ligne('epreuves', e2.map(e => esc(x(e[0])) + marque(e) + prec(e)).join('<br>')), ligne('elim', f(d, 'note éliminatoire').map(e => esc(x(e[1])) + marque(e)).join('<br>')))}${ul(regles(d, 'Sélection'))}${Object.keys(co).length ? `<h3>${t('coef')}</h3>${Object.entries(co).map(([g, v]) => { VU[0]++; return plier(esc(x(g)), `<ul class="coef">${Object.entries(v[0]).sort((a, b) => parseFloat(b[0].replace(',', '.')) - parseFloat(a[0].replace(',', '.'))).map(([c, l]) => `<li><b><bdi dir="ltr">× ${c}</bdi></b><span>${noms(l).map(esc).join(vg())}</span></li>`).join('')}</ul>`); }).join('')}` : ''}`; }],
  ins: ['fIns', i => { const d = formation(i), a = (d.f['adresse de candidature'] || []).filter(e => e[0]), ru = ruban(d), q = f(d, 'qui peut déposer'), der = ru.length ? ru.reduce((m, z) => (z[1] || z[0]) > m ? z[1] || z[0] : m, '') : '';
    const sites = a.length ? a.slice(0, 3).map(e => `<div>${adr(e) + marque(e) + prec(e)}</div>`).join('') : `<p class="gris">${t('siteNon')}</p>`;
    const pc = d.pc || [], pa = [0, 1, 2].map(m => { const l = pc.filter(p => p[0] === m); return l.length ? `<h4>${t('m' + m)}</h4><ul class="pts">${l.map(p => `<li>${esc(fin(k() ? p[2] : p[1]))}</li>`).join('')}</ul>` : ''; }).join('');
    return `${q.map(e => `<p class="chapo">${esc(x(e[0]))}.${e[1] ? ' ' + esc(x(e[1])) + '.' : ''}${marque(e)}</p>`).join('')}<h3>${t('site')}</h3><div class="sites">${sites}</div><h3>${t('dates')}</h3>${ru.length ? `<p class="gris">${der.slice(0, 4) < PROCH ? t('datesS', PROCH) : t('datesS2')}</p><ol class="ruban">${ru.map(([a0, b0, n, e, e0]) => `<li><b class="date">${b0 ? periode(a0, b0) : jour(a0)}</b><span>${t(n)}${marque(e)}</span>${prec(e)}${e0 && e0 !== e && e0[1] && !prec(e).includes(prec(e0).slice(7, -8)) ? prec(e0) : ''}</li>`).join('')}</ol>` : `<p class="gris">${t('datesNon')}</p>`}${ul(regles(d, 'Dates'))}${dl(ligne('frais', f(d, 'frais de dossier').map(e => nb(e[0]) + '\u00a0' + esc(x(e[1])) + marque(e)).join('<br>')), ligne('choix', f(d, 'nombre de choix').map(e => esc(e[0]) + marque(e) + prec(e)).join('<br>')))}${ul(regles(d, 'Candidature'))}${plier(t('papiers'), pa)}${plier(t('apres'), ul(regles(d, 'Après les résultats')))}`; }],
  src: ['fSrc', i => { const d = formation(i), v = new Map(); const aj = (s, p) => { if (!D.src[s]) return; const g = v.get(s) || v.set(s, new Set()).get(s); if (p) String(p).split(/, | et /).forEach(z => g.add(z)); };
    Object.values(d.f).flat().forEach(e => aj(e[3], e[4])); (d.pc || []).forEach(p => aj(p[3], p[4])); (d.pl || []).forEach(p => aj(p[3], p[4])); if (d.ss) d.ss[0].forEach(s => aj(s, d.ss[1])); if (CE[i]) CE[i].q.forEach(([s, p]) => aj(s, p.join(', '))); if (i === 'ofppt') aj('site-myway-2026', ''); if (d.pg) aj('guide-2026', d.pg); if (d.sg) aj('guide-2026', d.sg);
    const off = s => /^(Note|Avis|Guide du candidat|Annexe|Calendrier|Communiqué|Plateforme officielle)/i.test(s[3]) && !/priv/i.test(s[3]);
    return `<p class="note">${t('srcS')}</p><ul class="src">${[...v].map(([s, p]) => { const z = D.src[s], o = !/guide-2026/.test(s) && off(z), n = [...p].sort((a, b) => parseInt(a) - parseInt(b)).join(vg()); return `<li class="${o ? 'o' : ''}"><b>${esc(z[0])}</b><span>${[esc(k() ? z[5] || z[4] : z[4]), z[6] && t('num', isole(esc(z[6]))), z[7] && DATE.test(z[7]) && jour(z[7], 1), n && t('page', isole(esc(n)))].filter(Boolean).join(' · ')}</span><small>${t(o ? 'srcA' : 'srcI')}${z[1] && /^https?:/.test(z[1]) ? ` · <a href="${esc(z[1])}" target="_blank" rel="noopener noreferrer">${t('copie')}<span class="vh"> (${t('nouvelle')})</span></a>` : ''}</small></li>`; }).join('')}</ul>`; }]
};
const guide = () => { VU[1]++; return ` <span class="nc">${t('nc')}</span>`; };
const dureeT = v => { const m = /^(\d+) (ans?|mois)$/.exec(v); if (!m) return esc(x(v)); const n = +m[1]; return k() ? (m[2] === 'mois' ? n + ' شهرا' : n === 2 ? 'سنتان' : n + ' سنوات') : fin(v); };
const selT = i => { const d = F[i], s = f(d, 'sélection')[0], e = f(d, 'épreuves')[0]; if (s) return esc(x(/%|×/.test(s[0]) ? s[1] || (e ? e[0] : t('dossier')) : s[0])); return e ? t('concours') : ''; };

/* ---------- spécialités : certaines ont une fiche à ouvrir ---------- */
function parSpe(i) {
  if (i === 'fst' || i === 'licence-education') { const o = new Map(); if (i === 'fst') F.fst.pl.forEach(p => { (o.get(p[1]) || o.set(p[1], []).get(p[1])).push([p[0], p[2]]); }); else Object.entries(D.LE).forEach(([n, l]) => o.set(n, l)); return [...o].map(([n, l]) => [x(n), `<ul class="villes n">${l.map(v => `<li><span>${esc(x(v[0]))}${v[2] ? ` <small>${esc(x(v[2]))}</small>` : ''}</span><b>${nb(v[1])}</b></li>`).join('')}</ul>`, l.length]); }
  if (F[i].es) return Object.entries(F[i].es).sort((a, b) => nomV(a[0]).localeCompare(nomV(b[0]), k() ? 'ar' : 'fr')).map(([v, l]) => [nomV(v), `${(F[i].inc || []).includes(v) ? `<p class="gris">${t('inc')}</p>` : ''}<ul class="villes n">${l.map(z => `<li><span>${esc(x(z[0]))}${k() ? `<br><small lang="fr" dir="ltr">${esc(z[0])}</small>` : ''}</span>${z[1] ? `<b>${nb(z[1])}</b>` : ''}</li>`).join('')}</ul>`, l.length]);
  if (CE[i] && CE[i].s.length) return CE[i].s.map((s, n) => [bi(s[0]), '', CE[i].c.filter(c => c[0] === n).length]);
  return null;
}
/* une liste officielle de l'année n'a pas besoin de remarque ; une liste ancienne ou du guide, oui */
const anSpe = d => d.ss && D.src[d.ss[0][0]][2] || '';
const speNote = d => { if (d.ss) VU[0]++; return !d.ss ? t('ncT') : +anSpe(d) < AN ? t('speAnc', isole(esc(anSpe(d)))) : ''; };
function specialites(i) {
  const d = F[i], p = parSpe(i);
  if (i === 'ofppt') return ofppt(); if (i === 'universite') return universites(); if (CE[i] && CE[i].s.length) return centres(i);
  if (p) { VU[0]++; return `<p class="gris">${/^site-/.test(d.ss && d.ss[0][0]) ? t('ncT') : t('places', AN)}</p>` + p.map(([n, h]) => plier(esc(n), h)).join(''); }
  return `<ul class="cases">${d.sp.map(s => `<li>${esc(bi(s))}</li>`).join('')}</ul>${(n => n && `<p class="gris">${n}</p>`)(speNote(d))}`;
}
/* un centre : son nom, sa ville, ses places, et les élèves qu'il reçoit */
const unCentre = (c, z) => `<li><span><b>${esc([c[1] && x(c[1]), nomV(c[2])].filter(Boolean).join(vg()))}</b>${z ? `<small>${esc(zoneT(c[4]))}</small>` : ''}${c[5] ? `<small>${esc(x(c[5]))}</small>` : ''}</span>${c[3] ? `<span>${t('place', nb(c[3]))}</span>` : ''}</li>`;
const lesCentres = (l, z) => `<ul class="villes ce">${l.map(c => unCentre(c, z)).join('')}</ul>`, nomsV = l => { const u = [...new Set(l.map(c => nomV(c[2])))]; return u.length > 3 ? compte('villes', u.length) : u.join(vg()); };
function centres(i) {
  const g = CE[i], z = zonee(i), p = z && PROV >= 0, an = (f(F[i], 'places')[0] || [0, 0, AN])[2]; VU[0]++;
  return (z ? `<p class="note">${t(g.r)}</p>${PAPIER ? '' : choixProv(1)}` : '') + (g.c.some(c => c[3]) ? `<p class="gris">${t('places', an)}</p>` : '') + g.s.map((s, n) => {
    const l = g.c.filter(c => c[0] === n), a = l.filter(ouvert), o = l.filter(c => !ouvert(c)), pas = BAC && s[1].length && !s[1].includes(BAC), e = s[2], m = Array.isArray(e);
    const info = dl(ligne('bacs', i === 'cpge' ? esc(x(e)) : s[1].length ? puces(s[1]) : ''), ligne('epSp', i === 'ispits' ? esc(x(e)) : ''), m ? ligne('partP', t('partT', e[0], e[1])) : '') + (m && e[2] ? `<p>${t('epPl')}</p>` : '') + (m && e[3] ? `<p>${esc(x(e[3]))}</p>` : '');
    if (PAPIER) return `<p><b>${esc(bi(s[0]))}</b>${k() ? ': ' : '\u00a0: '}${esc([...new Set(a.map(c => nomV(c[2])))].join(vg()))}</p>`;
    return plier(`${esc(bi(s[0]))} <small class="lv">${esc(nomsV(a))}</small>${pas ? ` <small class="pas">${t('non')}</small>` : ''}`, info + lesCentres(a, !p) + (p && o.length ? plier(t('autV'), lesCentres(o, 1)) : ''));
  }).join('');
}
/* l'université : d'abord celle de la province, puis les filières ouvertes à tout le pays */
function universites() {
  const g = CE.universite, u = [...new Set(g.c.map(c => c[1]))], nf = c => `<li>${esc(bi([g.s[c[0]][0][0], D.X[g.s[c[0]][0][0]][1]]))}${c[5] ? `<small>${esc(x(c[5]))}</small>` : ''}</li>`, bloc2 = (l, seul) => u.map(n => [n, l.filter(c => c[1] === n)]).filter(z => z[1].length).sort((a, b) => seul ? b[1].length - a[1].length : 0).map(([n, z], j, t2) => (PAPIER ? (a, b) => `<p><b>${a}</b></p>${b}` : plier)(`${esc(x(n))}${vg()}${esc(nomV(z[0][2]))} <small class="lv">${compte('fili', z.length)}</small>`, PAPIER ? `<p>${z.map(c => esc(bi([g.s[c[0]][0][0], D.X[g.s[c[0]][0][0]][1]]))).join(vg())}</p>` : `<ul class="pts">${z.map(nf).join('')}</ul>`, seul && j < 1)).join('');
  VU[0]++; return `<p class="note">${t('rBac')}</p>${PAPIER ? '' : choixProv(1)}${PROV < 0 ? `<p>${t('univC')}</p>` : `<h3>${t('univT')}</h3>${bloc2(siens('universite'), 1)}`}<h3>${t('univN')}</h3>${bloc2(g.c.filter(c => !ZONES[c[4]]))}`;
}
/* OFPPT : une ville, puis ses filières ; sans ville choisie, chaque filière avec toutes ses villes */
let OFV = -1;
const nomF = n => esc(bi(n)) + (k() ? ` <small class="fr" lang="fr" dir="ltr">${esc(n[0])}</small>` : '');
const ofListe = () => { const { f: L, v: V } = D.OF; return [0, 1].map(n => { const l = L.map((f2, j) => [f2, j]).filter(([f2, j]) => f2[1] === n && (OFV < 0 || V[OFV][4].includes(j))); return l.length ? `<h3>${t(n ? 'tech' : 'ts')} <small>(${l.length})</small></h3>${PAPIER ? `<p>${l.map(([f2]) => esc(bi(f2[0]))).join(vg())}</p>` : l.map(([f2, j]) => plier(nomF(f2[0]), dl(ligne('bacs', f2[2].map(b => esc(x(b))).join(vg())), OFV < 0 ? ligne('nVil', V.filter(v => v[4].includes(j)).map(v => esc(bi(v))).join(vg())) : ''))).join('')}` : ''; }).join(''); };
const ofppt = () => { const V = D.OF.v; VU[0]++; return `<p class="gris">${t('ofBac')}</p>${PAPIER ? '' : `<label class="champ"><span>${t('ofVil')}</span><select id="ofv"><option value="-1">${t('ofTou')}</option>${D.ZP.map(([f2, a], r) => V.some(v => v[2] === r) ? `<optgroup label="${esc(bi([f2, a]))}">${V.map((v, j) => v[2] === r ? `<option value="${j}"${j === OFV ? ' selected' : ''}>${esc(bi(v))}</option>` : '').join('')}</optgroup>` : '').join('')}</select></label>`}<div id="ofl">${ofListe()}</div>`; };

/* ---------- la fiche d'une école : une ligne par information, dans l'ordre du guide ---------- */
const nomV = v => k() ? D.V[v][0] : v;
const court = (l, m) => l.length <= m + 1 ? l.join(vg()) : l.slice(0, m).join(vg()) + ' ' + t('etAutres', l.length - m);
const aConf = e => !e || e[5] !== 'A' ? `<small>${t('nc')}</small>` : e[2] < AN ? `<small>${t('avisDe', e[2])}</small>` : '';
/* [fenêtre, titre de la ligne, valeur, texte du lien] */
function lignes(i) {
  const d = F[i], L = [], du = f(d, 'durée')[0], sp = [...new Set((parSpe(i) || (d.sp || []).map(z => [bi(z)])).map(z => esc(i === 'cpge' ? z[0].replace(/\s?:.*/, '') : i === 'universite' ? bi([z[0], z[0]]) && x(CE[i].s.find(q => bi(q[0]) === z[0])[0][0]) : z[0])))];
  L.push(d.v.length ? ['carte', 'fCarte', esc(court(mesV(i).map(v => nomV(v[0])), 6)) + (PROV >= 0 && zonee(i) ? `<small>${esc(t('depuis', provN()))}</small>` : ''), 'vCarte'] : ['', 'fCarte', t('pasVille')]);
  const plus = regles(d, 'Présentation').length || f(d, 'coût annuel').length;
  L.push([plus ? 'etudes' : '', 'duree', du ? dureeT(du[0]) + aConf(du) : d.du ? esc(bi(d.du)) + aConf() : t('inconnu'), 'vPlus']);
  L.push(['', 'diplome', d.di ? esc(bi(d.di)) + (du && du[5] === 'A' ? '' : aConf()) : t('inconnu')]);
  if (i === 'ofppt') L.push(['spe', 'fSpe', t('ofNb', ...[0, 1].map(n => D.OF.f.filter(z => z[1] === n).length), compte('villes', D.OF.v.length)), 'vSpe']); else if (!d.sans) L.push(sp.length ? ['spe', 'fSpe', (d.es ? t('estSpe') : court(sp, 5)), 'vSpe'] : ['', 'fSpe', t(d.ss ? 'speEcole' : 'inconnu')]);
  const n = d.series ? d.series.length : 0;
  L.push(['bac', 'bacs', (d.niveau === 'Sans bac' ? t('niveauB') : !n ? t('serVoir') : n >= Object.keys(S).length ? t('tousBacs') : esc(court(noms(d.series), 5))) + verdict(i, 'strong'), 'vBac']);
  const z = seuilT(i), mo = f(d, 'moyenne minimale')[0];
  if (z || calculable(d)) L.push(['seuils', 'fSeuils', z ? `${z[0]} ${t('seuilAn', z[1])}<small>${t('approx')}</small>` : t('seuilNon'), z ? 'vSeuils' : 'vCalc']); else L.push(['', 'fSeuils', mo ? `${t('moy')} <bdi dir="ltr">${esc(mo[0])}/20</bdi>${aConf(mo)}` : t('seuilNon')]);
  const st = selT(i); if (st) L.push(['sel', 'fSel', st, 'vPlus']);
  const cl = f(d, 'clôture').filter(e => DATE.test(e[0]))[0], ad = (d.f['adresse de candidature'] || []).filter(e => e[0])[0];
  L.push(['ins', 'inscr', (cl ? t('jusqu', jour(cl[0])) + aConf(cl) + (cl[0] < PROCH ? `<small>${t('pasEnc', PROCH)}</small>` : '') : t('datesNon')) + (ad ? `<small>${lat(ad[0])}</small>` : ''), 'vIns']);
  return L;
}
const seuilT = i => { const d = F[i]; if (!d.se) return null; const y = d.se.reduce((m, s) => { const z = s[1][s[1].length - 1][0]; return z > m ? z : m; }, ''), v = d.se.flatMap(s => s[1].filter(q => q[0] === y).map(q => q[1])).sort((p, q) => parseFloat(p.replace(',', '.')) - parseFloat(q.replace(',', '.'))), z = n => `<bdi dir="ltr">${n}</bdi>`; return [v[0] === v[v.length - 1] ? z(v[0]) : t('a', z(v[0]), z(v[v.length - 1])), y]; };

/* ---------- la page d'une école : le parcours de l'élève, en cinq étapes datées ---------- */
const lienF = (w, c) => `<button type="button" class="lien" data-f="${w}" aria-haspopup="dialog">${t(c)}</button>`;
/* une date passée est toujours présentée comme celle de la dernière session */
const quand = l => { const u = [...new Set(l.map(z => z[0]))], z = l[0]; return !z ? '' : (u.length > 1 ? t('plusD') : t(z[1], jour(z[0]))) + (l.some(y => y[2][5] !== 'A') ? ` (${t('nc')})` : '') + (z[0] < PROCH ? `<small>${t('pasEnc', PROCH)}</small>` : ''); };
const ETAPES = [
  ['e1', () => '', i => { const d = F[i], a = accepte(i), g = (d.f['séries'] || []).filter(e => e[0]), nl = noms(d.series || []), plus = g.length > 1 || nl.length > 7;
    const l = (d.niveau === 'Sans bac' ? t('niveauB') : g.length > 1 || !g.length ? t('serVoir') : esc(court(nl, plus ? 4 : 7)) + marque(g[0]) + (g[0][1] && !plus ? prec(g[0]) : '')) + (d.niveau !== 'Bac' && d.niveau !== 'Sans bac' ? `<br>${t(d.niveau === 'Niveau bac' ? 'niveau' : 'bacOuN')}` : '') + (a === null ? '' : '<br>' + verdict(i, 'strong')) + (plus ? '<br>' + lienF('bac', g.length > 1 ? 'vBac' : 'vSer') : '');
    return (d.series && (parSp(i) || d.series.length < Object.keys(S).length) ? choixBac(1) : '') + FEN.bac[1](i, l); }],
  ['e2', i => quand(ruban(F[i]).filter(z => z[2] === 'dIns' || z[2] === 'dClo').map(z => [z[1] || z[0], 'jusqu', z[3]])) || t('dateNC'), i => { const d = F[i], a = (d.f['adresse de candidature'] || []).filter(e => e[0]).slice(0, 2), r = ruban(d).filter(z => ['dIns', 'dOuv', 'dClo'].includes(z[2])), seul = r.length === 1 && r[0][2] === 'dClo';
    return dl(ligne('site', a.length ? a.map(e => `<div>${adr(e) + marque(e) + prec(e)}</div>`).join('') : `<span class="gris">${t('siteNon')}</span>`), seul && !marque(r[0][3]) && !prec(r[0][3]) ? '' : ligne('periode', r.length ? r.map(([a0, b0, n, e]) => `<b class="date">${b0 ? periode(a0, b0) : n === 'dClo' ? t('jusqu', jour(a0)) : jour(a0)}</b>` + marque(e) + prec(e)).join('<br>') : `<span class="gris">${t('datesNon')}</span>`), ligne('dConf', ruban(d).filter(z => z[2] === 'dConf').map(([a0, b0, , e, e0]) => `<b class="date">${b0 ? periode(a0, b0) : jour(a0)}</b>${marque(e)}${prec(e)}${e0 && e0 !== e ? prec(e0) : ''}`).join('<br>')), ligne('choix', f(d, 'nombre de choix').map(e => esc(e[0]) + marque(e) + prec(e)).join('<br>')), ligne('frais', f(d, 'frais de dossier').map(e => nb(e[0]) + '\u00a0' + esc(x(e[1])) + marque(e)).join('<br>'))) + ul(regles(d, 'Candidature')) + lienF('ins', 'datesP'); }],
  ['e3', i => { const l = ruban(F[i]).filter(z => z[2] === 'dEcr' || z[2] === 'dOral').map(z => [z[0], z[2] === 'dEcr' ? 'ecritLe' : 'oralLe', z[3]]), p = l.length ? l[0][1] : ''; return quand(l.filter(z => z[1] === p)); }, i => { const d = F[i], z = seuilT(i), s = f(d, 'sélection'), co = Object.keys(d.co || {}).length, rg = regles(d, 'Sélection'), dx = ruban(d).filter(y => y[2] === 'dEcr' || y[2] === 'dOral');
    return dl(ligne('methode', (selT(i) ? `<b class="imp">${selT(i)}</b>` : `<span class="gris">${t('inconnu')}</span>`) + s.map(e => marque(e) + (/%|×/.test(e[0]) ? '' : prec(e))).slice(0, 1).join('')), new Set(dx.map(y => y[2])).size > 1 ? ligne('dates', dx.map(y => `<b class="date">${t(y[2] === 'dEcr' ? 'ecritLe' : 'oralLe', y[1] ? periode(y[0], y[1]) : jour(y[0]))}</b>${marque(y[3])}`).join('<br>')) : '', ligne('epreuves', f(d, 'épreuves').filter(e => !/^Aucune/.test(e[0])).map(e => esc(x(e[0])) + marque(e) + prec(e)).join('<br>')), ligne('elim', f(d, 'note éliminatoire').map(e => esc(x(e[1])) + marque(e)).join('<br>')), z ? ligne('fSeuils', `<b class="imp">${z[0]}</b> ${t('seuilAn', z[1])} <small>${t('seuilsS')}</small>${lienF('seuils', 'vSeuils')}`) : calculable(d) ? ligne('calcH', lienF('seuils', 'vCalc')) : '') + ul(rg.map(e => e[1].length > 90 ? [e[0], '', ...e.slice(2)] : e)) + (co || rg.some(e => e[1].length > 90) || s.some(e => /%|×/.test(e[0])) ? lienF('sel', 'vSel') : ''); }],
  ['e4', () => '', i => { const d = F[i], du = f(d, 'durée'), z = lignes(i).find(l => l[1] === 'fSpe'); if (CE[i] && CE[i].s.length || i === 'ofppt') VU[0]++;
    return dl(ligne('duree', du.length ? du.map(e => `<b class="imp">${dureeT(e[0])}</b>` + marque(e)).join('<br>') : d.du ? `<b class="imp">${esc(bi(d.du))}</b>` + guide() : `<span class="gris">${t('inconnu')}</span>`), z ? ligne('fSpe', z[2] + (z[0] ? '<br>' + lienF('spe', 'vSpe') : '')) : '', ligne('cout', f(d, 'coût annuel').map(e => nb(e[0]) + '\u00a0' + esc(x(e[1])) + marque(e)).join('<br>'))) + ul(regles(d, 'Présentation')); }],
  ['e5', () => '', i => { const d = F[i], ms = metDe(i);
    return dl(ligne('diplome', d.di ? `<b class="imp">${esc(bi(d.di))}</b>` + (f(d, 'durée').some(e => e[5] === 'A') ? '' : guide()) : `<span class="gris">${t('inconnu')}</span>`), ms.length ? ligne('mFi', `<ul class="lm">${ms.map(m => `<li><a href="#/metier/${m}">${esc(bi(M[m].n))}</a>${['fst', 'cpge'].includes(i) && /^Ingénieur/.test(M[m].n[0]) ? ` <small>${t('apI')}</small>` : ''}</li>`).join('')}</ul>`) : ''); }]
];
const parcours = i => `<ol class="route">${ETAPES.map(([c, q, g], n) => `<li><div class="qd"><h2><span>${n + 1}</span> ${t(c)}</h2>${(z => z && `<p>${z}</p>`)(q(i))}</div><div class="quoi">${corps(() => g(i))}</div></li>`).join('')}</ol>`;
/* les villes d'une école ; avec une province choisie, celles de l'élève d'abord, les autres au clic */
function listeV(i, l, det) {
  const d = F[i], w = d.web || {}, p = PROV >= 0 && zonee(i), n = v => CE[i] && CE[i].s.length ? (p ? siens(i) : CE[i].c).filter(c => c[2] === v).length : 0, abc = z => [...z].sort((a, b) => nomV(a[0]).localeCompare(nomV(b[0]), k() ? 'ar' : 'fr')), tri = det && l.some(v => v[1]) ? [...l].sort((a, b) => b[1] - a[1]) : i === 'universite' && p ? l : abc(l);
  const li = ([v, q]) => `<li><span>${esc(nomV(v))}${CE[i] && i === 'cpge' ? ` <small>${[...new Set((p ? siens(i) : CE[i].c).filter(c => c[2] === v).map(c => bi(CE[i].s[c[0]][0]).replace(/\s?:.*/, '')))].join(vg())}</small>` : i === 'universite' && CE[i].c.some(c => c[2] === v) ? ` <small>${esc(x(CE[i].c.find(c => c[2] === v)[1]))}${p ? ` – ${compte('fili', n(v))}` : ''}</small>` : n(v) > 1 && !det ? ` <small>${compte('spes', n(v))}</small>` : ''}</span>${det ? q ? `<b>${nb(q)}</b>` : '' : w[v] ? `<a href="http${D.ht.includes(w[v].split('/')[0]) ? 's' : ''}://${esc(w[v])}" target="_blank" rel="noopener noreferrer">${lat(w[v])}<span class="vh"> (${t('nouvelle')})</span></a>` : ''}</li>`;
  const ul2 = z => `<ul class="villes${det ? ' n' : ''}">${z.map(li).join('')}</ul>`, reste = p ? d.v.filter(v => !l.some(z => z[0] === v[0]) && (i !== 'universite' || CE[i].c.some(c => c[2] === v[0]))) : [];
  if (i === 'ofppt') return plier(`${t('nVil')} (${D.OF.v.length})`, D.ZP.map(([f2, a], r) => { const z = D.OF.v.filter(v => v[2] === r); return z.length ? `<h4>${esc(bi([f2, a]))}</h4><p>${z.map(v => esc(bi(v))).join(vg())}</p>` : ''; }).join(''));
  return (p ? `<h3>${esc(t(i === 'universite' ? 'univT' : 'vosV', provN()))}</h3>` : '') + ul2(tri) + (reste.length && !PAPIER ? plier(`${t('autV')} (${reste.length})`, ul2(det ? reste : abc(reste))) : '');
}
const lieux = i => { const d = F[i], l = mesV(i); if (!d.v.length) return `<p>${t('pasVille')}</p>`;
  return `${zonee(i) ? `<p class="note">${t(CE[i].r)}</p>${choixProv(1)}` : ''}${d.li ? `<p class="note">${t('incV')}</p>` : ''}${relief(l, { fen: true })}${i === 'ofppt' ? lienF('spe', 'ofBtn') : ''}${listeV(i, l)}${d.ad ? `<p>${esc(bi(d.ad))}</p>` : ''}`; };

/* ---------- pages ---------- */
const photo = (c, tot) => { const p = D.PH[c]; return `<img src="${p[0]}" alt="${esc(p[1 + k()])}" width="900" height="600"${tot ? '' : ' loading="lazy"'} decoding="async">`; };
const M = D.M, metDe = i => Object.keys(M).filter(m => M[m].e.includes(i)), metDom = n => Object.keys(M).filter(m => F[M[m].e[0]].dom === n);
let LISTE = (lireL('liste') || '').split(' ').filter(i => F[i]);
const fil = (...l) => `<nav class="fil" aria-label="${t('navL')}"><a href="#/">${t('nDom')}</a>${l.map(([h, n]) => ` <span aria-hidden="true">/</span> <a href="${h}">${esc(n)}</a>`).join('')}</nav>`;
const enTete = i => sig(i) ? `${k() ? lat(sig(i)) : esc(sig(i))}` : '';
const uneEcole = i => { const d = F[i], du = f(d, 'durée')[0], z = seuilT(i);
  return `<li data-c="${DOMS[d.dom].c}"><a href="#/ecole/${i}"><span class="qui">${sig(i) ? `<b>${enTete(i)}</b> <span>${esc(nom(i))}</span>` : `<b>${esc(nom(i))}</b>`}${verdict(i, 'em')}</span><span class="ou">${d.v.length ? esc(court(mesV(i).map(v => nomV(v[0])), 2)) : t('variable')}</span><span class="du">${du ? dureeT(du[0]) : d.du ? esc(bi(d.du)) : '–'}</span><span class="di">${d.di ? esc(bi(d.di)) : '–'}</span><span class="se">${z ? `<i>${t('fSeuil')} </i><b>${z[0]}</b> <small>(${z[1]})</small>` : '–'}</span></a></li>`; };
const ecoles = l => `<div class="ecoles"><p class="th" aria-hidden="true"><span>${t('ecole')}</span><span>${t('ville')}</span><span>${t('duree')}</span><span>${t('diplome')}</span><span>${t('fSeuil')}</span></p><ul>${[...l].sort((a, b) => (accepte(a) === false) - (accepte(b) === false)).map(uneEcole).join('')}</ul>${l.some(i => F[i].se) ? `<p class="gris">${t('seuilsN')}</p>` : ''}</div>`;
const bloc = (d, n, l) => `<section data-c="${d.c}"><h2>${esc(bi(d.nom))} <small>${n}</small></h2><ul>${l}</ul></section>`;
/* une école se trouve par son nom, sa ville, sa spécialité, son domaine ou un métier, dans les deux langues */
const motsDe = i => { const d = F[i]; return [d.sigle, ...d.n, i, ...d.v.flatMap(v => [v[0], D.V[v[0]][0]]), ...(d.sp || []).flat(), ...(CE[i] ? CE[i].s.flatMap(z => [...z[0], (D.X[z[0][0]] || [])[1]]) : []), ...(i === 'ofppt' ? [...D.OF.f.flatMap(z => z[0]), ...D.OF.v.flatMap(v => v.slice(0, 2))] : []), ...Object.values(d.es || {}).flat().flatMap(z => [z[0], D.X[z[0]][1]]), ...D.DOM[d.dom], ...metDe(i).flatMap(z => M[z].n)]; };
const tous = q => { const m = plat(q).split(/\s+/).filter(Boolean), ok = i => { const z = plat(motsDe(i).join(' ')); return m.every(y => z.includes(y)); };
  const h = DOMS.slice(0, 10).map(d => [d, d.l.filter(ok)]).filter(z => z[1].length).map(([d, l]) => bloc(d, compte('ecoles', l.length), l.map(i => `<li><a href="#/ecole/${i}"><span>${sig(i) ? `<b>${enTete(i)}</b> ${esc(nom(i))}` : `<b>${esc(nom(i))}</b>`}</span></a></li>`).join(''))).join('') + (m.length ? '' : bloc(DOMS[10], nombre(DOMS[10]), `<li><a href="#/${DOMS[10].r}"><span>${t('ouvrir')}</span></a></li>`));
  return h || `<p>${t('rien')}</p>`; };
const metiers = l => `<ul class="noms">${l.map(m => `<li><a href="#/metier/${m}">${esc(bi(M[m].n))}</a></li>`).join('')}</ul>`;
const dansVille = v => TOUTES.filter(i => F[i].v.some(z => z[0] === v));
const VILLES = Object.keys(D.V).filter(v => dansVille(v).length);
const choixBac = q0 => `<label class="champ"><span>${t(q0 ? 'monBacQ' : 'monBac')}</span><select id="bac"><option value="">${t(q0 ? 'choisir' : 'tousBacs')}</option>${[['gens', c => !c.startsWith('PRO-')], ['pros', c => c.startsWith('PRO-')]].map(([g, q]) => `<optgroup label="${t(g)}">${Object.keys(S).filter(q).map(c => `<option value="${c}"${c === BAC ? ' selected' : ''}>${esc(bi(S[c]))}</option>`).join('')}</optgroup>`).join('')}</select></label>`;
const nombre = d => d.n < 10 ? compte('ecoles', d.l.filter(i => accepte(i) !== false).length) : d.n === 10 ? compte('etabs', D.PV.R.length + D.PV.U.length + D.PV.E.length) : bi(T.minhaty);
const doms = () => `<ul class="doms">${DOMS.map((d, n) => `<li data-c="${d.c}"><a href="#/${d.r}">${photo(d.c, n < 4)}<b>${esc(bi(d.nom))}</b><span>${nombre(d)}</span></a></li>`).join('')}</ul>`;
/* les écoles sur la carte : un domaine, une ville, les écoles ; tout reste sur la même page */
let AT = { d: -1, v: '' };
const dansAt = v => dansVille(v).filter(i => AT.d < 0 || F[i].dom === AT.d), DAT = DOMS.slice(0, 10).filter(d => d.l.some(i => F[i].v.length));
const atlasV = () => { if (AT.v) { const l = dansAt(AT.v); return `<h3 tabindex="-1">${esc(nomV(AT.v))} <small>${compte('ecoles', l.length)}</small></h3><ul class="atl">${l.map(i => `<li data-c="${DOMS[F[i].dom].c}"><a href="#/ecole/${i}">${sig(i) ? `<b>${enTete(i)}</b> ` : ''}<span>${esc(nom(i))}</span></a></li>`).join('')}</ul><button type="button" class="bt" data-av="">${t('retV')}</button>`; }
  const l = VILLES.filter(v => dansAt(v).length).map(v => [nomV(v), v]).sort((a, b) => a[0].localeCompare(b[0], k() ? 'ar' : 'fr')); return `<h3 tabindex="-1">${compte('villes', l.length)}</h3><ul class="atn">${l.map(([n, v]) => `<li><button type="button" data-av="${esc(v)}">${esc(n)} <small>${dansAt(v).length}</small></button></li>`).join('')}</ul>`; };
const atlas = () => `<div class="at3" data-c="${AT.d < 0 ? '' : DOMS[AT.d].c}"><div class="atd"><label class="champ"><span>${t('choixD')}</span><select id="atd"><option value="-1">${t('tousDo')}</option>${DAT.map(d => `<option value="${d.n}"${d.n === AT.d ? ' selected' : ''}>${esc(bi(d.nom))}</option>`).join('')}</select></label><ul>${[{ n: -1, c: '', nom: T.tousDo }, ...DAT].map(d => `<li data-c="${d.c}"><button type="button" data-ad="${d.n}" aria-pressed="${d.n === AT.d}">${esc(bi(d.nom))}</button></li>`).join('')}</ul></div><div>${relief(VILLES.map(v => [v, dansVille(v).length]), { at: true })}</div><div class="atv">${atlasV()}</div></div>`;
const atDomaine = n => { AT.d = n; if (AT.v && !dansAt(AT.v).length) AT.v = ''; const z = document.querySelector('.at3'); z.dataset.c = n < 0 ? '' : DOMS[n].c; z.querySelectorAll('[data-ad]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.ad === n)); $('atd').value = n; z.querySelector('.atv').innerHTML = atlasV(); z.querySelector('.c3').regler(); };
const atVille = (v, carte) => { const de = AT.v; AT.v = v; const z = document.querySelector('.at3'), p = z.querySelector('.atv'); p.innerHTML = atlasV(); z.querySelector('.c3').regler(); const h = (!v && [...p.querySelectorAll('[data-av]')].find(b => b.dataset.av === de)) || p.querySelector('h3'); h.focus({ preventScroll: true }); if (h.getBoundingClientRect().bottom > innerHeight - 60 || h.getBoundingClientRect().top < 60) h.scrollIntoView({ block: carte ? 'center' : 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
/* les dates d'inscription sur une ligne de temps : une ligne par école, dans l'ordre des dates limites */
const calendrier = () => { const L = TOUTES.flatMap(i => ruban(F[i]).filter(z => z[2] === 'dIns' || z[2] === 'dClo').map(([a, b, , e]) => ({ i, e, a: b ? a : '', b: b || a }))).sort((p, q) => p.b.slice(5) < q.b.slice(5) ? -1 : p.b.slice(5) > q.b.slice(5) ? 1 : 0), mo = L.flatMap(z => [z.a || z.b, z.b]).map(z => +z.slice(5, 7)), m0 = Math.min(...mo), nb = Math.max(...mo) - m0 + 1, MC = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  /* la barre commence le matin de l'ouverture et finit le soir de la date limite */
  pos = (z, fin) => (+z.slice(5, 7) - m0 + (+z.slice(8) - (fin ? 0 : 1)) / new Date(+z.slice(0, 4), +z.slice(5, 7), 0).getDate()) / nb * 100, sans = TOUTES.filter(i => !L.some(z => z.i === i));
  return `<div class="cal" style="--nb:${nb}"><div class="cam" aria-hidden="true"><span></span><ol>${Array.from({ length: nb }, (_, j) => `<li>${k() ? MOIS[m0 - 1 + j][1] : MC[m0 - 1 + j]}</li>`).join('')}</ol></div><ol class="cal1">${L.map(({ i, e, a, b }) => `<li data-c="${DOMS[F[i].dom].c}"><a href="#/ecole/${i}/ins">${sig(i) ? `<b>${enTete(i)}</b> ` : ''}<span>${esc(nom(i))}</span></a><p><b class="date">${a ? periode(a, b) : t('jusqu', jour(b))}</b>${marque(e)}${prec(e)}</p><div class="axe" aria-hidden="true"><i style="${a ? `inset-inline-start:${pos(a).toFixed(2)}%;width:${(pos(b, 1) - pos(a)).toFixed(2)}%` : `inset-inline-start:calc(${pos(b, 1).toFixed(2)}% - 7px)`}"></i></div></li>`).join('')}</ol></div>${sans.length ? `<h2>${t('sansD')}</h2><ul class="noms longs">${sans.map(i => `<li><a href="#/ecole/${i}">${esc(tit(i))}</a></li>`).join('')}</ul>` : ''}`; };
/* « Ma liste » : les écoles gardées, côte à côte */
const comparer = l => `<div class="defile" tabindex="0" role="region" aria-label="${t('compare')}"><table class="compare"><thead><tr><td></td>${l.map(i => `<th scope="col" data-c="${DOMS[F[i].dom].c}"><a href="#/ecole/${i}">${enTete(i) || esc(nom(i))}</a><button type="button" class="lien" data-r="${i}">${t('retirer')}<span class="vh"> ${esc(tit(i))}</span></button></th>`).join('')}</tr></thead><tbody>${['fCarte', 'duree', 'diplome', 'bacs', 'fSeuils', 'fSel', 'inscr'].map(c => `<tr><th scope="row">${t(c)}</th>${l.map(i => { const z = lignes(i).find(y => y[1] === c); return `<td>${z ? z[2] : '–'}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>`;

const pages = {
  accueil: () => [t('h1'), `${vues()}<div class="rech"><div class="in outils"><label class="champ large"><span>${t('cher')}</span><input id="q" type="search" placeholder="${t('cherEx')}" autocomplete="off"></label>${choixBac()}</div></div>${alerte()}<div id="liste">${accueilBas()}</div>`, 1],
  domaine: d => [bi(d.nom), `<div data-c="${d.c}">${fil()}<div class="tetiere bande"><div><h1 tabindex="-1">${esc(bi(d.nom))}</h1>${d.n < 10 ? `<p>${t('cliquez')}</p>${choixBac()}${d.l.some(zonee) ? choixProv() : ''}` : ''}</div>${photo(d.c, 1)}</div>${d.n < 10 ? `${ecoles(d.l)}${metDom(d.n).length ? `<h2>${t('mDom')}</h2>${metiers(metDom(d.n))}` : ''}` : d.n === 10 ? prive(d) : aides(d)}</div>`],
  tous: () => [t('nTous'), `<h1 tabindex="-1">${t('nTous')}</h1><p class="chapo">${t('tousS', TOUTES.length)}</p><div class="outils"><label class="champ large"><span>${t('cherL')}</span><input id="qe" type="search" placeholder="${t('cherEx')}" autocomplete="off"></label></div><div class="blocs" id="tous">${tous('')}</div>`],
  metiers: () => [t('nMet'), `<h1 tabindex="-1">${t('nMet')}</h1><p class="chapo">${t('hMetS')}</p><div class="blocs trois">${DOMS.slice(0, 10).filter(d => metDom(d.n).length).map(d => bloc(d, '', metDom(d.n).map(m => `<li><a href="#/metier/${m}"><span>${esc(bi(M[m].n))}</span></a></li>`).join(''))).join('')}</div>`],
  metier: m => { const e = M[m], n = F[e.e[0]].dom; return [bi(e.n), `${fil(['#/metiers', t('nMet')])}<h1 tabindex="-1">${esc(bi(e.n))}</h1><p class="chapo">${esc(bi(e.t))}</p><h2>${t('mEc')}</h2>${ecoles(e.e)}<h2>${t('mAu')}</h2>${metiers(metDom(n).filter(z => z !== m))}`]; },
  villes: () => [t('nVil'), `<h1 tabindex="-1">${t('nVil')}</h1><p>${t('atS')}</p>${atlas()}`],
  dates: () => [t('datesT'), `<h1 tabindex="-1">${t('datesT')}</h1><p class="note">${t('pasEnc', PROCH)}</p>${calendrier()}`],
  ville: v => [t('villeH', nomV(v)), `${fil(['#/villes', t('nVil')])}<h1 tabindex="-1">${esc(t('villeH', nomV(v)))}</h1><p>${t('villeS')}</p><div class="outils">${choixBac()}</div>${ecoles(dansVille(v))}`],
  liste: () => [t('nLis'), `<h1 tabindex="-1">${t('nLis')}</h1>${LISTE.length ? `<p>${t('lisS')}</p>${comparer(LISTE)}` : `<p>${t('lisV')}</p><p><a class="bt" href="#/ecoles">${t('nTous')}</a></p>`}`],
  ecole: i => { const d = F[i], m = DOMS[d.dom], g = LISTE.includes(i); return [tit(i), `<div data-c="${m.c}">${fil(['#/' + m.r, bi(m.nom)])}<div class="tetiere bande"><div><h1 tabindex="-1">${sig(i) ? `<b>${enTete(i)}</b> ` : ''}${esc(nom(i))}</h1><p class="chapo">${esc(bi(d.pr))}</p><p class="actes"><button type="button" class="bt" id="garder" aria-pressed="${g}">${t(g ? 'garde' : 'garder')}</button><button type="button" class="lien" id="impr">${t('imprimer')}</button><button type="button" class="lien" data-f="src" aria-haspopup="dialog">${t('fSrc')}</button></p></div>${photo(m.c, 1)}</div>
<div class="page"><section><h2>${t('parc')}</h2>${parcours(i)}</section><section class="ou2"><h2>${t('ouE')}</h2>${corps(() => lieux(i))}</section></div>
<h2>${t('autres')}</h2><ul class="noms longs">${m.l.filter(j => j !== i).map(j => `<li><a href="#/ecole/${j}">${sig(j) ? `<b>${enTete(j)}</b> ` : ''}${esc(nom(j))}</a></li>`).join('')}</ul></div>`]; },
  seuils: () => [t('hSeu'), `${fil()}<h1 tabindex="-1">${t('hSeu')}</h1><p>${t('seuilsS')}</p>${TOUTES.filter(i => F[i].se).map(i => { const z = seuilT(i); return `<div data-c="${DOMS[F[i].dom].c}">${plier(`<span>${sig(i) ? `<b>${enTete(i)}</b> ` : ''}${esc(nom(i))}</span>${z ? ` <span class="val"><b class="imp">${z[0]}</b> <small>(${z[1]})</small></span>` : ''}`, tabSeuils(i) + `<a href="#/ecole/${i}">${t('ouvrir')}</a>`)}</div>`; }).join('')}`],
  apropos: () => [t('apropos'), `<div class="texte"><h1 tabindex="-1">${t('apropos')}</h1>${T.ap[k()].map(p => `<p>${fin(p).replace('{0}', PROCH)}</p>`).join('')}<p>${D.relu ? t('relu', jour(D.relu, 1)) : t('reluN')}</p><h2>${t('credits')}</h2><p>${t('photosS')}</p><ul>${Object.values(D.PH).map(p => `<li>${esc(p[1 + k()])}${k() ? ': ' : '\u00a0: '}<bdi lang="en">${esc(p[3])}</bdi>, <a href="${esc(p[5])}" target="_blank" rel="noopener noreferrer"><bdi lang="en">${esc(p[4])}</bdi><span class="vh"> (${t('nouvelle')})</span></a></li>`).join('')}</ul></div>`]
};
const accueilBas = () => `<div class="in"><h2 class="tit">${t('choixD')}</h2>${doms()}</div><section class="atlas"><div class="in"><h2 class="tit">${t('parVille')}</h2><p>${t('atS')}</p>${atlas()}</div></section>${chiffres()}<div class="in"><h2 class="tit">${t('hSeu')}</h2><p>${t('seuilsS')}</p><p><a class="bt" href="#/seuils">${t('vSeuT')}</a></p></div>`;
/* grande photo de l'accueil : on fait défiler avec le doigt ou les flèches, rien ne bouge seul */
const vue = (c, titre, texte, h, bouton) => `<li>${photo(c, 1)}<div class="in">${titre}<p>${texte}</p><a class="bt" href="${h}">${bouton}</a></div></li>`;
let vueI = {}; /* image demandée : deux clics rapides avancent bien de deux images */
const vues = () => `<section class="vues"><ul tabindex="-1">${vue('g', `<h1 tabindex="-1">${t('h1c')}</h1>`, t('heroP'), '#/ecoles', t('nTous'))}${[1, 2, 8, 4, 3].map(n => DOMS[n]).map(d => vue(d.c, `<h2>${esc(bi(d.nom))}</h2>`, esc(metDom(d.n).slice(0, 4).map(m => bi(M[m].n)).join(vg())), '#/' + d.r, t('voirEc'))).join('')}</ul><button type="button" data-v="-1" aria-label="${t('vuePrec')}"></button><button type="button" data-v="1" aria-label="${t('vueSuiv')}"></button></section>`;
/* seulement les avis officiels qui le disent eux-mêmes dans faits.csv */
const alerte = () => { const l = TOUTES.flatMap(i => f(F[i], 'clôture').filter(e => DATE.test(e[0]) && e[5] === 'A' && /avant les résultats du bac/i.test(e[1])).map(e => [e[0].slice(5), i, e])).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
  return l.length ? `<section class="alerte"><div class="in"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 2a2 2 0 0 0-2 2v.6A6.5 6.5 0 0 0 5.5 11v5L3 18.5V20h18v-1.500L18.500 16v-5A6.500 6.500 0 0 0 14 4.600V4a2 2 0 0 0-2-2zM9.500 21a2.500 2.500 0 0 0 5 0z"/></svg><div><h2>${t('alerte')}</h2><ul>${l.map(([, i, e]) => `<li><a href="#/ecole/${i}">${sig(i) ? enTete(i) : esc(nom(i))}</a> <b class="date">${jour(e[0])}</b></li>`).join('')}</ul></div><a class="bt" href="#/dates">${t('datesV')}</a></div></section>` : ''; };
const chiffres = () => `<section class="chiffres">${photo('u')}<ul class="in">${[[TOUTES.length, 'cEc', 'ecoles'], [Object.keys(M).length, 'cMe', 'metiers'], [VILLES.length, 'cVi', 'villes'], [D.PV.R.length + D.PV.U.length + D.PV.E.length, 'cPr', DOMS[10].r]].map(([n, c, h]) => `<li><a href="#/${h}"><b>${n}</b> <span>${t(c)}</span></a></li>`).join('')}</ul></section>`;

/* ---------- privé, bourse ---------- */
const PRV = { R: ['prR', p => { const an = (/\d{4}/g[Symbol.match](p[2]) || []).pop(); return an ? t(an > AN ? 'prJ' : 'prV', an) : ''; }], U: ['prU', p => p[3] ? t('prD', (/\d{4}/.exec(p[3]) || [''])[0]) : ''], E: ['prE', p => p[3] ? t('prD', p[3]) : ''] };
const rangs = l => `<ul class="fiche deux">${l.map(([at, a, b]) => `<li><button type="button" ${at} aria-haspopup="dialog"><span class="c">${a}</span><span class="v">${b}</span><span class="l">${t('ouvrir')}</span></button></li>`).join('')}</ul>`;
const prive = d => `<p class="note">${t('prC')}</p>${rangs(Object.keys(PRV).map(c => [`data-p="${c}"`, t(PRV[c][0]), compte('etabs', D.PV[c].length)]))}`;
const listeP = (c, q) => { const m = plat(q).split(/\s+/).filter(Boolean), l = D.PV[c].filter(p => m.every(z => plat(p.join(' ') + ' ' + x(p[1])).includes(z))); return l.length ? l.map(p => `<li><span><b lang="fr" dir="auto">${esc(p[0])}</b> <small>${esc(x(p[1]))}</small></span><small>${PRV[c][1](p)}</small></li>`).join('') : `<li>${t('rien')}</li>`; };
const aides = d => rangs(Object.entries(FA).map(([i, a]) => [`data-a="${i}"`, bi(a.n), bi(a.s)]));

/* ---------- fenêtre ---------- */
let retour = null;
function corps(g) { VU = [0, 0]; let h = g(); if (VU[1] > 1 && !VU[0]) h = `<p class="note">${t('ncT')}</p>` + h.split(` <span class="nc">${t('nc')}</span>`).join(''); return h; }
function ouvrir(titre, sous, h, suite) {
  const d = $('fen'), [e0, e1] = lieu(); d.dataset.c = e0 === 'ecole' && F[e1] ? DOMS[F[e1].dom].c : ''; d.innerHTML = `<div class="hf"><div><p>${esc(sous)}</p><h2 id="tf" tabindex="-1">${esc(titre)}</h2></div><button type="button" class="x">${t('fermer')}</button></div><div class="cf">${h}</div>${suite || ''}`;
  if (!d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); document.documentElement.classList.add('fige'); } $('tf').focus(); d.querySelector('.cf').scrollTop = 0; monter(d);
}
function fermer() { const d = $('fen'); if (d.open) d.close ? d.close() : d.removeAttribute('open'); document.documentElement.classList.remove('fige'); }
function fenetre(i, w) {
  ouvrir(t(FEN[w][0]), tit(i), corps(() => FEN[w][1](i)));
}
const fenP = c => { ouvrir(t(PRV[c][0]), t('dPrive'), `<p class="note">${t('prS')}</p><label class="champ"><span>${t('prQ')}</span><input id="qp" type="search" data-c="${c}" autocomplete="off"></label><ul class="lp">${listeP(c, '')}</ul>`); };
const fenA = i => { ouvrir(bi(FA[i].n), t('dAide'), corps(() => FEN.bac[1](i) + FEN.ins[1](i)) + `<h3>${t('fSrc')}</h3>` + FEN.src[1](i)); };

/* ---------- navigation ---------- */
let ICI = '';
const lieu = () => decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/');
function rendre(foc) {
  const [a, b, w] = lieu(), d = DOMS.find(z => z.r === a), e = a === 'ecole' && F[b], page = e ? 'ecole/' + b : a === 'ville' && D.V[b] ? 'ville/' + b : a === 'metier' && M[b] ? 'metier/' + b : a, cle = [page || '', LG, BAC, PROV].join('|');
  document.documentElement.lang = k() ? 'ar' : 'fr'; document.documentElement.dir = k() ? 'rtl' : 'ltr';
  if (cle !== ICI) {
    const [tt, h, plein] = e ? pages.ecole(b) : d ? pages.domaine(d) : a === 'ville' && D.V[b] ? pages.ville(b) : a === 'metier' && M[b] ? pages.metier(b) : a === 'metiers' ? pages.metiers() : a === 'ecoles' ? pages.tous() : a === 'villes' ? pages.villes() : a === 'dates' ? pages.dates() : a === 'seuils' ? pages.seuils() : a === 'ma-liste' ? pages.liste() : a === 'a-propos' ? pages.apropos() : pages.accueil(), meme = ICI && ICI.split('|')[0] === (page || ''); ICI = cle;
    const moins = new Date(Date.now() - 45 * 864e5).toISOString().slice(0, 10), vieux = moins > D.vu;
    const act = a === 'ecoles' ? 'nTous' : !a || d || e ? 'nDom' : /^metier/.test(a) ? 'nMet' : /^ville/.test(a) ? 'nVil' : a === 'ma-liste' ? 'nLis' : a === 'dates' ? 'nDat' : a === 'seuils' ? 'hSeu' : '';
    const lien = (c, h2) => `<a href="${h2}"${c === act ? ' aria-current="page"' : ''}>${t(c)}${c === 'nLis' ? `<span id="nl">${LISTE.length ? ` (${LISTE.length})` : ''}</span>` : ''}</a>`, MENU = [['nDom', '#/'], ['nMet', '#/metiers'], ['nVil', '#/villes'], ['nDat', '#/dates'], ['hSeu', '#/seuils'], ['nLis', '#/ma-liste']];
    $('tete').innerHTML = `<div class="haut"><div class="in"><a class="logo" href="#/"><b>${t('nom')}</b><span>${t('nonOff')}</span></a><button type="button" id="langue" lang="${k() ? 'fr' : 'ar'}">${T.autre[k()]}</button></div></div>${vieux ? `<p class="vieux">${t('perime', jour(D.vu, 1))}</p>` : ''}`;
    $('barre').innerHTML = `<div class="in"><a class="tous" href="#/ecoles"${act === 'nTous' ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M2 4h4v4H2zM9 4h13v4H9zM2 10h4v4H2zM9 10h13v4H9zM2 16h4v4H2zM9 16h13v4H9z"/></svg>${t('nTous')}</a><button type="button" id="ouvreur" aria-expanded="false" aria-controls="men">${t('menu')}</button><nav class="men" id="men" aria-label="${t('navL')}">${MENU.map(z => lien(...z)).join('')}</nav></div>`;
    $('contenu').innerHTML = plein ? h : `<div class="in corps">${h}</div>`; monter($('contenu')); $('pied').innerHTML = `<div class="in"><div><h2>${t('nom')}</h2><p>${t('pied')}</p></div><div><h2>${t('liens')}</h2><ul>${[['nTous', '#/ecoles'], ...MENU].map(([c, h2]) => `<li><a href="${h2}">${t(c)}</a></li>`).join('')}</ul></div><div><h2>${t('info')}</h2><p>${t('photosS')}</p><p><a href="#/a-propos">${t('apropos')}</a></p></div></div>`; document.querySelector('.saut').textContent = t('saut');
    document.title = (e || d || a ? tt + ' · ' : '') + t('nom'); fermer();
    if (foc && !meme) {
      const r = history.state || {}, q = $('q') || $('qe'); if (r.q && q) { q.value = r.q; filtrer(q); }
      scrollTo(0, r.y || 0); const z = (r.h && document.querySelector(`main a[href="${r.h}"]`)) || document.querySelector('h1'); if (z) z.focus({ preventScroll: true });
    }
  }
  if (e && FEN[w]) fenetre(b, w); else if (e) { fermer(); if (retour) { const z = document.querySelector(`[data-f="${retour}"]`); if (z) z.focus(); retour = null; } }
}
const quitter = () => { const [a, b, w] = lieu(); if (a === 'ecole' && w) { retour = w; if (history.state && history.state.f) history.back(); else location.replace('#/ecole/' + b); } else { fermer(); if (retour) { const z = document.querySelector(retour); if (z) z.focus(); retour = null; } } };
function chercher(q) {
  const m = plat(q).split(/\s+/).filter(Boolean); if (!m.length) { $('liste').innerHTML = accueilBas(); monter($('liste')); return; }
  const ok = l => { const z = plat(l.join(' ')); return m.every(y => z.includes(y)); };
  const l = TOUTES.filter(i => ok(motsDe(i))), ms = Object.keys(M).filter(z => ok(M[z].n));
  $('liste').innerHTML = `<div class="in"><h2 role="status">${t('resultats')}${k() ? ': ' : '\u00a0: '}${compte('ecoles', l.length)}</h2>${ms.length ? `<h3>${t('nMet')}</h3>${metiers(ms)}` : ''}${l.length ? ecoles(l) : `<p>${t('rien')}</p>`}</div>`;
}
const filtrer = n => { if (n.id === 'q') chercher(n.value); else $('tous').innerHTML = tous(n.value); };
/* avant de quitter une liste, on note l'endroit : le bouton retour y ramène l'élève */
history.scrollRestoration = 'manual';
document.addEventListener('click', e => { const z = e.target.closest('a[href^="#/"]'), q = $('q') || $('qe'); if (z) history.replaceState({ ...history.state, y: scrollY, h: z.getAttribute('href'), q: q ? q.value : '' }, ''); }, true);
document.addEventListener('click', e => {
  const g = s => e.target.closest(s), [a, b, w] = lieu(); let z;
  if (z = g('[data-v]')) { const u = document.querySelector('.vues ul'), n = u.children.length, sens = document.documentElement.dir === 'rtl' ? -1 : 1, i = vueI.u === u && Date.now() - vueI.t < 900 ? vueI.i : Math.round(Math.abs(u.scrollLeft) / u.clientWidth), v = (i + +z.dataset.v + n) % n;
    vueI = { u, i: v, t: Date.now() }; u.scrollTo({ left: sens * v * u.clientWidth, behavior: Math.abs(v - i) > 1 || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  else if (z = g('[data-ad]')) atDomaine(+z.dataset.ad);
  else if (z = g('[data-av]')) atVille(z.dataset.av);
  else if (z = g('#ouvreur')) { const o = z.getAttribute('aria-expanded') !== 'true'; z.setAttribute('aria-expanded', o); $('men').classList.toggle('ouvert', o); }
  else if (g('#langue')) { LG = 1 - LG; garder('langue', LG ? 'ar' : 'fr'); rendre(); $('langue').focus(); }
  else if (z = g('[data-f]')) { const dans = $('fen').open, h = `#/ecole/${b}/${z.dataset.f}`; if (dans) { history.replaceState(history.state, '', h); rendre(); } else { history.pushState({ f: 1 }, '', h); rendre(); } }
  else if (z = g('[data-p]')) { retour = `[data-p="${z.dataset.p}"]`; fenP(z.dataset.p); }
  else if (z = g('[data-a]')) { retour = `[data-a="${z.dataset.a}"]`; fenA(z.dataset.a); }
  else if (g('#garder')) { LISTE = LISTE.includes(b) ? LISTE.filter(i => i !== b) : [...LISTE, b]; garder('liste', LISTE.join(' ')); const o = LISTE.includes(b), z2 = $('garder'); z2.setAttribute('aria-pressed', o); z2.textContent = t(o ? 'garde' : 'garder'); $('nl').textContent = LISTE.length ? ` (${LISTE.length})` : ''; }
  else if (z = g('[data-r]')) { LISTE = LISTE.filter(i => i !== z.dataset.r); garder('liste', LISTE.join(' ')); ICI = ''; rendre(); const h = document.querySelector('h1'); if (h) h.focus(); }
  else if (g('.x') || e.target === $('fen')) quitter();
  else if (g('#impr')) print();
  else if (g('.saut')) { e.preventDefault(); $('contenu').focus(); }
});
document.addEventListener('input', e => {
  const n = e.target; if (n.id === 'atd') atDomaine(+n.value); else if (n.id === 'q' || n.id === 'qe') filtrer(n); else if (n.id === 'qp') document.querySelector('.lp').innerHTML = listeP(n.dataset.c, n.value);
  else if (n.id === 'ofv') { OFV = +n.value; $('ofl').innerHTML = ofListe(); }
  else if ('prov' in n.dataset) { PROV = +n.value; garder('prov', PROV < 0 ? '' : PROVS[PROV][0][0]); const s = n.closest('#fen') ? '#fen' : 'main', y = scrollY; rendre(); scrollTo(0, y); document.querySelector(s + ' [data-prov]').focus({ preventScroll: true }); }
  else if (n.id === 'bac') { BAC = n.value; garder('bac', BAC); const q = $('q') && $('q').value; rendre(); if (q) { $('q').value = q; chercher(q); } $('bac').focus(); }
  else if (n.form && n.form.id === 'calc') { const v = s => { s = s.trim().replace(',', '.'); return /^\d{1,2}(\.\d{1,2})?$/.test(s) && +s <= 20 ? +s : null; }, f2 = n.form, a = v(f2.n.value), b = v(f2.r.value), o = f2.querySelector('output'); [f2.n, f2.r].forEach(c => c.setAttribute('aria-invalid', !!c.value && v(c.value) === null)); o.textContent = a !== null && b !== null ? (Math.round((a * 75 + b * 25) + 1e-7) / 100).toFixed(2).replace('.', ',') : (f2.n.value && a === null) || (f2.r.value && b === null) ? t('calcE') : '–'; }
});
document.addEventListener('submit', e => e.preventDefault());
$('fen').addEventListener('cancel', e => { e.preventDefault(); quitter(); });
addEventListener('hashchange', () => rendre(true)); addEventListener('popstate', () => rendre(true));
addEventListener('beforeprint', () => { const [a, b] = lieu(); PAPIER = true; if (a === 'ecole' && F[b]) $('papier').innerHTML = `<h1>${esc(nom(b))} ${sig(b) ? `(${lat(sig(b))})` : ''}</h1>` + [...new Set(['carte', 'etudes', ...lignes(b).map(c => c[0]).filter(Boolean), 'src'])].map(w => `<section><h2>${t(FEN[w][0])}</h2>${corps(() => FEN[w][1](b)).replace(/<details/g, '<details open')}</section>`).join('') + `<p>${t('pied')}</p>`; PAPIER = false; });
addEventListener('afterprint', () => { $('papier').innerHTML = ''; });
{ const l = lireL('langue'); LG = l ? +(l === 'ar') : +/^ar/.test(navigator.language || ''); const b = lireL('bac'); BAC = b && S[b] ? b : ''; const p = lireL('prov'); PROV = PROVS.findIndex(z => z[0][0] === p); }
rendre();
