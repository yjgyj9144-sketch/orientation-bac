'use strict';
/* ---------- textes : [français, arabe] ---------- */
const T = {
  nom: ['Repères post-bac', 'معالم ما بعد البكالوريا'], autre: ['العربية', 'Français'], saut: ['Aller au contenu', 'الانتقال إلى المحتوى'], nonOff: ['site non officiel', 'موقع غير رسمي'], menu: ['Navigation principale', 'القائمة الرئيسية'],
  nCal: ['Calendrier', 'اليومية'], nComp: ['Comparer', 'مقارنة'], nDos: ['Dossier', 'ملفي'], nMet: ['Sources', 'المصادر'], retenues: ['{0} dans le dossier', '{0} في الملف'],
  pied: ["Site non officiel, sans lien avec un ministère ou une école. Les dates et les règles de @AN viennent de copies de notes et d'avis, avec la page indiquée. Avant toute démarche, vérifier la note de l'année sur le site officiel. Dernière recherche de notes : {0}.",
    'موقع غير رسمي، لا علاقة له بأي وزارة أو مؤسسة. تواريخ وقواعد @AN مأخوذة من نسخ المذكرات والإعلانات، مع ذكر الصفحة. قبل أي خطوة يجب التحقق من مذكرة السنة في الموقع الرسمي. آخر بحث عن المذكرات: {0}.'],
  prive: ['Ni compte, ni traceur. Les choix restent sur cet appareil.', 'بدون حساب وبدون تتبع. الاختيارات تبقى في هذا الجهاز.'], effacer: ['Effacer mes choix', 'مسح اختياراتي'],
  titre: ['En @AN, {0} candidatures sur {1} fermaient avant les résultats du rattrapage.', 'في @AN، أُغلق الترشيح في {0} من أصل {1} قبل ظهور نتائج الدورة الاستدراكية.'],
  chapo: ["Ces dates sont passées. Elles servent à préparer {0} : les notes de {0} ne sont pas encore dans ces données.", 'هذه التواريخ انتهت، والغرض منها الاستعداد لسنة {0}: مذكرات {0} لم تُدرج بعد في هذه المعطيات.'],
  vieux: ["Données arrêtées au {0}. Des notes ont pu paraître depuis : vérifier chaque date sur le site officiel.", 'المعطيات متوقفة عند {0}. ربما صدرت مذكرات بعد ذلك: يجب التحقق من كل تاريخ في الموقع الرسمي.'], perime: ["Ce site préparait l'année {1}, qui est passée. Les données n'ont pas été mises à jour depuis le {0} : ne pas s'en servir pour candidater.", 'أُعد هذا الموقع لسنة {1} التي انتهت. لم تُحيَّن المعطيات منذ {0}: لا يجب الاعتماد عليها للترشيح.'],
  bac70: ['Baccalauréat {0} : dates pas encore dans ces données.', 'بكالوريا {0}: لم تُدرج التواريخ بعد في هذه المعطيات.'], bac7: ['Baccalauréat {0}', 'بكالوريا {0}'], bac7s: ['dates lues sur un site privé', 'تواريخ مقروءة في موقع خاص'], bac7o: ['document officiel', 'الوثيقة الرسمية'],
  maint: ['À vérifier maintenant', 'يجب التحقق الآن'], maintS: ["D'après leurs dernières dates connues, ces dépôts tombent en cette période. Ils peuvent être ouverts, ou déjà fermés.", 'حسب آخر التواريخ المعروفة، يقع هذا الترشيح في هذه الفترة. قد يكون مفتوحا أو مغلقا.'], maintD: ['dernier dépôt connu : {0}', 'آخر ترشيح معروف: {0}'],
  reelT: ['Dépôts de {0} déjà publiés', 'ترشيحات {0} المعلن عنها'], reelS: ["Dates lues dans les notes de l'année. Les autres formations gardent leur repère de @AN.", 'تواريخ مقروءة في مذكرات السنة. باقي التكوينات تحتفظ بمرجع @AN.'], clos: ['dépôt clos', 'انتهى الترشيح'], chapoN: ["Compte fait sur les notes et avis officiels lus en @AN. Pour {0}, {1}.", 'أُنجز الحساب انطلاقا من المذكرات والإعلانات الرسمية المقروءة لسنة @AN. بالنسبة إلى {0}: {1}.'], dejaDate: ['une date déjà publiée', 'dates déjà publiées', 'تاريخ واحد معلن', 'تاريخان معلنان', 'تواريخ معلنة', 'تاريخا معلنا'],
  // filtres
  fil: ['Mon profil', 'وضعيتي'], fSerie: ['Série du bac', 'شعبة البكالوريا'], fProv: ['Province', 'الإقليم'], fDom: ['Domaine', 'المجال'], fSit: ['Situation', 'الوضعية'], fCher: ['École ou spécialité', 'مدرسة أو تخصص'],
  tSerie: ['Toutes les séries', 'كل الشعب'], tProv: ['Non précisée', 'غير محدد'], tDom: ['Tous les domaines', 'كل المجالات'], general: ['Bac général et technologique', 'البكالوريا العامة والتكنولوجية'], pro: ['Bac professionnel', 'البكالوريا المهنية'], autreBac: ['Autre bac, ou bac étranger', 'بكالوريا أخرى أو أجنبية'], oriental: ["Région de l'Oriental", 'جهة الشرق'], ailleurs: ['Autre région du Maroc', 'جهة أخرى بالمغرب'],
  s_: ['Cas général', 'الحالة العامة'], s_ratt: ['Rattrapage', 'الدورة الاستدراكية'], s_sans: ['Sans le bac', 'بدون بكالوريا'], s_anc: ['Bac de {0} ou avant', 'بكالوريا {0} أو أقدم'], plusN: ['{0} de plus', '{0} أخرى'],
  lecture0: ['{0}, dont {1} avec une date de clôture en @AN{2}.', '{0}، منها {1} بتاريخ إغلاق في @AN{2}.'], lecNc: [' ({0} non confirmées)', ' ({0} غير مؤكدة)'], lecNc1: [' (une non confirmée)', ' (واحد غير مؤكد)'], serPro: [['une série professionnelle', 'séries professionnelles', 'e'], ['شعبة مهنية واحدة', 'شعبتان مهنيتان', 'شعب مهنية', 'شعبة مهنية']],
  lecture: ['{0} pour ce profil, dont {1} avec une date de clôture en @AN{2}.', '{0} حسب هذه الوضعية، منها {1} بتاريخ إغلاق في @AN{2}.'], lecture2: ['Selon les documents officiels lus, {0} fermaient avant les résultats du rattrapage.', 'حسب الوثائق الرسمية المقروءة، أُغلق الترشيح في {0} قبل نتائج الدورة الاستدراكية.'], lecture2u: ['Selon les documents officiels lus, une fermait avant les résultats du rattrapage.', 'حسب الوثائق الرسمية المقروءة، أُغلق الترشيح في تكوين واحد قبل نتائج الدورة الاستدراكية.'], lecture20: ['Selon les documents officiels lus, aucune ne fermait avant les résultats du rattrapage.', 'حسب الوثائق الرسمية المقروءة، لم يُغلق أي ترشيح قبل نتائج الدورة الاستدراكية.'],
  zone: ["Les villes d'affectation des autres régions ne sont pas encore dans ces données. Des universités à accès ouvert, seule celle d'Oujda y figure.", 'مدن التوجيه الخاصة بالجهات الأخرى غير متوفرة بعد في هذه المعطيات. ومن بين الجامعات ذات الاستقطاب المفتوح، لا توجد هنا سوى جامعة وجدة.'], vide: ['Aucune formation ne correspond à cette recherche.', 'لا يوجد تكوين مطابق لهذا البحث.'],
  lecF: ['{0} autres ne sont pas ouvertes à ce profil : la liste et les raisons sont plus bas.', 'التكوينات الأخرى ({0}) غير متاحة لهذه الوضعية: اللائحة والأسباب في الأسفل.'], videF: ["Cette recherche trouve des formations, mais aucune n'est ouverte à ce profil. La raison est donnée ci-dessous.", 'يجد هذا البحث تكوينات، لكنها غير متاحة لهذه الوضعية. السبب مذكور أسفله.'],
  ferT: ['Non ouvertes à ce profil', 'غير متاحة لهذه الوضعية'], ferS: ["Selon les règles lues. Une règle peut changer : la note de {0} décide.", 'حسب القواعد المقروءة. يمكن أن تتغير القاعدة: مذكرة {0} هي التي تحسم.'], rSerie: ['série {0} non admise', 'شعبة {0} غير مقبولة'], rBac: ['baccalauréat exigé', 'البكالوريا مطلوبة'], rAnc: ['année du bac demandée : {0}', 'سنة البكالوريا المطلوبة: {0}'], ferD: ['Dans le même domaine, pour ce profil', 'في المجال نفسه، حسب هذه الوضعية'],
  ancOk: ['bac de {0} accepté, pas avant', 'بكالوريا {0} مقبولة، وليس ما قبلها'], ancT: ['toute année de bac acceptée', 'كل سنوات البكالوريا مقبولة'], ancV: ['année du bac à vérifier', 'يجب التحقق من سنة البكالوريا'], ageM: ['{0} au plus', 'السن الأقصى {0}'], raz: ['Tout afficher', 'عرض الكل'],
  // figure
  fig: ['Candidatures, épreuves et résultats en {0}', 'الترشيحات والاختبارات والنتائج في {0}'], graphe: ['Chronogramme', 'مخطط زمني'], tableau: ['Tableau', 'جدول'], parDom: ['Domaines', 'المجالات'], figD: ['Formations par domaine', 'التكوينات حسب المجال'], mDos: ['sur dossier', 'حسب الملف'], mOra: ['dossier, puis oral', 'الملف ثم اختبار شفوي'], mEcr: ['épreuve écrite', 'اختبار كتابي'], cloC: ['clôture {0}', 'الإغلاق {0}'], cloN: ['sans date de clôture en @AN', 'بدون تاريخ إغلاق في @AN'],
  figDs: ["Durée, mode de sélection et clôture de @AN, quand ces données les contiennent. Les métiers visés n'y sont pas : les demander à l'école ou au conseiller d'orientation.", 'المدة وطريقة الانتقاء وتاريخ الإغلاق في @AN، عندما تكون متوفرة في هذه المعطيات. المهن المقصودة غير مذكورة هنا: يجب سؤال المؤسسة أو المستشار في التوجيه.'], vue: ['Présentation', 'طريقة العرض'],
  lDep: ['Dépôt des candidatures', 'فترة الترشيح'], lFin: ['Clôture seule connue', 'تاريخ الإغلاق فقط'], lInc: ['Date non confirmée', 'تاريخ غير مؤكد'], lEcr: ['Épreuve', 'الاختبار'], lRes: ['Résultats', 'النتائج'],
  rep: [['Examen national', 'Résultats, première session', 'Rattrapage', 'Résultats du rattrapage'], ['الامتحان الوطني', 'نتائج الدورة العادية', 'الدورة الاستدراكية', 'نتائج الدورة الاستدراكية']], repN: ['Dates du bac : presse, non confirmées.', 'تواريخ البكالوريا: عن الصحافة، غير مؤكدة.'],
  colF: ['Formation', 'التكوين'], colFin: ['Clôture', 'الإغلاق'], retenir: ['Ajouter {0} au dossier', 'إضافة {0} إلى الملف'], ajout: ['Ajouter au dossier', 'إضافة إلى الملف'], ajoute: ['Dans le dossier', 'موجود في الملف'], jusque: ["jusqu'au {0}", 'إلى غاية {0}'],
  avant: ['Dépôt possible avant les résultats du bac', 'يمكن الترشيح قبل نتائج البكالوريا'], prem: ['Première session exigée', 'يشترط النجاح في الدورة العادية'], serieV: ["Série à vérifier : la liste n'est pas dans ces données", 'يجب التحقق من الشعبة: اللائحة غير متوفرة في هذه المعطيات'], nonConf: ['non confirmé', 'غير مؤكد'],
  sdT: ['Sans date de clôture publiée en {0}', 'بدون تاريخ إغلاق منشور في {0}'], sdS: ["Ces formations existent. Aucune date de {0} n'a été trouvée dans les sources lues.", 'هذه التكوينات موجودة. لم يُعثر على أي تاريخ لسنة {0} في المصادر المقروءة.'], dernier: ['Dernière clôture connue : {0}', 'آخر تاريخ إغلاق معروف: {0}'], aucune: ['Aucune date connue', 'لا يوجد تاريخ معروف'],
  // vigilance
  vigT: ['Ce que montrent les notes de {0}', 'ما تبينه مذكرات {0}'],
  v1: ['Déposer sans attendre les résultats', 'الترشيح دون انتظار النتائج'], v1s: ["Ces notes demandent d'être inscrit en terminale, ou bachelier de l'année précédente. Le résultat du bac n'est pas exigé au moment du dépôt.", 'تشترط هذه المذكرات التسجيل بالسنة الثانية بكالوريا، أو الحصول على بكالوريا السنة السابقة. النتيجة غير مطلوبة عند الترشيح.'],
  v2: ['Répondre à chaque proposition', 'الجواب عن كل اقتراح'], v2s: ['Dans ces procédures, ne pas répondre à temps vaut refus définitif de toutes les places.', 'في هذه المساطر، عدم الجواب داخل الأجل يعتبر رفضا نهائيا لكل المقاعد.'],
  v3: ['Faire la seconde démarche', 'القيام بالخطوة الثانية'], v3s: ['Une confirmation de présence ou un dossier papier est demandé après le dépôt en ligne.', 'يُطلب تأكيد الحضور أو ملف ورقي بعد الترشيح عبر الإنترنت.'],
  v4: ['Repérer les épreuves du même jour', 'الانتباه إلى الاختبارات في اليوم نفسه'], v4s: ['En {0}, les épreuves de ces concours tombaient le même jour.', 'في {0}، جرت اختبارات هذه المباريات في اليوم نفسه.'],
  // fiche
  retour: ['Retour au calendrier', 'الرجوع إلى اليومية'], fDates: ['Dates de {0}', 'تواريخ {0}'], fDates0: ['Dates connues', 'التواريخ المعروفة'], fCond: ["Conditions d'accès", 'شروط الولوج'], fSel: ['Sélection', 'الانتقاء'], fPrat: ['Places, durée et coût', 'المقاعد والمدة والتكلفة'], fReg: ['Règles à connaître', 'قواعد يجب معرفتها'], fRef: ['Références', 'المراجع'], fAvant: ['À déposer sans attendre cette réponse', 'للترشيح دون انتظار هذا الجواب'], fAvantS: ['Même domaine. En @AN, ces dépôts fermaient avant la réponse du {0}.', 'المجال نفسه. في @AN، أُغلقت هذه الترشيحات قبل جواب {0}.'],
  fSuite: ['En cas de réponse négative', 'في حالة جواب سلبي'], fSuiteS: ['En @AN, ces candidatures restaient ouvertes après le {0}, pour le même profil.', 'في @AN، بقيت هذه الترشيحات مفتوحة بعد {0}، حسب الوضعية نفسها.'], fSuiteN: ["La date de la réponse n'est pas dans ces données. En @AN, ces candidatures fermaient après celle-ci ({0}), pour le même profil : les déposer sans attendre.", 'تاريخ الجواب غير متوفر في هذه المعطيات. في @AN، أُغلقت هذه الترشيحات بعد هذا الترشيح ({0})، حسب الوضعية نفسها: يجب إيداعها دون انتظار.'], fSuiteM: ['Même domaine', 'المجال نفسه'], fSuiteA: ['Autres domaines', 'مجالات أخرى'], fSuite0: ['Aucune dans le même domaine.', 'لا يوجد أي منها في المجال نفسه.'],
  fOuv: ["L'université à accès ouvert reçoit tous les bacheliers, sans concours. La faculté dépend de la province où le bac a été obtenu.", 'الجامعة ذات الاستقطاب المفتوح تستقبل كل الحاصلين على البكالوريا، بدون مباراة. تُحدد الكلية حسب الإقليم الذي حُصل فيه على البكالوريا.'], fSpec: ['Spécialités', 'التخصصات'], fPc: ['Pièces à fournir', 'الوثائق المطلوبة'], pcM: [['Pour se porter candidat', "Le jour de l'épreuve", "Pour s'inscrire, si admis"], ['عند الترشيح', 'يوم الاختبار', 'عند التسجيل، في حالة القبول']], pcA: ['liste de {0}', 'لائحة {0}'], pc0: ["La liste des pièces n'est pas dans ces données. Elle est à chercher dans la note de {0}.", 'لائحة الوثائق غير متوفرة في هذه المعطيات. يجب البحث عنها في مذكرة {0}.'], pc1: ['Aucun document officiel lu pour cette formation : la liste des pièces reste à chercher.', 'لم تُقرأ أي وثيقة رسمية حول هذا التكوين: لائحة الوثائق يجب البحث عنها.'],
  fPl: ['Places par ville en {0}', 'المقاعد حسب المدن في {0}'], places: ['places', 'المقاعد'], total: ['Total des places lues', 'مجموع المقاعد المقروءة'], parFil: ['Places par filière', 'المقاعد حسب المسالك'], nFil: [['une filière', 'filières', 'e'], ['مسلك واحد', 'مسلكان', 'مسالك', 'مسلكا']], parFilS: ["Ouvrir une filière pour voir ses villes.", 'يظهر توزيع المدن عند فتح المسلك.'], ville: ['Ville', 'المدينة'], filiere: ['Filière', 'المسلك'],
  fCo: ['Coefficient selon la série', 'المعامل حسب الشعبة'], coS: ["Note de présélection = (75 % de l'examen national + 25 % du régional) × ce coefficient.", 'نقطة الانتقاء الأولي = (75% من الامتحان الوطني + 25% من الجهوي) × هذا المعامل.'], coN: ['série non citée', 'شعبة غير مذكورة'], coeff: ['Coefficient', 'المعامل'],
  fBt: ['Spécialités du BTS', 'تخصصات شهادة التقني العالي'], btS: ["Lycée et ville fixés par la note de {0} pour un élève de l'Oriental.", 'الثانوية والمدينة المحددتان في مذكرة {0} بالنسبة لتلميذ من جهة الشرق.'], btA: ["La note répartit les lycées par région. Seule la répartition de l'Oriental est saisie : les autres villes sont dans la note.", 'توزع المذكرة الثانويات حسب الجهات. لم يُدرج هنا سوى توزيع جهة الشرق: المدن الأخرى موجودة في المذكرة.'], lycee: ['Lycée', 'الثانوية'], btE: ['épreuve possible en plus du dossier', 'اختبار ممكن إضافة إلى الملف'], recrute: ['recrutement : {0}', 'مجال الاستقطاب: {0}'],
  fCp: ['Filières et places en {0}', 'المسالك والمقاعد في {0}'], cpS: ["Affectation d'un élève de l'Oriental.", 'توجيه تلميذ من جهة الشرق.'], parts: ['Part des places par série', 'حصة كل شعبة من المقاعد'],
  fOf: ["Établissements de l'Oriental", 'مؤسسات جهة الشرق'], ofS: ["Liste du seul guide régional, non confirmée. L'offre change chaque année : la vérifier auprès de l'établissement.", 'لائحة مأخوذة من الدليل الجهوي وحده، غير مؤكدة. يتغير العرض كل سنة: يجب التحقق لدى المؤسسة.'], ofA: ["Les établissements des autres régions ne sont pas dans ces données.", 'مؤسسات الجهات الأخرى غير متوفرة في هذه المعطيات.'], ts: ['Technicien spécialisé (bac)', 'تقني متخصص (البكالوريا)'], tc: ['Technicien (niveau terminale)', 'تقني (مستوى السنة الختامية)'], internat: ['internat', 'داخلية'],
  // privé
  prT: ["Enseignement supérieur privé", 'التعليم العالي الخاص'], prC: ["Avant de payer une inscription : un établissement autorisé n'est pas forcément reconnu par l'État.", 'قبل أداء أي مصاريف: المؤسسة المرخص لها ليست بالضرورة معترفا بها من طرف الدولة.'], prL: ["Voir les établissements reconnus et autorisés", 'الاطلاع على المؤسسات المعترف بها والمرخص لها'],
  pr1: ['Autorisé ou reconnu', 'مرخص له أو معترف به'], pr1s: ["L'autorisation permet d'ouvrir. La reconnaissance, limitée dans le temps, donne aux diplômes la même valeur que les diplômes nationaux, selon la presse.", 'الترخيص يسمح بفتح المؤسسة. أما الاعتراف، وهو محدد المدة، فيجعل الشهادات معادلة للشهادات الوطنية، حسب الصحافة.'],
  pr2: ["Trois questions à poser avant de s'inscrire", 'ثلاثة أسئلة قبل التسجيل'], pr2l: [["La reconnaissance couvre-t-elle toutes mes années d'études ? Demander le décret et sa date de fin.", "La filière choisie est-elle accréditée ? Demander la décision et son année.", "Quel est le coût total, frais d'inscription et d'examen compris ? Le demander par écrit."], ['هل يغطي الاعتراف كل سنوات دراستي؟ يجب طلب المرسوم وتاريخ نهايته.', 'هل المسلك المختار معتمد؟ يجب طلب القرار وسنته.', 'ما هي التكلفة الإجمالية، بما فيها مصاريف التسجيل والامتحان؟ يجب طلبها كتابة.']],
  prR: ['Établissements reconnus', 'المؤسسات المعترف بها'], prRs: ["Le guide donne une fin de reconnaissance. Quand elle est passée avant la rentrée {0}, un renouvellement a pu être accordé depuis : cela reste à vérifier, sans conclure que la reconnaissance est perdue.", 'يذكر الدليل نهاية مدة الاعتراف. إذا انتهت قبل دخول {0}، فقد يكون التجديد قد مُنح بعد ذلك: يجب التحقق، دون استنتاج أن الاعتراف قد سُحب.'], prU: ['Universités privées et en partenariat', 'الجامعات الخاصة والمحدثة في إطار الشراكة'], prE: ['Écoles autorisées', 'المدارس المرخص لها'], prEs: ["Liste d'autorisation du guide, année 2024-2025.", 'لائحة الترخيص الواردة في الدليل، موسم 2024-2025.'],
  prF: ["Fin de la reconnaissance", 'نهاية الاعتراف'], prV: ["Rentrée {0}", 'دخول {0}'], prO: ["couverte, selon le guide", 'مشمول، حسب الدليل'], prN: ['à vérifier', 'يجب التحقق'], prQ: ["Nom de l'école ou de la ville", 'اسم المدرسة أو المدينة'], prSrc: ['Toute cette page vient du guide régional, sans note officielle lue : tout y est non confirmé.', 'كل ما في هذه الصفحة مأخوذ من الدليل الجهوي، دون قراءة مذكرة رسمية: كل المعطيات غير مؤكدة.'], prN2: ['{0} sur {1}', '{0} من {1}'], etab: ['Établissement', 'المؤسسة'], depuis: ['autorisé en {0}', 'مرخص له سنة {0}'], prVide: ['Aucun établissement de cette liste ne correspond. Cela ne prouve pas que l\'école n\'est pas autorisée : poser la question au ministère.', 'لا توجد مؤسسة مطابقة في هذه اللائحة. هذا لا يثبت أن المدرسة غير مرخص لها: يجب طرح السؤال على الوزارة.'], fNiv: ['Niveau exigé', 'المستوى المطلوب'],
  ouPour: ['Villes, pour {0}', 'المدن، بالنسبة إلى {0}'], admis: ['Série {0} : admise', 'شعبة {0}: مقبولة'], nonAdmis: ['Série {0} : non admise', 'شعبة {0}: غير مقبولة'], page: ['p. {0}', 'ص {0}'], copie: ['Copie lue (site privé)', 'النسخة المقروءة (موقع خاص)'], du: ['du {0} au {1}', 'من {0} إلى {1}'], sepDate: ['{0} → {1}', '{0} ← {1}'], sansEp: ['sans épreuve', 'بدون اختبار'], pasDate: ['à vérifier', 'يجب التحقق'], nouvelle: ['nouvelle page', 'صفحة جديدة'], refL: ['Référence', 'المرجع'], absent: ['pas dans ces données : à vérifier dans la note', 'غير متوفر في هذه المعطيات: يجب التحقق في المذكرة'], illus: ['Outil du métier : {0}', 'من أدوات المهنة: {0}'], verif: ['À vérifier sur', 'للتحقق'],
  // comparer
  compT: ['Comparer les formations', 'مقارنة التكوينات'], compV: ['Le tableau se remplit avec les formations ajoutées au dossier depuis le calendrier.', 'يُملأ هذا الجدول بالتكوينات المضافة إلى الملف من اليومية.'], compS: ["« à vérifier » : l'information n'est pas dans ces données. Elle peut figurer dans la note de l'année.", '« يجب التحقق »: المعلومة غير متوفرة في هذه المعطيات. يمكن أن توجد في مذكرة السنة.'], oter: ['Retirer', 'إزالة'], voirCal: ['Ouvrir le calendrier', 'فتح اليومية'], critere: ['Critère', 'المعيار'],
  // dossier
  dosT: ['Mon dossier pour {0}', 'ملفي لسنة {0}'], dosV: ['Le dossier est vide. Ajouter une ou plusieurs formations depuis le calendrier : il en sortira un plan daté, à imprimer ou à envoyer.', 'الملف فارغ. بعد إضافة تكوين أو أكثر من اليومية، يظهر هنا مخطط بالتواريخ للطباعة أو الإرسال.'],
  proch: ['Prochaine action', 'الخطوة القادمة'], auj: ["Dès aujourd'hui", 'ابتداء من اليوم'], quand: ['Vers le {0}', 'حوالي {0}'], quoi: ['Ouvrir {0} et chercher la note de {1} pour : {2}.', 'فتح {0} والبحث عن مذكرة {1} الخاصة بـ: {2}.'], quoi0: ["Chercher l'adresse officielle et la note de {0} pour : {1}.", 'البحث عن الموقع الرسمي وعن مذكرة {0} الخاصة بـ: {1}.'],
  p1: ["En {3}, le dépôt allait du {0} au {1}. La date de {2} n'est pas connue ici.", 'في {3}، امتد الترشيح من {0} إلى {1}. تاريخ {2} غير معروف هنا.'], p2: ["En {2}, le dépôt fermait le {0}. La recherche commence trois semaines plus tôt. La date de {1} n'est pas connue ici.", 'في {2}، أُغلق الترشيح يوم {0}. يبدأ البحث قبل ذلك بثلاثة أسابيع. تاريخ {1} غير معروف هنا.'],
  p3: ["La note donne un dépôt du {0} au {1}. À confirmer sur le site officiel avant de déposer.", 'تحدد المذكرة الترشيح من {0} إلى {1}. يجب التأكد في الموقع الرسمي قبل الترشيح.'], p4: ["La note donne une clôture le {0}. À confirmer sur le site officiel avant de déposer.", 'تحدد المذكرة الإغلاق يوم {0}. يجب التأكد في الموقع الرسمي قبل الترشيح.'], avantLe: ['Avant le {0}', 'قبل {0}'], leJour: ['Le {0}', 'يوم {0}'], quoiR: ['Déposer sa candidature sur {0} pour : {1}.', 'وضع الترشيح في {0} بالنسبة إلى: {1}.'], quoiR0: ["Chercher l'adresse officielle et déposer sa candidature pour : {0}.", 'البحث عن الموقع الرسمي ووضع الترشيح بالنسبة إلى: {0}.'],
  icsN: ['Vérifier la note {0} : {1}', 'التحقق من مذكرة {0}: {1}'], icsF: ['Vérifier que la candidature {0} est déposée : {1}', 'التحقق من وضع ترشيح {0}: {1}'],
  rappel: ['Ajouter les rappels à mon agenda', 'إضافة التذكيرات إلى يوميتي'], rappelN: ['{0}. Chaque rappel dit « vérifier », jamais « dernier jour ».', '{0}. كل تذكير يقول « تحقق » ولا يقول أبدا « آخر يوم ».'],
  aSurv: ['Points à surveiller', 'نقط تستدعي الانتباه'], conflit: ['{1} : épreuves le même jour, le {0}. Vérifier les dates de {2} avant de choisir.', '{1}: اختبارات في اليوم نفسه، يوم {0}. يجب التحقق من تواريخ {2} قبل الاختيار.'], conf: ['{0} : confirmer sa présence, sinon la candidature est perdue. Dernier délai connu : {1}.', '{0}: يجب تأكيد الحضور، وإلا يضيع الترشيح. آخر أجل معروف: {1}.'], papier: ['{0} : dossier papier demandé en plus. Dernier délai connu : {1}.', '{0}: يلزم أيضا ملف ورقي. آخر أجل معروف: {1}.'], silence: ['{0} : ne pas répondre à une proposition vaut refus définitif.', '{0}: عدم الجواب عن اقتراح يعتبر رفضا نهائيا.'], premD: ['{0} : mention exigée à la première session.', '{0}: تُشترط الميزة في الدورة العادية.'],
  poids: ["Poids des examens dans la présélection", 'وزن الامتحانات في الانتقاء الأولي'], nat: ['Examen national', 'الامتحان الوطني'], reg: ['Régional', 'الجهوي'], poidsS: ['Règle des notes lues, pour {0}.', 'قاعدة المذكرات المقروءة بالنسبة إلى {0}.'],
  planT: ['Plan de candidature', 'مخطط الترشيح'], planS: ["Une case vide dans la colonne {0} se complète à la main, quand la note de l'année paraît.", 'كل خانة فارغة في عمود {0} تُملأ باليد عند صدور مذكرة السنة.'], cF: ['Formation', 'التكوين'], cOu: ['Où déposer', 'مكان الترشيح'], c26: ['Dernier dépôt connu', 'آخر ترشيح معروف'], c27: ['Dépôt en {0}', 'الترشيح في {0}'], fermait: ['clôture le {0}', 'الإغلاق يوم {0}'], sansDate: ['pas de date', 'بدون تاريخ'], ncP: ['Ces dates ne sont pas confirmées.', 'هذه التواريخ غير مؤكدة.'], dosPc: ['Pièces à préparer', 'الوثائق الواجب إعدادها'], dosPcS: ["Listes des documents de {0} : la note de {1} peut les changer. Les cases cochées restent sur cet appareil.", 'لوائح مأخوذة من وثائق {0}: يمكن أن تغيرها مذكرة {1}. تبقى الخانات المؤشر عليها محفوظة في هذا الجهاز.'], dosPc0: ['Liste à chercher dans la note, absente de ces données : {0}.', 'لائحة غير متوفرة في هذه المعطيات، يجب البحث عنها في المذكرة: {0}.'], adresseN: ['adresse à chercher', 'العنوان يجب البحث عنه'],
  aides: ['Logement et bourse', 'السكن والمنحة'], bourse: ['Bourse Minhaty', 'منحة منحتي'],
  logement: ['Chambre universitaire', 'السكن الجامعي'], imprimer: ['Imprimer', 'طباعة'], envoyer: ['Envoyer à ma famille', 'إرسال إلى عائلتي'], copieOk: ['Texte copié. Il reste à le coller dans un message.', 'تم نسخ النص. يكفي لصقه في رسالة.'], copieKo: ["L'envoi n'a pas abouti. L'impression reste possible.", 'تعذر الإرسال. الطباعة ما زالت ممكنة.'],
  // méthode
  metT: ['Méthode et sources', 'المنهجية والمصادر'], m1: ['Objet', 'الموضوع'], m1s: ["Ce site rassemble {0} informations sur {1} formations accessibles après le baccalauréat, à partir d'un guide régional d'orientation et de {2} notes, avis et pages d'écoles.", 'يجمع هذا الموقع {0} معلومة حول {1} تكوينا متاحا بعد البكالوريا، انطلاقا من دليل جهوي للتوجيه ومن {2} مذكرة وإعلانا وصفحة.'],
  m2: ['Règle de preuve', 'قاعدة الإثبات'], m2s: ["Les dates, conditions, villes et places viennent du document le plus récent émis par l'administration ou l'école. Le guide sert à dresser la liste des formations. Quand les deux se contredisent, la note est affichée et l'écart est consigné dans les données du projet. Ce que seul le guide ou un site privé affirme porte la mention « non confirmé ».", 'التواريخ والشروط والمدن والمقاعد مأخوذة من أحدث وثيقة صادرة عن الإدارة أو المؤسسة. الدليل يُستعمل لحصر لائحة التكوينات. عند التعارض تُعرض المذكرة ويُسجل الفرق في معطيات المشروع. كل ما ينفرد به الدليل أو موقع خاص يحمل عبارة « غير مؤكد ».'],
  m3: ['Contrôle', 'المراقبة'], m3s: ["Les informations critiques (dates, âge, séries, moyennes) ont été lues deux fois : à l'œil sur l'image de la page, puis par un programme de reconnaissance de texte. Un autre programme compare chaque valeur affichée au fichier de données.", 'المعلومات الحاسمة (التواريخ، السن، الشعب، المعدلات) قُرئت مرتين: بالعين على صورة الصفحة، ثم ببرنامج للتعرف على النص. ويقارن برنامج آخر كل قيمة معروضة بملف المعطيات.'],
  m4: ['Limites', 'الحدود'], m4l: [["Les notes ont été lues sur des copies publiées par un site privé : la note originale fait foi.", "Aucune note de {0} n'est encore intégrée.", "Les villes d'affectation, les lycées du BTS et des classes préparatoires et les établissements de l'OFPPT ne sont renseignés que pour l'Oriental.", "Les listes de l'OFPPT et de l'enseignement privé viennent du seul guide régional.", "Les dates du baccalauréat viennent de la presse et d'un site privé : elles restent à confirmer.", "La lecture et la saisie ont été faites avec l'aide d'une intelligence artificielle. {1}", "Ce site dit comment entrer, pas ce que l'on devient : les métiers, les salaires et les chances de réussite n'y sont pas.", "Une erreur reste possible. Le site ne remplace ni la note officielle, ni un conseiller d'orientation."], ['قُرئت المذكرات في نسخ منشورة بموقع خاص: المذكرة الأصلية هي المرجع.', 'لم تُدرج بعد أي مذكرة لسنة {0}.', 'مدن التوجيه وثانويات شهادة التقني العالي والأقسام التحضيرية ومؤسسات التكوين المهني متوفرة بالنسبة لجهة الشرق فقط.', 'لوائح التكوين المهني والتعليم الخاص مأخوذة من الدليل الجهوي وحده.', 'تواريخ البكالوريا مأخوذة عن الصحافة وعن موقع خاص: يجب تأكيدها.', 'تمت القراءة وإدخال المعطيات بمساعدة الذكاء الاصطناعي. {1}', 'يشرح هذا الموقع شروط الولوج، ولا يذكر ما بعد التكوين: لا يتضمن المهن ولا الأجور ولا حظوظ النجاح.', 'الخطأ يبقى ممكنا. لا يعوض الموقع المذكرة الرسمية ولا المستشار في التوجيه.']],
  reluN: ['La relecture complète par une personne reste à faire.', 'المراجعة الكاملة من طرف شخص لم تُنجز بعد.'], relu: ['Les dates, conditions et adresses officielles ont été relues par une personne, le {0}.', 'راجع شخص التواريخ والشروط والعناوين الرسمية يوم {0}.'],
  m5: ['Citer ce travail', 'الإحالة على هذا العمل'], m5s: ['Repères post-bac. Calendrier et conditions des formations accessibles après le baccalauréat au Maroc, données de @AN, version du {0}.', 'معالم ما بعد البكالوريا. تواريخ وشروط التكوينات المتاحة بعد البكالوريا بالمغرب، معطيات @AN، نسخة {0}.'], m6: ['Documents lus', 'الوثائق المقروءة'], num: ['n° {0}', 'رقم {0}'], et: [' et ', ' و'], plus: ['{0} et {1} autres', '{0} و{1} غيرها'], second: ['second site', 'الموقع الثاني'],
};
const CH = { 'ouverture': ['Ouverture du dépôt', 'فتح الترشيح'], 'clôture': ['Clôture du dépôt', 'إغلاق الترشيح'], 'dossier papier limite': ['Dossier papier, limite', 'آخر أجل للملف الورقي'], 'présélection': ['Présélection', 'الانتقاء الأولي'], 'convocation': ['Convocation', 'الاستدعاء'], 'confirmation début': ['Confirmation, début', 'بداية التأكيد'], 'confirmation fin': ['Confirmation, fin', 'نهاية التأكيد'], 'écrit': ['Épreuve écrite', 'الاختبار الكتابي'], 'oral début': ['Oral, début', 'بداية الشفوي'], 'oral fin': ['Oral, fin', 'نهاية الشفوي'], 'résultats': ['Résultats', 'النتائج'], 'inscription début': ['Inscription, début', 'بداية التسجيل'], 'inscription fin': ['Inscription, fin', 'نهاية التسجيل'], "liste d'attente fin": ["Liste d'attente, fin", 'نهاية لائحة الانتظار'],
  'séries': ['Séries admises', 'الشعب المقبولة'], 'qui peut déposer': ['Qui peut déposer', 'من يمكنه الترشيح'], 'année du bac': ['Année du bac', 'سنة البكالوريا'], 'âge minimum': ['Âge minimum', 'السن الأدنى'], 'âge maximum': ['Âge maximum', 'السن الأقصى'], 'moyenne minimale': ['Moyenne minimale', 'المعدل الأدنى'], 'taille hommes': ['Taille, hommes', 'القامة، الذكور'], 'taille femmes': ['Taille, femmes', 'القامة، الإناث'],
  'sélection': ['Mode de sélection', 'طريقة الانتقاء'], 'épreuves': ['Épreuves', 'مواد الاختبار'], 'note éliminatoire': ['Note éliminatoire', 'النقطة الإقصائية'], 'nombre de choix': ['Nombre de choix', 'عدد الاختيارات'], 'places': ['Places', 'المقاعد'], 'durée': ['Durée', 'المدة'], 'frais de dossier': ['Frais de dossier', 'مصاريف الملف'], 'coût annuel': ['Coût par an', 'التكلفة السنوية'], "villes de l'Oriental": ["Villes, pour l'Oriental", 'المدن بالنسبة لجهة الشرق'], 'adresse de candidature': ['Adresse de dépôt', 'عنوان الترشيح'], 'règle': ['Règle', 'قاعدة'] };
const C_ = Object.keys(CH), DATES = C_.slice(0, 14), COND = C_.slice(14, 22), SEL = C_.slice(22, 26), PRAT = C_.slice(26, 32);
const NAT = { 'Note ministérielle': 'مذكرة وزارية', 'Avis de concours': 'إعلان مباراة', "Texte d'un site privé": 'نص من موقع خاص', 'Guide régional': 'دليل جهوي', 'Presse': 'مقال صحفي', "Site de l'école, extrait": 'مقتطف من موقع المؤسسة' };
const NIV = { 'Bac': ['Baccalauréat', 'البكالوريا'], 'Bac ou niveau bac': ['Baccalauréat, ou niveau terminale selon le diplôme', 'البكالوريا، أو مستوى السنة الختامية حسب الدبلوم'], 'Niveau bac': ['Niveau terminale, sans le bac', 'مستوى السنة الختامية، بدون بكالوريا'], 'Sans bac': ['Sans le bac', 'بدون بكالوريا'] };
const MOIS = [['janvier', 'يناير', 'janv.'], ['février', 'فبراير', 'févr.'], ['mars', 'مارس', 'mars'], ['avril', 'أبريل', 'avr.'], ['mai', 'ماي', 'mai'], ['juin', 'يونيو', 'juin'], ['juillet', 'يوليوز', 'juil.'], ['août', 'غشت', 'août'], ['septembre', 'شتنبر', 'sept.'], ['octobre', 'أكتوبر', 'oct.'], ['novembre', 'نونبر', 'nov.'], ['décembre', 'دجنبر', 'déc.']];

/* ---------- état ---------- */
const CLE = 'reperes-post-bac', VIDE = () => ({ l: '', serie: '', prov: '', dom: '', sit: '', r: [], p: [], vue: 'graphe' });
let S = VIDE(), Q = '';
const cleP = z => [z[5], z[3], z[0], z[1]].join('|');
const a_ = (o, c) => Object.prototype.hasOwnProperty.call(o, c);
/* mémoire refusée ou abîmée : la page marche quand même, on ne garde que ce qui est valable */
try { const m = JSON.parse(localStorage.getItem(CLE) || '{}') || {}; for (const c in S) if (typeof m[c] === typeof S[c] && Array.isArray(m[c]) === Array.isArray(S[c])) S[c] = m[c]; } catch (e) { /* idem */ }
S.r = S.r.filter(i => typeof i === 'string' && a_(D.F, i)); { /* une pièce cochée vaut pour la liste d'une année : si la note change, la case redevient vide */ const l = new Set([...Object.values(D.F), D.aide['logement-universitaire']].flatMap(f => (f.pc || []).map(cleP))); S.p = S.p.filter(c => l.has(c)); } if (S.serie !== 'autre' && !a_(D.S, S.serie)) S.serie = ''; if (!D.DOM[S.dom]) S.dom = ''; if (S.prov !== 'ailleurs' && !D.PR.some(v => v[0] === S.prov)) S.prov = ''; if (!['', 'ratt', 'anc', 'sans'].includes(S.sit)) S.sit = ''; if (!['graphe', 'table', 'domaines'].includes(S.vue)) S.vue = 'graphe'; if (!['fr', 'ar'].includes(S.l)) S.l = '';
if (!S.l) S.l = /^ar/.test(navigator.language || '') ? 'ar' : 'fr';
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { /* idem */ } };
const F = D.F, AN = D.AN, PROCH = +AN + 1, TOUTES = Object.keys(F), $ = i => document.getElementById(i);
const [EX, R1, RT, R2] = D.B;

/* ---------- langue ---------- */
const k = () => S.l === 'ar' ? 1 : 0;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
/* en arabe, « 488-3 » s'afficherait « 3-488 » : le nombre à tiret est isolé pour garder l'ordre du document */
const isole = s => String(s).replace(/\d+(?:[-–]\d+)+/g, '\u2066$&\u2069');
const fin = s => k() ? isole(s) : s.replace(/« /g, '«\u00a0').replace(/ ([»:;?!%])/g, '\u00a0$1').replace(/(\d) (?=DH|h\b|m\b|\d{3}\b)/g, '$1\u00a0');
const t = (c, ...a) => a.reduce((s, x, i) => s.split('{' + i + '}').join(x), fin(T[c][k()]));
const x = v => { const e = D.X[v]; return fin(e ? e[k()] : v); };
const dp = () => k() ? ': ' : '\u00a0: ', vg = () => k() ? '، ' : ', ';
/* adresse : lien seulement si elle vient d'un document officiel ; sinon texte et « non confirmé » */
const adr = v => v[5] === 'A' ? `<a class="ext" href="http${D.ht.includes(v[0].split('/')[0]) ? 's' : ''}://${esc(v[0])}" target="_blank" rel="noopener noreferrer">${lat(v[0])}<span class="vh"> (${t('nouvelle')})</span></a>` : lat(v[0]) + statut(v);
const lat = s => `<bdi dir="ltr" lang="fr">${esc(s).replace(/\./g, '<wbr>.')}</bdi>`;
const nb = n => String(n).replace(/\B(?=(\d{3})+$)/g, k() ? '' : '\u00a0');
const compte = (n, fr, ar) => k() ? (n === 1 ? ar[0] : n === 2 ? ar[1] : (n % 100 > 2 && n % 100 < 11) ? n + ' ' + ar[2] : n + ' ' + ar[3]) : (n === 0 ? 'aucun' + fr[2] + ' ' + fr[0].split(' ')[1] : n === 1 ? fr[0] : n + ' ' + fr[1]);
const t2 = (c, n) => compte(n, T[c][0], T[c][1]);
const formations = n => k() && !n ? 'لا يوجد تكوين' : compte(n, ['une formation', 'formations', 'e'], ['تكوين واحد', 'تكوينان', 'تكوينات', 'تكوينا']);
const maj = s => s.charAt(0).toUpperCase() + s.slice(1);
/* deux dates égales : 0, sinon l'ordre de la liste change d'un navigateur à l'autre */
const ord = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const jour = iso => { const [, m, j] = iso.split('-').map(Number); return (k() ? j : j === 1 ? '1er' : j) + (k() ? ' ' : '\u00a0') + MOIS[m - 1][k()]; };
const periode = (a, b) => a === b ? jour(a) : a.slice(0, 7) === b.slice(0, 7) ? (k() ? `من ${+a.slice(8)} إلى ${+b.slice(8)} ` : `${+a.slice(8)}–${+b.slice(8)}\u00a0`) + MOIS[+a.slice(5, 7) - 1][k()] : jour(a) + ' – ' + jour(b);
const jourAn = iso => jour(iso) + ' ' + iso.slice(0, 4);
const nom = i => F[i].n[k()];
const sigle = i => F[i].sigle && !/,/.test(F[i].sigle) && !/^FM[PD]$/.test(F[i].sigle) ? F[i].sigle : '';
const court = i => sigle(i) || nom(i);
/* titre et complément : en arabe, le nom arabe d'abord, le sigle ensuite */
const titre = i => esc(k() ? nom(i) : court(i)), compl = i => sigle(i) ? (k() ? lat(sigle(i)) : esc(nom(i))) : '';
const liste = (l, max = 6) => { const c = l.length > max + 1, n = l.slice(0, c ? max : l.length).map(i => k() && l.length < 4 && sigle(i) ? esc(nom(i)) + ' (' + lat(sigle(i)) + ')' : esc(court(i))); if (c) return t('plus', n.join(vg()), l.length - max); return n.length < 2 ? n[0] || '' : n.slice(0, -1).join(vg()) + t('et') + n[n.length - 1]; };
const liens = l => `<ul class="liens">${l.map(i => `<li><a href="#f-${i}">${titre(i)}</a></li>`).join('')}</ul>`;

/* ---------- données ---------- */
const DATE = /^\d{4}-\d\d-\d\d$/;
const fait = (i, c) => (F[i].f[c] || [])[0];
/* un dépôt de novembre ou décembre appartient à la saison suivante */
const vdate = (i, c) => (F[i].f[c] || []).find(v => v[0].startsWith(AN + '-') && (v[0] < AN + '-11-01' || c !== 'ouverture' && c !== 'clôture' && !!vdate(i, 'clôture')));
const date = (i, c) => { const v = vdate(i, c); return v ? v[0] : null; };
const sur = i => ['ouverture', 'clôture'].every(c => { const v = vdate(i, c); return !v || v[5] === 'A'; });
const sansBac = i => F[i].niveau !== 'Bac';
const admise = i => !S.serie || S.serie === 'autre' || !F[i].series ? null : F[i].series.includes(S.serie);
const oriental = () => S.prov && S.prov !== 'ailleurs';
const regle = (i, re) => (F[i].f['règle'] || []).find(r => re.test(r[0]));
const premiere = i => regle(i, /première session/), sourceDe = (i, c) => { const v = vdate(i, c); return v ? v[3] + v[0] : i; };
const plat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '').replace(/[أإآ]/g, 'ا');
const DEUX = l => [...new Set(l)].flatMap(v => [v, ...(D.X[v] || [])]), DEDANS = { bts: D.BT.flatMap(b => b[0]), cpge: D.CP.flatMap(c => [c[0], ...c[1]]), ispits: D.I.flatMap(s => s[0]), fst: DEUX(F.fst.pl.map(p => p[1])), 'licence-education': DEUX(Object.keys(D.LE)), ofppt: DEUX(Object.values(D.OF).flatMap(p => Object.entries(p).flatMap(([n, e]) => [n, ...e[1], ...e[2]]))) };
const cherche = i => { if (!Q.trim()) return true; const m = plat(Q).trim().split(/\s+/), tout = l => { const s = plat(l.join(' ')); return m.every(z => s.includes(z)); }; return tout([F[i].sigle, ...F[i].n, x(F[i].ou), ...D.DOM[F[i].dom]]) || (DEDANS[i] || []).some(n => tout([n])); };
/* année de bac la plus ancienne acceptée, reportée sur l'année préparée ; null si aucun document officiel lu ne la donne */
const bacMin = i => { const v = fait(i, 'année du bac'); return !v || v[5] !== 'A' ? null : /^Toute année/.test(v[0]) ? 0 : PROCH - (/deux années précédentes/.test(v[0]) ? 2 : /année précédente$/.test(v[0]) ? 1 : 0); };
const ferme = i => admise(i) === false ? 'serie' : S.sit === 'sans' && !sansBac(i) ? 'bac' : S.sit === 'anc' && bacMin(i) > PROCH - 2 ? 'anc' : '';
const ouvertes = () => TOUTES.filter(i => !ferme(i));
const fermees = () => TOUTES.filter(i => ferme(i) && (S.dom === '' || F[i].dom === +S.dom) && cherche(i));
const raison = i => { const c = ferme(i), v = c === 'serie' ? fait(i, 'séries') : c === 'anc' ? fait(i, 'année du bac') : null; return (c === 'serie' ? t('rSerie', esc(D.S[S.serie][k()])) : c === 'anc' ? t('rAnc', esc(minus(x(v[0])))) : t('rBac')) + (v ? statut(v) : ''); };
const visibles = () => ouvertes().filter(i => (S.dom === '' || F[i].dom === +S.dom) && cherche(i));
const parCloture = l => l.filter(i => date(i, 'clôture')).sort((a, b) => ord(date(a, 'clôture'), date(b, 'clôture')));
const retenues = () => S.r.filter(i => F[i]);
const DATEES = parCloture(TOUTES), AVANT = l => l.filter(i => sur(i) && date(i, 'clôture') < R2[0]);
/* jours d'épreuve : « 25 et 26 juillet » ou « Du 16 au 18 juillet » dans la précision allonge l'épreuve */
const joursEcrit = i => { const v = vdate(i, 'écrit'); if (!v) return []; const m = /(?:et|au) (\d{1,2}) [a-zéû]+$/.exec(v[1]), a = +v[0].slice(8), z = m ? +m[1] : a, o = []; for (let j = a; j <= Math.max(a, z); j++) o.push(v[0].slice(0, 8) + String(j).padStart(2, '0')); return o; };
const memeJour = l => { const g = {}; l.forEach(i => joursEcrit(i).forEach(d => (g[d] = g[d] || []).push(i))); return Object.entries(g).filter(([, s]) => new Set(s.map(i => vdate(i, 'écrit')[3])).size > 1).sort(); };

/* ---------- écriture des valeurs ---------- */
const dessin = (o, cl = '') => `<svg class="dessin ${cl}" viewBox="0 0 96 96" aria-hidden="true">${O[o][0]}</svg>`;
const statut = v => v[5] === 'A' ? '' : ` <em>${t('nonConf')}</em>`;
const ans = n => k() ? compte(+n, ['', ''], ['سنة واحدة', 'سنتان', 'سنوات', 'سنة']) : n + (+n === 1 ? ' an' : ' ans');
const nomsSeries = v => v.split(', ').map(z => { const n = esc(D.S[z] ? D.S[z][k()] : z === 'PRO' ? t('pro') : t('tSerie')); return z === S.serie ? `<b>${n}</b>` : n; }).join(vg());
const seriesCourt = i => { const l = F[i].series; if (!l) return ''; if (l.length === Object.keys(D.S).length) return t('tSerie'); const g = l.filter(c => !c.startsWith('PRO-')), p = l.length - g.length; return nomsSeries(g.join(', ')) + (p ? (g.length ? t('et') : '') + (p < 3 ? nomsSeries(l.filter(c => c.startsWith('PRO-')).join(', ')) : t2('serPro', p)) : ''); };
function valeur(c, v) {
  const p = v[1] ? esc(x(v[1])) : '', a = p ? `. ${p}` : '';
  if (DATE.test(v[0])) return `<b>${jourAn(v[0])}</b>` + a;
  if (c === 'séries') { const l = v[0].split(', ').filter(Boolean), q = l.filter(z => z.startsWith('PRO-')); if (q.length > 3) return nomsSeries(l.filter(z => !z.startsWith('PRO-')).join(', ')).replace(/^$/, '') + `<details class="ser"><summary>${t2('serPro', q.length)}</summary>${nomsSeries(q.join(', '))}</details>` + p; }
  if (c === 'séries') return (v[0] ? nomsSeries(v[0]) : '') + (p ? (v[0] ? a : p) : '');
  if (/âge/.test(c)) return `<b>${ans(v[0])}</b>` + a;
  if (c === 'durée') return `<b>${ans(parseInt(v[0]))}</b>`;
  if (/moyenne|éliminatoire/.test(c)) return `<b><bdi dir="ltr">${esc(v[0])}/20</bdi></b>` + a;
  if (/taille/.test(c)) return `<b>${v[0]}\u00a0${k() ? 'م' : 'm'}</b>` + a;
  if (/frais|coût/.test(c)) return `<b>${nb(v[0])}</b> ${p}`;
  if (c === 'adresse de candidature') return `<b>${v[5] === 'A' ? adr(v) : lat(v[0])}</b>` + a;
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
function notes(i, dit) {
  const n = []; if (!sur(i) && !dit) n.push(`<em>${t('nonConf')}</em>`);
  if (S.serie && admise(i) === null) n.push(`<em>${t('serieV')}</em>`);
  if (S.sit === 'anc') { const m = bacMin(i), g = fait(i, 'âge maximum'); n.push([m === null ? t('ancV') : m ? t('ancOk', m) : t('ancT'), g && g[0] ? t('ageM', ans(g[0])) + statut(g) : ''].filter(Boolean).join(vg())); }
  if (S.sit === 'ratt') { if (premiere(i)) n.push(`<em>${t('prem')}</em>`); else if (fait(i, 'qui peut déposer') && date(i, 'clôture') < R2[0]) n.push(`<strong>${t('avant')}</strong>`); }
  return n.length ? `<span class="notes">${n.join(' · ')}</span>` : '';
}
/* la même liste, rangée par domaine, avec ce qui aide à choisir : durée, mode de sélection, clôture */
const mode = i => { const l = [...(F[i].f['sélection'] || []), ...(F[i].f['épreuves'] || [])], m = re => l.filter(v => re.test(v[0] + ' ' + v[1])), e = (F[i].f['écrit'] || []).filter(v => v[0]), o = [['mOra', m(/oral pour|puis entretien oral/)], ['mDos', m(/sur dossier/i)], ['mEcr', e.concat(m(/écrit|test|QCM|\d h\b/i))]].find(z => z[1].length); return o ? t(o[0]) + (o[1].some(v => v[5] === 'A') ? '' : statut(o[1][0])) : ''; };
/* une case vide : « sans épreuve » si la note le dit, sinon « à vérifier » */
const rien = (i, c) => { const v = c === 'écrit' && (F[i].f['sélection'] || []).find(v => /sans épreuve|Aucune épreuve/.test(v[0] + v[1])); return `<span class="abs">${v ? t('sansEp') + statut(v) : t('pasDate')}</span>`; };
const bref = i => { const d = fait(i, 'durée'), m = mode(i), c = date(i, 'clôture'); return [d && (/^\d+ ans?$/.test(d[0]) ? ans(parseInt(d[0])) : esc(x(d[0]))) + statut(d), m, c ? t('cloC', jour(c)) + (sur(i) ? '' : ` <em>${t('nonConf')}</em>`) : t('cloN')].filter(Boolean).join(' · '); };
const rang = (i, s) => `<li>${coche(i)}${dessin(F[i].o)}<a href="#f-${i}"><b>${titre(i)}</b>${sigle(i) ? ` <span>${compl(i)}</span>` : ''}${s ? `<small>${s}</small>` : ''}${notes(i, 1)}</a></li>`;
const domaines = V => D.DOM.map((d, n) => { const l = V.filter(i => F[i].dom === n).sort((a, b) => ord(date(a, 'clôture') || '9', date(b, 'clôture') || '9')); return l.length ? `<section class="sansdate domaine"><h3>${esc(d[k()])} (${l.length})</h3><ul>${l.map(i => rang(i, bref(i))).join('')}</ul></section>` : ''; }).join('');
function figure(l) {
  const E = echelle(l), dit = i => { const o = date(i, 'ouverture'), c = date(i, 'clôture'), e = date(i, 'écrit'), r = date(i, 'résultats'); return [o && t('lDep') + dp() + t('du', jour(o), jour(c)), !o && t('colFin') + dp() + jour(c), e && t('lEcr') + dp() + jour(e), r && t('lRes') + dp() + jour(r)].filter(Boolean).join('. '); };
  if (S.vue === 'table') return `<div class="cadre" tabindex="0" role="region" aria-label="${t('tableau')}"><table class="donnees"><thead><tr><th scope="col">${t('colF')}</th>${['ouverture', 'clôture', 'écrit', 'résultats'].map(c => `<th scope="col">${CH[c][k()]}</th>`).join('')}</tr></thead><tbody>${l.map(i => `<tr><th scope="row"><a href="#f-${i}">${esc(nom(i))}${sigle(i) ? ' ' + lat(sigle(i)) : ''}</a>${notes(i)}</th>${['ouverture', 'clôture', 'écrit', 'résultats'].map(c => `<td>${date(i, c) ? jour(date(i, c)) : rien(i, c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  return `${axe(E)}<div class="grille"><div class="fond" aria-hidden="true">${reperes(E)}</div><ol>${l.map(i => `<li>${coche(i)}${dessin(F[i].o)}<a href="#f-${i}"><span class="lib"><b>${titre(i)}</b>${sigle(i) ? `<span>${compl(i)}</span>` : ''}${notes(i)}</span><span class="vh">${dit(i)}</span></a><div class="piste" aria-hidden="true">${piste(i, E)}</div><span class="clo" aria-hidden="true">${jour(date(i, 'clôture'))}</span></li>`).join('')}</ol></div>`;
}
const legende = () => `<div class="leg"><ul class="legende">${[['dep', 'lDep'], ['fin', 'lFin'], ['dep inc', 'lInc'], ['ecr', 'lEcr'], ['res', 'lRes']].map(([c, l]) => `<li><i class="${c}"></i>${t(l)}</li>`).join('')}</ul><ol class="cles">${T.rep[k()].map((r, n) => `<li><b>${n + 1}</b> ${r}${vg()}<span class="nd">${periode(...[EX, R1, RT, R2][n])}</span></li>`).join('')}${bacSur(D.B) ? '' : `<li class="src">${t('repN')}</li>`}</ol></div>`;

/* ---------- pages ---------- */
const opt = (v, l, a) => `<option value="${v}"${String(a) === String(v) ? ' selected' : ''}>${esc(l)}</option>`;
const champ = (c, l, o) => `<label class="champ"><span>${t(l)}</span><select data-f="${c}">${o}</select></label>`;
function filtres() {
  const s = Object.entries(D.S), g = s.filter(([, v]) => v[2] !== 'Bac professionnel'), p = s.filter(([, v]) => v[2] === 'Bac professionnel'), o = l => l.map(([c, v]) => opt(c, v[k()], S.serie)).join('');
  return `<form class="filtres" role="search" aria-label="${t('fil')}">${champ('serie', 'fSerie', opt('', t('tSerie'), S.serie) + `<optgroup label="${t('general')}">${o(g)}</optgroup><optgroup label="${t('pro')}">${o(p)}</optgroup>` + opt('autre', t('autreBac'), S.serie))}
  ${champ('prov', 'fProv', opt('', t('tProv'), S.prov) + `<optgroup label="${t('oriental')}">${D.PR.map(v => opt(v[0], v[1 + k()], S.prov)).join('')}</optgroup>` + opt('ailleurs', t('ailleurs'), S.prov))}
  ${champ('dom', 'fDom', opt('', t('tDom'), S.dom) + D.DOM.map((d, n) => opt(n, d[k()], S.dom)).join(''))}${champ('sit', 'fSit', ['', 'ratt', 'anc', 'sans'].map(v => opt(v, t(v ? 's_' + v : 's_', PROCH - 2), S.sit)).join(''))}
  <label class="champ large"><span>${t('fCher')}</span><input type="search" data-q value="${esc(Q)}" autocomplete="off" enterkeyhint="search"></label></form>`;
}
/* phrase lue par le lecteur d'écran à chaque choix : elle reste en place, seul son texte change */
function lecture() {
  const V = visibles(), l = parCloture(V), a = AVANT(l).length, nc = l.filter(i => !sur(i)).length, fe = fermees().length;
  if (!V.length) return t(fe ? 'videF' : 'vide');
  return maj(t(S.serie || S.prov || S.dom !== '' || S.sit || Q ? 'lecture' : 'lecture0', formations(V.length), l.length, nc ? (nc === 1 ? t('lecNc1') : t('lecNc', nc)) : '')) + ' ' + (S.sit === 'sans' ? '' : a > 1 ? t('lecture2', k() ? (a === 2 ? 'تكوينين' : formations(a)) : a) : t(a ? 'lecture2u' : 'lecture20')) + (fe > 1 ? ' ' + t('lecF', fe) : '') + (S.prov === 'ailleurs' ? ' ' + t('zone') : '');
}
function nonOuvertes(V) {
  const l = fermees(); if (!l.length) return ''; const d = [...new Set(l.map(i => F[i].dom))], m = !V.length ? parCloture(ouvertes()).concat(ouvertes().filter(i => !date(i, 'clôture'))).filter(i => d.includes(F[i].dom)) : [];
  return `<section class="fermees"><details${V.length ? '' : ' open'}><summary><b>${t('ferT')} (${l.length})</b></summary><p>${t('ferS', PROCH)}</p><ul>${l.map(i => `<li><a href="#f-${i}">${titre(i)}</a> <span>${raison(i)}</span></li>`).join('')}</ul></details>${m.length ? `<h2>${t('ferD')}</h2><ul class="domaine">${m.map(i => rang(i, bref(i))).join('')}</ul>` : ''}</section>`;
}
function resultat() {
  const V = visibles(), l = parCloture(V), sd = V.filter(i => !date(i, 'clôture')), D_ = S.vue === 'domaines';
  return `${!V.length ? `<button type="button" class="b" data-a="raz">${t('raz')}</button>` : ''}
  ${publies(V)}${maintenant(V)}${l.length || D_ && V.length ? `<figure${D_ ? ' class="libre"' : ''}><figcaption><h2>${D_ ? t('figD') : t('fig', AN)}</h2><div class="bascule" role="group" aria-label="${t('vue')}">${[['graphe', 'graphe'], ['table', 'tableau'], ['domaines', 'parDom']].map(([v, c]) => `<button type="button" data-a="vue" data-v="${v}" aria-pressed="${S.vue === v}">${t(c)}</button>`).join('')}</div></figcaption>${S.vue === 'graphe' ? legende() : ''}${D_ ? `<p class="noteD">${t('figDs')}</p>` : ''}${D_ ? domaines(V) : figure(l)}</figure>` : ''}
  ${sd.length && !D_ ? `<section class="sansdate"><h2>${t('sdT', AN)} (${sd.length})</h2><p>${t('sdS', AN)}</p><ul>${sd.map(i => { const c = (F[i].f['clôture'] || []).find(v => DATE.test(v[0])); return rang(i, c ? t('dernier', jourAn(c[0])) + statut(c) : t('aucune')); }).join('')}</ul></section>` : ''}${nonOuvertes(V)}`;
}
function vigilance() {
  const q = TOUTES.filter(i => fait(i, 'qui peut déposer')), s = TOUTES.filter(i => regle(i, /vaut refus/)), d = TOUTES.filter(i => date(i, 'confirmation fin') || date(i, 'dossier papier limite')), m = memeJour(TOUTES);
  return `<section class="vigilance"><h2>${t('vigT', AN)}</h2><div><article><h3>${t('v1')}</h3><p>${t('v1s')}</p>${liens(q)}</article><article><h3>${t('v2')}</h3><p>${t('v2s')}</p>${liens(s)}</article><article><h3>${t('v3')}</h3><p>${t('v3s')}</p>${liens(d)}</article><article><h3>${t('v4')}</h3><p>${t('v4s', AN)}</p><ul class="jours">${m.map(([j, l]) => `<li><b>${jour(j)}</b> ${liste(l)}</li>`).join('')}</ul></article></div></section>`;
}
/* 'A' : le calendrier du bac vient d'un document officiel */
const bacSur = L => L.every(e => e[2] === 'A');
const bac7 = () => D.B7.length === 4 ? `<p class="bac7"><b>${t('bac7', PROCH)}</b>${dp()}${T.rep[k()].map((r, n) => `${minus(r)} <b class="nd">${periode(...D.B7[n])}</b>`).join(vg())}. ${bacSur(D.B7) ? '' : `<em>${t('nonConf')}</em>${vg()}`}<a href="${esc(D.B7[0][3])}" target="_blank" rel="noopener noreferrer">${t(bacSur(D.B7) ? 'bac7o' : 'bac7s')}</a></p>` : `<p class="bac7">${t('bac70', PROCH)}</p>`;
const cinq = (l, f) => l.length > 6 ? `<ul>${l.slice(0, 5).map(f).join('')}</ul><details><summary>${t('plusN', l.length - 5)}</summary><ul>${l.slice(5).map(f).join('')}</ul></details>` : `<ul>${l.map(f).join('')}</ul>`;
const maintenant = V => { const l = PERIME() ? [] : V.map(i => prochain(i)).filter(z => z && !z.reel && !z.clos && z.v <= moins(auj(), -7) && z.fin >= moins(auj(), 21)).sort((a, b) => ord(a.fin, b.fin)); return l.length ? `<section class="maint"><h2>${t('maint')}</h2><p>${t('maintS')}</p>${cinq(l, z => `<li><a href="#f-${z.i}"><b>${titre(z.i)}</b></a>${sigle(z.i) ? ' ' + compl(z.i) : ''}${vg()}<span>${t('maintD', campagne(z))}</span></li>`)}</section>` : ''; };
const publies = V => { const l = V.map(prochain).filter(z => z && (z.reel || z.clos)).sort((a, b) => (a.clos || 0) - (b.clos || 0) || ord(a.c, b.c)); return l.length ? `<section class="publies"><h2>${t('reelT', PROCH)}</h2><p>${t('reelS')}</p>${cinq(l, z => `<li><a href="#f-${z.i}"><b>${titre(z.i)}</b></a>${sigle(z.i) ? ' ' + compl(z.i) : ''}${vg()}<b>${campagne(z)}</b>${z.clos ? ' ' + t('clos') : ''}${z.sur ? '' : ` <em>${t('nonConf')}</em>`}</li>`)}</section>` : ''; };
const chapo = () => { const n = TOUTES.map(prochain).filter(z => z && (z.reel || z.clos)).length, d = T.dejaDate; return n ? t('chapoN', PROCH, compte(n, [d[0], d[1], 'e'], d.slice(2))) : t('chapo', PROCH); };
const accueil = () => `<div class="ouverture"><h1>${t('titre', AVANT(DATEES).length, k() ? DATEES.filter(sur).length + ' تكوينا' : DATEES.filter(sur).length)}</h1>${PERIME() ? '' : `<p>${chapo()}</p>${bac7()}`}</div>${filtres()}<p class="lecture" id="lecture" role="status">${lecture()}</p><div id="resultat">${resultat()}</div>${vigilance()}<section class="versprive"><h2>${t('prT')}</h2><p>${t('prC')}</p><p><a class="b" href="#prive">${t('prL')}</a></p></section>`;

/* références numérotées d'une page */
function References() {
  const l = []; const n = s => { let p = l.indexOf(s); if (p < 0) p = l.push(s) - 1; return p + 1; };
  return { n, ref: v => `<span class="ref"><a href="#ref-${n(v[3])}" data-ref="${n(v[3])}" aria-label="${t('refL')} [${n(v[3])}]">[${n(v[3])}]</a>${v[4] ? ' ' + t('page', k() ? isole(v[4]) : v[4]) : ''}</span>`, html: () => `<ol class="biblio">${l.map((s, p) => `<li id="ref-${p + 1}" tabindex="-1">${biblio(s)}</li>`).join('')}</ol>` };
}
function biblio(s) {
  const d = D.src[s]; if (!d) return esc(s);
  const de = TOUTES.filter(i => Object.values(F[i].f).some(l => l.some(v => v[3] === s)) || (F[i].pc || []).some(p => p[3] === s) || (F[i].pl || []).some(p => p[3] === s));
  const ti = k() ? NAT[d[3]] + (de.length && de.length < 9 ? dp() + liste(de) : '') : esc(d[0]);
  return `<b>${ti}</b>. ${esc(d[4 + k()])}${d[6] ? vg() + t('num', `<bdi dir="ltr">${esc(d[6])}</bdi>`) : ''}${vg()}${d[7] ? jourAn(d[7]) : d[2]}.${/^http/.test(d[1]) ? ` <a href="${esc(d[1])}" target="_blank" rel="noopener noreferrer">${t('copie')}</a>` : ''}${d[8] ? ` <a href="${esc(d[8])}" target="_blank" rel="noopener noreferrer">${t('second')}</a>` : ''}`;
}
function rangs(i, C, R) {
  return C.flatMap(c => ((F[i] || D.aide[i]).f[c] || []).map(v => [c, v])).filter(([c, v]) => v[0] || v[1]).map(([c, v]) => `<div><dt>${CH[c][k()]}</dt><dd>${valeur(c, v)}${statut(v)} ${R.ref(v)}</dd></div>`).join('');
}
/* une information importante que les documents ne donnent pas est dite, à sa place */
const absents = (i, C) => C.filter(c => !(F[i].f[c] || []).some(v => v[0] || v[1])).map(c => `<div><dt>${CH[c][k()]}</dt><dd class="abs">${t('absent')}</dd></div>`).join('');
const partie = (h, c, cl) => c ? `<section${cl ? ` class="${cl}"` : ''}><h2>${h}</h2>${c}</section>` : '';
const anS = s => D.src[s][2];
const refP = (R, s, p) => R.ref([0, 0, 0, s, p]);
const minus = s => s.charAt(0).toLowerCase() + s.slice(1);
const enOriental = v => ['Oujda', 'Nador', 'Berkane', 'Taourirt'].includes(v);
/* pièces à fournir : la liste de la note, par moment, jamais une liste devinée */
/* pièce réservée aux bacs étrangers : écrite pour tous, à cocher seulement par qui est concerné */
const etranger = z => /^(Avec|Candidat marocain avec) un bac étranger/.test(z[1]) && S.serie !== 'autre';
function pieces(l, R, h = 'h3', cases) {
  return [0, 1, 2].map(m => { const p = l.filter(z => z[0] === m); if (!p.length) return ''; const g = {}; p.forEach(z => { const c = z[3] + '|' + z[4]; (g[c] = g[c] || []).push(z); });
    return `<${h}>${T.pcM[k()][m]}</${h}><ul class="pieces">${p.map(z => `<li>${cases && !etranger(z) ? `<label><input type="checkbox" data-p="${esc(cleP(z))}"${S.p.includes(cleP(z)) ? ' checked' : ''}><span>${fin(esc(z[1 + k()]))}</span></label>` : fin(esc(z[1 + k()]))}</li>`).join('')}</ul><p class="src">${Object.values(g).map(z => refP(R, z[0][3], z[0][4])).join(' ')}${p[0][5] !== AN ? ` <em>${t('pcA', p[0][5])}</em>` : ''}</p>`; }).join('');
}
function places(i, R) {
  const l = F[i].pl; if (!l) return ''; const g = new Map(); l.forEach(p => { if (!g.has(p[0])) g.set(p[0], []); g.get(p[0]).push(p); });
  const som = p => p.reduce((a, z) => a + z[2], 0), G_ = [...g].sort((a, b) => som(b[1]) - som(a[1])), max = som(G_[0][1]), refs = refP(R, l[0][3], [...new Set(l.map(p => p[4]))].sort((a, b) => a - b).join(', '));
  return `<table class="donnees parville"><thead class="vh"><tr><th scope="col">${t('ville')}</th><th scope="col">${t('places')}</th></tr></thead><tbody>${G_.map(([v, p]) => `<tr${oriental() && enOriental(v) ? ' class="moi"' : ''}><th scope="row"><b>${esc(x(v))}</b>${p.length > 2 ? `<small>${t2('nFil', p.length)}</small>` : p.length > 1 || p[0][1] ? `<small>${p.map(z => (z[1] ? esc(x(z[1])) : esc(minus(t('s_')))) + (p.length > 1 ? ' <span class="nd">(' + nb(z[2]) + ')</span>' : '')).join(vg())}</small>` : ''}</th><td><i style="width:calc((100% - 66px) * ${(som(p) / max).toFixed(4)})"></i><b>${nb(som(p))}</b></td></tr>`).join('')}</tbody></table><p class="src">${t('total')}${dp()}<b>${nb(som(l))}</b> ${refs}</p>`;
}
/* la même offre, lue dans l'autre sens : filière, puis villes */
function parFiliere(i, R) {
  const L = i === 'licence-education' ? D.LE : i === 'fst' ? F.fst.pl.reduce((a, p) => { (a[p[1]] = a[p[1]] || []).push([p[0], p[2]]); return a; }, {}) : null; if (!L) return '';
  const som = l => l.reduce((a, z) => a + z[1], 0), pg = i === 'fst' ? [...new Set(F.fst.pl.map(p => p[4]))].sort((a, b) => a - b).join(', ') : '8, 9';
  return `<p class="src">${t('parFilS')} ${refP(R, F[i].pl[0][3], pg)}</p><div class="plis">${Object.entries(L).sort((a, b) => som(b[1]) - som(a[1])).map(([f, l]) => `<details><summary>${esc(x(f))} <b>${nb(som(l))}</b></summary><ul class="villes">${l.slice().sort((a, b) => b[1] - a[1]).map(z => `<li${oriental() && enOriental(z[0]) ? ' class="moi"' : ''}>${esc(x(z[0]))}${l.filter(y => y[0] === z[0]).length > 1 ? vg() + esc(x(z[2])) : ''} <b>${nb(z[1])}</b></li>`).join('')}</ul></details>`).join('')}</div>`;
}
function coefficients(i, R) {
  const c = F[i].co; if (!c) return ''; const s = S.serie && S.serie !== 'autre' ? S.serie : '', E = Object.entries(c), de = (g, z) => { const e = Object.entries(g[0]).find(([, l]) => l.includes(z) || l.includes('TOUTES') || z.startsWith('PRO-') && l.includes('PRO')); return e && e[0]; };
  const v = n => `<bdi dir="ltr">${n}</bdi>`, refs = refP(R, E[0][1][1], [...new Set(E.flatMap(([, g]) => g[2]))].sort((a, b) => a - b).join(', '));
  return `<p class="src">${t('coS')} ${refs}</p>${s ? `<table class="donnees"><thead><tr><th scope="col">${t('filiere')}</th><th scope="col">${esc(D.S[s][k()])}</th></tr></thead><tbody>${E.map(([g, d]) => `<tr><th scope="row">${esc(x(g))}</th><td>${de(d, s) ? `<b>${v(de(d, s))}</b>` : `<span class="abs">${t('coN')}</span>`}</td></tr>`).join('')}</tbody></table>` : `<div class="plis">${E.map(([g, d]) => `<details><summary>${esc(x(g))}</summary><ul class="regles">${Object.entries(d[0]).sort((a, b) => b[0].replace(',', '.') - a[0].replace(',', '.')).map(([n, l]) => `<li><b>${v(n)}</b> ${nomsSeries(l.join(', '))}</li>`).join('')}</ul></details>`).join('')}</div>`}`;
}
function specialites(i, R) {
  const s = S.serie && S.serie !== 'autre' ? S.serie : '', ici = S.prov !== 'ailleurs', T_ = h => `<table class="donnees">${h}</table>`;
  if (i === 'ispits') { const l = D.I.filter(z => (!s || z[1].includes(s)) && z[2] !== 'Non proposée'); return partie(t('fSpec'), l.length && T_(`<tbody>${l.map(z => `<tr><th scope="row">${esc(z[0][k()])}</th>${ici ? `<td>${esc(x(z[2]))} <span class="ref">${t('page', z[3])}</span></td>` : ''}</tr>`).join('')}</tbody>`)); }
  if (i === 'bts') { const l = D.BT.filter(z => !s || z[1].includes(s)).sort((a, b) => enOriental(b[3]) - enOriental(a[3])); return partie(`${t('fBt')} (${l.length})`, l.length && `<p class="src">${ici ? t('btS', anS(D.BT[0][7])) : t('btA')}</p>` + T_(`<thead><tr><th scope="col">${t('fSpec')}</th>${ici ? `<th scope="col">${t('lycee')}</th>` : ''}</tr></thead><tbody>${l.map(z => { const n = [z[5] ? t('btE') : '', x(z[6])].filter(Boolean).join(' · '), q = refP(R, z[7], z[8]); return `<tr><th scope="row">${esc(z[0][k()])}${n ? `<small>${esc(n)}</small>` : ''}${ici ? '' : ' ' + q}</th>${ici ? `<td><b>${esc(x(z[3]))}</b>${vg()}${esc(x(z[2]))}<small>${t('recrute', esc(/^(Oriental|جهة)/.test(x(z[4])) ? x(z[4]) : minus(x(z[4]))))} ${q}</small></td>` : ''}</tr>`; }).join('')}</tbody>`), 'large'); }
  if (i === 'cpge') return partie(t('fCp', anS(D.CP[0][7])), `<p class="src">${t(ici ? 'cpS' : 'btA')}</p>` + T_(`<thead><tr><th scope="col">${t('filiere')}</th>${ici ? `<th scope="col">${t('lycee')}</th><th scope="col">${maj(t('places'))}</th>` : ''}<th scope="col">${t('parts')}</th></tr></thead><tbody>${D.CP.map(c => `<tr><th scope="row"><b>${lat(c[0])}</b><small>${esc(c[1][k()])}</small></th>${ici ? `<td><b>${esc(x(c[3]))}</b>${vg()}${esc(x(c[2]))}${c[6] ? `<small>${esc(x(c[6]))}</small>` : ''}</td><td><b>${nb(c[4])}</b> ${refP(R, c[7], c[8])}</td>` : ''}<td>${esc(x(c[5]))} ${refP(R, c[7], c[9])}</td></tr>`).join('')}</tbody>`), 'large empile');
  if (i === 'ofppt') { if (!ici) return partie(t('fOf'), `<p>${t('ofA')}</p>`);
    const u = l => [...new Set(l.map(z => x(z)))].sort((a, b) => a.localeCompare(b, S.l)), P = Object.entries(D.OF).sort((a, b) => plat(b[0]) === S.prov ? 1 : plat(a[0]) === S.prov ? -1 : 0), sans = S.sit === 'sans';
    return partie(t('fOf'), `<p><em>${t('nonConf')}</em> ${t('ofS')}</p><div class="plis">${P.map(([p, E]) => { const pr = D.PR.find(z => z[0] === plat(p)) || [0, p, x(p)], L = Object.entries(E).filter(([, e]) => !sans || e[2].length); return L.length ? `<details${plat(p) === S.prov ? ' open' : ''}><summary>${esc(pr[1 + k()])} <b>${L.length}</b></summary>${L.map(([n, e]) => `<div class="etab"><h3>${esc(x(n))}</h3>${e[0] ? `<p class="src">${t('internat')}</p>` : ''}${e[1].length && !sans ? `<p><b>${t('ts')}</b>${dp()}${esc(u(e[1]).join(vg()))}</p>` : ''}${e[2].length ? `<p><b>${t('tc')}</b>${dp()}${esc(u(e[2]).join(vg()))}</p>` : ''}<p class="src">${refP(R, 'guide-2026', e[3])}</p></div>`).join('')}</details>` : ''; }).join('')}</div>`, 'large'); }
  return '';
}
function fiche(i) {
  const R = References(), f = F[i], o = O[f.o], dats = DATES.flatMap(c => (f.f[c] || []).map(v => [c, v])).filter(([, v]) => DATE.test(v[0])).sort((a, b) => (b[1][0] >= AN + '-11-01') - (a[1][0] >= AN + '-11-01') || (a[1][0] < b[1][0] ? -1 : a[1][0] > b[1][0] ? 1 : DATES.indexOf(a[0]) - DATES.indexOf(b[0]))), der = (campagnes(i)[0] || {}).c;
  const an = dats.length && dats.every(([, v]) => v[0].startsWith(AN)), autres = DATES.flatMap(c => (f.f[c] || []).map(v => [c, v])).filter(([, v]) => !DATE.test(v[0]) && (v[0] || v[1]));
  const c = date(i, 'clôture'), rs = date(i, 'résultats'), r = rs || c, E = c && echelle([i]);
  /* « r » : jour de la réponse. Ce qui fermait avant est à déposer en parallèle ; ce qui restait ouvert après est un recours */
  const O_ = r ? parCloture(ouvertes()).filter(z => z !== i && sourceDe(z, 'clôture') !== sourceDe(i, 'clôture')) : [], pend = O_.filter(z => rs && date(z, 'clôture') <= r && F[z].dom === f.dom), ap = O_.filter(z => date(z, 'clôture') > r), apM = ap.filter(z => F[z].dom === f.dom), apA = ap.filter(z => F[z].dom !== f.dom), ls = l => `<ul class="suite">${l.map(z => `<li><a href="#f-${z}">${titre(z)}</a> <span>${t('jusque', jour(date(z, 'clôture')))}${sur(z) ? '' : ` <em>${t('nonConf')}</em>`}</span></li>`).join('')}</ul>`, a = admise(i), ad = fait(i, 'adresse de candidature');
  const ville = fait(i, "villes de l'Oriental");
  const dl = h => h && `<dl>${h}</dl>`, regles = (f.f['règle'] || []);
  const corps = `${partie(an ? t('fDates', AN) : t('fDates0'), (c ? `<div class="mini" aria-hidden="true">${axe(E)}<div class="grille"><div class="fond">${reperes(E)}</div><div class="piste">${piste(i, E)}</div></div><p class="src">${an ? '' : AN + dp()}${T.rep[k()].map((z, n) => `<b>${n + 1}</b> ${z}`).join(' · ')}</p></div>` : '') + dl(dats.map(([c, v]) => `<div class="${c === 'clôture' && v[0] === der ? 'cle' : ''}"><dt>${CH[c][k()]}</dt><dd>${valeur(c, v)}${statut(v)} ${R.ref(v)}</dd></div>`).join('') + autres.map(([c, v]) => `<div><dt>${CH[c][k()]}</dt><dd>${valeur(c, v)}${statut(v)} ${R.ref(v)}</dd></div>`).join('')))}
  ${partie(t('fCond'), `<dl><div><dt>${t('fNiv')}</dt><dd><b>${NIV[f.niveau][k()]}</b></dd></div>${rangs(i, COND, R)}${absents(i, ['année du bac', 'âge maximum'])}</dl>`)}${partie(t('fPc'), f.pc ? pieces(f.pc, R) : `<p>${t(Object.values(f.f).some(l => l.some(v => v[5] === 'A')) ? 'pc0' : 'pc1', PROCH)}</p>`)}
  ${partie(t('fSel'), dl(rangs(i, SEL, R)))}${partie(t('fCo'), coefficients(i, R))}
  ${partie(t('fReg'), regles.length && `<ul class="regles">${regles.map(v => `<li>${esc(x(v[0]))}${v[1] ? '. ' + esc(x(v[1])) : ''}${statut(v)} ${R.ref(v)}</li>`).join('')}</ul>`)}
  ${partie(t('fPrat'), dl(rangs(i, PRAT, R) + absents(i, [...(f.pl ? [] : ['places']), 'durée', 'coût annuel'])))}
  ${partie(t('fPl', f.pl ? anS(f.pl[0][3]) : ''), places(i, R))}${partie(t('parFil'), parFiliere(i, R))}${specialites(i, R)}
  ${partie(t('fAvant'), pend.length && `<p>${t('fAvantS', jour(r))}</p>${ls(pend)}`)}
  ${partie(t('fSuite'), r && S.sit !== 'sans' && `<p>${t(rs ? 'fSuiteS' : 'fSuiteN', jour(r))}</p><h3>${t('fSuiteM')}</h3>${apM.length ? ls(apM) : `<p>${t('fSuite0')}</p>`}${apA.length ? `<div class="plis"><details${apM.length ? '' : ' open'}><summary>${t('fSuiteA')} <b>${apA.length}</b></summary>${ls(apA)}</details></div>` : ''}${i !== 'ump' && F.ump ? `<p class="ouv">${t('fOuv')} <a href="#f-ump">${titre('ump')}</a></p>` : ''}`)}`;
  return `<article class="fiche"><a class="retour" href="#">${t('retour')}</a><header><div><p class="dom">${esc(D.DOM[f.dom][k()])}</p><h1>${esc(nom(i))}${f.sigle ? ` <span class="sigle">${lat(f.sigle)}</span>` : ''}</h1><p class="ou">${esc(x(oriental() && ville ? ville[0] : f.ou))}</p>
  ${S.serie && S.serie !== 'autre' ? `<p class="adm ${a === false ? 'non' : a ? 'oui' : ''}">${a === null ? t('serieV') : t(a ? 'admis' : 'nonAdmis', esc(D.S[S.serie][k()])) + (fait(i, 'séries') ? statut(fait(i, 'séries')) : '')}</p>` : ''}<p class="act"><button type="button" class="b plein" data-a="dossier" data-i="${i}" aria-pressed="${S.r.includes(i)}">${t(S.r.includes(i) ? 'ajoute' : 'ajout')}</button>${ad ? `<span>${t('verif')} ${adr(ad)}</span>` : ''}</p></div>
  <figure class="planche">${dessin(f.o)}<figcaption>${t('illus', esc(k() ? o[2] : o[1].toLowerCase()))}</figcaption></figure></header><div class="corps">${corps}</div><section class="refs"><h2>${t('fRef')}</h2>${R.html()}</section></article>`;
}
function comparer() {
  const l = retenues(); if (!l.length) return `<h1>${t('compT')}</h1><p class="chapo">${t('compV')}</p><p><a class="b plein" href="#">${t('voirCal')}</a></p>`;
  const R = References(), L = ['ouverture', 'clôture', 'écrit', 'résultats', 'séries', 'qui peut déposer', 'âge maximum', 'âge minimum', 'moyenne minimale', 'taille hommes', 'taille femmes', 'sélection', 'note éliminatoire', 'places', 'durée', 'frais de dossier', 'coût annuel', ...(oriental() || !S.prov ? ["villes de l'Oriental"] : []), 'adresse de candidature'].filter(c => l.some(i => (F[i].f[c] || []).some(v => v[0] || v[1])));
  return `<h1>${t('compT')}</h1><p class="chapo">${t('compS')}</p><div class="cadre" tabindex="0" role="region" aria-label="${t('compT')}"><table class="donnees comp"><thead><tr><th scope="col"><span class="vh">${t('critere')}</span></th>${l.map(i => `<th scope="col">${dessin(F[i].o)}<a href="#f-${i}">${esc(nom(i))}${sigle(i) ? ' ' + lat(sigle(i)) : ''}</a><button type="button" class="lien" data-a="oter" data-i="${i}">${t('oter')}<span class="vh"> ${esc(court(i))}</span></button></th>`).join('')}</tr></thead><tbody>${L.map(c => `<tr><th scope="row">${CH[c][k()]}</th>${l.map(i => { const v = (F[i].f[c] || []).filter(v => v[0] || v[1]); return `<td><b class="et">${esc(court(i).split(/[,،]/)[0])}</b><div>${c === 'séries' && F[i].series ? seriesCourt(i) + v.filter(v => !v[0]).map(v => '. ' + valeur(c, v)).join('') + (v[0] ? statut(v[0]) : '') + ' ' + R.ref(v[0]) : v.length ? v.map(v => valeur(c, v) + statut(v) + ' ' + R.ref(v)).join('<br>') : rien(i, c)}</div></td>`; }).join('')}</tr>`).join('')}</tbody></table></div><section class="refs"><h2>${t('fRef')}</h2>${R.html()}</section>`;
}

/* ---------- dossier ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const auj = () => iso(new Date()), moins = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() - n); return iso(d); };
/* dernière campagne connue d'une formation, puis sa prochaine occurrence probable : le repère sert à vérifier, jamais à promettre */
/* site oublié : après 45 jours sans recherche il prévient, après la saison il refuse de conseiller */
const PERIME = () => auj() >= PROCH + '-10-01', avis = () => PERIME() || moins(auj(), 45) > D.vu ? `<p class="perime" role="note">${t(PERIME() ? 'perime' : 'vieux', jourAn(D.vu), PROCH)}</p>` : '';
const campagne = z => depot(z.o, z.c) + ' ' + z.an;
function campagnes(i) {
  return (F[i].f['clôture'] || []).filter(v => DATE.test(v[0])).sort((a, b) => ord(b[0], a[0])).map(v => { const c = v[0], u = (F[i].f['ouverture'] || []).find(w => DATE.test(w[0]) && w[0] <= c && J(c) - J(w[0]) < 200); return { i, o: u ? u[0] : null, c, an: c.slice(0, 4), fv: v, sur: v[5] === 'A' && (!u || u[5] === 'A') }; });
}
function prochain(i) {
  const l = campagnes(i), z = l[0]; if (!z) return null;
  if (z.c >= auj()) return Object.assign(z, { reel: 1, v: z.o && z.o > auj() ? z.o : auj(), fin: z.c, avant: l[1] });
  if (z.c >= AN + '-11-01') return Object.assign(z, { clos: 1, v: null, avant: l[1] });
  const d = z.o || moins(z.c, 21); let n = 0; do n++; while (+d.slice(0, 4) + n + d.slice(4) < AN + '-10-01'); const plus = e => +e.slice(0, 4) + n + e.slice(4);
  return Object.assign(z, { v: plus(d), fin: plus(z.c), avant: z });
}
function plan() {
  const g = {}; retenues().forEach(i => { const z = prochain(i), s = z ? z.fv[3] + z.c : i; (g[s] = g[s] || []).push(i); });
  return Object.values(g).map(g => { const i = g[0], a = g.map(i => fait(i, 'adresse de candidature')).find(Boolean); return Object.assign({ o: null, c: null, v: null, sur: true }, prochain(i), { i, ids: g, n: g.length > 1 ? maj(g.map(nom).join(vg())) : nom(i), s: g.length > 1 ? '' : sigle(i), a: a && a[0], av: a }); }).sort((a, b) => (b.reel || 0) - (a.reel || 0) || ord(a.reel ? a.c : a.v || '9', b.reel ? b.c : b.v || '9'));
}
const pourquoi = z => z.reel ? (z.o ? t('p3', jour(z.o), jourAn(z.c)) : t('p4', jourAn(z.c))) : z.o ? t('p1', jour(z.o), jour(z.c), PROCH, z.an) : t('p2', jour(z.c), PROCH, z.an);
function piecesDossier(e, R) {
  const avec = [], sans = []; e.forEach(z => { const p = [], vu = new Set(); z.ids.forEach(i => (F[i].pc || []).forEach(q => { const c = q[0] + q[1]; if (!vu.has(c)) { vu.add(c); p.push(q); } })); p.length ? avec.push([z, p]) : sans.push(...z.ids); });
  const lo = D.aide['logement-universitaire'].pc, an = [...new Set(avec.flatMap(([, p]) => p.map(q => q[5])))].sort();
  return `<section class="preparer"><h2>${t('dosPc')}</h2>${avec.length ? `<p>${t('dosPcS', an.join(t('et')), PROCH)}</p>` : ''}<div>${avec.map(([z, p]) => `<article><h3>${esc(z.n)}</h3>${pieces(p, R, 'h4', 1)}</article>`).join('')}${lo ? `<article><h3>${t('logement')}</h3>${pieces(lo, R, 'h4', 1)}</article>` : ''}</div>${sans.length ? `<p>${t('dosPc0', liste(sans, 40))}</p>` : ''}</section>`;
}
function dossier() {
  const e = plan(); if (!e.length) return `<h1>${t('dosT', PROCH)}</h1><p class="chapo">${t('dosV')}</p><p><a class="b plein" href="#">${t('voirCal')}</a></p>`;
  const a = PERIME() ? null : e.find(z => z.v), m = a ? e.filter(z => z.v === a.v && z.a === a.a && !z.reel === !a.reel && (!a.reel || z.c === a.c)) : [], ids = e.flatMap(z => z.ids), pes = ids.filter(i => (F[i].f['sélection'] || []).some(v => /^\(?75 %/.test(v[0]))), al = [];
  memeJour(ids).forEach(([d, l]) => al.push(t('conflit', jourAn(d), liste(l), PROCH)));
  ids.forEach(i => { const n = esc(court(i)), cf = date(i, 'confirmation fin'), pa = date(i, 'dossier papier limite'); if (cf) al.push(t('conf', n, jourAn(cf))); if (pa) al.push(t('papier', n, jourAn(pa))); if (regle(i, /vaut refus/)) al.push(t('silence', n)); if (premiere(i)) al.push(t('premD', n)); });
  const R = References(), lo = D.aide['logement-universitaire'].f, mi = D.aide.minhaty.f['clôture'][0], dt = z => z.c && !z.sur ? ` <em>${t('nonConf')}</em>` : '', cel = z => campagne(z) + dt(z) + ' ' + R.ref(z.fv);
  const ligne = (n, av, dep, i, neuf) => `<tr><th scope="row"><span>${n}</span>${i ? ` <button type="button" class="lien ecran" data-a="oterG" data-i="${i}">${t('oter')}</button>` : ''}</th><td>${av ? adr(av) : t('adresseN')}</td><td>${dep}</td><td class="${neuf ? '' : 'main'}"><span class="et">${t('c27', PROCH)}${neuf ? dp() : ''}</span>${neuf || ''}</td></tr>`;
  return `<h1>${t('dosT', PROCH)}</h1>${PERIME() ? '' : bac7()}${a ? `<section class="action"><h2>${t('proch')}</h2><p class="quand">${a.reel ? (a.o && a.o > auj() ? t('leJour', jourAn(a.o)) : t('avantLe', jourAn(a.c))) : a.v <= auj() ? t('auj') : t('quand', jourAn(a.v))}</p><div><p class="quoi">${a.reel ? (a.a ? t('quoiR', adr(a.av), liste(m.flatMap(z => z.ids))) : t('quoiR0', liste(m.flatMap(z => z.ids)))) : a.a ? t('quoi', adr(a.av), PROCH, liste(m.flatMap(z => z.ids))) : t('quoi0', PROCH, liste(m.flatMap(z => z.ids)))}</p><p>${pourquoi(a)}${a.sur ? '' : ` <em>${t('ncP')}</em>`}</p><p><button type="button" class="b plein" data-a="ics">${t('rappel')}</button></p><p class="src">${maj(t('rappelN', compte(rappels().length, ['un rappel', 'rappels', ''], ['تذكير واحد', 'تذكيران', 'تذكيرات', 'تذكيرا'])))}</p></div></section>` : ''}
  ${al.length ? `<section class="alertes"><h2>${t('aSurv')}</h2><ul>${al.map(s => `<li>${s}</li>`).join('')}</ul></section>` : ''}
  <section class="plan"><h2>${t('planT')}</h2><p class="ecran">${t('planS', PROCH)}</p><table class="donnees"><thead><tr><th scope="col">${t('cF')}</th><th scope="col">${t('cOu')}</th><th scope="col">${t('c26')}</th><th scope="col">${t('c27', PROCH)}</th></tr></thead><tbody>${e.map(z => ligne(esc(z.n) + (z.s ? ' (' + lat(z.s) + ')' : ''), z.av, z.avant ? cel(z.avant) : t('sansDate'), z.ids.join(','), z.reel || z.clos ? `<b>${cel(z)}</b>${z.clos ? ' ' + t('clos') : ''}` : '')).join('')}${ligne(t('logement'), lo['adresse de candidature'][0], campagne({ o: lo['ouverture'][0][0], c: lo['clôture'][0][0], an: lo['clôture'][0][0].slice(0, 4) }) + ' ' + R.ref(lo['clôture'][0]))}<tr><th scope="row"><span>${t('bourse')}</span></th><td>${adr(D.aide.minhaty.f['adresse de candidature'][0])}</td><td>${valeur('clôture', mi)} <em>${t('nonConf')}</em> ${R.ref(mi)}</td><td class="main"><span class="et">${t('c27', PROCH)}</span></td></tr></tbody></table><p class="impr">${t('pied', jourAn(D.vu))}</p><p class="act ecran"><button type="button" class="b" data-a="imprimer">${t('imprimer')}</button><button type="button" class="b" data-a="partager">${t('envoyer')}</button></p><p id="partage" role="status"></p></section>
  ${piecesDossier(e, R)}
  ${pes.length ? `<section class="poids ecran"><h2>${t('poids')}</h2><div class="barre"><span>${t('nat')} <b>75${k() ? '' : '\u00a0'}%</b></span><span>${t('reg')} <b>25${k() ? '' : '\u00a0'}%</b></span></div><p>${t('poidsS', liste(pes))}</p></section>` : ''}
  <section class="aides ecran"><h2>${t('aides')}</h2><div><div><h3>${t('logement')}</h3><dl>${rangs('logement-universitaire', C_, R)}</dl></div><div><h3>${t('bourse')}</h3><dl>${rangs('minhaty', C_, R)}</dl></div></div></section><section class="refs"><h2>${t('fRef')}</h2>${R.html()}</section>`;
}
const rappels = () => PERIME() ? [] : plan().filter(z => z.v).flatMap(z => z.reel && moins(z.c, 3) > z.v ? [[z, z.v, 0], [z, moins(z.c, 3), 1]] : [[z, z.v, 0]]);
function ics() {
  const p = s => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n'), n = auj().replace(/-/g, '') + 'T080000Z';
  const plier = l => { const o = []; let c = '', b = 0; for (const h of l) { const n = new TextEncoder().encode(h).length; if (b + n > 73) { o.push(c); c = ' '; b = 1; } c += h; b += n; } o.push(c); return o.join('\r\n'); };
  const ev = rappels().map(([z, d, q]) => { const j = d < auj() ? auj() : d; return ['BEGIN:VEVENT', 'UID:' + z.i + '-' + PROCH + (q ? '-fin' : '') + '@reperes-post-bac', 'DTSTAMP:' + n, 'DTSTART;VALUE=DATE:' + j.replace(/-/g, ''), 'DTEND;VALUE=DATE:' + moins(j, -1).replace(/-/g, ''), 'SUMMARY:' + p(t(q ? 'icsF' : 'icsN', PROCH, z.n)), 'DESCRIPTION:' + p((z.a ? z.a + adrN(z) : '') + '\n' + pourquoi(z) + (z.sur ? '' : ' ' + t('ncP'))), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + p(z.n), 'TRIGGER:PT9H', 'END:VALARM', 'END:VEVENT'].map(plier).join('\r\n'); });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//reperes-post-bac//FR', 'CALSCALE:GREGORIAN', ...ev, 'END:VCALENDAR', ''].join('\r\n');
}
const adrN = z => z.av[5] === 'A' ? '' : ' (' + t('nonConf') + ')';
const message = () => t('dosT', PROCH) + '\n' + plan().map(z => `• ${z.n}${z.s ? ' (' + z.s + ')' : ''}\n  ${z.a ? z.a + adrN(z) : t('adresseN')}\n  ${z.reel || z.clos ? t('c27', PROCH) : t('c26')}${dp()}${(z.c ? campagne(z) : t('sansDate')).replace(/<[^>]+>/g, '')}${z.clos ? ' (' + t('clos') + ')' : ''}${z.c && !z.sur ? ' (' + t('nonConf') + ')' : ''}`).join('\n') + '\n\n' + t('pied', jourAn(D.vu));

let QP = '';
function listePrive() {
  const q = plat(QP).split(/\s+/).filter(Boolean), va = l => q.every(m => plat(l.concat(l[1] ? D.X[l[1]] || [] : []).join(' ')).includes(m)), P = D.PV, f = s => `<span lang="fr" dir="ltr">${esc(s)}</span>`, v = c => c ? esc(x(c)) : `<span class="abs">${t('pasDate')}</span>`;
  const r = P.R.filter(l => va(l.slice(0, 2))), u = P.U.filter(l => va(l.slice(0, 3))), e = P.E.filter(l => va(l.slice(0, 3))), g = {}; u.forEach(l => { (g[l[2]] = g[l[2]] || []).push(l); });
  const pg = p => `<span class="ref">${t('page', esc(p).replace(' et ', t('et')))}</span>`, ouv = q.length ? ' open' : '';
  if (!r.length && !u.length && !e.length) return `<p class="lecture" role="status">${t('prVide')}</p>`;
  return `${r.length ? `<section><h2>${t('prR')} (${r.length})</h2><p>${t('prRs', PROCH)}</p><div class="empile"><table class="donnees recon"><thead><tr><th scope="col">${t('etab')}</th><th scope="col">${t('ville')}</th><th scope="col">${t('prF')}</th><th scope="col">${t('prV', PROCH)}</th></tr></thead><tbody>${r.map(l => `<tr><th scope="row">${f(l[0])} ${pg(l[3])}</th><td>${v(l[1])}</td><td><span class="et">${t('prF')}${dp()}</span><bdi dir="ltr">${l[2].replace('/', '-')}</bdi></td><td><span class="et">${t('prV', PROCH)}${dp()}</span>${+l[2].slice(0, 4) >= PROCH ? t('prO') : `<b>${t('prN')}</b>`}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
  ${u.length ? `<section><h2>${t('prU')} (${Object.keys(g).length})</h2><div class="plis">${Object.entries(g).map(([n, l]) => `<details${ouv}><summary>${f(n)} <b>${l.length}</b></summary><ul class="regles">${l.map(z => `<li>${f(z[0])}${vg()}${v(z[1])} ${pg(z[4])}</li>`).join('')}</ul></details>`).join('')}</div></section>` : ''}
  ${e.length ? `<section><h2>${t('prE')} (${e.length})</h2><p>${t('prEs')}</p><div class="plis">${Object.entries(e.reduce((a, l) => { (a[l[1]] = a[l[1]] || []).push(l); return a; }, {})).sort((a, b) => b[1].length - a[1].length).map(([c, l]) => `<details${ouv}><summary>${v(c)} <b>${l.length}</b></summary><ul class="regles">${l.map(z => `<li>${f(z[0] + (z[2] ? ' (' + z[2] + ')' : ''))}${z[3] ? vg() + t('depuis', z[3]) : ''} ${pg(z[4])}</li>`).join('')}</ul></details>`).join('')}</div></section>` : ''}`;
}
function prive() {
  const R = References(), h = `<section><h2>${t('pr1')}</h2><p>${t('pr1s')} ${refP(R, 'presse-reconnaissance', '')}</p></section><section><h2>${t('pr2')}</h2><ol class="questions">${T.pr2l[k()].map(q => `<li>${fin(q)}</li>`).join('')}</ol></section>`;
  return `<h1>${t('prT')}</h1><p class="chapo">${t('prC')}</p><p class="toutnc"><em>${t('nonConf')}</em> ${t('prSrc')} ${refP(R, 'guide-2026', '96–116')}</p><div class="intro">${h}</div><form class="filtres un" role="search"><label class="champ large"><span>${t('prQ')}</span><input type="search" data-qp value="${esc(QP)}" autocomplete="off" enterkeyhint="search"></label></form><div id="prives">${listePrive()}</div><section class="refs"><h2>${t('fRef')}</h2>${R.html()}</section>`;
}

function methode() {
  const s = Object.keys(D.src).sort((a, b) => D.src[b][2] - D.src[a][2]), n = s.length;
  return `<div class="texte"><h1>${t('metT')}</h1>${[['m1', t('m1s', nb(D.nf), TOUTES.length, n - 1)], ['m2', t('m2s')], ['m3', t('m3s')]].map(([h, p]) => `<h2>${t(h)}</h2><p>${p}</p>`).join('')}<h2>${t('m4')}</h2><ul class="regles">${T.m4l[k()].filter((l, n) => n === 1 ? !TOUTES.map(prochain).some(z => z && (z.reel || z.clos)) : n !== 4 || !bacSur([...D.B, ...D.B7])).map(l => `<li>${fin(l).replace('{0}', PROCH).replace('{1}', D.relu ? t('relu', jourAn(D.relu)) : t('reluN'))}</li>`).join('')}</ul><h2>${t('m5')}</h2><p class="citer">${t('m5s', jourAn(D.jour))}</p></div><section class="refs"><h2>${t('m6')} (${n})</h2><ol class="biblio">${s.map(z => `<li>${biblio(z)}</li>`).join('')}</ol></section>`;
}

/* ---------- affichage ---------- */
let lieu = null, posCal = 0;
const PAGES = { '': accueil, comparer, dossier, prive, methode };
function entete(h) {
  const n = retenues().length, a = (u, l, q) => `<a href="#${u}"${h === u || (u === '' && h.startsWith('f-')) ? ' aria-current="page"' : ''}>${t(l)}${q && n ? `<span class="nb"><span aria-hidden="true">${n}</span><span class="vh">${t('retenues', formations(n))}</span></span>` : ''}</a>`;
  $('tete').innerHTML = `<div><a class="nom" href="#">${t('nom')}<small>${t('nonOff')}</small></a><button type="button" class="langue" data-a="langue" lang="${k() ? 'fr' : 'ar'}">${T.autre[k()]}</button><nav aria-label="${t('menu')}">${a('', 'nCal')}${a('comparer', 'nComp')}${a('dossier', 'nDos', 1)}${a('methode', 'nMet')}</nav></div>`;
}
function voir(focus) {
  let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* adresse abîmée : calendrier */ } if (h.startsWith('ref-') || h === 'contenu') return;
  if (!a_(PAGES, h) && !(h.startsWith('f-') && a_(F, h.slice(2)))) h = '';
  document.documentElement.lang = S.l; document.documentElement.dir = k() ? 'rtl' : 'ltr'; document.querySelector('.saut').textContent = t('saut');
  entete(h); $('contenu').className = 'p-' + (h.startsWith('f-') ? 'fiche' : h || 'accueil'); $('contenu').innerHTML = avis() + (h.startsWith('f-') ? fiche(h.slice(2)) : PAGES[h]());
  $('pied').innerHTML = `<div><p><b>${t('pied', jourAn(D.vu))}</b></p><p>${t('prive')}</p><p><a href="#prive">${t('prT')}</a></p><button type="button" class="lien" data-a="effacer">${t('effacer')}</button></div>`; $('bulle').hidden = true;
  document.title = (h.startsWith('f-') ? nom(h.slice(2)) : h ? $('contenu').querySelector('h1').textContent : T.nom[0] + ' · ' + T.nom[1]);
  if (focus) { scrollTo(0, h === '' && lieu && lieu.startsWith('f-') ? posCal : 0); $('contenu').focus({ preventScroll: true }); }
  lieu = h;
}
const actu = () => { const r = $('resultat'); if (r) { $('lecture').innerHTML = lecture(); r.innerHTML = resultat(); } };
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
document.addEventListener('change', e => { const c = e.target; if (c.dataset.f) { S[c.dataset.f] = c.value; garder(); actu(); } else if (c.dataset.r) mettre(c.dataset.r, c.checked); else if (c.dataset.p) { S.p = S.p.filter(z => z !== c.dataset.p); if (c.checked) S.p.push(c.dataset.p); garder(); } });
document.addEventListener('input', e => { if ('q' in e.target.dataset) { Q = e.target.value; actu(); } else if ('qp' in e.target.dataset) { QP = e.target.value; $('prives').innerHTML = listePrive(); } });
document.addEventListener('submit', e => e.preventDefault());
document.addEventListener('pointerover', e => { const m = e.target.closest && e.target.closest('[data-b]'), b = $('bulle'); if (!m || e.pointerType === 'touch') { b.hidden = true; return; } b.textContent = m.dataset.b; b.hidden = false; const r = m.getBoundingClientRect(), w = b.offsetWidth; b.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; b.style.top = r.top - b.offsetHeight - 8 + 'px'; });
addEventListener('scroll', () => { $('bulle').hidden = true; }, { passive: true });
addEventListener('hashchange', () => voir(1));
voir();
