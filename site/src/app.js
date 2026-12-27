'use strict';
/* ---------- textes : [français, arabe] ---------- */
const T = {
  nom: ['Repères post-bac', 'معالم ما بعد البكالوريا'], autre: ['العربية', 'Français'], saut: ['Aller au contenu', 'الانتقال إلى المحتوى'],
  h1: ['Que faire après le bac ? Choisissez un domaine.', 'ماذا بعد البكالوريا؟ اختر مجالا.'], sous: ['Trouvez votre école : lieu, durée, diplôme, conditions, seuils.', 'ابحث عن مدرستك: المكان والمدة والدبلوم والشروط والعتبات.'],
  cher: ['Chercher une école, un métier ou une ville', 'ابحث عن مدرسة أو مهنة أو مدينة'], cherEx: ['Exemple : ENSA, infirmier, Oujda', 'مثال: ENSA، ممرض، وجدة'], monBac: ['Mon bac', 'شعبتي'], tousBacs: ['Toutes les séries', 'كل الشعب'], pros: ['Bac professionnel', 'البكالوريا المهنية'], gens: ['Bac général et technologique', 'البكالوريا العامة والتكنولوجية'],
  nDom: ['Domaines', 'المجالات'], nMet: ['Métiers', 'المهن'], nVil: ['Villes', 'المدن'], nLis: ['Ma liste', 'لائحتي'], navL: ['Navigation', 'التصفح'], hDom: ['Choisir un domaine', 'اختر مجالا'], hMet: ['Découvrir un métier', 'اكتشف مهنة'], hMetS: ['Cliquez sur un métier pour voir les écoles qui y mènent.', 'انقر على مهنة لترى المدارس التي تؤدي إليها.'], tousM: ['Voir les {0} métiers', 'عرض {0} مهنة'], mEc: ['Les écoles pour ce métier', 'مدارس هذه المهنة'], mAu: ['Métiers proches', 'مهن قريبة'], mDom: ['Métiers de ce domaine', 'مهن هذا المجال'], mFi: ['Métiers possibles après', 'مهن ممكنة بعد الدراسة'], lesE: ['Les écoles', 'المدارس'], garder: ['Ajouter à ma liste', 'إضافة إلى لائحتي'], garde: ['Dans ma liste', 'في لائحتي'], lisV: ['Votre liste est vide. Sur une école, cliquez sur « Ajouter à ma liste ».', 'لائحتك فارغة. في صفحة المدرسة، انقر على «إضافة إلى لائحتي».'], lisS: ['Cette liste reste sur votre appareil.', 'تبقى هذه اللائحة في جهازك.'], voir: ['Voir', 'عرض'], credits: ['Photos', 'الصور'], metiers: [['1 métier', 'métiers'], ['مهنة واحدة', 'مهنتان', 'مهن', 'مهنة']], seuilC: ['Seuil {0}', 'العتبة {0}'],
  ecole: ['École', 'المدرسة'], pasEnc: ['Dates de {0} : pas encore connues', 'تواريخ {0}: غير معروفة بعد'], seuilsN: ['Seuils approximatifs.', 'عتبات تقريبية.'], fSeuil: ['Seuil', 'العتبة'], etAutres: ['et {0} autres', 'و{0} أخرى'], orientC: ['pour un élève de l’Oriental', 'لتلميذ من جهة الشرق'], inscr: ['Inscription', 'التسجيل'], cliquez: ['Cliquez sur une école pour voir ses informations.', 'انقر على مدرسة لترى معلوماتها.'], compare: ['Comparer mes écoles', 'مقارنة مدارسي'], retirer: ['Retirer', 'حذف'], photosS: ['Les photos illustrent les domaines. Elles ne montrent pas les écoles.', 'الصور توضح المجالات فقط، ولا تظهر المدارس.'],
  vCarte: ['Voir la carte', 'عرض الخريطة'], vPlus: ['Voir le détail', 'عرض التفاصيل'], vSpe: ['Voir les spécialités', 'عرض التخصصات'], vBac: ['Voir les conditions', 'عرض الشروط'], vSeuils: ['Voir les seuils', 'عرض العتبات'], vCalc: ['Calculer ma moyenne', 'حساب معدلي'], vIns: ['Dates et papiers', 'التواريخ والوثائق'],
  accueil: ['Accueil', 'الرئيسية'], resultats: ['Résultats', 'النتائج'], rien: ['Aucune école trouvée. Essayez un autre mot.', 'لا توجد نتيجة. جرب كلمة أخرى.'],
  parVille: ['Les écoles par ville', 'المدارس حسب المدينة'], parVilleS: ['Cliquez sur une ville.', 'انقر على مدينة.'], villeH: ['Étudier à {0}', 'الدراسة في {0}'], villeS: ['Écoles de ce site présentes dans cette ville. Il peut en exister d’autres.', 'مدارس هذا الموقع الموجودة في هذه المدينة. قد توجد مدارس أخرى.'],
  ok: ['Votre bac est accepté', 'شعبتك مقبولة'], okSp: ['Votre bac est accepté dans certaines spécialités', 'شعبتك مقبولة في بعض التخصصات'], non: ['Votre bac n’est pas cité', 'شعبتك غير مذكورة'], sansB: ['Possible sans le bac', 'ممكن بدون بكالوريا'],
  fCarte: ['Lieu', 'المكان'], fEtudes: ['Les études', 'الدراسة'], fBac: ['Conditions', 'الشروط'], fSeuils: ['Derniers seuils', 'آخر العتبات'], fSpe: ['Spécialités', 'التخصصات'], fSel: ['Sélection', 'الانتقاء'], fIns: ['S’inscrire', 'التسجيل'], fSrc: ['Sources', 'المصادر'],
  ouvrir: ['Ouvrir', 'فتح'], fermer: ['Fermer', 'إغلاق'], suivant: ['Suivant : {0}', 'التالي: {0}'], autres: ['Dans le même domaine', 'في المجال نفسه'], imprimer: ['Imprimer la fiche', 'طباعة البطاقة'],
  places: ['Places en première année, en {0}', 'مقاعد السنة الأولى في {0}'], place: ['{0} places', '{0} مقعد'], adresse: ['Adresse', 'العنوان'], orient: ['Villes pour un élève de l’Oriental. Dans une autre région, les villes changent.', 'المدن الخاصة بتلميذ من جهة الشرق. في جهة أخرى، تتغير المدن.'], depuisO: ['Depuis l’Oriental', 'من جهة الشرق'], pasVille: ['Le lieu dépend de la spécialité ou de l’affectation.', 'يتغير المكان حسب التخصص أو التعيين.'], variable: ['Lieu variable', 'مكان متغير'],
  duree: ['Durée', 'المدة'], diplome: ['Diplôme', 'الدبلوم'], cout: ['Frais par an', 'المصاريف السنوية'], inconnu: ['Pas trouvé dans nos sources', 'غير موجود في مصادرنا'], aSavoir: ['À savoir', 'للعلم'],
  bacs: ['Bac demandé', 'البكالوريا المطلوبة'], anBac: ['Année du bac', 'سنة البكالوريا'], age: ['Âge', 'السن'], moy: ['Moyenne minimale', 'المعدل الأدنى'], taille: ['Taille minimale', 'القامة الدنيا'], tH: ['garçons {0} m', 'الذكور {0} م'], tF: ['filles {0} m', 'الإناث {0} م'], ageMM: ['de {0} à {1} ans', 'من {0} إلى {1} سنة'], ageM: ['{0} ans au plus', '{0} سنة على الأكثر'], agem: ['{0} ans au moins', '{0} سنة على الأقل'], autresC: ['Autres conditions', 'شروط أخرى'], niveauB: ['Ouvert sans le bac', 'مفتوح بدون بكالوريا'], niveau: ['Niveau bac', 'مستوى البكالوريا'], bacOuN: ['Bac ou niveau bac', 'البكالوريا أو مستواها'], serVoir: ['Selon la spécialité', 'حسب التخصص'],
  seuilsS: ['Seuils approximatifs : ils changent chaque année.', 'عتبات تقريبية: تتغير كل سنة.'], approx: ['approximatif', 'تقريبي'], seuilAn: ['en {0}', 'في {0}'], seuilNon: ['Aucun seuil trouvé', 'لم نجد أي عتبة'], a: ['{0} à {1}', 'من {0} إلى {1}'],
  calcH: ['Ma moyenne de sélection', 'معدل الانتقاء الخاص بي'], nat: ['Examen national', 'الامتحان الوطني'], reg: ['Examen régional', 'الامتحان الجهوي'], calcF: ['75 % national + 25 % régional', '75% للوطني + 25% للجهوي'], calcE: ['Une note est entre 0 et 20.', 'النقطة بين 0 و20.'],
  methode: ['Méthode', 'الطريقة'], calcul: ['Calcul de la note', 'حساب النقطة'], epreuves: ['Épreuves', 'الاختبارات'], elim: ['Note éliminatoire', 'النقطة الإقصائية'], coef: ['Coefficient de chaque bac', 'معامل كل شعبة'], voirAvis: ['Voir l’avis officiel', 'انظر الإعلان الرسمي'], dossier: ['Sur dossier', 'حسب الملف'], concours: ['Concours', 'مباراة'], libre: ['Accès ouvert', 'ولوج مفتوح'],
  site: ['Site d’inscription', 'موقع التسجيل'], siteNon: ['Site non trouvé', 'الموقع غير متوفر'], nouvelle: ['nouvelle fenêtre', 'نافذة جديدة'], dates: ['Les dates', 'التواريخ'], datesS: ['Dernière session connue. Pour {0}, attendez la note officielle.', 'آخر دورة معروفة. بالنسبة إلى {0}، انتظر المذكرة الرسمية.'], datesS2: ['Vérifiez toujours la date sur le site officiel.', 'تحقق دائما من التاريخ في الموقع الرسمي.'], datesNon: ['Dates pas trouvées dans nos sources.', 'لم نجد التواريخ في مصادرنا.'], jusqu: ['Jusqu’au {0}', 'إلى غاية {0}'], frais: ['Frais de dossier', 'مصاريف الملف'], choix: ['Nombre de choix', 'عدد الاختيارات'], papiers: ['Papiers à préparer', 'الوثائق المطلوبة'], apres: ['Après les résultats', 'بعد النتائج'], qui: ['Qui peut s’inscrire', 'من يمكنه التسجيل'],
  dIns: ['Inscription au concours', 'الترشيح'], dPre: ['Liste des présélectionnés', 'لائحة المنتقين'], dConv: ['Convocation', 'الاستدعاء'], dConf: ['Confirmation', 'التأكيد'], dEcr: ['Épreuve écrite', 'الاختبار الكتابي'], dOral: ['Oral', 'الاختبار الشفوي'], dRes: ['Résultats', 'النتائج'], dInsD: ['Dépôt du dossier à l’école', 'إيداع الملف بالمدرسة'], dAme: ['Dernier jour pour améliorer son choix', 'آخر أجل لتحسين الاختيار'], dAtt: ['Fin de la liste d’attente', 'نهاية لائحة الانتظار'], dPap: ['Dernier jour du dossier papier', 'آخر أجل للملف الورقي'], dOuv: ['Ouverture des inscriptions', 'انطلاق التسجيل'], dClo: ['Dernier jour pour s’inscrire', 'آخر أجل للتسجيل'],
  parc: ['Votre parcours, du bac au métier', 'مسارك من البكالوريا إلى المهنة'], parcS: ['Années calculées pour un bac {0}, sans redoublement.', 'سنوات محسوبة لبكالوريا {0} دون تكرار.'], e1: ['Votre bac', 'شعبتك'], e2: ['L’inscription', 'الترشيح'], e3: ['La sélection', 'الانتقاء'], e4: ['Les études', 'الدراسة'], e5: ['Le diplôme et le métier', 'الدبلوم والمهنة'], ouE: ['Où étudier', 'أين تدرس'],
  bacA: ['Bac {0}', 'بكالوريا {0}'], monBacQ: ['Votre bac est-il accepté ?', 'هل شعبتك مقبولة؟'], choisir: ['Choisissez votre série', 'اختر شعبتك'], vSer: ['Voir toutes les séries', 'عرض كل الشعب'], ecritLe: ['Écrit : {0}', 'الكتابي: {0}'], oralLe: ['Oral : {0}', 'الشفوي: {0}'], apI: ['Ingénieur : après un cycle ingénieur.', 'مهندس: بعد سلك المهندسين.'], enAn: ['En {0} :', 'في {0}:'], datesPas: ['dates pas encore connues', 'التواريخ غير معروفة بعد'], ecritJ: ['écrit le {0}', 'الاختبار الكتابي يوم {0}'], oralJ: ['oral le {0}', 'الاختبار الشفوي يوم {0}'], ecritP: ['écrit, plusieurs dates', 'الاختبار الكتابي، عدة تواريخ'], oralP: ['oral, plusieurs dates', 'الاختبار الشفوي، عدة تواريخ'], jAi: ['J’ai', 'عندي'], unBac: ['un bac', 'بكالوريا'], unBacT: ['un bac, toutes séries', 'بكالوريا من أي شعبة'], leNiv: ['le niveau bac', 'مستوى البكالوريا'], bacNiv: ['un bac ou le niveau bac', 'بكالوريا أو مستوى البكالوريا'], leBac: ['Le bac', 'البكالوريا'], pasOb: ['n’est pas obligatoire', 'غير إجبارية'], jeMi: ['Je m’inscris', 'أسجل'], jeMi0: ['Je m’inscris :', 'أسجل:'], sur: ['sur', 'في'], siteNon0: ['site d’inscription pas trouvé', 'لم نجد موقع التسجيل'], selNon: ['Sélection :', 'الانتقاء:'], jEntre: ['J’entre', 'ألتحق'], sansC: ['sans concours', 'بدون مباراة'], onCh: ['On me choisit', 'يتم انتقائي'], inconnu0: ['méthode pas trouvée dans nos sources', 'لم نجد الطريقة في مصادرنا'], jePasse: ['Je passe', 'ينتظرني'], jePasseF: ['Je passe', 'تنتظرني'], jEtudie: ['J’étudie', 'أدرس'], aV: ['à {0}', 'في {0}'], dansV: ['dans {0}', 'في {0}'], jObt: ['J’obtiens', 'أحصل على'], finE: ['À la fin :', 'في النهاية:'], dipNon: ['diplôme pas trouvé dans nos sources', 'لم نجد اسم الدبلوم في مصادرنا'], jeDev: ['Je peux devenir', 'مهنة ممكنة:'], jeDevs: ['Je peux devenir', 'مهن ممكنة:'], ou: [' ou ', ' أو '], totS: ['Au plus tôt en {0}, sans redoublement.', 'في {0} على أقرب تقدير، دون تكرار.'], plusD: ['Plusieurs dates', 'عدة تواريخ'], dateNC: ['Date pas trouvée', 'التاريخ غير متوفر'], deA: ['De {0} à {1}', 'من {0} إلى {1}'], tot: ['Au plus tôt en {0}', 'في {0} على أقرب تقدير'], vSel: ['Voir le détail de la sélection', 'عرض تفاصيل الانتقاء'],
  periode: ['Période', 'الفترة'], datesP: ['Voir toutes les dates et les papiers', 'عرض كل التواريخ والوثائق'], hSeu: ['Seuils des écoles', 'عتبات الانتقاء'], vSeuT: ['Voir les seuils de toutes les écoles', 'عرض عتبات كل المدارس'],
  nc: ['à confirmer', 'يجب التأكد'], ncT: ['À confirmer auprès de l’école.', 'يجب التأكد لدى المدرسة.'], avisDe: ['avis de {0}', 'إعلان {0}'],
  speAnc: ['Liste de {0} : à vérifier auprès de l’école.', 'لائحة سنة {0}: يجب التأكد لدى المدرسة.'], speEcole: ['Chaque école publie sa liste sur son site.', 'تنشر كل مدرسة لائحتها في موقعها.'], estSpe: ['Différentes selon la ville', 'تختلف حسب المدينة'], inc: ['Liste incomplète.', 'اللائحة غير كاملة.'],
  m0: ['Pour le concours', 'للترشيح'], m1: ['Le jour de l’épreuve', 'يوم الاختبار'], m2: ['Pour l’inscription, si admis', 'للتسجيل عند النجاح'],
  lycee: ['Lycée', 'الثانوية'], ville: ['Ville', 'المدينة'], ts: ['Avec le bac : technicien spécialisé', 'بالبكالوريا: تقني متخصص'], tech: ['Sans le bac : technicien', 'بدون بكالوريا: تقني'], internat: ['internat', 'داخلية'],
  srcS: ['Vérifiez toujours sur le site officiel avant de vous inscrire.', 'تحقق دائما من الموقع الرسمي قبل التسجيل.'], srcA: ['Document officiel', 'وثيقة رسمية'], srcI: ['Source non officielle, à confirmer', 'مصدر غير رسمي، يجب التأكد'], num: ['n° {0}', 'رقم {0}'], page: ['page {0}', 'الصفحة {0}'], copie: ['Lire la copie', 'قراءة النسخة'],
  dPrive: ['Écoles privées', 'المدارس الخاصة'], dAide: ['Bourse et logement', 'المنحة والسكن'], prC: ['Autorisée ne veut pas dire reconnue. Seule une école reconnue par l’État donne un diplôme équivalent à un diplôme national.', 'مرخص لها لا يعني معترفا بها. المدرسة المعترف بها من طرف الدولة هي وحدها التي تمنح شهادة معادلة للشهادة الوطنية.'], prR: ['Reconnues par l’État', 'معترف بها من طرف الدولة'], prU: ['Universités privées', 'الجامعات الخاصة'], prE: ['Écoles autorisées', 'مدارس مرخص لها'], prS: ['Liste du guide régional, à confirmer auprès du ministère.', 'لائحة الدليل الجهوي، يجب التأكد منها لدى الوزارة.'], prJ: ['reconnue jusqu’en {0}', 'معترف بها إلى {0}'], prD: ['autorisée en {0}', 'مرخص لها سنة {0}'], prV: ['reconnaissance à vérifier (fin prévue {0})', 'يجب التحقق من الاعتراف (نهايته المتوقعة {0})'], prQ: ['Nom ou ville', 'الاسم أو المدينة'],
  minhaty: ['Bourse Minhaty', 'منحة منحتي'], logement: ['Cité universitaire', 'الحي الجامعي'], minhatyS: ['Une bourse de l’État pour les étudiants.', 'منحة من الدولة للطلبة.'], logementS: ['Une chambre près de l’université.', 'غرفة قرب الجامعة.'],
  pied: ['Site non officiel. Données de @AN, à vérifier avant toute inscription.', 'موقع غير رسمي. معطيات @AN، يجب التحقق منها قبل أي تسجيل.'], apropos: ['À propos', 'حول الموقع'],
  perime: ['Ces données datent du {0}. Vérifiez tout sur le site officiel.', 'هذه المعطيات تعود إلى {0}. تحقق من كل شيء في الموقع الرسمي.'],
  ap: [['Ce site aide les élèves à trouver une école après le bac. Il n’est lié à aucun ministère ni à aucune école.', 'Les dates, conditions et places viennent des notes officielles les plus récentes que nous avons lues, le plus souvent sur des copies. Les autres informations viennent du guide d’orientation de l’Oriental : elles portent la mention « à confirmer ».', 'Les dates de {0} ne sont pas encore connues.', 'Les villes d’affectation sont données pour les élèves de l’Oriental.', 'Aucun compte, aucun traceur. Votre série de bac reste sur votre appareil.', 'Les textes sur les métiers sont écrits par ce site.'], ['يساعد هذا الموقع التلاميذ على إيجاد مدرسة بعد البكالوريا. لا علاقة له بأي وزارة أو مدرسة.', 'التواريخ والشروط والمقاعد مأخوذة من أحدث المذكرات الرسمية التي قرأناها، وغالبا من نسخ منها. باقي المعلومات مأخوذة من دليل التوجيه لجهة الشرق، وتحمل عبارة «يجب التأكد».', 'تواريخ {0} غير معروفة بعد.', 'مدن التعيين خاصة بتلاميذ جهة الشرق.', 'بدون حساب وبدون تتبع. شعبتك تبقى في جهازك.', 'نصوص المهن من تحرير هذا الموقع.']],
  reluN: ['Une personne n’a pas encore relu toutes les données.', 'لم يراجع شخص بعد كل المعطيات.'], relu: ['Données relues par une personne le {0}.', 'راجع شخص المعطيات يوم {0}.'],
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
const bi = e => fin(e[k()]), x = v => { const e = D.X[v]; return fin(e ? e[k()] : v); };
const lat = s => `<bdi dir="ltr" lang="fr">${esc(s).replace(/\./g, '<wbr>.')}</bdi>`;
const nb = n => String(n).replace(/\B(?=(\d{3})+$)/g, k() ? '' : '\u00a0');
const compte = (c, n) => { const [f, a] = T[c]; return k() ? (n === 1 ? a[0] : n === 2 ? a[1] : (n % 100 > 2 && n % 100 < 11) ? n + ' ' + a[2] : n + ' ' + a[3]) : n === 1 ? f[0] : n + '\u00a0' + f[1]; };
const plat = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[’']/g, ' ');
const jour = iso => { const [a, m, j] = iso.split('-').map(Number); return k() ? `${j} ${MOIS[m - 1][1]} ${a}` : `${j === 1 ? '1er' : j}\u00a0${MOIS[m - 1][0]} ${a}`; };
const periode = (a, b) => { if (a === b) return jour(a); const j = z => +z.slice(8), pr = z => !k() && j(z) === 1 ? '1er' : j(z), m = z => MOIS[+z.slice(5, 7) - 1][k()], y = b.slice(0, 4), mem = a.slice(0, 7) === b.slice(0, 7), an = a.slice(0, 4) === y ? '' : ' ' + a.slice(0, 4); return k() ? `من ${j(a)}${mem ? '' : ' ' + m(a) + an} إلى ${j(b)} ${m(b)} ${y}` : `du ${pr(a)}${mem ? '' : '\u00a0' + m(a) + an} au ${pr(b)}\u00a0${m(b)} ${y}`; };
const maj = v => k() ? v : v.charAt(0).toUpperCase() + v.slice(1);
const DATE = /^\d{4}-\d\d-\d\d$/, vg = () => k() ? '، ' : ', ';

/* ---------- domaines ---------- */
const CLES = [...'gsbmacupfjrh'];
const ROUTE = ['grandes-ecoles', 'sante', 'batiment', 'armee', 'arts', 'prepas-bts', 'universite', 'formation-pro', 'agriculture', 'sport', 'prive', 'bourse'];
const TOUTES = Object.keys(F), DOMS = CLES.map((c, n) => ({ c, n, r: ROUTE[n], nom: n < 10 ? D.DOM[n] : T[n === 10 ? 'dPrive' : 'dAide'], l: n < 10 ? TOUTES.filter(i => F[i].dom === n) : [] }));
const nom = i => bi(F[i].n), sig = i => F[i].sigle && !/^FM[PD]$/.test(F[i].sigle) ? F[i].sigle : '', tit = i => sig(i) || nom(i);
const FA = { minhaty: { n: T.minhaty, s: T.minhatyS }, 'logement-universitaire': { n: T.logement, s: T.logementS } };
let BAC = '';
const accepte = i => !BAC || !F[i].series ? null : F[i].series.includes(BAC);

const parSp = (i, bac) => { const g = (F[i].f['séries'] || []).filter(e => e[0]); return ['bts', 'ispits', 'cpge'].includes(i) || g.length > 1 && !(bac && g.every(e => codes(e[0]).includes(BAC))); };
/* « accepté » ne se dit sans réserve que si toutes les spécialités acceptent ce bac */
const verdict = (i, b) => { const a = accepte(i); if (a === null) return ''; const part = a && parSp(i, 1); return `<${b} class="${a ? 'oui' : 'pas'}">${t(part ? 'okSp' : a ? 'ok' : 'non')}</${b}>`; };

/* ---------- valeurs : tout ce qui n'est pas sûr le dit ---------- */
let VU = [0, 0], SRC = null;
const vu = e => { VU[e[5] === 'A' ? 0 : 1]++; };
const marque = e => { vu(e); return e[5] !== 'A' ? ` <span class="nc">${t('nc')}</span>` : e[2] < AN ? ` <span class="nc an">${t('avisDe', e[2])}</span>` : ''; };
const f = (d, c) => { const l = d.f[c] || []; if (l.length < 2) return l; const m = l.reduce((a, e) => e[2] > a ? e[2] : a, ''); const o = l.filter(e => e[2] === m); return o; };
const prec = e => e[1] ? `<small>${esc(x(e[1]))}</small>` : '';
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

/* ---------- contenu de chaque fenêtre ---------- */
const ruban = d => { const L = []; const un = (c, n) => { const l = f(d, c).filter(e => DATE.test(e[0])); l.forEach(e => L.push([e[0], '', n, e])); };
  const ou = f(d, 'ouverture').filter(e => DATE.test(e[0])), cl = f(d, 'clôture').filter(e => DATE.test(e[0]));
  if (ou.length === 1 && cl.length === 1 && ou[0][2] === cl[0][2]) L.push([ou[0][0], cl[0][0], 'dIns', cl[0][5] === 'I' ? cl[0] : ou[0][5] === 'I' ? ou[0] : cl[0], ou[0]]); else { un('ouverture', 'dOuv'); un('clôture', 'dClo'); }
  un('dossier papier limite', 'dPap'); un('confirmation', 'dConf'); un('présélection', 'dPre'); un('convocation', 'dConv'); un('écrit', 'dEcr');
  const pr = (a, b, n) => { const u = f(d, a).filter(e => DATE.test(e[0])), v = f(d, b).filter(e => DATE.test(e[0])); if (u.length === 1 && v.length === 1) L.push([u[0][0], v[0][0], n, v[0]]); else { u.forEach(e => L.push([e[0], '', n, e])); if (!u.length) v.forEach(e => L.push([e[0], '', n, e])); } };
  pr('oral début', 'oral fin', 'dOral'); un('résultats', 'dRes'); pr('inscription début', 'inscription fin', 'dInsD'); un('amélioration des choix', 'dAme'); un("liste d'attente fin", 'dAtt');
  return L.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0); };
const calculable = d => (d.f['sélection'] || []).some(e => e[0] === '75 % examen national + 25 % examen régional');
const formation = i => F[i] || D.aide[i];

const tabSeuils = i => { const l = F[i].se, an = [...new Set(l.flatMap(s => s[1].map(q => q[0])))].sort().reverse();
  return `<table class="tab"><thead><tr><td></td>${an.map(y => `<th scope="col">${y}</th>`).join('')}</tr></thead><tbody>${l.map(([n, a]) => `<tr><th scope="row">${esc(bi(n))}</th>${an.map(y => { const q = a.find(z => z[0] === y); return `<td>${q ? `<bdi dir="ltr">${q[1]}</bdi>` : '–'}</td>`; }).join('')}</tr>`).join('')}</tbody></table>`; };
const FEN = {
  carte: ['fCarte', i => { const d = F[i], pl = d.v.some(v => v[1]), l = d.v, vo = f(d, "villes de l'Oriental"), un = l.length === 1;
    if (!l.length) return `<p>${t('pasVille')}</p>`;
    const tri = pl ? [...l].sort((a, b) => b[1] - a[1]) : l;
    return `<div class="duo"><div class="fond">${carte(l, { noms: true })}</div><div>${d.or ? `<p class="note">${t('orient')}</p>` : ''}${pl ? `<p class="gris">${t('places', (d.pl[0] && f(d, 'places')[0] || [0, 0, AN])[2])}</p>` : ''}<ul class="villes${pl ? ' n' : ''}">${tri.map(([v, n]) => `<li><span>${esc(k() ? D.V[v][0] : v)}</span>${n ? `<b>${nb(n)}</b>` : ''}</li>`).join('')}</ul>${dl(d.ad && un ? ligne('adresse', esc(bi(d.ad))) : d.ad ? ligne('adresse', esc(bi(d.ad))) : '', d.or ? '' : ligne('depuisO', vo.map(e => esc(x(e[0])) + marque(e) + prec(e)).join('<br>')))}</div></div>`; }],
  etudes: ['fEtudes', i => { const d = F[i], du = f(d, 'durée'), c = f(d, 'coût annuel');
    return `<p class="chapo">${esc(bi(d.pr))}</p>${dl(ligne('duree', du.length ? du.map(e => dureeT(e[0]) + marque(e)).join('<br>') : d.du ? esc(bi(d.du)) + guide() : `<span class="gris">${t('inconnu')}</span>`), ligne('diplome', d.di ? esc(bi(d.di)) + (du.some(e => e[5] === 'A') ? '' : guide()) : `<span class="gris">${t('inconnu')}</span>`), ligne('cout', c.map(e => nb(e[0]) + '\u00a0' + esc(x(e[1])) + marque(e)).join('<br>')))}${regles(d, 'Présentation').length ? `<h3>${t('aSavoir')}</h3>${ul(regles(d, 'Présentation'))}` : ''}`; }],
  bac: ['fBac', (i, court1) => { const d = formation(i), s = f(d, 'séries').filter(e => e[0]), mi = f(d, 'âge minimum'), ma = f(d, 'âge maximum'), g = (d.f['séries'] || []).filter(e => e[0]);
    const age = mi.length === 1 && ma.length === 1 ? t('ageMM', mi[0][0], ma[0][0]) + marque(ma[0]) + prec(ma[0]) : [...ma.map(e => t('ageM', e[0]) + marque(e) + prec(e)), ...mi.map(e => t('agem', e[0]) + marque(e) + prec(e))].join('<br>');
    const ta = ['hommes', 'femmes'].map((z, n) => (d.f['taille ' + z] || []).slice(-1).map(e => t(n ? 'tF' : 'tH', esc(e[0])) + marque(e))[0]).filter(Boolean).join('<br>');
    const ser = g.length ? (g.length === 1 ? puces(codes(g[0][0])) + marque(g[0]) + prec(g[0]) : g.map(e => `<h4>${esc(x(e[1]) || t('bacs'))}${marque(e)}</h4>${puces(codes(e[0]))}`).join('')) : F[i] ? `<p>${t('serVoir')}</p>` : '';
    const reste = dl(court1 ? ligne('bacs', court1) : '', ligne('anBac', f(d, 'année du bac').map(e => esc(x(e[0])) + marque(e) + prec(e)).join('<br>')), ligne('age', age), ligne('moy', f(d, 'moyenne minimale').map(e => `<bdi dir="ltr">${esc(e[0])}/20</bdi>` + marque(e) + prec(e)).join('<br>')), ligne('taille', ta));
    if (court1 !== undefined) return reste + ul(regles(d, 'Conditions'));
    return `${F[i] && d.niveau !== 'Bac' ? `<p class="fort">${t(d.niveau === 'Sans bac' ? 'niveauB' : d.niveau === 'Niveau bac' ? 'niveau' : 'bacOuN')}</p>` : ''}${ser ? `<h3>${t('bacs')}</h3>${ser}` : ''}${reste}${regles(d, 'Conditions').length ? `<h3>${t('autresC')}</h3>${ul(regles(d, 'Conditions'))}` : ''}`; }],
  seuils: ['fSeuils', i => { const d = F[i], tab = d.se ? `<p>${t('seuilsS')}</p>${tabSeuils(i)}` : `<p>${t('seuilNon')}.</p>`;
    return tab + (calculable(d) ? `<form class="calc" id="calc"><h3>${t('calcH')}</h3><p class="gris">${t('calcF')}</p><div><label>${t('nat')}<input name="n" inputmode="decimal" autocomplete="off" maxlength="5"></label><label>${t('reg')}<input name="r" inputmode="decimal" autocomplete="off" maxlength="5"></label><output aria-live="polite">–</output></div></form>` : ''); }],
  spe: ['fSpe', i => specialites(i)],
  sel: ['fSel', i => { const d = F[i], s = f(d, 'sélection'), e2 = f(d, 'épreuves'), co = d.co || {};
    return `${dl(ligne('methode', selT(i) || t('voirAvis')), ligne('calcul', s.filter(e => /%|×/.test(e[0])).map(e => esc(x(e[0])) + marque(e)).join('<br>')), ligne('epreuves', e2.map(e => esc(x(e[0])) + marque(e) + prec(e)).join('<br>')), ligne('elim', f(d, 'note éliminatoire').map(e => esc(x(e[1])) + marque(e)).join('<br>')))}${ul(regles(d, 'Sélection'))}${Object.keys(co).length ? `<h3>${t('coef')}</h3>${Object.entries(co).map(([g, v]) => { VU[0]++; return plier(esc(x(g)), `<ul class="coef">${Object.entries(v[0]).sort((a, b) => parseFloat(b[0].replace(',', '.')) - parseFloat(a[0].replace(',', '.'))).map(([c, l]) => `<li><b><bdi dir="ltr">× ${c}</bdi></b><span>${noms(l).map(esc).join(vg())}</span></li>`).join('')}</ul>`); }).join('')}` : ''}`; }],
  ins: ['fIns', i => { const d = formation(i), a = (d.f['adresse de candidature'] || []).filter(e => e[0]), ru = ruban(d), q = f(d, 'qui peut déposer'), der = ru.length ? ru.reduce((m, z) => (z[1] || z[0]) > m ? z[1] || z[0] : m, '') : '';
    const sites = a.length ? a.slice(0, 3).map(e => adr(e) + marque(e) + prec(e)).join('') : `<p class="gris">${t('siteNon')}</p>`;
    const pc = d.pc || [], pa = [0, 1, 2].map(m => { const l = pc.filter(p => p[0] === m); return l.length ? `<h4>${t('m' + m)}</h4><ul class="pts">${l.map(p => `<li>${esc(fin(k() ? p[2] : p[1]))}</li>`).join('')}</ul>` : ''; }).join('');
    return `${q.map(e => `<p class="chapo">${esc(x(e[0]))}.${e[1] ? ' ' + esc(x(e[1])) + '.' : ''}${marque(e)}</p>`).join('')}<h3>${t('site')}</h3><div class="sites">${sites}</div><h3>${t('dates')}</h3>${ru.length ? `<p class="gris">${der.slice(0, 4) < PROCH ? t('datesS', PROCH) : t('datesS2')}</p><ol class="ruban">${ru.map(([a0, b0, n, e, e0]) => `<li><b>${b0 ? periode(a0, b0) : jour(a0)}</b><span>${t(n)}${marque(e)}</span>${prec(e)}${e0 && e0 !== e && e0[1] ? prec(e0) : ''}</li>`).join('')}</ol>` : `<p class="gris">${t('datesNon')}</p>`}${ul(regles(d, 'Dates'))}${dl(ligne('frais', f(d, 'frais de dossier').map(e => nb(e[0]) + '\u00a0' + esc(x(e[1])) + marque(e)).join('<br>')), ligne('choix', f(d, 'nombre de choix').map(e => esc(e[0]) + marque(e) + prec(e)).join('<br>')))}${ul(regles(d, 'Candidature'))}${plier(t('papiers'), pa)}${plier(t('apres'), ul(regles(d, 'Après les résultats')))}`; }],
  src: ['fSrc', i => { const d = formation(i), v = new Map(); const aj = (s, p) => { if (!D.src[s]) return; const g = v.get(s) || v.set(s, new Set()).get(s); if (p) String(p).split(/, | et /).forEach(z => g.add(z)); };
    Object.values(d.f).flat().forEach(e => aj(e[3], e[4])); (d.pc || []).forEach(p => aj(p[3], p[4])); (d.pl || []).forEach(p => aj(p[3], p[4])); if (d.ss) d.ss[0].forEach(s => aj(s, d.ss[1])); if (d.pg) aj('guide-2026', d.pg); if (d.sg) aj('guide-2026', d.sg);
    const off = s => /^(Note|Avis|Guide du candidat|Annexe|Calendrier|Communiqué)/i.test(s[3]) && !/priv/i.test(s[3]);
    return `<p class="note">${t('srcS')}</p><ul class="src">${[...v].map(([s, p]) => { const z = D.src[s], o = !/guide-2026/.test(s) && off(z), n = [...p].sort((a, b) => parseInt(a) - parseInt(b)).join(vg()); return `<li class="${o ? 'o' : ''}"><b>${esc(z[0])}</b><span>${[esc(k() ? z[5] || z[4] : z[4]), z[6] && t('num', isole(esc(z[6]))), z[7] && DATE.test(z[7]) && jour(z[7]), n && t('page', isole(esc(n)))].filter(Boolean).join(' · ')}</span><small>${t(o ? 'srcA' : 'srcI')}${z[1] && /^https?:/.test(z[1]) ? ` · <a href="${esc(z[1])}" target="_blank" rel="noopener noreferrer">${t('copie')}<span class="vh"> (${t('nouvelle')})</span></a>` : ''}</small></li>`; }).join('')}</ul>`; }]
};
const guide = () => { VU[1]++; return ` <span class="nc">${t('nc')}</span>`; };
const dureeT = v => { const m = /^(\d+) (ans?|mois)$/.exec(v); if (!m) return esc(x(v)); const n = +m[1]; return k() ? (m[2] === 'mois' ? n + ' شهرا' : n === 2 ? 'سنتان' : n + ' سنوات') : fin(v); };
const selT = i => { const d = F[i], s = f(d, 'sélection')[0], e = f(d, 'épreuves')[0]; if (i === 'ump') return t('libre'); if (s) return esc(x(/%|×/.test(s[0]) ? s[1] || (e ? e[0] : t('dossier')) : s[0])); return e ? t('concours') : ''; };

/* ---------- spécialités : certaines ont une fiche à ouvrir ---------- */
function parSpe(i) {
  if (i === 'fst' || i === 'licence-education') { const o = new Map(); if (i === 'fst') F.fst.pl.forEach(p => { (o.get(p[1]) || o.set(p[1], []).get(p[1])).push([p[0], p[2]]); }); else Object.entries(D.LE).forEach(([n, l]) => o.set(n, l)); return [...o].map(([n, l]) => [x(n), `<ul class="villes n">${l.map(v => `<li><span>${esc(x(v[0]))}${v[2] ? ` <small>${esc(x(v[2]))}</small>` : ''}</span><b>${nb(v[1])}</b></li>`).join('')}</ul>`, l.length]); }
  if (F[i].es) return Object.entries(F[i].es).sort((a, b) => nomV(a[0]).localeCompare(nomV(b[0]), k() ? 'ar' : 'fr')).map(([v, l]) => [nomV(v), `${(F[i].inc || []).includes(v) ? `<p class="gris">${t('inc')}</p>` : ''}<ul class="villes n">${l.map(z => `<li><span>${esc(x(z[0]))}${k() ? `<br><small lang="fr" dir="ltr">${esc(z[0])}</small>` : ''}</span>${z[1] ? `<b>${nb(z[1])}</b>` : ''}</li>`).join('')}</ul>`, l.length]);
  if (i === 'ispits') return D.I.map(s => [bi(s[0]), dl(ligne('ville', esc(x(s[2]))), ligne('bacs', puces(s[1])))]);
  if (i === 'bts') return D.BT.map(b => [bi(b[0]), dl(ligne('lycee', esc(x(b[2])) + vg() + esc(x(b[3]))), ligne('bacs', puces(b[1]))) + (b[6] ? `<p>${esc(x(b[6]))}</p>` : '')]);
  if (i === 'cpge') return D.CP.map(c => [`${c[0]}${k() ? ': ' : '\u00a0: '}${bi(c[1])}`, dl(ligne('lycee', esc(x(c[2])) + vg() + esc(x(c[3]))), ligne('bacs', esc(x(c[5])))) + (c[6] ? `<p>${esc(x(c[6]))}</p>` : '')]);
  return null;
}
/* une liste officielle de l'année n'a pas besoin de remarque ; une liste ancienne ou du guide, oui */
const anSpe = d => d.ss && D.src[d.ss[0][0]][2] || '';
const speNote = d => { if (d.ss) VU[0]++; return !d.ss ? t('ncT') : +anSpe(d) < AN ? t('speAnc', isole(esc(anSpe(d)))) : ''; };
function specialites(i) {
  const d = F[i], p = parSpe(i);
  if (i === 'ofppt') return `<p class="note">${t('ncT')}</p>` + Object.entries(D.OF).map(([v, l]) => plier(esc(k() ? D.V[v][0] : v), Object.entries(l).map(([n, e]) => `<h4>${esc(x(n))}${e[0] ? ` <small>(${t('internat')})</small>` : ''}</h4>${[1, 2].map(z => e[z].length ? `<p class="gris">${t(z === 1 ? 'ts' : 'tech')}</p><ul class="pts">${e[z].map(q => `<li>${esc(x(q))}</li>`).join('')}</ul>` : '').join('')}`).join(''))).join('');
  if (p) { VU[0]++; return (['ispits', 'bts', 'cpge'].includes(i) ? `<p class="note">${t('orient')}</p>` : `<p class="gris">${/^site-/.test(d.ss && d.ss[0][0]) ? t('ncT') : t('places', AN)}</p>`) + p.map(([n, h]) => plier(esc(n), h)).join(''); }
  return `<ul class="cases">${d.sp.map(s => `<li>${esc(bi(s))}</li>`).join('')}</ul>${(n => n && `<p class="gris">${n}</p>`)(speNote(d))}`;
}
const nSpe = i => i === 'ofppt' ? 0 : (parSpe(i) || F[i].sp || []).length;

/* ---------- la fiche d'une école : une ligne par information, dans l'ordre du guide ---------- */
const nomV = v => k() ? D.V[v][0] : v;
const court = (l, m) => l.length <= m + 1 ? l.join(vg()) : l.slice(0, m).join(vg()) + ' ' + t('etAutres', l.length - m);
const aConf = e => !e || e[5] !== 'A' ? `<small>${t('nc')}</small>` : e[2] < AN ? `<small>${t('avisDe', e[2])}</small>` : '';
/* [fenêtre, titre de la ligne, valeur, texte du lien] */
function lignes(i) {
  const d = F[i], L = [], du = f(d, 'durée')[0], sp = [...new Set((parSpe(i) || (d.sp || []).map(z => [bi(z)])).map(z => esc(z[0].replace(/\u00a0?:.*/, ''))))];
  L.push(d.v.length ? ['carte', 'fCarte', esc(court(d.v.map(v => nomV(v[0])), 6)) + (d.or ? `<small>${t('orientC')}</small>` : ''), 'vCarte'] : ['', 'fCarte', t('pasVille')]);
  const plus = regles(d, 'Présentation').length || f(d, 'coût annuel').length;
  L.push([plus ? 'etudes' : '', 'duree', du ? dureeT(du[0]) + aConf(du) : d.du ? esc(bi(d.du)) + aConf() : t('inconnu'), 'vPlus']);
  L.push(['', 'diplome', d.di ? esc(bi(d.di)) + (du && du[5] === 'A' ? '' : aConf()) : t('inconnu')]);
  if (i === 'ofppt') L.push(['spe', 'fSpe', compte('villes', Object.keys(D.OF).length), 'vSpe']); else if (!d.sans) L.push(sp.length ? ['spe', 'fSpe', (d.es ? t('estSpe') : court(sp, 5)), 'vSpe'] : ['', 'fSpe', t(d.ss ? 'speEcole' : 'inconnu')]);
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
const enAn = (h, d, l) => { const y = d.slice(0, 4), z = new RegExp('\\s' + y + '$'); return grand(`${t('enAn', y)} ${h.replace(z, '')}${l}`); };
const marqueD = e => { const m = marque(e); return m.includes('nc an') ? '' : m; };
const suite = y => !y || y < PROCH ? `<p class="suite">${t('enAn', PROCH)} ${t('datesPas')}</p>` : '';
const anneesDe = d => { const l = [...new Set((f(d, 'durée').length ? f(d, 'durée').map(e => e[0]) : [d.du ? d.du[0] : '']))], m = l.length === 1 && /^(\d+) ans?$/.exec(l[0]); return m ? +m[1] : 0; };
/* la page d'une école : six phrases que l'élève peut dire, du bac au métier.
   Le verbe à gauche, la réponse à droite. [verbe, réponse, détails] */
const ART = [[/^présélection|^récitation|^visite|^course|^épreuve/, 'une '], [/^écrit|^oral|^entretien|^concours|^test physique/, 'un '], [/^test TAFEM/, 'le '], [/^tests/, 'des ']];
const bas = v => v.charAt(0).toLowerCase() + v.slice(1);
const articles = v => bas(v).split(/(, puis |, )/).map(z => { const a = ART.find(y => y[0].test(z)); return a ? a[1] + z : z; }).join('').replace(' et course ', ' et une course ');
const gris = c => `<span class="gris">${t(c)}</span>`;
const ouL = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(vg()) + t('ou') + l[l.length - 1];
const phBac = i => { const d = F[i], sp = parSp(i), tout = !d.series || (!sp && d.series.length === Object.keys(S).length);
  return d.niveau === 'Sans bac' ? [t('leBac'), t('pasOb')] : [t('jAi'), t(d.niveau === 'Bac' ? (d.series && tout ? 'unBacT' : 'unBac') : d.niveau === 'Niveau bac' ? 'leNiv' : 'bacNiv'), tout ? '' : choixBac(1)]; };
const phIns = i => { const a = (F[i].f['adresse de candidature'] || []).filter(e => e[0]).slice(0, 2);
  return a.length ? [t('jeMi'), `${t('sur')} ${a.map(e => adr(e) + marque(e)).join(vg())}`] : [t('jeMi0'), gris('siteNon0')]; };
const phSel = i => { const d = F[i], e = f(d, 'épreuves')[0], z = f(d, 'sélection')[0], c = z ? (/%|×/.test(z[0]) ? z[1] || (e ? e[0] : 'Sur dossier') : z[0]) : e ? 'Concours' : '', m = z || e ? marque(z || e) : '';
  if (i === 'ump') return [t('jEntre'), t('sansC')];
  if (!c) return [t('selNon'), gris('inconnu0')];
  if (/^(Sur dossier|Sélection|Moyenne)/.test(c)) return [t('onCh'), esc(k() ? (c === 'Sur dossier' ? t('dossier') : x(c)).replace(/^انتقاء /, '').replace(/^المعدل/, 'حسب المعدل') : bas(fin(c).replace(/^Sélection /, '').replace(/^Moyenne/, 'sur la moyenne'))) + m];
  return [t(k() && c === 'Concours' ? 'jePasseF' : 'jePasse'), esc(k() ? (c === 'Concours' ? t('concours') : x(c)) : fin(articles(c))) + m]; };
const phEtu = i => { const d = F[i], du = f(d, 'durée'), v = du.length ? du[0][0] : d.du ? d.du[0] : '', l = d.v.map(z => z[0]), m = du.length ? marque(du[0]) : v ? guide() : '';
  const n = v === '2 ans' && k() ? 'سنتين' : du.length ? dureeT(v) : d.du ? bas(esc(bi(d.du))) : '', ou = d.or || !l.length ? '' : l.length === 1 ? t('aV', esc(nomV(l[0]))) : t('dansV', k() && l.length === 2 ? 'مدينتين' : compte('villes', l.length));
  return [t('jEtudie'), [n && n + m, ou].filter(Boolean).join(vg())]; };
const phDip = i => { const d = F[i]; if (!d.di) return [t('finE'), gris('dipNon')];
  const m = f(d, 'durée').some(e => e[5] === 'A') ? '' : guide(), v = bi(d.di);
  if (k()) return [t(/^(ال)?(دبلوم|دكتوراه|إجازة|شهادة)/.test(v) ? 'jObt' : 'finE'), esc(v) + m];
  const a = [[/^Diplôme /, 'le '], [/^Diplômes /, 'les '], [/^Licence/, 'la '], [/^(Doctorat|Brevet)/, 'le ']].find(y => y[0].test(v));
  return [t(a ? 'jObt' : 'finE'), esc(a ? a[1] + bas(v).replace(', puis diplôme', ', puis le diplôme').replace(' ou licence', ' ou la licence').replace(' ou diplôme', ' ou le diplôme') : bas(v)) + m]; };
const phMet = i => { const ms = metDe(i), g = ['fst', 'cpge'].includes(i) && ms.some(m => /^Ingénieur/.test(M[m].n[0]));
  return ms.length ? [t(ms.length > 1 ? 'jeDevs' : 'jeDev'), ouL(ms.map(m => `<a href="#/metier/${m}">${esc(k() ? bi(M[m].n) : bas(bi(M[m].n)))}</a>`)), '', g ? `<p>${t('apI')}</p>` : ''] : null; };
const grand = h => h ? `<p class="grand">${h}</p>` : '';
const PHRASES = [
  i => { const d = F[i], g = (d.f['séries'] || []).filter(e => e[0]), nl = noms(d.series || []), plus = g.length > 1 || nl.length > 7, p = phBac(i), v = p[2] ? verdict(i, 'strong') : '';
    const l = d.niveau === 'Sans bac' ? '' : (g.length > 1 || !g.length ? t('serVoir') : esc(court(nl, plus ? 4 : 7)) + marque(g[0]) + (g[0][1] && !plus ? prec(g[0]) : '')) + (plus ? '<br>' + lienF('bac', g.length > 1 ? 'vBac' : 'vSer') : '');
    return [p[0], p[1], p[2], grand(v) + FEN.bac[1](i, l)]; },
  i => { const d = F[i], r = ruban(d).filter(z => ['dIns', 'dOuv', 'dClo'].includes(z[2])), a = (d.f['adresse de candidature'] || []).filter(e => e[0] && e[1]).slice(0, 2), y = r.length ? r[r.length - 1][1] || r[r.length - 1][0] : '';
    return [...phIns(i), '', a.map(e => `<p class="gris">${esc(x(e[1]))}</p>`).join('') + (r.length ? r.map(([a0, b0, n, e]) => enAn(b0 ? periode(a0, b0) : n === 'dClo' ? bas(t('jusqu', jour(a0))) : jour(a0), b0 || a0, marqueD(e) + prec(e))).join('') : `<p>${t('datesNon')}</p>`) + suite(y)
      + dl(ligne('choix', f(d, 'nombre de choix').map(e => esc(e[0]) + marque(e) + prec(e)).join('<br>')), ligne('frais', f(d, 'frais de dossier').map(e => nb(e[0]) + '\u00a0' + esc(x(e[1])) + marque(e)).join('<br>'))) + ul(regles(d, 'Candidature')) + lienF('ins', 'datesP')]; },
  i => { const d = F[i], z = seuilT(i), s = f(d, 'sélection'), co = Object.keys(d.co || {}).length, rg = regles(d, 'Sélection'), l = ruban(d).filter(z => z[2] === 'dEcr' || z[2] === 'dOral').map(z => [z[0], z[2] === 'dEcr' ? 'ecritJ' : 'oralJ', z[3]]), ty = [...new Set(l.map(z => z[1]))], jr = y => { const q = l.filter(z => z[1] === y), u = new Set(q.map(z => z[0])).size > 1, nc = q.find(z => z[2][5] !== 'A') || q[0]; return enAn(u ? t(y === 'ecritJ' ? 'ecritP' : 'oralP') : t(y, jour(q[0][0])), q[0][0], marqueD(nc[2])); };
    return [...phSel(i), '', (l.length ? ty.map(jr).join('') + suite(l[l.length - 1][0]) : '') + s.slice(0, 1).map(e => /%|×/.test(e[0]) || !e[1] ? '' : `<p>${esc(x(e[1]))}</p>`).join('')
      + dl(ligne('epreuves', f(d, 'épreuves').filter(e => !/^Aucune/.test(e[0])).map(e => esc(x(e[0])) + marque(e) + prec(e)).join('<br>')), ligne('elim', f(d, 'note éliminatoire').map(e => esc(x(e[1])) + marque(e)).join('<br>')), z ? ligne('fSeuils', `${z[0]} ${t('seuilAn', z[1])} <small>${t('seuilsS')}</small>${lienF('seuils', 'vSeuils')}`) : calculable(d) ? ligne('calcH', lienF('seuils', 'vCalc')) : '')
      + ul(rg.map(e => e[1].length > 90 ? [e[0], '', ...e.slice(2)] : e)) + (co || rg.some(e => e[1].length > 90) || s.some(e => /%|×/.test(e[0])) ? lienF('sel', 'vSel') : '')]; },
  i => { const d = F[i], n = anneesDe(d), z = lignes(i).find(l => l[1] === 'fSpe'), sans = !f(d, 'durée').length && !d.du;
    return [...phEtu(i), '', `<div class="etu"><div>${n ? `<ol class="ans" aria-label="${t('deA', PROCH, +PROCH + n)}">${Array.from({ length: n + 1 }, (_, y) => `<li>${+PROCH + y}</li>`).join('')}</ol>` : ''}${villesE(i)}${dl(sans ? ligne('duree', gris('inconnu')) : '', z ? ligne('fSpe', z[2] + (z[0] ? '<br>' + lienF('spe', 'vSpe') : '')) : '', ligne('cout', f(d, 'coût annuel').map(e => nb(e[0]) + '\u00a0' + esc(x(e[1])) + marque(e)).join('<br>')))}${ul(regles(d, 'Présentation'))}</div><div class="ou2">${carteE(i)}</div></div>`]; },
  i => { const n = anneesDe(F[i]); return [...phDip(i), '', n ? `<p>${t('totS', +PROCH + n)}</p>` : '']; },
  phMet
];
/* la remarque « à confirmer » se place sous la phrase, avant les détails */
const parcours = i => `<ol class="route" aria-label="${t('parc')}">${PHRASES.map(g => g(i) && corps(() => { const [v, r, c, h] = g(i); return `<div class="ph"><h2><b>${v}</b> <span>${r}</span></h2>${c || ''}</div>¤<div class="det">${h || ''}</div>`; })).filter(Boolean).map(h => { const m = /^<p class="note">.*?<\/p>/.exec(h), z = m ? h.slice(m[0].length) : h; return `<li>${z.replace('¤', '').replace('<div class="det">', '<div class="det">' + (m ? m[0] : ''))}</li>`; }).join('')}</ol>`;
const carteE = i => F[i].v.length ? `<button type="button" class="carteB" data-f="carte" aria-haspopup="dialog" aria-label="${t('vCarte')}">${carte(F[i].v, { noms: F[i].v.length < 14 })}</button>` : '';
const villesE = i => { const d = F[i], w = d.web || {}, l = d.v.map(v => v[0]); if (!l.length) return `<p>${t('pasVille')}</p>`;
  return `${d.or ? `<p class="note">${t('orient')}</p>` : ''}${l.some(v => w[v]) ? `<ul class="villes sites${l.length > 5 ? ' deux' : ''}">${l.map(v => `<li><span>${esc(nomV(v))}</span>${w[v] ? `<a href="http${D.ht.includes(w[v].split('/')[0]) ? 's' : ''}://${esc(w[v])}" target="_blank" rel="noopener noreferrer">${lat(w[v])}<span class="vh"> (${t('nouvelle')})</span></a>` : ''}</li>`).join('')}</ul>` : l.length > 1 || d.or ? `<p>${l.map(v => esc(nomV(v))).join(vg())}</p>` : ''}${d.ad ? `<p>${esc(bi(d.ad))}</p>` : ''}`; };

/* ---------- pages ---------- */
const photo = (c, tot) => { const p = D.PH[c]; return `<img src="${p[0]}" alt="${esc(p[1 + k()])}" width="900" height="600"${tot ? '' : ' loading="lazy"'} decoding="async">`; };
const M = D.M, metDe = i => Object.keys(M).filter(m => M[m].e.includes(i)), metDom = n => Object.keys(M).filter(m => F[M[m].e[0]].dom === n);
let LISTE = (lireL('liste') || '').split(' ').filter(i => F[i]);
const fil = (...l) => `<nav class="fil" aria-label="${t('navL')}"><a href="#/">${t('nDom')}</a>${l.map(([h, n]) => ` <span aria-hidden="true">/</span> <a href="${h}">${esc(n)}</a>`).join('')}</nav>`;
const enTete = i => sig(i) ? `${k() ? lat(sig(i)) : esc(sig(i))}` : '';
const uneEcole = i => { const d = F[i], du = f(d, 'durée')[0], z = seuilT(i);
  return `<li><a href="#/ecole/${i}"><span class="qui">${sig(i) ? `<b>${enTete(i)}</b> <span>${esc(nom(i))}</span>` : `<b>${esc(nom(i))}</b>`}${verdict(i, 'em')}</span><span class="ou">${d.v.length ? esc(court(d.v.map(v => nomV(v[0])), 2)) : t('variable')}</span><span class="du">${du ? dureeT(du[0]) : d.du ? esc(bi(d.du)) : '–'}</span><span class="di">${d.di ? esc(bi(d.di)) : '–'}</span><span class="se">${z ? `<i>${t('fSeuil')} </i>${z[0]} <small>(${z[1]})</small>` : '–'}</span></a></li>`; };
const ecoles = l => `<div class="ecoles"><p class="th" aria-hidden="true"><span>${t('ecole')}</span><span>${t('ville')}</span><span>${t('duree')}</span><span>${t('diplome')}</span><span>${t('fSeuil')}</span></p><ul>${[...l].sort((a, b) => (accepte(a) === false) - (accepte(b) === false)).map(uneEcole).join('')}</ul>${l.some(i => F[i].se) ? `<p class="gris">${t('seuilsN')}</p>` : ''}</div>`;
const metiers = l => `<ul class="noms">${l.map(m => `<li><a href="#/metier/${m}">${esc(bi(M[m].n))}</a></li>`).join('')}</ul>`;
const ORI = ['Oujda', 'Nador', 'Berkane', 'Driouch', 'Jerada', 'Taourirt', 'Guercif', 'Figuig', 'Touissit'];
const dansVille = v => TOUTES.filter(i => F[i].v.some(z => z[0] === v) && (!F[i].or || ORI.includes(v)));
const VILLES = Object.keys(D.V).filter(v => dansVille(v).length);
const choixBac = q0 => `<label class="champ"><span>${t(q0 ? 'monBacQ' : 'monBac')}</span><select id="bac"><option value="">${t(q0 ? 'choisir' : 'tousBacs')}</option>${[['gens', c => !c.startsWith('PRO-')], ['pros', c => c.startsWith('PRO-')]].map(([g, q]) => `<optgroup label="${t(g)}">${Object.keys(S).filter(q).map(c => `<option value="${c}"${c === BAC ? ' selected' : ''}>${esc(bi(S[c]))}</option>`).join('')}</optgroup>`).join('')}</select></label>`;
const nombre = d => d.n < 10 ? compte('ecoles', d.l.filter(i => accepte(i) !== false).length) : d.n === 10 ? compte('etabs', D.PV.R.length + D.PV.U.length + D.PV.E.length) : bi(T.minhaty);
const doms = () => `<ul class="doms">${DOMS.map((d, n) => `<li><a href="#/${d.r}">${photo(d.c, n < 4)}<b>${esc(bi(d.nom))}</b><span>${nombre(d)}</span></a></li>`).join('')}</ul>`;
const villesP = () => `<div class="villesP"><div>${carte(VILLES.map(v => [v, dansVille(v).length]), { noms: true, lien: true })}</div><ul class="noms">${VILLES.map(v => [nomV(v), v]).sort((a, b) => a[0].localeCompare(b[0], k() ? 'ar' : 'fr')).map(([n, v]) => `<li><a href="#/ville/${encodeURIComponent(v)}">${esc(n)}</a> (${dansVille(v).length})</li>`).join('')}</ul></div>`;
/* « Ma liste » : les écoles gardées, côte à côte */
const comparer = l => `<div class="defile" tabindex="0" role="region" aria-label="${t('compare')}"><table class="compare"><thead><tr><td></td>${l.map(i => `<th scope="col"><a href="#/ecole/${i}">${enTete(i) || esc(nom(i))}</a><button type="button" class="lien" data-r="${i}">${t('retirer')}<span class="vh"> ${esc(tit(i))}</span></button></th>`).join('')}</tr></thead><tbody>${['fCarte', 'duree', 'diplome', 'bacs', 'fSeuils', 'fSel', 'inscr'].map(c => `<tr><th scope="row">${t(c)}</th>${l.map(i => { const z = lignes(i).find(y => y[1] === c); return `<td>${z ? z[2] : '–'}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>`;

const pages = {
  accueil: () => [t('h1'), `<h1 tabindex="-1">${t('h1')}</h1><div class="outils"><label class="champ large"><span>${t('cher')}</span><input id="q" type="search" placeholder="${t('cherEx')}" autocomplete="off"></label>${choixBac()}</div><div id="liste">${accueilBas()}</div>`],
  domaine: d => [bi(d.nom), `${fil()}<div class="tetiere"><div><h1 tabindex="-1">${esc(bi(d.nom))}</h1>${d.n < 10 ? `<p>${t('cliquez')}</p>${choixBac()}` : ''}</div>${photo(d.c, 1)}</div>${d.n < 10 ? `${ecoles(d.l)}${metDom(d.n).length ? `<h2>${t('mDom')}</h2>${metiers(metDom(d.n))}` : ''}` : d.n === 10 ? prive(d) : aides(d)}`],
  metiers: () => [t('nMet'), `<h1 tabindex="-1">${t('nMet')}</h1><p>${t('hMetS')}</p>${DOMS.slice(0, 10).filter(d => metDom(d.n).length).map(d => `<h2>${esc(bi(d.nom))}</h2>${metiers(metDom(d.n))}`).join('')}`],
  metier: m => { const e = M[m], n = F[e.e[0]].dom; return [bi(e.n), `${fil(['#/metiers', t('nMet')])}<h1 tabindex="-1">${esc(bi(e.n))}</h1><p class="chapo">${esc(bi(e.t))}</p><h2>${t('mEc')}</h2>${ecoles(e.e)}<h2>${t('mAu')}</h2>${metiers(metDom(n).filter(z => z !== m))}`]; },
  villes: () => [t('nVil'), `<h1 tabindex="-1">${t('nVil')}</h1><p>${t('parVilleS')}</p>${villesP()}`],
  ville: v => [t('villeH', nomV(v)), `${fil(['#/villes', t('nVil')])}<h1 tabindex="-1">${esc(t('villeH', nomV(v)))}</h1><p>${t('villeS')}</p><div class="outils">${choixBac()}</div>${ecoles(dansVille(v))}`],
  liste: () => [t('nLis'), `<h1 tabindex="-1">${t('nLis')}</h1>${LISTE.length ? `<p>${t('lisS')}</p>${comparer(LISTE)}` : `<p>${t('lisV')}</p>`}`],
  ecole: i => { const d = F[i], m = DOMS[d.dom], g = LISTE.includes(i); return [tit(i), `${fil(['#/' + m.r, bi(m.nom)])}<div class="tetiere"><div><h1 tabindex="-1">${sig(i) ? `<b>${enTete(i)}</b> ` : ''}${esc(nom(i))}</h1><p class="chapo">${esc(bi(d.pr))}</p><p class="actes"><button type="button" class="bt" id="garder" aria-pressed="${g}">${t(g ? 'garde' : 'garder')}</button><button type="button" class="lien" id="impr">${t('imprimer')}</button><button type="button" class="lien" data-f="src" aria-haspopup="dialog">${t('fSrc')}</button></p></div>${photo(m.c, 1)}</div>
${parcours(i)}
<h2>${t('autres')}</h2><ul class="noms longs">${m.l.filter(j => j !== i).map(j => `<li><a href="#/ecole/${j}">${sig(j) ? `<b>${enTete(j)}</b> ` : ''}${esc(nom(j))}</a></li>`).join('')}</ul>`]; },
  seuils: () => [t('hSeu'), `${fil()}<h1 tabindex="-1">${t('hSeu')}</h1><p>${t('seuilsS')}</p>${TOUTES.filter(i => F[i].se).map(i => plier(esc((sig(i) ? sig(i) + ' ' : '') + nom(i)), tabSeuils(i) + `<a href="#/ecole/${i}">${t('ouvrir')}</a>`)).join('')}`],
  apropos: () => [t('apropos'), `<div class="texte"><h1 tabindex="-1">${t('apropos')}</h1>${T.ap[k()].map(p => `<p>${fin(p).replace('{0}', PROCH)}</p>`).join('')}<p>${D.relu ? t('relu', jour(D.relu)) : t('reluN')}</p><h2>${t('credits')}</h2><p>${t('photosS')}</p><ul>${Object.values(D.PH).map(p => `<li>${esc(p[1 + k()])}${k() ? ': ' : '\u00a0: '}<bdi lang="en">${esc(p[3])}</bdi>, <a href="${esc(p[5])}" target="_blank" rel="noopener noreferrer"><bdi lang="en">${esc(p[4])}</bdi><span class="vh"> (${t('nouvelle')})</span></a></li>`).join('')}</ul></div>`]
};
const accueilBas = () => `${doms()}<h2>${t('hSeu')}</h2><p><a href="#/seuils">${t('vSeuT')}</a></p><h2>${t('parVille')}</h2><p>${t('parVilleS')}</p>${villesP()}`;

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
  const d = $('fen'); d.innerHTML = `<div class="hf"><div><p>${esc(sous)}</p><h2 id="tf" tabindex="-1">${esc(titre)}</h2></div><button type="button" class="x">${t('fermer')}</button></div><div class="cf">${h}</div>${suite || ''}`;
  if (!d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); document.documentElement.classList.add('fige'); } $('tf').focus(); d.querySelector('.cf').scrollTop = 0;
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
  const [a, b, w] = lieu(), d = DOMS.find(z => z.r === a), e = a === 'ecole' && F[b], page = e ? 'ecole/' + b : a === 'ville' && D.V[b] ? 'ville/' + b : a === 'metier' && M[b] ? 'metier/' + b : a, cle = page + LG + BAC;
  document.documentElement.lang = k() ? 'ar' : 'fr'; document.documentElement.dir = k() ? 'rtl' : 'ltr';
  if (cle !== ICI) {
    const [tt, h] = e ? pages.ecole(b) : d ? pages.domaine(d) : a === 'ville' && D.V[b] ? pages.ville(b) : a === 'metier' && M[b] ? pages.metier(b) : a === 'metiers' ? pages.metiers() : a === 'villes' ? pages.villes() : a === 'seuils' ? pages.seuils() : a === 'ma-liste' ? pages.liste() : a === 'a-propos' ? pages.apropos() : pages.accueil(), meme = ICI && ICI.startsWith(page) && ICI.length === cle.length; ICI = cle;
    const moins = new Date(Date.now() - 45 * 864e5).toISOString().slice(0, 10), vieux = moins > D.vu;
    const act = !a || d || e ? 'nDom' : /^metier/.test(a) ? 'nMet' : /^ville/.test(a) ? 'nVil' : a === 'ma-liste' ? 'nLis' : '';
    $('tete').innerHTML = `<div class="in"><a class="logo" href="#/">${t('nom')}</a><nav class="men" aria-label="${t('navL')}">${[['nDom', '#/'], ['nMet', '#/metiers'], ['nVil', '#/villes'], ['nLis', '#/ma-liste']].map(([c, h2]) => `<a href="${h2}"${c === act ? ' aria-current="page"' : ''}>${t(c)}${c === 'nLis' ? `<span id="nl">${LISTE.length ? ` (${LISTE.length})` : ''}</span>` : ''}</a>`).join('')}</nav><button type="button" id="langue" lang="${k() ? 'fr' : 'ar'}">${T.autre[k()]}</button></div>${vieux ? `<p class="vieux">${t('perime', jour(D.vu))}</p>` : ''}`;
    $('contenu').innerHTML = h; $('pied').innerHTML = `<div class="in"><p>${t('pied')}</p><p>${t('photosS')} <a href="#/a-propos">${t('apropos')}</a></p></div>`; document.querySelector('.saut').textContent = t('saut');
    document.title = (e || d || a ? tt + ' · ' : '') + t('nom'); fermer();
    if (foc && !meme) { scrollTo(0, 0); const z = document.querySelector('h1'); if (z) z.focus({ preventScroll: true }); }
  }
  if (e && FEN[w]) fenetre(b, w); else if (e) { fermer(); if (retour) { const z = document.querySelector(`[data-f="${retour}"]`); if (z) z.focus(); retour = null; } }
}
const quitter = () => { const [a, b, w] = lieu(); if (a === 'ecole' && w) { retour = w; if (history.state && history.state.f) history.back(); else location.replace('#/ecole/' + b); } else { fermer(); if (retour) { const z = document.querySelector(retour); if (z) z.focus(); retour = null; } } };
function chercher(q) {
  const m = plat(q).split(/\s+/).filter(Boolean); if (!m.length) { $('liste').innerHTML = accueilBas(); return; }
  const ok = l => { const z = plat(l.join(' ')); return m.every(y => z.includes(y)); };
  const l = TOUTES.filter(i => { const d = F[i]; return ok([d.sigle, ...d.n, i, ...d.v.flatMap(v => [v[0], D.V[v[0]][0]]), ...(d.sp || []).flat(), ...Object.values(d.es || {}).flat().flatMap(z => [z[0], D.X[z[0]][1]]), ...D.DOM[d.dom], ...metDe(i).flatMap(z => M[z].n)]); }), ms = Object.keys(M).filter(z => ok(M[z].n));
  $('liste').innerHTML = `<h2 role="status">${t('resultats')}${k() ? ': ' : '\u00a0: '}${compte('ecoles', l.length)}</h2>${ms.length ? `<h3>${t('nMet')}</h3>${metiers(ms)}` : ''}${l.length ? ecoles(l) : `<p>${t('rien')}</p>`}`;
}
document.addEventListener('click', e => {
  const g = s => e.target.closest(s), [a, b, w] = lieu(); let z;
  if (g('#langue')) { LG = 1 - LG; garder('langue', LG ? 'ar' : 'fr'); rendre(); $('langue').focus(); }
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
  const n = e.target; if (n.id === 'q') chercher(n.value); else if (n.id === 'qp') document.querySelector('.lp').innerHTML = listeP(n.dataset.c, n.value);
  else if (n.id === 'bac') { BAC = n.value; garder('bac', BAC); const q = $('q') && $('q').value; rendre(); if (q) { $('q').value = q; chercher(q); } $('bac').focus(); }
  else if (n.form && n.form.id === 'calc') { const v = s => { s = s.trim().replace(',', '.'); return /^\d{1,2}(\.\d{1,2})?$/.test(s) && +s <= 20 ? +s : null; }, f2 = n.form, a = v(f2.n.value), b = v(f2.r.value), o = f2.querySelector('output'); [f2.n, f2.r].forEach(c => c.setAttribute('aria-invalid', !!c.value && v(c.value) === null)); o.textContent = a !== null && b !== null ? (Math.round((a * 75 + b * 25) + 1e-7) / 100).toFixed(2).replace('.', ',') : (f2.n.value && a === null) || (f2.r.value && b === null) ? t('calcE') : '–'; }
});
document.addEventListener('submit', e => e.preventDefault());
$('fen').addEventListener('cancel', e => { e.preventDefault(); quitter(); });
addEventListener('hashchange', () => rendre(true)); addEventListener('popstate', () => rendre(true));
addEventListener('beforeprint', () => { const [a, b] = lieu(); if (a === 'ecole' && F[b]) $('papier').innerHTML = `<h1>${esc(nom(b))} ${sig(b) ? `(${lat(sig(b))})` : ''}</h1>` + [...new Set(['carte', 'etudes', ...lignes(b).map(c => c[0]).filter(Boolean), 'src'])].map(w => `<section><h2>${t(FEN[w][0])}</h2>${corps(() => FEN[w][1](b)).replace(/<details/g, '<details open')}</section>`).join('') + `<p>${t('pied')}</p>`; });
addEventListener('afterprint', () => { $('papier').innerHTML = ''; });
{ const l = lireL('langue'); LG = l ? +(l === 'ar') : +/^ar/.test(navigator.language || ''); const b = lireL('bac'); BAC = b && S[b] ? b : ''; }
rendre();
