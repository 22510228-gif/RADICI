import type {
  ArtFigure,
  CommunityStory,
  DishItem,
  NatureRegion,
  TatreezMotif,
  TimelineEra,
  TruthRecord,
} from '../types/radici';

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'canaanite',
    yearLabel: '3000 BCE',
    period: { ar: '3000 ق.م — العصور القديمة', en: '3000 BCE — Ancient Era' },
    title: { ar: 'الجذور الكنعانية وبداية الحضارة', en: 'Canaanite Roots & Early Civilization' },
    summary: {
      ar: 'بنى الكنعانيون أوائل المدن المسوّرة في العالم مثل أريحا ويبوس (القدس) وشكيم (نابلس) وميناء يافا، وطوّروا الأبجدية والزراعة المدرّجة للزيتون والكروم.',
      en: 'Canaanite communities built some of humanity’s earliest walled cities—Jericho, Yabous (Jerusalem), Shechem (Nablus), and Jaffa—pioneering terraced olive agriculture and early alphabets.',
    },
    keyEvents: [
      { ar: 'تشييد أريحا كأقدم مدينة مسوّرة في التاريخ البشري.', en: 'Consolidation of Jericho as the oldest continuously walled settlement.' },
      { ar: 'تأسيس اليبوسيين لمدينة يبوس (القدس) حول نبع جيحون.', en: 'Jebusite foundation of Yabous (Jerusalem) around the Gihon Spring.' },
      { ar: 'ازدهار الموانئ الكنعانية في يافا وعكا وغزة.', en: 'Flourishing Mediterranean maritime trade through Jaffa, Acre, and Gaza.' },
    ],
    significance: {
      ar: 'تُثبت الطبقات الأثرية المتصلة أن الوجود البشري والزراعي في فلسطين متجذر في هذه الأرض منذ أكثر من خمسة آلاف عام.',
      en: 'Continuous archaeological strata confirm unbroken indigenous agricultural and urban life across more than five millennia.',
    },
  },
  {
    id: 'islamic-ottoman',
    yearLabel: '638 – 1917 CE',
    period: { ar: '638م – 1917م', en: '638 CE – 1917 CE' },
    title: { ar: 'العصور الإسلامية والعثمانية', en: 'Islamic, Ayyubid, Mamluk & Ottoman Eras' },
    summary: {
      ar: 'من الفتح العمري والعهدة العمرية، مروراً بتحرير القدس على يد صلاح الدين الأيوبي، إلى النهضة المعمارية المملوكية والعثمانية التي شادت المساجد والكنائس والأسواق والخانات.',
      en: 'From the Pact of Umar and Saladin’s liberation of Jerusalem to Mamluk and Ottoman patronage of mosques, churches, vaulted souqs, libraries, and khans.',
    },
    keyEvents: [
      { ar: '638م: العهدة العمرية وتأمين دور العبادة والأمان لأهل القدس.', en: '638 CE: The Pact of Umar guaranteeing civic protection and religious sanctuary.' },
      { ar: '1187م: معركة حطين واستعادة القدس وبناء المدارس والمستشفيات.', en: '1187 CE: Battle of Hattin and Ayyubid civic renaissance.' },
      { ar: 'القرن 16–19: إعمار أسوار القدس وعكا وازدهار نابلس ويافا والغزل والتجارة.', en: '16th–19th c.: Construction of Jerusalem & Acre walls and flourishing craft guilds.' },
    ],
    significance: {
      ar: 'تشكّلت خلال هذه القرون الملامح المعمارية والثقافية واللغوية التي لا تزال حية في كل حارة فلسطينية.',
      en: 'Forged the distinct limestone architecture, artisan guilds, and pluralistic civic fabric still visible across Palestinian towns.',
    },
  },
  {
    id: 'british-mandate',
    yearLabel: '1917 – 1948',
    period: { ar: '1917 – 1948', en: '1917 – 1948' },
    title: { ar: 'الانتداب البريطاني ووعد بلفور', en: 'British Mandate & Balfour Declaration' },
    summary: {
      ar: 'مع إصدار وعد بلفور عام 1917 وفرض الانتداب البريطاني، واجه الفلسطينيون سياسات الاستيطان المسلّح بسلسلة من الهبّات والثورات الوطنية الكبرى.',
      en: 'Following the 1917 Balfour Declaration and British military rule, Palestinians resisted colonial dispossession through general strikes and mass uprisings.',
    },
    keyEvents: [
      { ar: '1929: ثورة البراق للدفاع عن المقدسات في القدس.', en: '1929: Al-Buraq Uprising defending Jerusalem’s sanctuaries.' },
      { ar: '1936–1939: الثورة الفلسطينية الكبرى والإضراب العام الذي استمر ستة أشهر.', en: '1936–1939: Great Palestinian Revolt and historic six-month general strike.' },
      { ar: '1947: قرار تقسيم فلسطين وسط رفض شعبي فلسطيني وعربي.', en: '1947: UN Partition recommendation amidst sweeping popular opposition.' },
    ],
    significance: {
      ar: 'رسّخت هذه المرحلة الوعي الوطني الفلسطيني الحديث ودور الصحافة والمرأة والعمال في النضال المدني.',
      en: 'Crystallized modern Palestinian civic consciousness, independent newspapers, women’s unions, and organized labor.',
    },
  },
  {
    id: 'nakba-1948',
    yearLabel: '1948',
    period: { ar: 'مايو 1948', en: 'May 1948' },
    title: { ar: 'النكبة الكبرى والتهجير القسري', en: 'The Nakba & Mass Dispossession' },
    summary: {
      ar: 'احتلال 78% من أرض فلسطين التاريخية، تدمير أكثر من 530 قرية وبلدة، وتهجير ما يزيد على 750 ألف فلسطيني إلى مخيمات اللجوء والشتات.',
      en: 'Capture of 78% of Historic Palestine, systematic destruction of over 530 villages and towns, and expulsion of more than 750,000 Palestinians.',
    },
    keyEvents: [
      { ar: 'تنفيذ الخطة دالت وتفريغ المدن الساحلية الكبرى (يافا، حيفا، عكا، اللد، الرملة).', en: 'Execution of Plan Dalet and depopulation of major coastal and central cities.' },
      { ar: 'احتفاظ العائلات المهجرة بمفاتيح البيوت وصكوك الملكية العثمانية.', en: 'Displaced families preserving brass house keys and Ottoman land deeds.' },
      { ar: 'قرار الجمعية العامة للأمم المتحدة رقم 194 المؤكد لحق العودة.', en: 'UN General Assembly Resolution 194 affirming the right of return.' },
    ],
    significance: {
      ar: 'ليست النكبة حدثاً عابراً في 1948، بل جرح مفتوح ومستمر تحفظه الذاكرة الجمعية جيلاً بعد جيل.',
      en: 'Not merely a past event of 1948, but an ongoing rupture carried across generations as a living claim to return.',
    },
  },
  {
    id: 'naksa-1967',
    yearLabel: '1967',
    period: { ar: 'يونيو 1967', en: 'June 1967' },
    title: { ar: 'النكسة واحتلال ما تبقّى من فلسطين', en: 'The Naksa & Military Occupation' },
    summary: {
      ar: 'في يونيو 1967، احتُلت الضفة الغربية والقدس الشرقية وقطاع غزة، وتعرض مئات الآلاف لموجة نزوح ثانية مع تدمير قرى اللطرون الثلاث.',
      en: 'Occupation of the West Bank, East Jerusalem, and Gaza Strip in June 1967, triggering a second wave of displacement and razing of the Latrun villages.',
    },
    keyEvents: [
      { ar: 'احتلال القدس الشرقية ومباشرة مصادرة الأراضي والاستيطان.', en: 'Occupation of East Jerusalem and rapid onset of land confiscation.' },
      { ar: 'تدمير قرى عمواس ويالو وبيت نوبا في قضاء الرملة.', en: 'Complete demolition of Imwas, Yalu, and Bayt Nuba in Latrun.' },
      { ar: 'نزوح أكثر من 300 ألف فلسطيني نحو الضفة الشرقية.', en: 'Forced displacement of over 300,000 Palestinians.' },
    ],
    significance: {
      ar: 'أدخلت النكسة كامل أرض فلسطين التاريخية تحت الحكم العسكري المباشر، لتبدأ مرحلة جديدة من الصمود الشعبي.',
      en: 'Placed the entirety of Historic Palestine under military occupation, igniting grassroots civil persistence.',
    },
  },
  {
    id: 'intifadas',
    yearLabel: '1987 & 2000',
    period: { ar: '1987 – 2005', en: '1987 – 2005' },
    title: { ar: 'الانتفاضة الأولى والثانية', en: 'First & Second Intifadas' },
    summary: {
      ar: 'انتفاضة الحجارة عام 1987 التي قادت فيها اللجان الشعبية العصيان المدني، تلتها انتفاضة الأقصى عام 2000 في مواجهة القمع وبناء الجدار العازل.',
      en: 'The 1987 Intifada of Stones driven by neighborhood popular committees and civil disobedience, followed by the 2000 Al-Aqsa Intifada against siege and the separation wall.',
    },
    keyEvents: [
      { ar: 'ديسمبر 1987: اندلاع الانتفاضة الأولى من مخيم جباليا وانتشار اللجان الشعبية.', en: 'Dec 1987: Outbreak in Jabalia Camp and rise of grassroots solidarity committees.' },
      { ar: '2000: انتفاضة الأقصى واجتياحات المدن والمخيمات في الضفة الغربية.', en: '2000: Al-Aqsa Intifada and military invasions of West Bank cities and camps.' },
      { ar: '2002: ملحمة صمود مخيم جنين وكنيسة المهد في بيت لحم.', en: '2002: Steadfast resistance in Jenin Camp and Bethlehem’s Nativity siege.' },
    ],
    significance: {
      ar: 'أثبتت الانتفاضتان قدرة المجتمع الفلسطيني على التنظيم الذاتي والتعليم الشعبي رغم حظر التجول والحصار.',
      en: 'Demonstrated profound social solidarity, underground schooling, and communal resilience under curfews.',
    },
  },
  {
    id: 'gaza-wars-present',
    yearLabel: '2008 – Present',
    period: { ar: '2008 – الحاضر', en: '2008 – Present' },
    title: { ar: 'الحروب المتعاقبة على غزة والضفة', en: 'Successive Wars on Gaza & West Bank' },
    summary: {
      ar: 'توثيق الحصار المفروض على قطاع غزة والحروب المدمرة المتعاقبة (2008، 2012، 2014، 2021، 2023–الحاضر) إلى جانب تصاعد الاقتحامات والاستيطان في الضفة والقدس.',
      en: 'Documenting the protracted blockade on Gaza and successive devastating wars (2008, 2012, 2014, 2021, 2023–present) alongside escalating raids and settlement expansion in the West Bank.',
    },
    keyEvents: [
      { ar: '2008–2014: ثلاث حروب متتالية استهدفت البنية المدنية والأحياء السكنية في غزة.', en: '2008–2014: Three major assaults targeting residential neighborhoods and infrastructure in Gaza.' },
      { ar: '2018–2019: مسيرات العودة الكبرى السلمية على حدود قطاع غزة.', en: '2018–2019: Great March of Return grassroots demonstrations in Gaza.' },
      { ar: '2023–الحاضر: حرب إبادة وتدمير شامل غير مسبوق يقابله صمود إنساني وتضامن عالمي واسع.', en: '2023–Present: Unprecedented mass destruction met with extraordinary civilian survival and global solidarity.' },
    ],
    significance: {
      ar: 'يبقى توثيق الأسماء والحكايات والصور واجباً أخلاقياً وتاريخياً لحفظ الحقيقة من الطمس.',
      en: 'Preserving every name, story, and testimony remains an urgent historical duty against erasure.',
    },
  },
];

export const TRUTH_RECORDS: TruthRecord[] = [
  // Massacres Tab
  {
    id: 'massacre-deir-yassin',
    tab: 'massacres',
    title: { ar: 'مجزرة دير ياسين', en: 'Deir Yassin Massacre' },
    date: { ar: '9 أبريل 1948', en: '9 April 1948' },
    location: { ar: 'دير ياسين، غرب القدس', en: 'Deir Yassin, West of Jerusalem' },
    martyrsCount: { ar: 'أكثر من 107 – 254 شهيداً من المدنيين', en: '107–254 unarmed civilians killed' },
    summary: {
      ar: 'هاجمت قوات الإرغون وشتيرن القرية المسالمة فجراً، وأعدمت عائلات بأكملها من النساء والأطفال وكبار السن أمام منازلهم، ما زرع الذعر وأدّى إلى تهجير مئات القرى.',
      en: 'Armed militias attacked the village at dawn, executing entire families—women, children, and elders—in their homes, triggering widespread flight across central Palestine.',
    },
    documentationNote: {
      ar: 'موثقة في تقارير الصليب الأحمر الدولي آنذاك وشهادات الناجين والأرشيفات التاريخية.',
      en: 'Corroborated by International Red Cross reports from April 1948 and survivor testimonies.',
    },
    sensitiveVisual: true,
    visualCaption: {
      ar: 'لوحة توثيقية أرشيفية لمدخل قرية دير ياسين الحجري — محفوظة خلف حاجز الحماية.',
      en: 'Archival documentary plate of Deir Yassin’s stone village ridge — shielded for viewer care.',
    },
    visualPattern: 'archival_smoke',
  },
  {
    id: 'massacre-tantura',
    tab: 'massacres',
    title: { ar: 'مجزرة الطنطورة', en: 'Al-Tantura Massacre' },
    date: { ar: '22 – 23 مايو 1948', en: '22–23 May 1948' },
    location: { ar: 'الطنطورة، قضاء حيفا', en: 'Al-Tantura, Haifa District' },
    martyrsCount: { ar: 'نحو 200 – 250 شهيداً', en: 'Approx. 200–250 villagers killed' },
    summary: {
      ar: 'عقب استسلام القرية الساحلية، جُمِع الرجال على الشاطئ ونُفّذت إعدامات جماعية ودُفن الشهداء في مقابر جماعية قرب الساحل.',
      en: 'Following the coastal village’s surrender, male residents were assembled along the shoreline, executed, and buried in unmarked coastal mass graves.',
    },
    documentationNote: {
      ar: 'وثّقتها شهادات الناجين الفلسطينيين واعترافات متأخرة لجنود مشاركين وأبحاث ميدانية حديثة.',
      en: 'Documented through Palestinian oral histories, forensic mapping, and later soldier confessions.',
    },
    sensitiveVisual: true,
    visualCaption: {
      ar: 'توثيق مساحي لساحل الطنطورة وموقع المقبرة الجماعية — محجوب لحساسية السجل.',
      en: 'Spatial documentation of Al-Tantura shoreline & mass grave site — shielded by default.',
    },
    visualPattern: 'coastal_memory',
  },
  {
    id: 'massacre-qibya',
    tab: 'massacres',
    title: { ar: 'مجزرة قبية', en: 'Qibya Massacre' },
    date: { ar: '14 – 15 أكتوبر 1953', en: '14–15 October 1953' },
    location: { ar: 'قبية، شمال غرب رام الله', en: 'Qibya, Northwest of Ramallah' },
    martyrsCount: { ar: '69 شهيداً معظمهم نساء وأطفال', en: '69 civilians killed, mostly women & children' },
    summary: {
      ar: 'نُسِفت 45 منزلاً في القرية فوق رؤوس ساكنيها ليلاً خلال عملية عسكرية قادتها الوحدة 101، ما أثار إدانة أممية واسعة.',
      en: 'Forty-five stone homes were dynamited over sleeping families during a night raid by Unit 101, prompting UN Security Council condemnation.',
    },
    documentationNote: {
      ar: 'قرار مجلس الأمن رقم 101 (نوفمبر 1953) وتقارير مراقبي الهدنة الدوليين.',
      en: 'UN Security Council Resolution 101 (November 1953) and UNTSO observer dispatches.',
    },
    sensitiveVisual: true,
    visualCaption: {
      ar: 'سجل ركام البيوت الحجرية في قبية — أكتوبر 1953.',
      en: 'Archival record of demolished stone dwellings in Qibya — October 1953.',
    },
    visualPattern: 'stone_key',
  },
  {
    id: 'massacre-kafr-qasim',
    tab: 'massacres',
    title: { ar: 'مجزرة كفر قاسم', en: 'Kafr Qasim Massacre' },
    date: { ar: '29 أكتوبر 1956', en: '29 October 1956' },
    location: { ar: 'كفر قاسم، المثلث الجنوبي', en: 'Kafr Qasim, Southern Triangle' },
    martyrsCount: { ar: '49 شهيداً من العائدين من حقولهم', en: '49 villagers returning from fields' },
    summary: {
      ar: 'فُرض حظر تجول مفاجئ دون إبلاغ الفلاحين في حقولهم، وعند عودتهم عند الغروب أُطلق النار عليهم بدم بارد على مداخل القرية.',
      en: 'An unannounced curfew was declared while farmers worked in their groves; upon returning at dusk, villagers were shot at the town entrance.',
    },
    documentationNote: {
      ar: 'موثقة في محاضر المحاكمات العسكرية اللاحقة ومتحف كفر قاسم التذكاري.',
      en: 'Recorded in court-martial transcripts and preserved at the Kafr Qasim Memorial Museum.',
    },
    sensitiveVisual: true,
    visualCaption: {
      ar: 'وثيقة النصب التذكاري لشهداء كفر قاسم — 29 أكتوبر 1956.',
      en: 'Documentary memorial plate for Kafr Qasim — 29 October 1956.',
    },
    visualPattern: 'olive_seal',
  },
  {
    id: 'massacre-sabra-shatila',
    tab: 'massacres',
    title: { ar: 'مجزرة صبرا وشاتيلا', en: 'Sabra & Shatila Massacre' },
    date: { ar: '16 – 18 سبتمبر 1982', en: '16–18 September 1982' },
    location: { ar: 'مخيما صبرا وشاتيلا، بيروت', en: 'Sabra & Shatila Camps, Beirut' },
    martyrsCount: { ar: 'نحو 2,000 – 3,500 شهيد من اللاجئين واللبنانيين', en: '2,000–3,500 Palestinian & Lebanese civilians' },
    summary: {
      ar: 'استمر القتل على مدى ثلاثة أيام تحت إنارة القنابل المضيئة التي أطلقها الجيش المحاصر للمخيمين بعد رحيل المقاتلين، في واحدة من أبشع جرائم القرن العشرين.',
      en: 'Three days of systematic slaughter unfolded under night flares fired by surrounding forces after camp defenders had departed under international guarantees.',
    },
    documentationNote: {
      ar: 'لجنة ماكبرايد الدولية وقرار الجمعية العامة للأمم المتحدة 37/123.',
      en: 'MacBride International Commission report & UN General Assembly Resolution 37/123.',
    },
    sensitiveVisual: true,
    visualCaption: {
      ar: 'شهادة بصرية أرشيفية من أزقة مخيم شاتيلا — سبتمبر 1982.',
      en: 'Archival documentary witness frame from Shatila alleys — September 1982.',
    },
    visualPattern: 'archival_smoke',
  },
  {
    id: 'massacre-ibrahimi',
    tab: 'massacres',
    title: { ar: 'مجزرة الحرم الإبراهيمي', en: 'Ibrahimi Mosque Massacre' },
    date: { ar: '25 فبراير 1994 (15 رمضان)', en: '25 February 1994' },
    location: { ar: 'الخليل، الضفة الغربية', en: 'Hebron, West Bank' },
    martyrsCount: { ar: '29 شهيداً وأكثر من 150 جريحاً أثناء صلاة الفجر', en: '29 worshippers killed, 150+ injured at dawn prayer' },
    summary: {
      ar: 'اقتحم مستوطن مسلّح الحرم الإبراهيمي وقت صلاة الفجر في شهر رمضان وأطلق النار على المصلين الساجدين، أعقبها إغلاق قلب الخليل.',
      en: 'An armed settler opened fire on kneeling Muslim worshippers inside the Ibrahimi Mosque during dawn Ramadan prayers, followed by city-center closures.',
    },
    documentationNote: {
      ar: 'شهادات المصلين الناجين وتقارير لجان التحقيق الدولية والمنظمات الحقوقية.',
      en: 'Witness accounts of surviving worshippers and international inquiry records.',
    },
    sensitiveVisual: true,
    visualCaption: {
      ar: 'توثيق قاعات الحرم الإبراهيمي في الخليل — فجر 25 فبراير 1994.',
      en: 'Documentary plate of the Ibrahimi Mosque prayer hall — February 1994.',
    },
    visualPattern: 'stone_key',
  },
  {
    id: 'massacre-jenin-2002',
    tab: 'massacres',
    title: { ar: 'مجزرة واجتياح مخيم جنين', en: 'Jenin Refugee Camp Assault' },
    date: { ar: 'أبريل 2002', en: 'April 2002' },
    location: { ar: 'مخيم جنين، شمال الضفة الغربية', en: 'Jenin Refugee Camp' },
    martyrsCount: { ar: 'أكثر من 52 شهيداً وتدمير 400 منزل', en: '52+ killed & 400+ family homes bulldozed' },
    summary: {
      ar: 'حُوصر المخيم لأيام ومنعت طواقم الإسعاف من دخوله، قبل أن تجرف الجرافات العسكرية أحياء كاملة وسط مقاومة وصمود أهالي المخيم.',
      en: 'Under total siege barring ambulances, armored bulldozers leveled entire residential quarters amidst steadfast defense by camp residents.',
    },
    documentationNote: {
      ar: 'تقارير هيومن رايتس ووتش والأمم المتحدة وشهادات المسعفين والصحفيين.',
      en: 'Human Rights Watch forensic report, UN documentation, and paramedic testimonies.',
    },
    sensitiveVisual: true,
    visualCaption: {
      ar: 'وثيقة دمار حارة الحواشين في مخيم جنين — أبريل 2002.',
      en: 'Archival plate of Al-Hawashin quarter in Jenin Camp — April 2002.',
    },
    visualPattern: 'archival_smoke',
  },
  {
    id: 'massacre-gaza-wars',
    tab: 'massacres',
    title: { ar: 'مجازر الحروب على غزة (2008 – الحاضر)', en: 'Massacres Across Gaza Wars (2008–Present)' },
    date: { ar: '2008 – الحاضر', en: '2008 – Present' },
    location: { ar: 'قطاع غزة (الشجاعية، جباليا، خانيونس، رفح، المستشفيات)', en: 'Gaza Strip (Shuja’iyya, Jabalia, Khan Younis, Rafah)' },
    martyrsCount: { ar: 'عشرات الآلاف من الشهداء غالبيتهم أطفال ونساء', en: 'Tens of thousands of civilians, majority children & women' },
    summary: {
      ar: 'من حي الشجاعية ومخيم جباليا إلى ساحات المستشفيات ومراكز الإيواء والخيام، وثّق العالم بالصوت والصورة قصف الأحياء المأهولة ومحاولات طمس عائلات بأكملها من السجل المدني.',
      en: 'From Shuja’iyya and Jabalia to hospital courtyards and displacement tents, entire multi-generational families have been erased from civil registries.',
    },
    documentationNote: {
      ar: 'السجلات الصحية الموثقة، تقارير المنظمات الحقوقية الدولية، وشهادات الصحفيين الميدانيين.',
      en: 'Civil health registries, international legal filings, and on-the-ground journalist dispatches.',
    },
    sensitiveVisual: true,
    visualCaption: {
      ar: 'لوحة توثيقية إنسانية لآثار القصف على الأحياء المدنية في غزة.',
      en: 'Humanitarian documentary plate of residential destruction in Gaza.',
    },
    visualPattern: 'coastal_memory',
  },

  // Heroism & Steadfastness Tab
  {
    id: 'hero-prisoners',
    tab: 'heroism',
    title: { ar: 'صمود الأسرى في السجون', en: 'Steadfastness of Political Prisoners' },
    date: { ar: '1967 – الحاضر', en: '1967 – Present' },
    location: { ar: 'معتقلات النقب وعوفر ونفحة ومجدو', en: 'Naqab, Ofer, Nafha & Megiddo Prisons' },
    summary: {
      ar: 'خاض الأسرى الفلسطينيون معارك الأمعاء الخاوية والإضرابات الجماعية، وحوّلوا الزنازين إلى جامعات للتعلم وكتابة الرواية وتهريب النطف لاستمرار الحياة.',
      en: 'Through collective hunger strikes and underground prison academies, prisoners transformed isolation cells into sanctuaries of learning, literature, and unbroken dignity.',
    },
    documentationNote: {
      ar: 'سجلات الحركة الأسيرة وأدب السجون الفلسطيني.',
      en: 'Archives of the Palestinian Prisoners’ Movement & prison literature.',
    },
    sensitiveVisual: false,
    visualCaption: {
      ar: 'أدب السجون وصمود الأسرى — رمز الإرادة الحرة.',
      en: 'Prison literature and collective resilience.',
    },
    visualPattern: 'stone_key',
  },
  {
    id: 'hero-medics-journalists',
    tab: 'heroism',
    title: { ar: 'تضحيات الطواقم الطبية والصحفيين', en: 'Medics & Truth-Telling Journalists' },
    date: { ar: 'مستمرة', en: 'Ongoing' },
    location: { ar: 'مستشفيات غزة والضفة والقدس', en: 'Hospitals & Press Frontlines Across Palestine' },
    summary: {
      ar: 'رغم استهداف سيارات الإسعاف والمستشفيات وارتداء السترات الصحفية، واصل الأطباء والممرضون والمصورون عملهم على أضواء الهواتف لإسعاف الجرحى ونقل الحقيقة للعالم.',
      en: 'Despite targeted strikes on hospitals and press vests, physicians, paramedics, and photojournalists worked by flashlight to save lives and bear witness.',
    },
    documentationNote: {
      ar: 'شهادات الكوادر الطبية ونقابات الصحفيين والتغطيات الميدانية الحية.',
      en: 'Hospital testimonies and international press freedom records.',
    },
    sensitiveVisual: false,
    visualCaption: {
      ar: 'المصباح الطبي وعدسة الصحفي — شاهدان لا ينطفئان.',
      en: 'Medical lantern and press lens — enduring witnesses.',
    },
    visualPattern: 'medical_lantern',
  },
  {
    id: 'hero-murabitat',
    tab: 'heroism',
    title: { ar: 'الأمهات المرابطات وحارسات الذاكرة', en: 'Steadfast Mothers & Keepers of Memory' },
    date: { ar: 'عبر الأجيال', en: 'Across Generations' },
    location: { ar: 'القدس، المخيمات، وكل بيت فلسطيني', en: 'Jerusalem, Refugee Camps & Every Home' },
    summary: {
      ar: 'المرأة الفلسطينية التي ربّت أجيالاً على حب الأرض، وحفظت مفاتيح البيوت المهجرة، ووقفت في ساحات المسجد الأقصى ومواكب التشييع بشموخ أسطوري.',
      en: 'Mothers and grandmothers who preserved ancestral house keys, taught village genealogies to grandchildren, and stood sentinel in Jerusalem’s courtyards.',
    },
    documentationNote: {
      ar: 'التاريخ الشفوي الفلسطيني ومرويات الجدّات في الوطن والشتات.',
      en: 'Palestinian oral history collections across homeland and diaspora.',
    },
    sensitiveVisual: false,
    visualCaption: {
      ar: 'ختم الذاكرة والزيتون — إرث الأمهات والجدات.',
      en: 'Seal of memory and olive — maternal stewardship.',
    },
    visualPattern: 'olive_seal',
  },
  {
    id: 'hero-farmers',
    tab: 'heroism',
    title: { ar: 'صمود المزارعين وحماة الزيتون', en: 'Farmers Protecting Olive Groves' },
    date: { ar: 'موسم الزيتون وكل عام', en: 'Every Harvest Season' },
    location: { ar: 'قرى نابلس وسلفيت والخليل وجنين والغور', en: 'Villages of Nablus, Salfit, Hebron & Jordan Valley' },
    summary: {
      ar: 'في مواجهة مصادرة الأراضي وحرق الأشجار الرومية المعمرة، يتمسك المزارع الفلسطيني بأرضه ويعيد غرس كل شجرة تُقتلع بعزيمة لا تلين.',
      en: 'Facing land confiscation and uprooting of millennial groves, rural farmers return to the terraces each autumn to harvest and replant every felled sapling.',
    },
    documentationNote: {
      ar: 'توثيق مواسم قطاف الزيتون ولجان الإغاثة الزراعية.',
      en: 'Annual olive harvest logs and agricultural union records.',
    },
    sensitiveVisual: false,
    visualCaption: {
      ar: 'غصن الزيتون الرومي — جذر متمسك بالتراب.',
      en: 'Millennial olive branch — rooted in limestone soil.',
    },
    visualPattern: 'olive_seal',
  },
];

export const TATREEZ_MOTIFS: TatreezMotif[] = [
  {
    id: 'cypress',
    name: { ar: 'غرزة السرو (شجرة الحياة)', en: 'Cypress Tree (Al-Saru)' },
    region: { ar: 'رام الله، يافا، والساحل', en: 'Ramallah, Jaffa & Coastal Plain' },
    meaning: {
      ar: 'ترمز للخلود والشموخ والاستقامة والاتصال العميق بين الأرض والسماء.',
      en: 'Symbolizes longevity, upright dignity, and the unbroken bond between earth and sky.',
    },
    colors: ['#8B1E1E', '#2C3E2D', '#C5A059'],
    patternType: 'cypress',
  },
  {
    id: 'moon',
    name: { ar: 'غرزة القمر (القمر الريشي)', en: 'Feathered Moon (Al-Qamar)' },
    region: { ar: 'بيت لحم والخليل', en: 'Bethlehem & Hebron' },
    meaning: {
      ar: 'تستلهم تقويم المواسم الزراعية وتُطرّز على أثواب العرائس والمناسبات الكبرى.',
      en: 'Inspired by lunar agricultural cycles and traditionally stitched onto bridal and ceremonial thobes.',
    },
    colors: ['#C5A059', '#8B1E1E', '#1C1D1B'],
    patternType: 'moon',
  },
  {
    id: 'canaanite-star',
    name: { ar: 'النجمة الكنعانية (ثمانية الرؤوس)', en: 'Eight-Pointed Canaanite Star' },
    region: { ar: 'جبال القدس والناصرة وغزة', en: 'Jerusalem, Nazareth & Gaza' },
    meaning: {
      ar: 'من أقدم الرموز الهندسية في بلاد الشام، تجسّد الحماية والبركة والامتداد الحضاري.',
      en: 'One of the Levant’s oldest geometric emblems, representing harmony, protection, and ancestral continuity.',
    },
    colors: ['#8B1E1E', '#C5A059', '#2C3E2D'],
    patternType: 'canaanite_star',
  },
  {
    id: 'necklace',
    name: { ar: 'غرزة القلادة والحُجب', en: 'Necklace & Amulet Stitch (Al-Qilada)' },
    region: { ar: 'بئر السبع والجليل', en: 'Beersheba & Galilee' },
    meaning: {
      ar: 'تزيّن صدر الثوب وتروي الحالة الاجتماعية للمرأة والبيئة الجغرافية لقريتها.',
      en: 'Adorns the chest panel (qabbeh), encoding the wearer’s regional identity and village lineage.',
    },
    colors: ['#8B1E1E', '#2563EB', '#C5A059'],
    patternType: 'necklace',
  },
];

export const CUISINE_DISHES: DishItem[] = [
  {
    id: 'musakhan',
    name: { ar: 'المسخّن', en: 'Musakhan' },
    origin: { ar: 'طولكرم، جنين، وقرى الشمال', en: 'Tulkarm, Jenin & Northern Highlands' },
    image: '/src/assets/images/cuisine_musakhan_feast_1796997774875.jpg',
    story: {
      ar: 'طبق موسم قطاف الزيتون الأول؛ يُحتفى فيه بزيت الزيتون البكر الجديد وخبز الطابون الساخن والسماق الجبلي.',
      en: 'Born to celebrate the autumn olive harvest, uniting freshly pressed extra-virgin olive oil, mountain sumac, and blistered taboon flatbread.',
    },
    ingredients: [
      { ar: 'خبز طابون طازج', en: 'Fresh Taboon flatbread' },
      { ar: 'زيت زيتون فلسطيني بكر', en: 'Palestinian extra-virgin olive oil' },
      { ar: 'بصل أحمر مكرمل وسماق جبلي', en: 'Slow-caramelized red onions & wild sumac' },
      { ar: 'صنوبر محمّص ودجاج بلدي', en: 'Toasted pine nuts & roasted spiced chicken' },
    ],
    preparation: {
      ar: 'يُطهى البصل بوفرة من زيت الزيتون حتى يذوب ثم يُخلط بالسماق، ويُشرب به خبز الطابون ويُحمّر مع الصنوبر.',
      en: 'Onions are gently braised in generous olive oil with sumac, layered onto soaked taboon loaves, and baked until crisp.',
    },
  },
  {
    id: 'maqluba',
    name: { ar: 'المقلوبة', en: 'Maqluba' },
    origin: { ar: 'القدس وكل المدن الفلسطينية', en: 'Jerusalem & All Historic Districts' },
    story: {
      ar: 'طعام الولائم العائلية يوم الجمعة؛ سُمّيت مقلوبة لأنها تُقلب من القدر مباشرة في طبق كبير لتكشف عن طبقاتها الذهبية.',
      en: 'The centerpiece of Friday family gatherings—named "upside-down" for the dramatic moment the simmering pot is inverted onto a grand platter.',
    },
    ingredients: [
      { ar: 'أرز حبة قصيرة ومتوسطة', en: 'Short/medium-grain rice' },
      { ar: 'باذنجان وزهرة مقلية', en: 'Golden fried eggplant & cauliflower' },
      { ar: 'بهارات القرفة والهيل والبهار الحلبي', en: 'Cinnamon, cardamom & allspice' },
    ],
    preparation: {
      ar: 'تُرتّب الخضار واللحم في قاع القدر ثم يُضاف الأرز والمرق المتبّل، وتُطهى على نار هادئة قبل قلبها.',
      en: 'Layered with spiced meat and browned vegetables at the base, topped with fragrant rice, steamed gently, and flipped intact.',
    },
  },
  {
    id: 'maftoul',
    name: { ar: 'المفتول الفلسطيني', en: 'Hand-Rolled Maftoul' },
    origin: { ar: 'غزة، الخليل، والريف الفلسطيني', en: 'Gaza, Hebron & Rural Villages' },
    story: {
      ar: 'تجتمع النساء منذ الفجر لفتل حبات البرغل والدقيق يدوياً في غرابيل خشبية، ليُطهى على بخار اليخنة الحمراء والحمص.',
      en: 'Traditionally rolled by hand in communal morning gatherings using cracked bulgur and whole wheat flour, steamed over savory chickpea broth.',
    },
    ingredients: [
      { ar: 'حبيبات المفتول اليدوي بالقمح الكامل', en: 'Hand-rolled whole-wheat pearls' },
      { ar: 'حمص وبصل وكمون وجرادة خضراء', en: 'Chickpeas, onions, cumin & dill seed' },
    ],
    preparation: {
      ar: 'يُطهى على البخار في "المفتولية" فوق مرق الحمص واليخنة ليمتص النكهة دون أن يلتصق.',
      en: 'Double-steamed in a traditional maftouliyeh colander pot over simmering broth for airy, aromatic pearls.',
    },
  },
  {
    id: 'qidreh',
    name: { ar: 'القدرة الخليلية', en: 'Hebron Qidreh' },
    origin: { ar: 'البلدة القديمة في الخليل', en: 'Old City of Hebron' },
    story: {
      ar: 'سيدة الموائد الخليلية؛ تُطهى تقليدياً في قدر نحاسي داخل أفران الحطب الحجرية مع الثوم الكامل والسمن البلدي.',
      en: 'Hebron’s royal celebratory dish, traditionally sealed in heavy copper pots inside stone wood-fired ovens with whole garlic cloves and local ghee.',
    },
    ingredients: [
      { ar: 'أرز ولحم ضأن بالعظم', en: 'Bone-in lamb & rice' },
      { ar: 'فصوص ثوم كاملة وحمص وسمن بلدي', en: 'Whole garlic cloves, chickpeas & clarified butter' },
    ],
    preparation: {
      ar: 'تُكبس المكونات مع العصفر والبهار الخليلي داخل القدر النحاسي وتُخبز في فرن الحطب.',
      en: 'Simmered slowly with safflower, cardamom, and whole roasted garlic inside a sealed copper cauldron.',
    },
  },
  {
    id: 'knafeh',
    name: { ar: 'الكنافة النابلسية', en: 'Nabulsi Knafeh' },
    origin: { ar: 'أسواق نابلس القديمة', en: 'Old City of Nablus' },
    story: {
      ar: 'تحفة الحلويات المشرقية؛ تلتقي فيها عجينة الكنافة المصبوغة بالجبن النابلسي المملح المحلّى والقطر الساخن.',
      en: 'Palestine’s iconic pastry crafted with crisp golden kataifi crust over melted desalted Nabulsi white cheese drenched in orange-blossom syrup.',
    },
    ingredients: [
      { ar: 'جبن نابلسي عكاوي محلى', en: 'Desalted white Nabulsi cheese' },
      { ar: 'عجينة فرك أو شعرية وسمن', en: 'Fine semolina crust & clarified butter' },
      { ar: 'قطر بماء الزهر وفستق حلبي', en: 'Orange-blossom syrup & crushed pistachios' },
    ],
    preparation: {
      ar: 'تُفرد في صدر نحاسي مدهون بالسمن وتُدار فوق نار هادئة ثم تُقلب وتُسقى بالقطر الساخن.',
      en: 'Rotated slowly over flame in a wide copper tray until golden, inverted, and drenched in warm syrup.',
    },
  },
  {
    id: 'summaqiyya',
    name: { ar: 'السماقية الغزاوية', en: 'Gazan Summaqiyya' },
    origin: { ar: 'مدينة غزة', en: 'Gaza City' },
    story: {
      ar: 'طبق تراثي غزاوي يمتاز بحموضة السماق المنقوع ودسامة الطحينة الحمراء والسلق والدقة الغزية الحارة.',
      en: 'A beloved Gazan specialty blending tangy wild sumac infusion, roasted red tahini, Swiss chard, chickpeas, and spiced garlic.',
    },
    ingredients: [
      { ar: 'سماق بلدي منقوع وسلق أخضر', en: 'Steeped wild sumac & Swiss chard' },
      { ar: 'طحينة حمراء محمصة وحمص', en: 'Roasted red tahini & chickpeas' },
      { ar: 'جرادة ناشفة وثوم وفلفل', en: 'Crushed dill seeds, garlic & chili' },
    ],
    preparation: {
      ar: 'يُصفّى منقوع السماق ويُعقد مع الدقيق والطحينة الحمراء ثم يُزيّن بدقة الثوم وزيت الزيتون.',
      en: 'Strained sumac broth is thickened with red tahini over tender chard and finished with olive oil.',
    },
  },
];

export const ART_FIGURES: ArtFigure[] = [
  {
    id: 'darwish',
    category: 'literature',
    name: { ar: 'محمود درويش', en: 'Mahmoud Darwish' },
    role: { ar: 'شاعر فلسطين الوطني والعالمي', en: 'National Poet of Palestine' },
    years: '1941 – 2008',
    excerpt: {
      ar: '«على هذه الأرض ما يستحق الحياة: على هذه الأرض سيدة الأرض، أم البدايات أم النهايات، كانت تسمى فلسطين، صارت تسمى فلسطين.»',
      en: '"We have on this earth what makes life worth living: on this earth, the Lady of Earth, mother of all beginnings and ends. She was called Palestine. Her name later became Palestine."',
    },
    legacy: {
      ar: 'وُلد في قرية البروة المهجرة قضاء عكا، وصاغ بجماليات الشعر العربي الحديث وجدان المنفى والحب والأرض.',
      en: 'Born in the depopulated Galilee village of Al-Birwa, forging modern Arabic lyric poetry into an enduring vessel of homeland and belonging.',
    },
  },
  {
    id: 'kanafani',
    category: 'literature',
    name: { ar: 'غسان كنفاني', en: 'Ghassan Kanafani' },
    role: { ar: 'روائي وصحفي وناقد أدبي', en: 'Novelist, Journalist & Literary Theorist' },
    years: '1936 – 1972',
    excerpt: {
      ar: '«الأرض ليست مجرد خريطة، بل هي الذاكرة التي تمشي على قدمين، والطفل الذي يعرف بيته من رائحة البرتقال.»',
      en: '"Men in the Sun" and "Returning to Haifa" transformed Palestinian exile into timeless world literature.',
    },
    legacy: {
      ar: 'من مواليد عكا، قدّم أدب المقاومة عبر روايات خالدة مثل «رجال في الشمس» و«عائد إلى حيفا» قبل اغتياله عام 1972.',
      en: 'Born in Acre, authoring seminal works including Returning to Haifa and Men in the Sun before his 1972 assassination in Beirut.',
    },
  },
  {
    id: 'tuqan',
    category: 'literature',
    name: { ar: 'فدوى طوقان', en: 'Fadwa Tuqan' },
    role: { ar: 'شاعرة جبل النار (نابلس)', en: 'Poet Laureate of Nablus' },
    years: '1917 – 2003',
    excerpt: {
      ar: '«سأظل أحفر في الصخر اسمي.. وأغرس في كل جرح ندى وطموح.»',
      en: '"Enough for me to die on her earth, be buried in her, to melt and vanish into her soil, then sprout as a flower."',
    },
    legacy: {
      ar: 'إحدى رائدات الشعر العربي الحديث، وثّقت عبر دواوينها وسيرتها «رحلة جبلية، رحلة صعبة» صوت المرأة الفلسطينية تحت الاحتلال.',
      en: 'Pioneer of modern Arabic free verse whose memoir A Mountainous Journey gave voice to resilience under occupation.',
    },
  },
  {
    id: 'naji-ali',
    category: 'literature',
    name: { ar: 'ناجي العلي', en: 'Naji al-Ali' },
    role: { ar: 'رسام الكاريكاتير ومبدع شخصية حنظلة', en: 'Cartoonist & Creator of Handala' },
    years: '1937 – 1987',
    excerpt: {
      ar: '«حنظلة وُلد في العاشرة من عمره ولن يكبر إلا عندما يعود إلى وطنه فلسطين.»',
      en: '"Handala was born ten years old, and he will always remain ten until the day he returns home to Palestine."',
    },
    legacy: {
      ar: 'هجر من قرية الشجرة الجليلية في طفولته، وترك أكثر من 40 ألف رسم كاريكاتيري وأيقونة حنظلة التي أصبحت رمزاً كونياً للعدالة.',
      en: 'Displaced from Al-Shajara in Galilee as a child; left 40,000 drawings and the barefoot witness Handala as a global emblem of justice.',
    },
  },
  {
    id: 'dabke-songs',
    category: 'music',
    name: { ar: 'الدبكة والأغاني التراثية: جفرا وظريف الطول ودلعونا', en: 'Dabke & Folk Songs: Jafra, Zarif al-Tul, Dal’ona' },
    role: { ar: 'الموروث الغنائي والحركي الشعبي', en: 'Living Folk Song & Dance Tradition' },
    excerpt: {
      ar: '«جفرا وهي يا الربع..» — أهازيج الأعراس ومواسم الحصاد التي تحوّل ضربات الأقدام في التراب إلى نشيد حياة متجدد.',
      en: 'Synchronized footsteps of the Dabke line strike the limestone earth in rhythm with the mijwiz reed flute, keeping village melodies alive.',
    },
    legacy: {
      ar: 'تنتقل ألحان الدلعونا وظريف الطول والميجنا من مخيمات الشتات إلى ساحات المدن الفلسطينية كجسر صوتي لا ينقطع.',
      en: 'Carried from Galilee weddings to diaspora gatherings, Dal’ona and Jafra bind generations through shared voice and cadence.',
    },
  },
];

export const NATURE_REGIONS: NatureRegion[] = [
  {
    id: 'mountains',
    name: { ar: 'إقليم الجبال والمرتفعات', en: 'The Highlands & Mountains' },
    subtitle: { ar: 'من جبل الجرمق إلى جبال القدس والخليل', en: 'From Mount Jarmaq to Jerusalem & Hebron' },
    elevation: { ar: 'تصل إلى 1,208 م (قمة الجرمق)', en: 'Up to 1,208m (Mount Jarmaq)' },
    image: '/src/assets/images/hero_palestine_olives_1796997772698.jpg',
    highlights: [
      { ar: 'جبل الجرمق في الجليل الأعلى', en: 'Mount Jarmaq in Upper Galilee' },
      { ar: 'سلسلة جبال نابلس والقدس والخليل', en: 'Nablus, Jerusalem & Hebron Ridges' },
      { ar: 'مدرجات الزيتون والسنديان واللوزيات', en: 'Ancient Olive Terraces & Oak Forests' },
    ],
    description: {
      ar: 'العمود الفقري الجغرافي لفلسطين؛ تكسوها أشجار الزيتون المعمرة والسرو والسنديان وتختزن في صخورها الجيرية الينابيع العذبة.',
      en: 'The limestone spine of Historic Palestine, draped in terraced olive groves, wild thyme, evergreen oaks, and mountain springs.',
    },
    paletteGradient: 'from-[#2C3E2D] via-[#3E5440] to-[#6B7B5C]',
  },
  {
    id: 'plains',
    name: { ar: 'إقليم السهول الخصبة', en: 'The Fertile Plains' },
    subtitle: { ar: 'سهل مرج ابن عامر والسهل الساحلي', en: 'Marj Ibn Amer & The Coastal Plain' },
    elevation: { ar: 'تضاريس منبسطة خصبة بين الجبال والبحر', en: 'Alluvial valleys between mountains & sea' },
    highlights: [
      { ar: 'سهل مرج ابن عامر (سلة غذاء فلسطين)', en: 'Marj Ibn Amer (Breadbasket of Palestine)' },
      { ar: 'بيارات الحمضيات في السهل الساحلي', en: 'Coastal Plain Citrus Groves' },
      { ar: 'سهول عرابة وبطوف الخصيبة', en: 'Arraba & Battouf Valleys' },
    ],
    description: {
      ar: 'أخصب أراضي المشرق العربي؛ تمتد فيها حقول القمح والزعتر والحمضيات وتزهر في ربيعها شقائق النعمان الحمراء (الحنون).',
      en: 'Among the Levant’s richest agricultural expanses, carpeted each spring with scarlet anemones (Hanoun), wheat fields, and citrus orchards.',
    },
    paletteGradient: 'from-[#4B6334] via-[#6B7E42] to-[#C5A059]',
  },
  {
    id: 'coasts',
    name: { ar: 'إقليم السواحل المتوسطية', en: 'The Mediterranean Coasts' },
    subtitle: { ar: 'شواطئ يافا، حيفا، عكا، وغزة', en: 'Shores of Jaffa, Haifa, Acre & Gaza' },
    elevation: { ar: 'امتداد ساحلي 224 كم على البحر المتوسط', en: '224 km Mediterranean coastline' },
    image: '/src/assets/images/city_jaffa_coast_1796997773537.jpg',
    highlights: [
      { ar: 'ميناء يافا الصخري القديم', en: 'Historic Sandstone Harbor of Jaffa' },
      { ar: 'أسوار عكا البحرية وخليج حيفا', en: 'Acre Sea Walls & Haifa Bay' },
      { ar: 'شاطئ غزة وميناء الصيادين', en: 'Gaza Coast & Fishermen’s Harbor' },
    ],
    description: {
      ar: 'واجهة فلسطين البحرية المفتوحة على العالم منذ آلاف السنين، حيث تتعانق القلاع الحجرية والبيارات مع أمواج المتوسط.',
      en: 'Palestine’s ancient gateway to the sea where sandstone arches, fishing boats, and coastal palms meet Mediterranean tides.',
    },
    paletteGradient: 'from-[#1D4E68] via-[#2D6E7E] to-[#C5A059]',
  },
  {
    id: 'valley-desert',
    name: { ar: 'الأغوار والبحر الميت وصحراء النقب', en: 'Jordan Valley, Dead Sea & Naqab' },
    subtitle: { ar: 'من واحة أريحا إلى أخفض نقطة في العالم والنقب', en: 'Jericho Oasis, Earth’s Lowest Point & Naqab' },
    elevation: { ar: 'تنخفض إلى -430 م عند البحر الميت', en: 'Descending to -430m at the Dead Sea' },
    image: '/src/assets/images/nature_dead_sea_valley_1796997775123.jpg',
    highlights: [
      { ar: 'البحر الميت (أخفض نقطة على سطح الأرض)', en: 'The Dead Sea (Lowest Point on Earth)' },
      { ar: 'واحة أريحا وبساتين النخيل والموز', en: 'Jericho Oasis & Date Palm Groves' },
      { ar: 'تضاريس ووديان صحراء النقب وبئر السبع', en: 'Naqab Desert Canyons & Badia' },
    ],
    description: {
      ar: 'تنوع بيئي فريد يجمع بين دفء غور الأردن ومياه البحر الميت المعدنية الكثيفة واتساع صحراء النقب بسمائها الصافية.',
      en: 'An extraordinary ecological spectrum uniting Jericho’s winter warmth, the mineral shores of the Dead Sea, and the starlit canyons of the Naqab.',
    },
    paletteGradient: 'from-[#78492A] via-[#A4713E] to-[#2C4B52]',
  },
];

export const INITIAL_COMMUNITY_STORIES: CommunityStory[] = [
  {
    id: 'story-lifta-key',
    title: 'مفتاح جدّي من حارة العين في لفتا',
    category: 'nakba',
    authorName: 'سلمى الدجاني',
    authorOrigin: 'لفتا / عمّان',
    content:
      'لا يزال مفتاح الحديد الثقيل معلّقاً في صدر صالة منزلنا. كان جدي يصف لنا صوت نبع عين لفتا في الصباح الباكر، وكيف كانت أمي تجمع التين قبل بزوغ الشمس. زرنا بقايا البيت قبل سنوات، ووجدنا العتبة نفسها التي حدّثنا عنها ستين عاماً.',
    witnessCount: 142,
    createdAt: '2026-11-18',
    comments: [
      {
        id: 'c-1',
        authorName: 'طارق المصري',
        authorOrigin: 'نابلس',
        text: 'حكايتكِ تحفظ ملامح لفتا حيّة في قلوبنا جميعاً. الجذور لا تموت.',
        createdAt: '2026-11-19',
      },
    ],
  },
  {
    id: 'story-gaza-olive',
    title: 'Olive Harvest Under Resilience — A Memory from Deir al-Balah',
    category: 'steadfastness',
    authorName: 'Dr. Kareem Abu-Salim',
    authorOrigin: 'Gaza / London',
    content:
      'Every October, my uncle insisted on pressing our small grove’s olives together as a family, singing Dal’ona while sorting the green harvest by hand. Even through years of blockade and loss, planting new saplings in the courtyard remains our quiet promise of continuity.',
    witnessCount: 218,
    createdAt: '2026-11-24',
    comments: [
      {
        id: 'c-2',
        authorName: 'Elena Rossi',
        authorOrigin: 'Florence, Italy',
        text: 'Reading from Italy — "Radici" truly captures the strength of your roots. We witness and remember with you.',
        createdAt: '2026-11-25',
      },
    ],
  },
  {
    id: 'story-jaffa-oranges',
    title: 'رائحة بيارات يافا في ذاكرة أبي',
    category: 'village',
    authorName: 'عمر السكسك',
    authorOrigin: 'يافا / بيروت',
    content:
      'كلما فتح والدي حبة برتقال شتوي، أغمض عينيه وقال: هذه ليست رائحة برتقال يافا، برتقال يافا كان يُشمّ من الميناء قبل أن ترسو السفن. ورثنا عنه حب البحر وأغاني البحارة.',
    witnessCount: 96,
    createdAt: '2026-12-01',
    comments: [],
  },
];
