import { L } from "../../lib/i18n.js";
import { photos } from "../photos.js";

// Three further guides (December 2026): identifying scrap metals, how scrap
// is priced, and electrical equipment and transformer scrap. Same rules as
// the first six: they describe the industry, cite a source for every figure
// and date, and mention AALKC only for what it already publishes.
export const moreInsightBodies = {
  "how-to-identify-scrap-metals": {
    standfirst: L(
      "Before a load is weighed, someone has to know what it is. Most metals can be told apart with a magnet, a look and a lift; the hard cases — stainless grades, copper alloys, aluminium alloys — are settled with an analyser.",
      "قبل وزن أي حمولة، لا بد أن يعرف أحدٌ ما هي. يمكن تمييز معظم المعادن بمغناطيس ونظرة ورفعة باليد؛ أما الحالات الصعبة — درجات الفولاذ المقاوم للصدأ وسبائك النحاس والألمنيوم — فتُحسم بجهاز تحليل.",
    ),
    brief: [
      L("Start with a magnet: carbon steel and cast iron are attracted, copper, brass, aluminium and lead are not.", "ابدأ بالمغناطيس: الفولاذ الكربوني وحديد الزهر ينجذبان إليه، والنحاس والنحاس الأصفر والألمنيوم والرصاص لا تنجذب."),
      L("A magnet is an indication, not an identification: the common 304 and 316 stainless steels are largely non-magnetic, and cold-worked 304 can be slightly magnetic.", "المغناطيس مؤشر لا تعريف: فالفولاذ المقاوم للصدأ الشائع من درجتي 304 و316 غير مغناطيسي في الغالب، وقد يصبح 304 مغناطيسيًا قليلًا بعد التشكيل على البارد."),
      L("Colour, weight, surface and fracture narrow the field; spot tests separate some stainless grades.", "اللون والوزن والسطح وشكل الكسر تضيّق الاحتمالات، واختبارات النقطة الكيميائية تفصل بعض درجات الفولاذ المقاوم للصدأ."),
      L("Handheld XRF and LIBS analysers confirm the alloy in seconds before a grade is agreed.", "تؤكد أجهزة التحليل المحمولة بتقنيتي XRF وLIBS السبيكة خلال ثوانٍ قبل الاتفاق على الدرجة."),
    ],
    blocks: [
      { type: "h2", id: "magnet-first", text: L("Start with a magnet", "ابدأ بالمغناطيس") },
      { type: "p", text: L(
        "The first test in any yard is a magnet. Iron-based carbon steel, wrought iron and cast iron are strongly attracted to it; copper, brass, bronze, aluminium, lead and zinc are not. That single test splits most mixed scrap into [ferrous and non-ferrous](/insights/scrap-metal-grades-explained) — the first division in every grading system.",
        "أول اختبار في أي ساحة هو المغناطيس. فالفولاذ الكربوني والحديد المطاوع وحديد الزهر، وكلها قائمة على الحديد، تنجذب إليه بقوة، أما النحاس والنحاس الأصفر والبرونز والألمنيوم والرصاص والزنك فلا تنجذب. وهذا الاختبار وحده يقسم معظم الخردة المختلطة إلى [حديدية وغير حديدية](/insights/scrap-metal-grades-explained)، وهو التقسيم الأول في كل نظام تصنيف.",
      ) },
      { type: "p", text: L(
        "Stainless steel is the exception that catches people out. The common austenitic grades, 304 and 316, are iron-based but generally non-magnetic in the annealed condition; 304 that has been bent, drawn or machined can become slightly magnetic, while 316 usually stays close to non-magnetic. Ferritic, martensitic and duplex stainless steels are strongly attracted to a magnet. Austenitic 13% manganese steel is also non-magnetic. A magnet is therefore a quick indication, never a full identification.",
        "والفولاذ المقاوم للصدأ هو الاستثناء الذي يُربك كثيرين. فالدرجتان الأوستنيتيتان الشائعتان 304 و316 قائمتان على الحديد لكنهما غير مغناطيسيتين عمومًا في الحالة الملدّنة، وقد يصبح 304 مغناطيسيًا قليلًا بعد الثني أو السحب أو التشغيل، بينما يبقى 316 عادةً قريبًا من اللامغناطيسية. أما الفولاذ المقاوم للصدأ الفريتي والمارتنسيتي والمزدوج فينجذب إلى المغناطيس بقوة، والفولاذ الأوستنيتي المحتوي على 13% منغنيز غير مغناطيسي كذلك. لذا فالمغناطيس مؤشر سريع، لا تعريف كامل.",
      ) },
      { type: "h2", id: "visual-guide", text: L("A field guide: magnet, colour and clues", "دليل ميداني: المغناطيس واللون والعلامات") },
      { type: "table", caption: L("Quick identification of common scrap metals", "التعرف السريع على معادن الخردة الشائعة"), head: [L("Metal", "المعدن"), L("Magnet", "المغناطيس"), L("What to look for", "ما يُلاحظ")], rows: [
        [L("[Carbon steel](/materials/heavy-melt-steel)", "[الفولاذ الكربوني](/materials/heavy-melt-steel)"), L("Strong", "قوي"), L("Grey; rusts to red-brown; the bulk of structural, plate and HMS scrap.", "رمادي؛ يصدأ بلون بني محمر؛ يمثل معظم خردة الهياكل والصفائح وHMS.")],
        [L("[Cast iron](/materials/cast-iron)", "[حديد الزهر](/materials/cast-iron)"), L("Strong", "قوي"), L("Heavy, brittle; a grey, grainy fracture surface; engine blocks, pipe, machine bases.", "ثقيل وهش؛ سطح كسر رمادي حبيبي؛ كتل المحركات والأنابيب وقواعد الآلات.")],
        [L("[Stainless 304/316](/materials/stainless-steel)", "[الفولاذ المقاوم للصدأ 304/316](/materials/stainless-steel)"), L("None or slight", "لا شيء أو طفيف"), L("Bright silver, does not rust; sinks, food and process equipment, tanks.", "فضي لامع ولا يصدأ؛ أحواض ومعدات الغذاء والمعالجة والخزانات.")],
        [L("Stainless 400 series", "الفولاذ المقاوم للصدأ من السلسلة 400"), L("Strong", "قوي"), L("Looks like stainless but attracts a magnet; generally lower value than 304/316.", "يشبه الفولاذ المقاوم للصدأ لكنه ينجذب إلى المغناطيس؛ أقل قيمة عمومًا من 304/316.")],
        [L("[Copper](/materials/copper)", "[النحاس](/materials/copper)"), L("None", "لا شيء"), L("Red-brown, green patina when weathered; wire, busbar, tube, windings.", "بني محمر، وتظهر عليه طبقة خضراء مع التعرض للجو؛ أسلاك وقضبان توصيل وأنابيب ولفائف.")],
        [L("[Brass](/materials/brass)", "[النحاس الأصفر](/materials/brass)"), L("None", "لا شيء"), L("Yellow to gold, heavy for its size; valves, fittings, plumbing.", "أصفر إلى ذهبي وثقيل بالنسبة لحجمه؛ صمامات ووصلات وتمديدات.")],
        [L("[Aluminium](/materials/aluminum)", "[الألمنيوم](/materials/aluminum)"), L("None", "لا شيء"), L("Light silver-grey and very light in the hand; white oxide; profiles, sheet, castings.", "رمادي فضي فاتح وخفيف جدًا في اليد؛ أكسيد أبيض؛ مقاطع وصفائح ومسبوكات.")],
        [L("Lead", "الرصاص"), L("None", "لا شيء"), L("Dull grey, very heavy and soft enough to mark; handle with gloves.", "رمادي باهت وثقيل جدًا وطري يمكن خدشه؛ يُتعامل معه بالقفازات.")],
      ] },
      { type: "figures", items: [
        { ...photos.sortedCopper, caption: L("Copper: red-brown wherever the surface is clean", "النحاس: بني محمر حيثما كان السطح نظيفًا") },
        { src: "/assets/materials/brass-bar-stock.webp", alt: L("Bundles of brass bar stock", "حزم من قضبان النحاس الأصفر"), caption: L("Brass: yellow to gold", "النحاس الأصفر: من الأصفر إلى الذهبي") },
        { src: "/assets/materials/aluminium-profiles.webp", alt: L("Aluminium box-section profiles", "مقاطع ألمنيوم صندوقية"), caption: L("Aluminium: light silver-grey", "الألمنيوم: رمادي فضي فاتح") },
        { ...photos.castMetal, caption: L("Cast metal: heavy, with a rough surface", "المعدن المصبوب: ثقيل وسطحه خشن") },
      ] },
      { type: "h2", id: "weight-and-surface", text: L("Weight, surface and fracture", "الوزن والسطح وشكل الكسر") },
      { type: "p", text: L(
        "After the magnet, the hand and the eye do most of the work. Aluminium is strikingly light next to steel or brass of the same size. Copper shows its colour wherever the surface is scratched. A broken edge of cast iron is grey and grainy, where steel bends or tears. Paint, plating and corrosion can hide all of this, so a small scratch or file mark on a clean spot — never cutting or heating — shows the metal underneath.",
        "بعد المغناطيس، تتولى اليد والعين معظم العمل. فالألمنيوم خفيف بشكل لافت مقارنة بالفولاذ أو النحاس الأصفر من الحجم نفسه، والنحاس يُظهر لونه أينما خُدش سطحه، وحافة الكسر في حديد الزهر رمادية حبيبية بينما ينثني الفولاذ أو يتمزق. وقد يخفي الطلاء أو التغليف أو التآكل كل ذلك، لذا فإن خدشًا صغيرًا أو أثر مبرد على موضع نظيف — دون قطع أو تسخين أبدًا — يكشف المعدن تحته.",
      ) },
      { type: "h2", id: "spot-tests", text: L("Spot tests for stainless steel", "اختبارات النقطة للفولاذ المقاوم للصدأ") },
      { type: "p", text: L(
        "Some distinctions cannot be seen. A molybdenum spot test (a drop of test solution compared against known samples) separates 304 from 316, although several other molybdenum-bearing grades also react. The 200-series stainless steels are non-magnetic and look identical to 300-series, but have lower nickel and considerably lower scrap value — another reason the final word belongs to an analyser.",
        "بعض الفروق لا تُرى بالعين. فاختبار نقطة الموليبدنوم (قطرة من محلول اختبار تُقارن بعينات معروفة) يفصل 304 عن 316، وإن كانت درجات أخرى تحتوي على الموليبدنوم تتفاعل معه أيضًا. والفولاذ المقاوم للصدأ من السلسلة 200 غير مغناطيسي ويبدو مطابقًا للسلسلة 300، لكن نسبة النيكل فيه أقل وقيمته كخردة أقل بكثير — وهذا سبب آخر لترك الكلمة الأخيرة لجهاز التحليل.",
      ) },
      { type: "h2", id: "analysers", text: L("Analysers: XRF and LIBS", "أجهزة التحليل: XRF وLIBS") },
      { type: "definitions", items: [
        { term: L("Handheld XRF", "XRF المحمول"), text: L("X-ray fluorescence reads the elements in an alloy without damaging it and names the grade in seconds. It is the established tool for sorting copper alloys, stainless and nickel alloys.", "يقرأ التألق بالأشعة السينية عناصر السبيكة دون إتلافها ويحدد الدرجة خلال ثوانٍ، وهو الأداة الراسخة لفرز سبائك النحاس والفولاذ المقاوم للصدأ وسبائك النيكل.") },
        { term: L("Handheld LIBS", "LIBS المحمول"), text: L("Laser-induced breakdown spectroscopy is far more sensitive to light elements: aluminium and magnesium alloys can be sorted in a few seconds rather than 30 to 60 seconds with XRF, and it can measure carbon in steels. It leaves a tiny mark on the surface.", "مطيافية الانهيار المستحث بالليزر أكثر حساسية بكثير للعناصر الخفيفة: إذ يمكن فرز سبائك الألمنيوم والمغنيسيوم خلال ثوانٍ قليلة بدلًا من 30 إلى 60 ثانية باستخدام XRF، ويمكنها قياس الكربون في الفولاذ، وتترك أثرًا صغيرًا جدًا على السطح.") },
        { term: L("Together", "معًا"), text: L("The two are complementary, and many yards use both: XRF for most alloys, LIBS for light metals and carbon.", "التقنيتان متكاملتان، وكثير من الساحات تستخدمهما معًا: XRF لمعظم السبائك، وLIBS للمعادن الخفيفة والكربون.") },
      ] },
      { type: "note", title: L("At AALKC", "لدى أمانة الكلمة"), text: L(
        "Loads are inspected and graded, with laser and XRF-supported identification, before certified weighing. See [how AALKC works](/process).",
        "تُفحص الحمولات وتُصنَّف، بالاستعانة بالتعرف بالليزر وXRF، قبل الوزن المعتمد. اطّلع على [كيف تعمل أمانة الكلمة](/process).",
      ) },
      { type: "h2", id: "never", text: L("What never to do", "ما لا يجب فعله أبدًا") },
      { type: "list", items: [
        L("Never cut, heat or open sealed, pressurised or unknown containers to see what is inside.", "لا تقطع أو تسخّن أو تفتح أبدًا الحاويات المغلقة أو المضغوطة أو المجهولة لمعرفة ما بداخلها."),
        L("Never burn cable to recover copper; strip or granulate it.", "لا تحرق الكابلات أبدًا لاستخلاص النحاس؛ بل تُقشَّر أو تُحبَّب."),
        L("Treat unidentified heavy, shielded or labelled items as possible radioactive sources and keep them aside. See [quality and safety in scrap trading](/insights/quality-and-safety-in-scrap-trading).", "تعامل مع القطع الثقيلة أو المدرّعة أو الموسومة غير المعروفة على أنها مصادر مشعة محتملة واعزلها جانبًا. اطّلع على [الجودة والسلامة في تجارة الخردة](/insights/quality-and-safety-in-scrap-trading)."),
      ] },
    ],
    faq: [
      { question: L("Is stainless steel ferrous or non-ferrous?", "هل الفولاذ المقاوم للصدأ حديدي أم غير حديدي؟"), answer: L("It is iron-based, so ferrous by definition, but the common 304 and 316 grades are largely non-magnetic and are valued for their nickel and chromium, so they are traded separately from carbon steel.", "هو قائم على الحديد، فهو حديدي بالتعريف، لكن الدرجتين الشائعتين 304 و316 غير مغناطيسيتين في الغالب وتُقيَّمان بما فيهما من نيكل وكروم، لذا تُتداولان منفصلتين عن الفولاذ الكربوني.") },
      { question: L("Can a magnet tell 304 from 316?", "هل يمكن للمغناطيس التمييز بين 304 و316؟"), answer: L("Not reliably. Cold-worked 304 may be slightly magnetic and 316 less so, but a molybdenum spot test or an analyser is needed to be sure.", "ليس بشكل موثوق. فقد يكون 304 المشكَّل على البارد مغناطيسيًا قليلًا و316 أقل من ذلك، لكن التأكد يتطلب اختبار نقطة الموليبدنوم أو جهاز تحليل.") },
    ],
    related: [
      { to: "/materials", label: L("Materials AALKC buys", "المواد التي تشتريها أمانة الكلمة"), note: L("Eight material families and their grades", "ثماني عائلات من المواد ودرجاتها") },
      { to: "/insights/preparing-scrap-for-grading", label: L("Preparing scrap for grading", "تجهيز الخردة للتصنيف"), note: L("Segregation and cleanliness before collection", "الفصل والنظافة قبل الجمع") },
    ],
  },

  "how-scrap-metal-prices-are-set": {
    standfirst: L(
      "There is no single price for scrap. Non-ferrous scrap is usually priced against an exchange reference, less a discount; ferrous scrap against published market assessments. What a particular load is worth then depends on its grade, its cleanliness, its quantity and where it has to go.",
      "لا يوجد سعر واحد للخردة. فالخردة غير الحديدية تُسعَّر عادةً مقابل سعر مرجعي في البورصة ناقصًا خصمًا، والخردة الحديدية مقابل تقييمات سوقية منشورة. ثم تتوقف قيمة الحمولة بعينها على درجتها ونظافتها وكميتها ووجهتها.",
    ),
    brief: [
      L("Physical metal contracts typically reference a global price, such as those discovered on the London Metal Exchange (LME), plus or minus a premium or discount.", "تستند عقود المعادن المادية عادةً إلى سعر عالمي، مثل الأسعار المكتشفة في بورصة لندن للمعادن (LME)، زائدًا علاوة أو ناقصًا خصمًا."),
      L("Scrap generally attracts a discount to that reference, because it is less refined than the exchange's standard grade.", "تخضع الخردة عمومًا لخصم من ذلك السعر المرجعي، لأنها أقل تكريرًا من الدرجة القياسية للبورصة."),
      L("For metals not traded on an exchange — including much scrap — price reporting agencies' assessments are the main benchmark.", "بالنسبة للمعادن غير المتداولة في البورصة — ومنها كثير من الخردة — تمثل تقييمات وكالات تقارير الأسعار المرجع الرئيسي."),
      L("For a single load, grade, contamination, quantity, preparation and logistics decide where the price lands.", "وبالنسبة لحمولة بعينها، تحدد الدرجة والشوائب والكمية والتجهيز والنقل أين يستقر السعر."),
    ],
    blocks: [
      { type: "h2", id: "reference", text: L("The reference price", "السعر المرجعي") },
      { type: "p", text: L(
        "Contracts between producers and consumers of non-ferrous metals typically reference a globally accepted price, such as those discovered on the London Metal Exchange. The LME's official prices are based on a standardised grade and shape of metal — for copper, Grade A cathode — and are published to the industry every trading day. Copper, aluminium, zinc, nickel and lead are priced this way along the whole chain, from ore to finished product, and scrap is no exception.",
        "تستند العقود بين منتجي المعادن غير الحديدية ومستهلكيها عادةً إلى سعر مقبول عالميًا، مثل الأسعار المكتشفة في بورصة لندن للمعادن. وتقوم الأسعار الرسمية للبورصة على درجة وشكل قياسيين للمعدن — في حالة النحاس، كاثود الدرجة A — وتُنشر للقطاع في كل يوم تداول. وتُسعَّر بهذه الطريقة النحاس والألمنيوم والزنك والنيكل والرصاص على امتداد السلسلة كلها، من الخام إلى المنتج النهائي، والخردة ليست استثناءً.",
      ) },
      { type: "h2", id: "premiums-discounts", text: L("Premiums and discounts", "العلاوات والخصومات") },
      { type: "p", text: L(
        "A physical price is the reference plus or minus a negotiated amount. Less refined material — ores, concentrates, semi-refined products and scrap — usually trades at a discount; products more finished than the exchange specification earn a premium. The size of that differential reflects:",
        "السعر المادي هو السعر المرجعي زائدًا أو ناقصًا مبلغًا يُتفاوض عليه. فالمواد الأقل تكريرًا — الخامات والمركّزات والمنتجات شبه المكررة والخردة — تُتداول عادةً بخصم، والمنتجات الأكثر تشطيبًا من مواصفة البورصة تحصل على علاوة. ويعكس حجم هذا الفرق:",
      ) },
      { type: "list", items: [
        L("Metal specification, grade and impurities.", "مواصفة المعدن ودرجته وشوائبه."),
        L("Cost, insurance and freight — where the material is shipped from and to.", "التكلفة والتأمين والشحن — من أين تُشحن المادة وإلى أين."),
        L("Delivery terms and how flexible the shipment timing is.", "شروط التسليم ومدى مرونة توقيت الشحن."),
      ] },
      { type: "p", text: L(
        "The reference portion of a price can be hedged on the exchange; the premium or discount usually cannot, which is why it is negotiated deal by deal.",
        "يمكن التحوط للجزء المرجعي من السعر في البورصة، أما العلاوة أو الخصم فعادةً لا يمكن التحوط لهما، ولهذا يُتفاوض عليهما في كل صفقة على حدة.",
      ) },
      { type: "h2", id: "ferrous", text: L("Ferrous scrap: assessed, not exchange-traded", "الخردة الحديدية: تُقيَّم ولا تُتداول في البورصة") },
      { type: "p", text: L(
        "Most ferrous scrap does not trade on an exchange in the same way. For metals such as scrap, ferroalloys, ores and concentrates, the prices published by price reporting agencies — which survey a broad sample of market participants — are recognised as the main benchmark. Assessments for heavy melting steel, commonly quoted as an [HMS 1&2 80:20](/materials/heavy-melt-steel) blend, are widely used reference points for steel scrap.",
        "لا تُتداول معظم الخردة الحديدية في البورصة بالطريقة نفسها. فبالنسبة لمعادن مثل الخردة والسبائك الحديدية والخامات والمركّزات، تُعتمد الأسعار التي تنشرها وكالات تقارير الأسعار — التي تستطلع عينة واسعة من المتعاملين في السوق — مرجعًا رئيسيًا. وتُعد تقييمات فولاذ الصهر الثقيل، التي تُذكر عادةً لخليط [HMS 1&2 بنسبة 80:20](/materials/heavy-melt-steel)، نقاطًا مرجعية واسعة الاستخدام لخردة الصلب.",
      ) },
      { type: "h2", id: "your-load", text: L("What moves the price of your load", "ما الذي يحرّك سعر حمولتك") },
      { type: "definitions", items: [
        { term: L("Grade and purity", "الدرجة والنقاء"), text: L("The single biggest factor. Bare bright copper wire is worth more than mixed copper; 316 stainless more than 304; clean extrusion more than mixed aluminium. See [scrap metal grades explained](/insights/scrap-metal-grades-explained).", "العامل الأكبر على الإطلاق. فسلك النحاس اللامع المكشوف أعلى قيمة من النحاس المختلط، و316 من الفولاذ المقاوم للصدأ أعلى من 304، والمقاطع النظيفة أعلى من الألمنيوم المختلط. اطّلع على [شرح درجات الخردة المعدنية](/insights/scrap-metal-grades-explained).") },
        { term: L("Contamination", "الشوائب"), text: L("Attachments, insulation, plastics, oil, soil and moisture are not metal. They are deducted from the weight or push the load into a lower grade.", "الملحقات والعوازل والبلاستيك والزيوت والتربة والرطوبة ليست معدنًا، فتُخصم من الوزن أو تنزل بالحمولة إلى درجة أدنى.") },
        { term: L("Preparation", "التجهيز") , text: L("Material cut to furnace size, segregated by metal and free of non-metallic parts needs less handling downstream. See [preparing scrap for grading](/insights/preparing-scrap-for-grading).", "المادة المقطّعة إلى مقاس الفرن والمفصولة بحسب المعدن والخالية من الأجزاء غير المعدنية تحتاج إلى مناولة أقل لاحقًا. اطّلع على [تجهيز الخردة للتصنيف](/insights/preparing-scrap-for-grading).") },
        { term: L("Quantity and regularity", "الكمية والانتظام"), text: L("Larger and recurring volumes spread the cost of collection, handling and documentation.", "الكميات الأكبر والمتكررة توزّع تكلفة الجمع والمناولة والتوثيق.") },
        { term: L("Location and logistics", "الموقع والنقل"), text: L("Distance, access, loading and the final destination — a local mill or an export port — all carry cost.", "المسافة وسهولة الوصول والتحميل والوجهة النهائية — مصنع محلي أو ميناء تصدير — كلها لها تكلفة.") },
        { term: L("Timing", "التوقيت"), text: L("Reference prices move every trading day, so a price is tied to a date and is confirmed against the weighed, graded load.", "تتحرك الأسعار المرجعية في كل يوم تداول، لذا يرتبط السعر بتاريخ ويُؤكَّد مقابل الحمولة الموزونة والمصنَّفة.") },
      ] },
      { type: "figures", items: [
        { ...photos.ferrousYard, caption: L("Mixed steel: more sorting before it can be melted", "فولاذ مختلط: يحتاج إلى فرز أكثر قبل صهره") },
        { ...photos.steelPlates, caption: L("Steel plates stacked together: less handling", "ألواح فولاذية مكدّسة معًا: مناولة أقل") },
      ] },
      { type: "h2", id: "saudi", text: L("In Saudi Arabia", "في المملكة العربية السعودية") },
      { type: "p", text: L(
        "Trade rules also shape local prices. A long-standing ban on exporting scrap metal was lifted in March 2006, and trade reports in February 2024 described a 5% export duty on certain non-ferrous scrap, including copper scrap. Rules change, so exporters should confirm the current position with the customs authority. More on the market in [Saudi Arabia's scrap metal industry](/insights/saudi-arabia-scrap-metal-industry).",
        "تؤثر قواعد التجارة أيضًا في الأسعار المحلية. فقد رُفع حظر قديم على تصدير الخردة المعدنية في مارس 2006، وتحدثت تقارير تجارية في فبراير 2024 عن رسم تصدير بنسبة 5% على بعض الخردة غير الحديدية، ومنها خردة النحاس. والقواعد تتغير، لذا ينبغي للمصدّرين التحقق من الوضع الحالي لدى هيئة الجمارك. والمزيد عن السوق في [صناعة الخردة المعدنية في المملكة العربية السعودية](/insights/saudi-arabia-scrap-metal-industry).",
      ) },
      { type: "note", title: L("At AALKC", "لدى أمانة الكلمة"), text: L(
        "Estimates are non-binding until the material is inspected, graded and weighed; value is then confirmed from the grade and the certified weight. [Request a quote](/contact#quote) with photos and an estimated quantity.",
        "التقديرات غير ملزمة حتى تُفحص المادة وتُصنَّف وتُوزن، ثم تُؤكَّد القيمة بناءً على الدرجة والوزن المعتمد. [اطلب عرض سعر](/contact#quote) مع صور وكمية تقديرية.",
      ) },
    ],
    faq: [
      { question: L("Why is scrap priced below the exchange price?", "لماذا تُسعَّر الخردة بأقل من سعر البورصة؟"), answer: L("The exchange price is for a standard refined grade. Scrap must still be collected, sorted, transported and melted or refined, so it usually trades at a discount that reflects its grade, impurities and delivery terms.", "سعر البورصة مخصص لدرجة مكررة قياسية، أما الخردة فلا تزال بحاجة إلى الجمع والفرز والنقل والصهر أو التكرير، لذا تُتداول عادةً بخصم يعكس درجتها وشوائبها وشروط تسليمها.") },
      { question: L("Can I get a fixed price before collection?", "هل يمكنني الحصول على سعر ثابت قبل الجمع؟"), answer: L("An estimate can be given from photos and a description, but the final value depends on the inspected grade and the certified weight, and reference prices move daily.", "يمكن تقديم تقدير من الصور والوصف، لكن القيمة النهائية تعتمد على الدرجة بعد الفحص والوزن المعتمد، والأسعار المرجعية تتحرك يوميًا.") },
    ],
    related: [
      { to: "/sell", label: L("Sell scrap to AALKC", "بِع خردتك لأمانة الكلمة"), note: L("What to send and what happens next", "ما ترسله وما يحدث بعد ذلك") },
      { to: "/materials", label: L("Material catalogue", "كتالوج المواد"), note: L("Grades AALKC buys", "الدرجات التي تشتريها أمانة الكلمة") },
    ],
  },

  "electrical-equipment-and-transformer-scrap": {
    standfirst: L(
      "Transformers, motors, generators, switchgear and cable are some of the most valuable scrap a site produces — and, when they hold oil, some of the most hazardous. Older units may contain PCBs, which international law now requires to be taken out of use and destroyed.",
      "المحولات والمحركات والمولدات ولوحات المفاتيح والكابلات من أعلى أنواع الخردة قيمة في أي موقع — ومن أخطرها حين تحتوي على زيت. فقد تحتوي الوحدات القديمة على مركبات ثنائي الفينيل متعدد الكلور (PCBs) التي يُلزم القانون الدولي الآن بإخراجها من الاستخدام وإتلافها.",
    ),
    brief: [
      L("Electrical equipment is valued for its copper or aluminium windings and conductors, its electrical steel cores and its steel tanks and frames.", "تُقيَّم المعدات الكهربائية بلفائفها وموصلاتها من النحاس أو الألمنيوم، وقلوبها من الفولاذ الكهربائي، وخزاناتها وهياكلها الفولاذية."),
      L("Polychlorinated biphenyls (PCBs) were widely used in transformer and capacitor fluids; some transformers made before 1990 still in use in developing countries may contain hazardous levels.", "استُخدمت مركبات ثنائي الفينيل متعدد الكلور على نطاق واسع في سوائل المحولات والمكثفات، وقد تحتوي بعض المحولات المصنوعة قبل عام 1990 والتي لا تزال قيد الاستخدام في الدول النامية على مستويات خطرة منها."),
      L("The Stockholm Convention requires parties to eliminate PCB equipment (above 50 ppm) from use by 2025 and manage the liquids and equipment soundly by 2028.", "تُلزم اتفاقية ستوكهولم الأطراف بإخراج المعدات المحتوية على PCBs (فوق 50 جزءًا في المليون) من الاستخدام بحلول 2025 وإدارة سوائلها ومعداتها إدارة سليمة بحلول 2028."),
      L("Oil must be tested and drained by licensed contractors before equipment is dismantled; cable is stripped or granulated, never burned.", "يجب اختبار الزيت وتصريفه عبر مقاولين مرخّصين قبل تفكيك المعدات، وتُقشَّر الكابلات أو تُحبَّب ولا تُحرق أبدًا."),
    ],
    blocks: [
      { type: "h2", id: "inside", text: L("What is inside electrical equipment", "ماذا يوجد داخل المعدات الكهربائية") },
      { type: "table", caption: L("Where the metal is in common electrical equipment", "أين يوجد المعدن في المعدات الكهربائية الشائعة"), head: [L("Equipment", "المعدات"), L("Recoverable metal", "المعدن القابل للاسترداد"), L("Take care with", "يُنتبه إلى")], rows: [
        [L("Power and distribution transformers", "محولات القدرة والتوزيع"), L("Copper or aluminium windings; electrical steel core; steel tank", "لفائف نحاسية أو ألمنيوم؛ قلب من الفولاذ الكهربائي؛ خزان فولاذي"), L("Insulating oil, possibly with PCBs; weight and lifting", "زيت العزل وربما يحتوي على PCBs؛ الوزن والرفع")],
        [L("Motors and generators", "المحركات والمولدات"), L("Copper windings; steel stator and rotor; cast iron or aluminium housings", "لفائف نحاسية؛ عضو ثابت ودوّار من الفولاذ؛ أغلفة من حديد الزهر أو الألمنيوم"), L("Residual oil and grease; magnets", "بقايا الزيوت والشحوم؛ المغناطيسات")],
        [L("Switchgear and panels", "لوحات المفاتيح واللوحات الكهربائية"), L("Copper busbar; steel enclosures; some silver-plated contacts", "قضبان توصيل نحاسية؛ أغلفة فولاذية؛ بعض الملامسات المطلية بالفضة"), L("SF₆ gas in some breakers; capacitors", "غاز SF₆ في بعض القواطع؛ المكثفات")],
        [L("[Cable and wire](/materials/copper)", "[الكابلات والأسلاك](/materials/copper)"), L("Copper or aluminium conductor", "موصل من النحاس أو الألمنيوم"), L("Insulation and sheathing to be stripped or granulated", "العوازل والأغلفة التي تُقشَّر أو تُحبَّب")],
      ] },
      { type: "figures", items: [
        { ...photos.transformers, caption: L("Used transformers in rows", "محوّلات مستعملة في صفوف") },
        { ...photos.switchgear, caption: L("Switchgear cabinets, with a circuit breaker taken out", "خزائن مفاتيح كهربائية وقد أُخرج منها قاطع دائرة") },
      ] },
      { type: "h2", id: "pcbs", text: L("PCBs and the Stockholm Convention", "مركبات PCBs واتفاقية ستوكهولم") },
      { type: "p", text: L(
        "Polychlorinated biphenyls were used for decades as cooling and insulating fluids in transformers and capacitors. They are among the original persistent organic pollutants listed under the Stockholm Convention, which has controlled them since 2004 and prohibits any new production and use. Each party must eliminate the use of equipment containing more than 50 ppm of PCBs by 2025, and manage liquids containing PCBs and contaminated equipment in an environmentally sound way as soon as possible and no later than 2028.",
        "استُخدمت مركبات ثنائي الفينيل متعدد الكلور لعقود سوائلَ تبريد وعزل في المحولات والمكثفات، وهي من الملوثات العضوية الثابتة الأصلية المدرجة في اتفاقية ستوكهولم التي تضبطها منذ عام 2004 وتحظر أي إنتاج أو استخدام جديد لها. ويجب على كل طرف إخراج المعدات التي تحتوي على أكثر من 50 جزءًا في المليون من PCBs من الاستخدام بحلول 2025، وإدارة السوائل المحتوية على PCBs والمعدات الملوثة بها إدارة سليمة بيئيًا في أقرب وقت ممكن وفي موعد لا يتجاوز 2028.",
      ) },
      { type: "p", text: L(
        "The task is large: the UN Environment Programme reports that only about 30% of countries are on track to meet the 2025 and 2028 goals, and that dilution and cross-contamination mean the mass of contaminated oil and equipment is far larger than the PCBs originally produced. In developing countries, some transformers built before 1990 that may contain hazardous levels of PCBs are still in service.",
        "والمهمة كبيرة: إذ يفيد برنامج الأمم المتحدة للبيئة بأن نحو 30% فقط من الدول تسير على المسار الصحيح لتحقيق أهداف 2025 و2028، وأن التخفيف والتلوث المتبادل يجعلان كتلة الزيوت والمعدات الملوثة أكبر بكثير من كمية PCBs المنتجة أصلًا. ولا تزال بعض المحولات المصنوعة قبل عام 1990 في الدول النامية، والتي قد تحتوي على مستويات خطرة من PCBs، قيد التشغيل.",
      ) },
      { type: "h2", id: "before-it-leaves", text: L("Before electrical equipment leaves site", "قبل أن تغادر المعدات الكهربائية الموقع") },
      { type: "list", ordered: true, items: [
        L("Record the nameplate: manufacturer, year, rating and fluid type.", "سجّل بيانات لوحة التعريف: الشركة المصنّعة وسنة الصنع والقدرة ونوع السائل."),
        L("Have the insulating oil sampled and tested for PCBs by an accredited laboratory, especially for older units.", "اطلب أخذ عينة من زيت العزل واختبارها للكشف عن PCBs في مختبر معتمد، ولا سيما للوحدات القديمة."),
        L("Have oil drained, stored and disposed of by licensed contractors, and keep the documents.", "اطلب تصريف الزيت وتخزينه والتخلص منه عبر مقاولين مرخّصين، واحتفظ بالمستندات."),
        L("Isolate and de-energise; discharge capacitors; recover SF₆ gas where present.", "اعزل المعدات وافصل عنها التيار، وفرّغ المكثفات، واسترجع غاز SF₆ إن وُجد."),
        L("Only then dismantle: windings, cores, tanks and busbar are separated by metal.", "وبعد ذلك فقط يبدأ التفكيك: تُفصل اللفائف والقلوب والخزانات وقضبان التوصيل بحسب المعدن."),
      ] },
      { type: "p", text: L(
        "In Saudi Arabia, waste-management activities require a licence under the 2021 Waste Management Law, overseen by the National Center for Waste Management. See [scrap metal and the circular economy](/insights/scrap-metal-in-saudi-circular-economy).",
        "في المملكة العربية السعودية، تتطلب أنشطة إدارة النفايات ترخيصًا بموجب نظام إدارة النفايات لعام 2021، تحت إشراف المركز الوطني لإدارة النفايات. اطّلع على [الخردة المعدنية والاقتصاد الدائري](/insights/scrap-metal-in-saudi-circular-economy).",
      ) },
      { type: "h2", id: "recovery", text: L("How the metal is recovered", "كيف يُسترد المعدن") },
      { type: "p", text: L(
        "Once fluids are removed, equipment is dismantled by metal. Copper windings and busbar go to copper grades; aluminium windings and conductor to aluminium; electrical steel cores, tanks and frames to ferrous. Cable is stripped or chopped and granulated so the conductor separates cleanly from the insulation. Copper can be recycled repeatedly without losing its properties, which is why clean, well-separated electrical scrap is so sought after.",
        "بعد إزالة السوائل، تُفكَّك المعدات بحسب المعدن: فتذهب اللفائف النحاسية وقضبان التوصيل إلى درجات النحاس، ولفائف الألمنيوم وموصلاته إلى الألمنيوم، وقلوب الفولاذ الكهربائي والخزانات والهياكل إلى الحديد. وتُقشَّر الكابلات أو تُقطَّع وتُحبَّب لينفصل الموصل عن العازل بنظافة. ويمكن إعادة تدوير النحاس مرارًا دون أن يفقد خصائصه، ولهذا تُطلب الخردة الكهربائية النظيفة والمفصولة جيدًا بشدة.",
      ) },
      { type: "figures", items: [
        { ...photos.generatorStator, caption: L("A generator stator after dismantling", "جزء ثابت لمولّد بعد تفكيكه") },
        { ...photos.statorInterior, caption: L("The windings inside a stator", "اللفائف داخل الجزء الثابت") },
      ] },
      { type: "note", title: L("At AALKC", "لدى أمانة الكلمة"), text: L(
        "AALKC works with the electrical and cabling sector and handles industrial dismantling. Share the equipment list, nameplates and any oil test results when you [request a quote](/contact#quote).",
        "تعمل أمانة الكلمة مع قطاع الكهرباء والكابلات وتتولى أعمال التفكيك الصناعي. شارك قائمة المعدات وبيانات لوحات التعريف وأي نتائج لاختبار الزيت عند [طلب عرض سعر](/contact#quote).",
      ) },
    ],
    faq: [
      { question: L("How do I know if a transformer contains PCBs?", "كيف أعرف إن كان المحول يحتوي على PCBs؟"), answer: L("The nameplate and age give clues, but only a laboratory test of the oil confirms it. Older units should be tested before any draining or dismantling.", "تعطي لوحة التعريف وعمر الوحدة مؤشرات، لكن اختبار الزيت في المختبر وحده يؤكد ذلك. ويجب اختبار الوحدات القديمة قبل أي تصريف أو تفكيك.") },
      { question: L("What does 50 ppm mean?", "ماذا يعني 50 جزءًا في المليون؟"), answer: L("Fifty parts per million (0.005%, or 50 mg/kg) is the PCB concentration above which the Stockholm Convention requires equipment to be taken out of use and managed as PCB waste.", "خمسون جزءًا في المليون (0.005% أو 50 ملغم/كغم) هو تركيز PCBs الذي تُلزم اتفاقية ستوكهولم عند تجاوزه بإخراج المعدات من الاستخدام وإدارتها كنفايات PCBs.") },
    ],
    related: [
      { to: "/industries/electrical", label: L("Electrical and cabling", "الكهرباء والكابلات"), note: L("Scrap from the electrical sector", "خردة قطاع الكهرباء") },
      { to: "/services/industrial-demolition", label: L("Industrial demolition", "الهدم الصناعي"), note: L("Dismantling and asset recovery", "التفكيك واسترداد الأصول") },
    ],
  },
  "scrap-trade-names-glossary": {
    standfirst: L(
      "Barley, Berry, Candy, Honey, Zorba: scrap is bought and sold by one-word trade names. Most come from the specifications circular first published by the US Institute of Scrap Recycling Industries (now the Recycled Materials Association, ReMA), and they are used in contracts around the world. This glossary explains the names you are most likely to meet.",
      "بارلي وبيري وكاندي وهوني وزوربا: تُباع الخردة وتُشترى بأسماء تجارية من كلمة واحدة. ومعظمها مأخوذ من نشرة المواصفات التي أصدرها معهد صناعات إعادة تدوير الخردة في الولايات المتحدة (جمعية المواد المعاد تدويرها ReMA حاليًا)، وتُستخدم في العقود حول العالم. يشرح هذا المسرد الأسماء التي يُرجَّح أن تصادفها.",
    ),
    brief: [
      L("The specifications are internationally recognised guidelines; India, Australia and the United States require scrap shipments to align with them.", "المواصفات إرشادات معترف بها دوليًا، وتشترط الهند وأستراليا والولايات المتحدة أن تتوافق شحنات الخردة معها."),
      L("Each name is shorthand for a product: Barley is bare bright copper wire, Honey is yellow brass, Zorba is shredded non-ferrous scrap that is mainly aluminium.", "كل اسم اختصار لمنتج: بارلي سلك نحاس لامع مكشوف، وهوني نحاس أصفر، وزوربا خردة غير حديدية مفرومة معظمها ألمنيوم."),
      L("No. 1 and No. 2 copper differ in purity: No. 2 copper has a nominal 96% copper content, minimum 94%.", "يختلف النحاس رقم 1 عن رقم 2 في النقاء: إذ يحتوي النحاس رقم 2 على 96% نحاس اسميًا وبحد أدنى 94%."),
      L("A trade name is a starting point: buyer and seller still agree details such as wire gauge, attachments and moisture.", "الاسم التجاري نقطة بداية: إذ يتفق البائع والمشتري بعده على التفاصيل مثل مقاس السلك والملحقات والرطوبة."),
    ],
    blocks: [
      { type: "h2", id: "why-names", text: L("Why scrap has code names", "لماذا للخردة أسماء رمزية") },
      { type: "p", text: L(
        "In the days of telegrams, a single word was cheaper and clearer than a full description, and the habit stuck. Today the names are a shared language: a buyer in one country and a seller in another can agree on \"Birch/Cliff\" and both know what is meant. The circular is reviewed regularly, with names added, changed and withdrawn, so contracts should state which edition applies.",
        "في زمن البرقيات كانت الكلمة الواحدة أرخص وأوضح من الوصف الكامل، وبقيت العادة. واليوم صارت الأسماء لغة مشتركة: إذ يمكن لمشترٍ في بلد وبائع في بلد آخر أن يتفقا على «بيرش/كليف» ويعرف كلاهما المقصود. وتُراجَع النشرة بانتظام فتُضاف أسماء وتُعدَّل أخرى وتُسحب، لذا ينبغي أن تنص العقود على الإصدار المعتمد.",
      ) },
      { type: "h2", id: "copper", text: L("Copper", "النحاس") },
      { type: "table", caption: L("Common copper trade names", "الأسماء التجارية الشائعة للنحاس"), head: [L("Name", "الاسم"), L("Grade", "الدرجة"), L("In short", "باختصار")], rows: [
        [L("Barley", "بارلي (Barley)"), L("No. 1 copper wire (bare bright)", "سلك نحاس رقم 1 (لامع مكشوف)"), L("Bare, uncoated, unalloyed wire; the cleanest wire grade.", "سلك مكشوف غير مطلي وغير مخلوط؛ أنظف درجات الأسلاك.")],
        [L("Berry", "بيري (Berry)"), L("No. 1 copper wire", "سلك نحاس رقم 1"), L("Clean unalloyed wire and cable with no tin coating and no brittle, burnt wire.", "أسلاك وكابلات نظيفة غير مقصدرة وغير مخلوطة، خالية من الأسلاك المحترقة الهشة.")],
        [L("Birch", "بيرش (Birch)"), L("No. 2 copper wire", "سلك نحاس رقم 2"), L("Miscellaneous unalloyed wire, nominal 96% copper (minimum 94%).", "أسلاك متنوعة غير مخلوطة، 96% نحاس اسميًا (94% حدًا أدنى).")],
        [L("Candy", "كاندي (Candy)"), L("No. 1 heavy copper solids and tubing", "نحاس رقم 1 ثقيل صلب وأنابيب"), L("Clean unalloyed clippings, punchings, busbar and clean tubing.", "قصاصات ومخلفات ثقب وقضبان توصيل وأنابيب نظيفة غير مخلوطة.")],
        [L("Cliff", "كليف (Cliff)"), L("No. 2 copper solids and tubing", "نحاس رقم 2 صلب وأنابيب"), L("Miscellaneous unalloyed copper, nominal 96% copper (minimum 94%).", "نحاس متنوع غير مخلوط، 96% نحاس اسميًا (94% حدًا أدنى).")],
        [L("Clove / Cobra", "كلوف / كوبرا (Clove / Cobra)"), L("No. 1 / No. 2 copper wire nodules", "حبيبات أسلاك نحاس رقم 1 / رقم 2"), L("Chopped, granulated wire after the insulation is removed.", "أسلاك مقطعة ومحببة بعد إزالة العازل.")],
        [L("Druid", "درويد (Druid)"), L("Insulated copper wire scrap", "خردة أسلاك نحاس معزولة"), L("Wire still in its insulation; valued on its recoverable copper.", "أسلاك لا تزال في عازلها؛ تُقيَّم بالنحاس القابل للاسترداد منها.")],
      ] },
      { type: "p", text: L(
        "The pairs \"Berry/Candy\" (No. 1 copper) and \"Birch/Cliff\" (No. 2 copper) combine wire and solids of the same purity, and, with bare bright, are among the most traded copper scrap grades.",
        "يجمع الزوجان «بيري/كاندي» (نحاس رقم 1) و«بيرش/كليف» (نحاس رقم 2) بين الأسلاك والقطع الصلبة بالنقاء نفسه، وهما مع النحاس اللامع المكشوف من أكثر درجات خردة النحاس تداولًا.",
      ) },
      { type: "figures", items: [
        { ...photos.sortedCopper, caption: L("Copper scrap, sorted into a container", "خردة نحاس مفروزة داخل حاوية") },
        { ...photos.flatbedCable, caption: L("Cable still in its insulation", "كابلات لا تزال في عازلها") },
      ] },
      { type: "h2", id: "brass", text: L("Brass and bronze", "النحاس الأصفر والبرونز") },
      { type: "definitions", items: [
        { term: L("Honey", "هوني (Honey)"), text: L("Yellow brass scrap: plumbing fittings, valves and similar mixed yellow brass.", "خردة النحاس الأصفر: وصلات السباكة والصمامات وما يشبهها من النحاس الأصفر المختلط.") },
        { term: L("Ebony", "إيبوني (Ebony)"), text: L("Composition or red brass, such as some valves and pipe fittings.", "النحاس الأحمر أو المركّب، مثل بعض الصمامات ووصلات الأنابيب.") },
        { term: L("Ocean", "أوشن (Ocean)"), text: L("Mixed unsweated car radiators, with brass and copper.", "مشعّات سيارات مختلطة غير مذابة اللحام، تحتوي على النحاس الأصفر والنحاس.") },
      ] },
      { type: "h2", id: "aluminium", text: L("Aluminium", "الألمنيوم") },
      { type: "definitions", items: [
        { term: L("Taint/Tabor", "تينت/تابور (Taint/Tabor)"), text: L("Clean mixed old alloy aluminium sheet of two or more alloys, free of foil, castings, screen wire and food or beverage containers.", "صفائح ألمنيوم قديمة نظيفة من سبيكتين أو أكثر، خالية من الرقائق والمسبوكات وأسلاك الشبك وعبوات الأطعمة والمشروبات.") },
        { term: L("Tense", "تنس (Tense)"), text: L("Mixed aluminium castings: clean cast parts, free of iron, brass, dirt and non-metallics, with limited oil and grease.", "مسبوكات ألمنيوم مختلطة: قطع مسبوكة نظيفة خالية من الحديد والنحاس الأصفر والأتربة والمواد غير المعدنية، مع حد للزيوت والشحوم.") },
        { term: L("Zorba", "زوربا (Zorba)"), text: L("Shredded non-ferrous scrap, predominantly aluminium, mixed with other non-ferrous metals such as copper, zinc, lead and stainless steel. It comes from shredding cars and other mixed scrap.", "خردة غير حديدية مفرومة معظمها ألمنيوم، مختلطة بمعادن غير حديدية أخرى مثل النحاس والزنك والرصاص والفولاذ المقاوم للصدأ، وتأتي من فرم السيارات وخردة مختلطة أخرى.") },
        { term: L("Twitch", "تويتش (Twitch)"), text: L("A cleaner aluminium product separated from shredded material, traded alongside Zorba and Tense.", "منتج ألمنيوم أنظف يُفصل من المواد المفرومة، ويُتداول إلى جانب زوربا وتنس.") },
      ] },
      { type: "h2", id: "other", text: L("Motors and mixed items", "المحركات والقطع المختلطة") },
      { type: "p", text: L(
        "Some names cover whole items rather than a single metal. Elmo, for example, is mixed electric motors, valued for their copper windings and steel. For what is inside electrical equipment, see [electrical equipment and transformer scrap](/insights/electrical-equipment-and-transformer-scrap).",
        "تشمل بعض الأسماء قطعًا كاملة لا معدنًا واحدًا؛ فـ«إلمو» (Elmo) مثلًا تعني محركات كهربائية مختلطة تُقيَّم بلفائفها النحاسية وفولاذها. ولمعرفة ما بداخل المعدات الكهربائية، اطّلع على [خردة المعدات الكهربائية والمحولات](/insights/electrical-equipment-and-transformer-scrap).",
      ) },
      { type: "h2", id: "ferrous", text: L("Ferrous names", "أسماء الخردة الحديدية") },
      { type: "p", text: L(
        "Ferrous scrap is usually described by grade rather than code word: [heavy melting steel](/materials/heavy-melt-steel) (HMS 1 and HMS 2, often traded as an 80:20 blend), shredded, plate and structural, turnings and [cast iron](/materials/cast-iron). The differences are explained in [scrap metal grades explained](/insights/scrap-metal-grades-explained).",
        "تُوصف الخردة الحديدية عادةً بالدرجة لا بالكلمة الرمزية: [فولاذ الصهر الثقيل](/materials/heavy-melt-steel) (HMS 1 وHMS 2، ويُتداول غالبًا خليطًا بنسبة 80:20)، والمفروم، والصفائح والهياكل، والرايش، و[حديد الزهر](/materials/cast-iron). والفروق مشروحة في [شرح درجات الخردة المعدنية](/insights/scrap-metal-grades-explained).",
      ) },
      { type: "note", title: L("At AALKC", "لدى أمانة الكلمة"), text: L(
        "You do not need to know the trade name to sell. Send photos and a description and the grade is confirmed at inspection, before certified weighing. [Request a quote](/contact#quote).",
        "لا تحتاج إلى معرفة الاسم التجاري لتبيع. أرسل صورًا ووصفًا وستُؤكَّد الدرجة عند الفحص، قبل الوزن المعتمد. [اطلب عرض سعر](/contact#quote).",
      ) },
    ],
    faq: [
      { question: L("What is the difference between Barley and Berry?", "ما الفرق بين بارلي وبيري؟"), answer: L("Both are No. 1 copper wire. Barley is bare bright: bare, uncoated and unalloyed. Berry is clean, untinned No. 1 wire and cable, with gauge agreed between buyer and seller.", "كلاهما سلك نحاس رقم 1. بارلي لامع مكشوف وغير مطلي وغير مخلوط، وبيري سلك وكابل رقم 1 نظيف غير مقصدر، ويُتفق على مقاسه بين البائع والمشتري.") },
      { question: L("Is ISRI the same as ReMA?", "هل ISRI هو نفسه ReMA؟"), answer: L("Yes. The Institute of Scrap Recycling Industries now operates as the Recycled Materials Association, which publishes the circular.", "نعم. يعمل معهد صناعات إعادة تدوير الخردة الآن باسم جمعية المواد المعاد تدويرها، وهي التي تصدر النشرة.") },
    ],
    related: [
      { to: "/insights/how-to-identify-scrap-metals", label: L("How to identify scrap metals", "كيف تتعرف على معادن الخردة"), note: L("Magnet, colour, spot tests and analysers", "المغناطيس واللون واختبارات النقطة وأجهزة التحليل") },
      { to: "/materials", label: L("Materials AALKC buys", "المواد التي تشتريها أمانة الكلمة"), note: L("Eight material families and their grades", "ثماني عائلات من المواد ودرجاتها") },
    ],
  },
};
