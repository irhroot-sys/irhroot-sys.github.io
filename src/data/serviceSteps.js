import { L } from "../lib/i18n.js";

// Four steps for each service, in the order that service runs. Like the rest
// of the site, they restate only what AALKC already publishes about it
// (services in siteContent.jsx, knowledge/process.js, pathways.js). Scrap
// purchasing is the company's core sequence, so it keeps the shared one.
export const serviceSteps = {
  "container-service": [
    { title: L("Describe the site", "صف الموقع"), copy: L("Share the material, how much you generate, how often, and the access available.", "شارك نوع المادة والكمية المتولدة ومعدل تكرارها والمداخل المتاحة.") },
    { title: L("Match the container", "اختيار الحاوية"), copy: L("Roll-off containers from 10 to 40 yards, or flatbed transport, chosen for the material and the access.", "حاويات سحب من 10 إلى 40 ياردة أو نقل مسطح، تُختار بحسب المادة والمداخل.") },
    { title: L("Place and swap", "الوضع والاستبدال"), copy: L("Containers stand where the scrap is generated, then are swapped or collected on an agreed schedule.", "توضع الحاويات حيث تتولد الخردة، ثم تُستبدل أو تُجمع وفق جدول متفق عليه.") },
    { title: L("Grade and weigh", "التصنيف والوزن"), copy: L("Each load is inspected, graded and weighed on certified scales before its value is confirmed.", "تُفحص كل حمولة وتُصنَّف وتوزن على موازين معتمدة قبل تأكيد قيمتها.") },
  ],
  "industrial-demolition": [
    { title: L("Share the scope", "شارك نطاق العمل"), copy: L("List the machinery, structures or equipment to be removed, with the site, the timing and photos.", "اذكر الآلات أو الهياكل أو المعدات المطلوب إزالتها، مع الموقع والتوقيت والصور.") },
    { title: L("Plan the clearance", "تخطيط الإخلاء"), copy: L("Dismantling is planned together with access, heavy items and the fleet that will move them.", "يُخطَّط التفكيك مع المداخل والقطع الثقيلة والأسطول الذي سينقلها.") },
    { title: L("Dismantle and separate", "التفكيك والفصل"), copy: L("Recoverable material is separated during dismantling, so it is not sold as mixed scrap.", "تُفصل المواد القابلة للاسترداد أثناء التفكيك، فلا تُباع خردةً مختلطة.") },
    { title: L("Grade and weigh", "التصنيف والوزن"), copy: L("Recovered metal is graded and weighed on certified scales, and its value is confirmed from both.", "يُصنَّف المعدن المسترد ويوزن على موازين معتمدة، وتتأكد قيمته من الأمرين معًا.") },
  ],
  "heavy-logistics": [
    { title: L("Describe the load", "صف الحمولة"), copy: L("What has to move, its estimated weight and size, and the start and end points.", "ما المطلوب نقله، ووزنه وحجمه التقديريان، ونقطتا الانطلاق والوصول.") },
    { title: L("Plan the vehicle and route", "تخطيط المركبة والمسار"), copy: L("Bulk scrap and heavy items are matched to the right vehicle and a planned route.", "تُخصَّص للخردة السائبة والقطع الثقيلة المركبة المناسبة ومسار مخطط.") },
    { title: L("Coordinate the move", "تنسيق النقل"), copy: L("Fleet and transport are coordinated across the Eastern Province and the wider Kingdom.", "يُنسَّق الأسطول والنقل في المنطقة الشرقية وأنحاء المملكة.") },
    { title: L("Receive and close out", "الاستلام والإتمام"), copy: L("Scrap loads are inspected, graded and weighed on certified scales, and the agreed terms are completed.", "تُفحص حمولات الخردة وتُصنَّف وتوزن على موازين معتمدة، وتُستكمل الشروط المتفق عليها.") },
  ],
  "metal-sorting": [
    { title: L("Describe the mix", "صف الخليط"), copy: L("Tell us which metals the load contains as best you can, its estimated weight and its condition.", "أخبرنا بالمعادن التي تحتويها الحمولة قدر الإمكان، ووزنها التقديري وحالتها.") },
    { title: L("Separate by family", "الفصل بحسب الفئة"), copy: L("The load is inspected for safety, then divided into its metal families.", "تُفحص الحمولة للسلامة، ثم تُقسم إلى فئات المعادن.") },
    { title: L("Identify the alloy", "تحديد السبيكة"), copy: L("Laser and XRF-supported identification classifies alloys and verifies the grade.", "يصنّف التعرّف المدعوم بالليزر وتقنية XRF السبائك ويتحقق من الدرجة.") },
    { title: L("Document and weigh", "التوثيق والوزن"), copy: L("The acceptance review is documented, and accepted material is weighed on certified scales.", "تُوثَّق مراجعة القبول، وتوزن المواد المقبولة على موازين معتمدة.") },
  ],
  "global-export": [
    { title: L("State the requirement", "حدّد المطلوب"), copy: L("Grade or specification, quantity, destination or port of discharge, and timing.", "الدرجة أو المواصفة، والكمية، والوجهة أو ميناء التفريغ، والتوقيت.") },
    { title: L("Confirm availability", "تأكيد التوفر"), copy: L("Availability depends on the material collected, so it is confirmed for each enquiry, with the export rules that apply to the grade.", "يتوقف التوفر على المواد المجمّعة، لذا يُؤكَّد لكل طلب مع قواعد التصدير السارية على الدرجة.") },
    { title: L("Grade and weigh", "التصنيف والوزن"), copy: L("Material is inspected, graded and weighed on certified scales before it leaves us.", "تُفحص المواد وتُصنَّف وتوزن على موازين معتمدة قبل أن تغادرنا.") },
    { title: L("Coordinate supply", "تنسيق التوريد"), copy: L("Supply to international foundries and mills is coordinated through trade channels.", "يُنسَّق التوريد إلى المسابك والمصانع الدولية عبر قنوات تجارية.") },
  ],
};
