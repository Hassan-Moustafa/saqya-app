// كل محتوى الموقع فى مكان واحد لسهولة التعديل لاحقاً
export const site = {
  name: "جمعية سقيا الماء",
  phone: "500000000",
  phoneDisplay: "500000000 (+966)",
  email: "info@charity.org.sa",
  address: "المنطقة الشرقية - الدمام",
  mapQuery: "26.424828,50.115192",
  license: "الجمعية مرخصة برقم 5555",
  social: {
    facebook: "https://facebook.com",
    twitter: "https://x.com",
    youtube: "https://youtube.com",
    instagram: "https://instagram.com",
  },
  donateUrl: "https://donate.com",
};

export const mainMenu = [
  { label: "الرئيسية", href: "/", number: "001" },
  {
    label: "الخدمات",
    number: "002",
    children: [
      { label: "خدمات اجتماعية وإنسانية", href: "/service/9" },
      { label: "خدمات تمكين وتنمية", href: "/service/11" },
      { label: "رعاية كبار السن", href: "/service/10" },
      { label: "خدمات صحية", href: "/service/8" },
      { label: "خدمات تعليمية وتنموية", href: "/service/7" },
      { label: "المساهمة المجتمعية", href: "/service/6" },
      { label: "كفالة ذوي الاحتياجات", href: "/service/5" },
      { label: "التوعية والتثقيف", href: "/service/4" },
      { label: "التسويق", href: "/service/3" },
      { label: "التوظيف", href: "/service/2" },
      { label: "التدريب والتأهيل", href: "/service/1" },
    ],
  },
  {
    label: "عن الجمعية",
    number: "003",
    children: [
      { label: "عن الجمعية", href: "/about" },
      { label: "كلمة مدير الجمعية", href: "/manager-word" },
      { label: "الرؤية والرسالة", href: "/vision" },
      { label: "فروع الجمعية", href: "/branches" },
      { label: "ماذا نفعل؟", href: "/wedo" },
      { label: "لماذا نحن؟", href: "/whyus" },
      { label: "اللوائح", href: "/roles" },
      { label: "تاريخنا", href: "/history" },
      { label: "انجازات الجمعية", href: "/achievements" },
      { label: "قالو عنا", href: "/talk-about" },
      { label: "جديدنا", href: "/page/58" },
    ],
  },
  {
    label: "السياسات والحوكمة",
    number: "004",
    children: [
      { label: "القوائم المالية", href: "/finance-lists" },
      { label: "القوائم المالية الربعية", href: "/quarter-finance-lists" },
      { label: "محاضر الجمعية العمومية", href: "/assembly-minutes" },
      { label: "قرارات التملك والافصاح", href: "/ownership-decisions" },
      { label: "قرارات الاستثمار", href: "/investments-decisions" },
      { label: "الحسابات البنكية", href: "/bank-accounts" },
      { label: "سياسات الجمعية", href: "/policies" },
    ],
  },
  {
    label: "منسوبو الجمعية",
    number: "005",
    children: [
      { label: "مجلس الادارة", href: "/directors-board" },
      { label: "اعضاء الجمعية العمومية", href: "/general-assembly" },
      { label: "فريق العمل", href: "/teamwork" },
    ],
  },
  {
    label: "المركز الاعلامى",
    number: "006",
    children: [
      { label: "الاخبار", href: "/news" },
      { label: "شركاء النجاح", href: "/partners" },
      { label: "المشاريع", href: "/projects" },
      { label: "معرض الصور", href: "/galleries" },
      { label: "الفيديوهات", href: "/videos" },
    ],
  },
  {
    label: "الاستبيانات",
    number: "007",
    children: [
      { label: "استبيانات المتطوعين", href: "/volunteers-surveys" },
      { label: "استبيانات الزوار", href: "/visitors-surveys" },
      { label: "استبيانات الموظفين", href: "/employees-surveys" },
      { label: "استبيانات المستفيدين", href: "/clients-surveys" },
    ],
  },
  { label: "الاتصال بنا", href: "/contact", number: "008" },
];

export const heroSlides = [
  {
    img: "/img/main_slide/slide-1.webp",
    title: "شريحة10",
    text: "شريحة10",
    link: "#",
  },
  {
    img: "/img/main_slide/slide-2.webp",
    title: "شريحة 4",
    text: "تجربة الشرائح",
    link: "#",
  },
  {
    img: "/img/main_slide/slide-3.webp",
    title: "شريحة 3",
    text: "تجربة الشرائح",
    link: "#",
  },
  {
    img: "/img/main_slide/slide-4.webp",
    title: "شريحة 1",
    text: "تجربة الشرائح",
    link: "#",
  },
];

export const services = [
  {
    id: 9,
    title: "خدمات اجتماعية وإنسانية",
    slug: "خدمات-اجتماعية-وإنسانية",
    img: "/img/departs_services/service-9.webp",
    desc: "توزيع السلال الغذائية للأسر المحتاجة بشكل دوري أو موسمي (رمضان، الشتاء، بداية المدارس). كسوة العيد والشتاء: توفير الملابس والأحذية للأطفال والأسر ذات الدخل المحدود. كفالة الأيتام: دعم مالي وتعليمي ونفسي للأطفال الذين فقدوا أحد الوالدين أو كليهما. دعم الأرامل والمطلقات: برامج تمكين اقتصادي وتدريب مهني.",
    category: "electronics",
  },
  {
    id: 11,
    title: "خدمات تمكين وتنمية",
    slug: "خدمات-تمكين-وتنمية",
    img: "/img/departs_services/service-11.webp",
    desc: "برامج تأهيل العاطلين عن العمل وتوصيلهم بفرص وظيفية. مشاريع صغيرة مدعومة لرواد الأعمال من الفئات المحتاجة. ورش تطوير الذات مثل إدارة الوقت، التواصل، والقيادة.",
    category: "electronics",
  },
  {
    id: 10,
    title: "رعاية كبار السن",
    slug: "رعاية-كبار-السن",
    img: "/img/departs_services/service-10.webp",
    desc: "زيارات دورية، توفير احتياجاتهم، وتنظيم أنشطة ترفيهية لهم.",
    category: "electronics",
  },
  {
    id: 8,
    title: "خدمات صحية",
    slug: "خدمات-صحية",
    img: "/img/departs_services/service-8.webp",
    desc: "عيادات متنقلة في المناطق النائية لتقديم الرعاية الأولية. حملات التوعية الصحية (السكري، ضغط الدم، سرطان الثدي). توفير الأجهزة الطبية مثل الكراسي المتحركة أو السماعات لذوي الاحتياجات الخاصة. صندوق علاج الحالات الحرجة.",
    category: "electronics",
  },
  {
    id: 7,
    title: "خدمات تعليمية وتنموية",
    slug: "خدمات-تعليمية-وتنموية",
    img: "/img/departs_services/service-7.webp",
    desc: "دروس تقوية مجانية للطلاب من الأسر محدودة الدخل. منح دراسية للطلاب المتفوقين غير القادرين على دفع الرسوم. دورات تدريبية في الحرف اليدوية، التقنية، أو اللغة الإنجليزية. مكتبة متنقلة لنشر الثقافة والقراءة.",
    category: "electronics",
  },
  {
    id: 6,
    title: "المساهمة المجتمعية",
    slug: "المساهمة-المجتمعية",
    img: "/img/departs_services/service-6.webp",
    desc: "المساهمة المجتمعية",
    category: "electronics",
  },
  {
    id: 5,
    title: "كفالة ذوي الاحتياجات",
    slug: "كفالة-ذوي-الاحتياجات",
    img: "/img/departs_services/service-5.webp",
    desc: "كفالة ذوي الاحتياجات",
    category: "electronics",
  },
  {
    id: 4,
    title: "التوعية والتثقيف",
    slug: "التوعية-والتثقيف",
    img: "/img/departs_services/service-4.webp",
    desc: "التوعية والتثقيف",
    category: "electronics",
  },
];

export const news = [
  {
    id: 8,
    title: 'حملة "دفء الشتاء" تنطلق في المناطق النائية',
    slug: "حملة-دفء-الشتاء",
    img: "/img/news/news-7.webp",
    desc: 'أطلقت الجمعية حملة "دفء الشتاء" لتوزيع البطانيات والملابس الشتوية على الأسر في المناطق النائية. تم الوصول إلى أكثر من 300 أسرة حتى الآن، والعمل مستمر للوصول إلى أكبر عدد ممكن قبل اشتداد البرد.',
    date: "2025-09-18",
  },
  {
    id: 7,
    title: "افتتاح مركز التدريب المهني للشباب",
    slug: "افتتاح-مركز-التدريب-المهني-للشباب",
    img: "/img/news/news-6.webp",
    desc: "افتتحت الجمعية مركزًا جديدًا للتدريب المهني يهدف إلى تأهيل الشباب لسوق العمل من خلال دورات في الحاسب الآلي، الكهرباء، وصيانة الأجهزة. يستقبل المركز أكثر من 100 متدرب شهريًا، ويمنح شهادات معتمدة بعد اجتياز البرامج التدريبية.",
    date: "2025-09-18",
  },
  {
    id: 6,
    title: "توزيع سلال غذائية",
    slug: "توزيع-سلال-غذائية",
    img: "/img/news/news-11.webp",
    desc: "في إطار جهود الجمعية لدعم الأسر المحتاجة، تم توزيع أكثر من 500 سلة غذائية متكاملة في حي النور خلال شهر رمضان المبارك. وشملت السلال مواد غذائية أساسية تكفي الأسرة لمدة أسبوعين.",
    date: "2025-09-18",
  },
  {
    id: 5,
    title: "خير الناس أنفعهم للناس",
    slug: "خير-الناس-أنفعهم-للناس",
    img: "/img/news/news-30.webp",
    desc: "قال رسول الله صلى الله عليه وسلم: خير الناس أنفعهم للناس.",
    date: "2025-08-05",
  },
  {
    id: 3,
    title: "مساعدة اصحاب الهمم",
    slug: "مساعدة-اصحاب-الهمم",
    img: "/img/news/news-3.webp",
    desc: "مساعدة اصحاب الهمم",
    date: "2025-02-26",
  },
];

export const achievements = [
  { label: "مستفيد", value: 300, img: "/img/achievements/ach-1.webp" },
  { label: "سلة غذائية", value: 10253, img: "/img/achievements/ach-2.webp" },
  { label: "اسكان اجتماعي", value: 358, img: "/img/achievements/ach-3.webp" },
  { label: "فرصة عمل", value: 6000, img: "/img/achievements/ach-4.webp" },
  { label: "مستفيد", value: 100, img: "/img/achievements/ach-5.webp" },
  { label: "يتيم", value: 245, img: "/img/achievements/ach-6.webp" },
  { label: "تنمية المجتمع", value: 5, img: "/img/achievements/ach-7.webp" },
];

export const projects = [
  {
    id: 3,
    title: "مشروع",
    slug: "مشروع",
    img: "/img/projects/project-3.webp",
    desc: "يسشيسش",
    percent: 20,
    status: "جارى التنفيذ",
  },
  {
    id: 2,
    title: "مشروع سقيا الماء فى الدمام",
    slug: "مشروع-سقيا-الماء-فى-الدمام",
    img: "/img/projects/project-2.webp",
    desc: "مشروع سقيا الماء فى الدمام، ضمن جهود الجمعية لتوفير مصادر مياه نظيفة وآمنة للأحياء الأكثر احتياجًا في المنطقة الشرقية.",
    percent: 70,
    status: "جارى التنفيذ",
  },
  {
    id: 1,
    title: "حفر بئر",
    slug: "حفر-بئر",
    img: "/img/projects/project-1.webp",
    desc: "حفر بئر بالرياض",
    percent: 50,
    status: "جارى التنفيذ",
  },
];

export const testimonials = [
  {
    name: "تجربة 2222",
    role: "تجربة 2222",
    text: "تجربة 2222",
    img: "/img/impressions/imp-1.webp",
    stars: 5,
  },
  {
    name: "aaaa",
    role: "suport",
    text: "ماشاء الله تبارك الله",
    img: "/img/impressions/imp-2.webp",
    stars: 5,
  },
  {
    name: "محمد",
    role: "مستفيد",
    text: "عمل رائع",
    img: "/img/impressions/imp-3.webp",
    stars: 5,
  },
  {
    name: "dddd",
    role: "ddd",
    text: "ddddd",
    img: "/img/impressions/imp-4.webp",
    stars: 5,
  },
  {
    name: "محمد سعد",
    role: "متبرع",
    text: "الجمعية ممتازة",
    img: "/img/impressions/imp-5.webp",
    stars: 4,
  },
];

export const partners = [
  "/img/partners/partner-1.webp",
  "/img/partners/partner-2.webp",
  "/img/partners/partner-3.webp",
  "/img/partners/partner-4.webp",
  "/img/partners/partner-5.webp",
  "/img/partners/partner-6.webp",
  "/img/partners/partner-7.webp",
  "/img/partners/partner-8.webp",
];
