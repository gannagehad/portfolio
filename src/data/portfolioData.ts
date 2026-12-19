export type Lang = 'en' | 'ar';
export type Theme = 'light' | 'dark';
export type MotionPreset = 'editorial' | 'spring' | 'kinetic';

export interface ProjectItem {
  id: string;
  num: string;
  name: string;
  image: string;
  url: string;
  category: Record<Lang, string>;
  badge: Record<Lang, string>;
  desc: Record<Lang, string>;
  goal: Record<Lang, string>;
  scope?: Record<Lang, string>;
  collab?: Record<Lang, string>;
  alt: Record<Lang, string>;
}

export interface TimelineItem {
  id: string;
  period: Record<Lang, string>;
  title: Record<Lang, string>;
  org: Record<Lang, string>;
  body: Record<Lang, string>;
  tags?: Record<Lang, string[]>;
  status?: Record<Lang, string>;
  hasCert?: boolean;
}

export interface ExperienceItem {
  id: string;
  cat: Record<Lang, string>;
  status: Record<Lang, string>;
  title: Record<Lang, string>;
  org: Record<Lang, string>;
  challenge: Record<Lang, string>;
  action: Record<Lang, string>;
  result: Record<Lang, string>;
  link?: string;
}

export interface SkillGroup {
  id: string;
  title: Record<Lang, string>;
  lead: Record<Lang, string>;
  items: Record<Lang, string[]>;
}

export interface ServiceItem {
  id: string;
  num: string;
  title: Record<Lang, string>;
  offer: Record<Lang, string>;
  problem: Record<Lang, string>;
  result: Record<Lang, string>;
}

export interface ProcessStep {
  num: string;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
  detail: Record<Lang, string>;
}

const BASE = import.meta.env.BASE_URL;

export const LINKS = {
  email: 'eng.gannagehad@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gannagehad',
  behance: 'https://www.behance.net/gannagehad',
  kafiil: 'https://kafiil.com/u/ganna_gehad',
  khamsat: 'https://khamsat.com/user/gannagehad',
  cv: `${BASE}cv.pdf`,
  formEndpoint: 'https://formsubmit.co/ajax/eng.gannagehad@gmail.com',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'wajba',
    num: '01',
    name: 'WAJBA',
    image: `${BASE}images/proj-wajba.webp`,
    url: 'https://www.behance.net/gallery/260098213/WAJBA-Food-Delivery-App-UIUX',
    category: { en: 'Food Delivery App', ar: 'تطبيق توصيل أكل' },
    badge: { en: 'Case study', ar: 'دراسة حالة' },
    desc: {
      en: 'A multi-restaurant food delivery experience.',
      ar: 'تجربة توصيل أكل من أكتر من مطعم.',
    },
    goal: {
      en: 'Accessibility, convenience, and a smoother ordering journey.',
      ar: 'الوصولية والسهولة ورحلة طلب أسهل.',
    },
    scope: {
      en: 'Splash and branding, onboarding, restaurant and meal screens, cart and checkout.',
      ar: 'سبلاش وهوية، أونبوردينج، شاشات المطاعم والأكل، الكارت، والدفع.',
    },
    alt: {
      en: 'WAJBA food delivery app case study preview',
      ar: 'معاينة دراسة حالة تطبيق WAJBA لتوصيل الأكل',
    },
  },
  {
    id: 'mindly',
    num: '02',
    name: 'Mindly Toys',
    image: `${BASE}images/proj-mindly.webp`,
    url: 'https://www.behance.net/gallery/259420045/Mindly-Toys-UIUX-Case-Study',
    category: { en: 'Educational Games Platform', ar: 'منصة ألعاب تعليمية' },
    badge: { en: 'Case study', ar: 'دراسة حالة' },
    desc: {
      en: 'An e-commerce platform for educational games and activities.',
      ar: 'منصة تجارة إلكترونية لألعاب وأنشطة تعليمية.',
    },
    goal: {
      en: 'Support intelligence and skill development across different age groups.',
      ar: 'دعم الذكاء وتنمية المهارات لفئات عمرية مختلفة.',
    },
    alt: {
      en: 'Mindly Toys case study preview',
      ar: 'معاينة دراسة حالة Mindly Toys',
    },
  },
  {
    id: 'walleva',
    num: '03',
    name: 'Walleva',
    image: `${BASE}images/proj-walleva.webp`,
    url: 'https://www.behance.net/gallery/255627745/Walleva-_-Digital-Wallet',
    category: { en: 'Digital Wallet App', ar: 'تطبيق محفظة رقمية' },
    badge: { en: 'Case study', ar: 'دراسة حالة' },
    desc: {
      en: 'A digital wallet experience.',
      ar: 'تجربة محفظة رقمية.',
    },
    goal: {
      en: 'Make everyday financial transactions easier and more intuitive.',
      ar: 'تخلي المعاملات المالية اليومية أسهل وأكثر بديهية.',
    },
    collab: {
      en: 'Made in collaboration with Omnia Yosri.',
      ar: 'اتعملت بالتعاون مع أمنية يسري.',
    },
    alt: {
      en: 'Walleva digital wallet case study preview',
      ar: 'معاينة دراسة حالة تطبيق محفظة Walleva الرقمية',
    },
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    id: 'ce',
    period: { en: '2022 – 2027', ar: '2022 – 2027' },
    title: { en: 'Computer Engineering', ar: 'هندسة الحاسبات' },
    org: { en: 'Zagazig, Egypt', ar: 'الزقازيق، مصر' },
    body: {
      en: 'Where I learned to take a system apart before deciding how it should work.',
      ar: 'خلفيتي الهندسية: أفكّك النظام لأجزاء قبل ما أقرر يشتغل إزاي، وباخد العادة دي معايا في التصميم.',
    },
  },
  {
    id: 'nti',
    period: { en: '2026 – Present', ar: '2026 – حتى الآن' },
    title: { en: 'UI/UX Design Scholarship', ar: 'منحة تصميم UI/UX' },
    org: {
      en: 'National Telecommunication Institute (NTI) · Creativa Zagazig',
      ar: 'المعهد القومي للاتصالات (NTI) · كريتيفا الزقازيق',
    },
    body: {
      en: 'Completed a 90-hour intensive technical track covering UX research, user flows, wireframing, prototyping, and high-fidelity UI in Figma — followed by a 30-hour freelancing and coaching phase.',
      ar: 'أتممت المرحلة التقنية المكثّفة (90 ساعة) في أبحاث UX ومسارات المستخدم والوايرفريم والبروتوتايب وتصميم الواجهات النهائية في Figma، وتليها مرحلة الفريلانس والتوجيه (30 ساعة).',
    },
    tags: {
      en: ['User interviews', 'User flows', 'Wireframes', 'Figma'],
      ar: ['مقابلات المستخدمين', 'مسارات المستخدم', 'الوايرفريم', 'Figma'],
    },
    status: { en: 'In progress', ar: 'قيد التنفيذ' },
  },
  {
    id: 'route',
    period: { en: 'Oct 2025 – Jan 2026', ar: 'أكتوبر 2025 – يناير 2026' },
    title: { en: 'UI/UX Design Diploma', ar: 'دبلومة تصميم UI/UX' },
    org: { en: 'Route IT Training Center', ar: 'Route IT Training Center' },
    body: {
      en: 'Hands-on diploma taking two mobile products — a food delivery app (WAJBA) and a digital wallet (Walleva) — from discovery and flows to clickable prototypes.',
      ar: 'دبلومة عملية نفّذت خلالها منتجين كاملين — تطبيق توصيل الطعام (WAJBA) ومحفظة رقمية (Walleva) — من البحث والمسارات حتى البروتوتايب القابل للتجربة.',
    },
    tags: {
      en: ['User flows', 'Wireframes', 'High-fidelity screens', 'Prototyping'],
      ar: ['مسارات المستخدم', 'الوايرفريم', 'واجهات نهائية', 'البروتوتايب'],
    },
    hasCert: true,
  },
];

export const SKILLS: SkillGroup[] = [
  {
    id: 'research',
    title: { en: 'Research & Product Strategy', ar: 'البحث واستراتيجية المنتج' },
    lead: {
      en: 'So the design starts from a real problem, not a guess.',
      ar: 'عشان التصميم يبدأ من مشكلة حقيقية، مش من تخمين.',
    },
    items: {
      en: ['User interviews', 'Personas', 'Empathy maps', 'Problem statements', 'How might we', 'Design thinking'],
      ar: ['مقابلات المستخدمين', 'شخصيات المستخدمين', 'خرائط التعاطف', 'صياغة المشكلة', 'أسئلة «إزاي نقدر»', 'التفكير التصميمي'],
    },
  },
  {
    id: 'flows',
    title: { en: 'Flows, Wireframes & Prototypes', ar: 'المسارات والوايرفريم والبروتوتايب' },
    lead: {
      en: 'So every screen has an obvious next step, and ideas get tested before anyone builds them.',
      ar: 'عشان كل شاشة يكون ليها خطوة جاية واضحة، والأفكار تتختبر قبل ما حد يبنيها.',
    },
    items: {
      en: ['User flows', 'Information architecture', 'Wireframing', 'Clickable prototypes', 'Usability testing'],
      ar: ['مسارات المستخدم', 'هندسة المعلومات', 'الوايرفريم', 'بروتوتايب قابل للتجربة', 'اختبار قابلية الاستخدام'],
    },
  },
  {
    id: 'ui',
    title: { en: 'UI & Design Systems', ar: 'الواجهات وأنظمة التصميم' },
    lead: {
      en: 'So the interface stays consistent as the product grows.',
      ar: 'عشان الواجهة تفضل متناسقة مع نمو المنتج.',
    },
    items: {
      en: ['High-fidelity UI', 'Visual hierarchy', 'Design principles', 'Components & variants', 'Auto layout', 'Design systems', 'Motion design'],
      ar: ['واجهات نهائية', 'التسلسل البصري', 'مبادئ التصميم', 'المكونات والنسخ', 'التخطيط التلقائي', 'أنظمة التصميم', 'تصميم الحركة'],
    },
  },
];

export const TOOLS = [
  {
    name: 'Figma',
    url: 'https://www.figma.com/',
    note: { en: 'screens, components, prototypes', ar: 'شاشات ومكونات وبروتوتايب' },
  },
  {
    name: 'Miro',
    url: 'https://miro.com/',
    note: { en: 'flows, maps, workshops', ar: 'مسارات وخرائط وورش' },
  },
  {
    name: 'Canva',
    url: 'https://www.canva.com/',
    note: { en: 'quick layouts and graphics', ar: 'تنسيقات وجرافيك سريع' },
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'nti-exp',
    cat: { en: 'Scholarship', ar: 'منحة تدريبية' },
    status: { en: '2026 – Present', ar: '2026 – حتى الآن' },
    title: { en: 'UI/UX Design Trainee', ar: 'متدربة تصميم UI/UX' },
    org: {
      en: 'National Telecommunication Institute (NTI) · Creativa Zagazig',
      ar: 'المعهد القومي للاتصالات (NTI) · كريتيفا الزقازيق',
    },
    challenge: {
      en: 'Build a structured, research-first design workflow where every screen decision is backed by real user needs.',
      ar: 'بناء أسلوب عمل منظم يبدأ بالبحث ويكون فيه كل قرار في التصميم مبني على احتياج حقيقي للمستخدم.',
    },
    action: {
      en: 'Completed 90 hours of intensive technical training covering user research, information architecture, wireframing, interactive prototyping, and scalable UI in Figma.',
      ar: 'أنهيت 90 ساعة تدريب تقني مكثف شملت أبحاث المستخدم وهندسة المعلومات والوايرفريم والبروتوتايب التفاعلي وتصميم واجهات منظمة في Figma.',
    },
    result: {
      en: 'Delivered Mindly Toys — an educational e-commerce platform with a full design system. Currently completing the 30-hour freelancing and coaching track.',
      ar: 'نفّذت مشروع Mindly Toys كمنصة ألعاب تعليمية بنظام تصميم متكامل، وأكمّل حالياً مرحلة الفريلانس والتوجيه (30 ساعة).',
    },
  },
  {
    id: 'route-exp',
    cat: { en: 'Diploma', ar: 'دبلومة عملية' },
    status: { en: 'Oct 2025 – Jan 2026', ar: 'أكتوبر 2025 – يناير 2026' },
    title: { en: 'UI/UX Design Trainee', ar: 'متدربة تصميم UI/UX' },
    org: { en: 'Route IT Training Center', ar: 'Route IT Training Center' },
    challenge: {
      en: 'Master the complete product design lifecycle — from early problem framing and user flows to polished handoff-ready interfaces.',
      ar: 'إتقان دورة تصميم المنتج كاملةً — من فهم المشكلة ورسم المسارات حتى تسليم واجهات نهائية جاهزة للتنفيذ.',
    },
    action: {
      en: 'Designed two full mobile experiences end to end in Figma: user flows, wireframes, high-fidelity screens, and clickable prototypes for usability review.',
      ar: 'صممت تجربتين كاملتين لتطبيقات الموبايل في Figma: مسارات المستخدم، الوايرفريم، الشاشات النهائية، وبروتوتايب قابل للتجربة والاختبار.',
    },
    result: {
      en: 'Graduated with two published case studies on Behance: WAJBA (food delivery) and Walleva (digital wallet).',
      ar: 'تخرّجت بدراستي حالة منشورتين على Behance: تطبيق WAJBA لتوصيل الطعام ومحفظة Walleva الرقمية.',
    },
  },
  {
    id: 'walleva-exp',
    cat: { en: 'Collaboration', ar: 'مشروع مشترك' },
    status: { en: 'Published case study', ar: 'دراسة حالة منشورة' },
    title: { en: 'Walleva — Digital Wallet', ar: 'Walleva — محفظة رقمية' },
    org: { en: 'Co-designed with Omnia Yosri', ar: 'بالتعاون مع أمنية يسري' },
    challenge: {
      en: 'Simplify everyday financial actions — tracking balances, managing cards, and sending transfers — so users act quickly with zero confusion.',
      ar: 'تبسيط المعاملات المالية اليومية — متابعة الرصيد وإدارة الكروت والتحويلات — بخطوات واضحة تمنح المستخدم ثقة وسهولة.',
    },
    action: {
      en: 'Collaborated closely with Omnia Yosri on structure, core user flows, interface components, and final visual polish in Figma.',
      ar: 'شاركت أمنية يسري في تصميم الهيكلة والمسارات الأساسية ومكونات الواجهة والصياغة البصرية النهائية على Figma.',
    },
    result: {
      en: 'Shipped as a co-credited case study published on Behance.',
      ar: 'نُشر المشروع كدراسة حالة مشتركة باسمنا على Behance.',
    },
    link: 'https://www.behance.net/gallery/255627745/Walleva-_-Digital-Wallet',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'svc1',
    num: '01',
    title: { en: 'UI design for apps and websites', ar: 'تصميم واجهات للتطبيقات والمواقع' },
    offer: {
      en: 'High-fidelity screens, components and variants, and a simple design system in Figma.',
      ar: 'شاشات نهائية، مكونات ونسخ، ونظام تصميم بسيط في Figma.',
    },
    problem: {
      en: 'Screens designed one at a time stop matching each other after the third one.',
      ar: 'الشاشات اللي بتتصمم واحدة واحدة بتبطّل تتشابه بعد التالتة.',
    },
    result: {
      en: 'An interface a developer can build without guessing.',
      ar: 'واجهة المطوّر يقدر يبنيها من غير تخمين.',
    },
  },
  {
    id: 'svc2',
    num: '02',
    title: { en: 'UX research and flows', ar: 'أبحاث المستخدم والمسارات' },
    offer: {
      en: 'User interviews, personas, empathy maps, problem statements, user flows and wireframes.',
      ar: 'مقابلات مستخدمين، شخصيات، خرائط تعاطف، صياغة المشكلة، مسارات المستخدم، ووايرفريم.',
    },
    problem: {
      en: 'Designing on assumptions means rebuilding later, at the worst time.',
      ar: 'التصميم على الافتراضات معناه إعادة بناء بعدين، في أسوأ وقت.',
    },
    result: {
      en: 'A documented flow and wireframes you can validate before any visual work.',
      ar: 'مسار موثّق ووايرفريم تقدر تتأكد منهم قبل أي شغل بصري.',
    },
  },
  {
    id: 'svc3',
    num: '03',
    title: { en: 'Prototyping and usability testing', ar: 'البروتوتايب واختبار قابلية الاستخدام' },
    offer: {
      en: 'A clickable Figma prototype, then a test session with real users and a written list of what failed.',
      ar: 'بروتوتايب قابل للتجربة في Figma، وبعده جلسة اختبار مع مستخدمين حقيقيين وقائمة مكتوبة باللي فشل.',
    },
    problem: {
      en: 'Problems found after launch are the most expensive ones to fix.',
      ar: 'المشاكل اللي بتتكتشف بعد الإطلاق هي أغلى حاجة تتصلّح.',
    },
    result: {
      en: 'The issues found and fixed while it is still a prototype.',
      ar: 'المشاكل تتصلّح وهي لسه بروتوتايب.',
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: { en: 'Understand', ar: 'أفهم' },
    desc: { en: 'Discover the problem and user needs.', ar: 'أكتشف المشكلة واحتياجات المستخدم.' },
    detail: {
      en: 'Break the product goal into concrete questions so we solve what actually blocks people.',
      ar: 'أفكّك هدف المنتج لأسئلة واضحة عشان نحل اللي فعلاً بيعطّل المستخدم.',
    },
  },
  {
    num: '02',
    title: { en: 'Research', ar: 'أبحث' },
    desc: { en: 'Gather insights and understand user behavior.', ar: 'أجمع الرؤى وأفهم سلوك المستخدم.' },
    detail: {
      en: 'Interviews, empathy maps, and competitive scans grounded in real user behavior rather than guesses.',
      ar: 'مقابلات وخرائط تعاطف ومراجعة للمنافسين بناءً على سلوك الناس الحقيقي مش افتراضات.',
    },
  },
  {
    num: '03',
    title: { en: 'Define', ar: 'أحدّد' },
    desc: { en: 'Identify the core problem and opportunities.', ar: 'أحدد المشكلة الأساسية والفرص.' },
    detail: {
      en: 'Sharp problem statements, personas, and «How Might We» prompts that align every screen that follows.',
      ar: 'صياغة واضحة للمشكلة وشخصيات المستخدمين عشان كل شاشة بعدها تكون في مكانها.',
    },
  },
  {
    num: '04',
    title: { en: 'Ideate', ar: 'أفكّر' },
    desc: { en: 'Explore possible solutions.', ar: 'أستكشف الحلول الممكنة.' },
    detail: {
      en: 'User flows and information architecture mapped early so every path stays simple and predictable.',
      ar: 'مسارات المستخدم وهندسة المعلومات بتتخطط بدري عشان كل خطوة تبقى بسيطة ومفهومة.',
    },
  },
  {
    num: '05',
    title: { en: 'Design', ar: 'أصمم' },
    desc: { en: 'Create wireframes and high-fidelity interfaces.', ar: 'أعمل الوايرفريم والواجهات النهائية.' },
    detail: {
      en: 'From rough wireframes to clean Figma components, variants, auto layout, and motion rhythm.',
      ar: 'من الوايرفريم السريع لمكونات Figma منظمة وتخطيط تلقائي وحركة مدروسة.',
    },
  },
  {
    num: '06',
    title: { en: 'Test', ar: 'أختبر' },
    desc: { en: 'Evaluate usability and improve.', ar: 'أقيّم سهولة الاستخدام وأحسّن التجربة.' },
    detail: {
      en: 'Clickable prototypes reviewed with real users so friction is caught and fixed before engineering starts.',
      ar: 'بروتوتايب قابل للتجربة مع مستخدمين حقيقيين لتصليح أي عائق قبل البرمجة.',
    },
  },
];

export const MARQUEE_WORDS: Record<Lang, string[]> = {
  en: ['UI design', 'UX research', 'Wireframes', 'Design systems', 'Prototyping', 'Usability testing', 'Motion design'],
  ar: ['تصميم الواجهات', 'أبحاث UX', 'الوايرفريم', 'أنظمة التصميم', 'البروتوتايب', 'اختبار الاستخدام', 'تصميم الحركة'],
};

export const UI_COPY = {
  brand: { en: 'Ganna Gehad', ar: 'جنة جهاد' },
  nav: {
    home: { en: 'Home', ar: 'الرئيسية' },
    about: { en: 'About', ar: 'عني' },
    education: { en: 'Education', ar: 'التعليم' },
    certificates: { en: 'Certificates', ar: 'الشهادات' },
    skills: { en: 'Skills', ar: 'المهارات' },
    experience: { en: 'Experience', ar: 'الخبرة' },
    projects: { en: 'Projects', ar: 'المشاريع' },
    services: { en: 'Services', ar: 'الخدمات' },
    achievements: { en: 'Achievements', ar: 'الإنجازات' },
    testimonials: { en: 'Testimonials', ar: 'التوصيات' },
    contact: { en: 'Contact', ar: 'تواصل' },
  },
  loader: { en: 'Loading portfolio', ar: 'بيتم تحميل البورتفوليو' },
  hero: {
    helloPrefix: { en: 'Hello, I’m', ar: 'أهلاً، أنا' },
    name: { en: 'Ganna', ar: 'جنة' },
    roles: {
      en: ['UI/UX Designer', 'Computer Engineer'],
      ar: ['مصممة UI/UX', 'مهندسة حاسبات'],
    },
    bio: {
      en: 'I design interfaces end to end: research and flows first, then the screens, the components and the design system a developer builds from. If you have a rough idea, I turn it into something people can use and a developer can build. Every project comes with a written case study, so you see the decisions, not just the pictures.',
      ar: 'أصمّم الواجهة من أولها لآخرها: بحث ومسارات مستخدم الأول، وبعدها الشاشات والمكونات ونظام تصميم المطوّر يقدر يبني عليه. لو عندك فكرة مبدئية، بحوّلها لحاجة الناس تقدر تستخدمها والمطوّر يقدر يبنيها. وكل مشروع معاه دراسة حالة مكتوبة، تشوف فيها القرارات مش الصور بس.',
    },
    ctaPrimary: { en: 'View my work', ar: 'شوفي شغلي' },
    ctaSecondary: { en: 'Download CV', ar: 'حمّلي الـ CV' },
    badge: { en: 'Open to Internships', ar: 'متاحة للتدريب' },
    note: {
      en: 'UI/UX Design Scholarship at NTI – Creativa Zagazig.',
      ar: 'منحة تصميم UI/UX في NTI – كريتيفا الزقازيق.',
    },
  },
  about: {
    kicker: { en: '01 · About', ar: '01 · عني' },
    hPrefix: { en: 'A Little', ar: 'حاجة صغيرة' },
    hAccent: { en: 'About Me', ar: 'عني' },
    hook: {
      en: 'I help small product teams turn a rough idea into a clear, usable interface, through user research, wireframes and high-fidelity UI.',
      ar: 'بساعد فرق المنتجات الصغيرة تحوّل فكرة مبدئية لواجهة واضحة وسهلة الاستخدام، من خلال أبحاث المستخدم والوايرفريم والتصميم النهائي.',
    },
    p1Start: {
      en: 'I study Computer Engineering, which is where I learned to take a system apart before deciding how it should work. UI/UX came from the other side:',
      ar: 'بدرس هندسة الحاسبات، ومن هناك اتعلّمت أفكّك أي نظام قبل ما أقرر يشتغل إزاي. تصميم تجربة المستخدم جالي من الاتجاه التاني:',
    },
    p1Mark: {
      en: 'watching people get stuck',
      ar: 'أتفرّج على ناس بتتوه',
    },
    p1End: {
      en: 'in screens that looked fine on paper, and wanting to fix that.',
      ar: 'في شاشات شكلها كان حلو على الورق، وأحب أصلّح ده.',
    },
    p2: {
      en: 'I took the UI/UX Design Diploma at Route IT Training Center, then joined the NTI UI/UX Design Scholarship at Creativa Zagazig, and I am in the freelance phase of that programme now.',
      ar: 'خدت دبلومة تصميم UI/UX في Route IT Training Center، وبعدها انضميت لمنحة NTI لتصميم تجربة المستخدم في كريتيفا الزقازيق، وحالياً في مرحلة الفريلانس من البرنامج.',
    },
    factsTitle: { en: 'Quick facts', ar: 'نظرة سريعة' },
    facts: [
      { k: { en: 'Based in', ar: 'المكان' }, v: { en: 'Zagazig, Egypt', ar: 'الزقازيق، مصر' } },
      { k: { en: 'Focus', ar: 'التركيز' }, v: { en: 'UI/UX design, research to UI', ar: 'تصميم UI/UX من البحث للواجهة' } },
      { k: { en: 'Studying', ar: 'الدراسة' }, v: { en: 'Computer Engineering, 2022 – 2027', ar: 'هندسة الحاسبات، 2022 – 2027' } },
      { k: { en: 'Diploma', ar: 'الدبلومة' }, v: { en: 'Route IT Training Center, 2026', ar: 'Route IT Training Center · 2026' } },
      { k: { en: 'Scholarship', ar: 'المنحة' }, v: { en: 'NTI, 90 of 120 hours', ar: 'NTI · 90 من 120 ساعة' } },
      { k: { en: 'Tools', ar: 'الأدوات' }, v: { en: 'Figma, Miro, Canva', ar: 'Figma, Miro, Canva' } },
      { k: { en: 'Status', ar: 'الحالة' }, v: { en: 'Open to internships', ar: 'متاحة للتدريب' } },
    ],
  },
  edu: {
    kicker: { en: '02 · Education', ar: '02 · التعليم' },
    hPrefix: { en: 'Education &', ar: 'التعليم' },
    hAccent: { en: 'Training', ar: 'والشهادات' },
    certKicker: { en: '03 · Certificates', ar: '03 · الشهادات' },
    certPrefix: { en: 'Certificates &', ar: 'الشهادات' },
    certAccent: { en: 'Programmes', ar: 'والبرامج' },
    certDate: { en: '10 January 2026', ar: '١٠ يناير ٢٠٢٦' },
    certView: { en: 'View certificate', ar: 'اعرض الشهادة كاملة' },
    certClose: { en: 'Close', ar: 'إغلاق' },
    certNote: {
      en: 'Issued 10 January 2026 by Route IT Training Center, signed Ahmed Bahnasy.',
      ar: 'صادرة في 10 يناير 2026 من Route IT Training Center، وموقعة من أحمد بهنسي.',
    },
    inProgress: { en: 'In progress', ar: 'قيد التنفيذ' },
  },
  skills: {
    kicker: { en: '04 · Skills', ar: '04 · المهارات' },
    hPrefix: { en: 'What I', ar: 'اللي' },
    hAccent: { en: 'Actually Do', ar: 'بعمله فعلاً' },
    toolsTitle: { en: 'Tools', ar: 'الأدوات' },
    toolsHint: { en: 'Each one opens its own site', ar: 'كل واحدة بتفتح موقعها' },
  },
  exp: {
    kicker: { en: '05 · Experience', ar: '05 · الخبرة' },
    hPrefix: { en: 'Training &', ar: 'التدريب' },
    hAccent: { en: 'Experience', ar: 'والخبرة' },
    challenge: { en: 'Focus', ar: 'الهدف' },
    action: { en: 'What I Did', ar: 'اللي عملته' },
    result: { en: 'Outcome', ar: 'النتيجة' },
  },
  proj: {
    kicker: { en: '06 · Projects', ar: '06 · المشاريع' },
    hPrefix: { en: 'Selected', ar: 'أعمال' },
    hAccent: { en: 'Works', ar: 'مختارة' },
    goal: { en: 'Goal', ar: 'الهدف' },
    scope: { en: 'Scope', ar: 'النطاق' },
    viewCase: { en: 'View case study', ar: 'شوفي دراسة الحالة' },
    preview: { en: 'Preview', ar: 'معاينة' },
  },
  svc: {
    kicker: { en: '07 · Services', ar: '07 · الخدمات' },
    hPrefix: { en: 'What I Can', ar: 'أقدر' },
    hAccent: { en: 'Do For You', ar: 'أعمل لك إيه' },
    problem: { en: 'The problem', ar: 'المشكلة' },
    result: { en: 'The result', ar: 'النتيجة' },
    procPrefix: { en: 'How I Think', ar: 'إزاي بفكر' },
    procAccent: { en: 'Through Design', ar: 'في التصميم' },
  },
  ach: {
    kicker: { en: '08 · Achievements', ar: '08 · الإنجازات' },
    hPrefix: { en: 'Achievements &', ar: 'إنجازات' },
    hAccent: { en: 'Recognition', ar: 'وتكريم' },
    line: {
      en: 'Nothing listed here yet. This slot is ready when there is something real to put in it.',
      ar: 'لسه مفيش حاجة هنا. المكان جاهز أول ما يبقى في حاجة حقيقية تتحط فيه.',
    },
  },
  tst: {
    kicker: { en: '09 · Testimonials', ar: '09 · التوصيات' },
    hPrefix: { en: 'What People', ar: 'الناس' },
    hAccent: { en: 'Say', ar: 'بتقول إيه' },
    line: {
      en: 'No testimonials yet. This slot is ready when there are real words to quote.',
      ar: 'لسه مفيش توصيات. المكان جاهز أول ما يبقى في كلام حقيقي يتنقل.',
    },
  },
  contact: {
    kicker: { en: '10 · Contact', ar: '10 · تواصل' },
    hPrefix: { en: 'Have a project in mind?', ar: 'عندك فكرة؟' },
    hAccent: { en: 'Let’s create something meaningful.', ar: 'خلّينا نعمل حاجة لها معنى.' },
    location: { en: 'Location', ar: 'المكان' },
    locVal: { en: 'Zagazig, Egypt', ar: 'الزقازيق، مصر' },
    formTitle: { en: 'Send me a message', ar: 'ابعتيلي رسالة' },
    formNote: {
      en: 'It goes straight to my inbox, no account needed.',
      ar: 'الرسالة بتروح على إيميلي على طول، من غير ما تعمل حساب.',
    },
    name: { en: 'Your name', ar: 'اسمك' },
    email: { en: 'Your email', ar: 'إيميلك' },
    msg: { en: 'Your message', ar: 'رسالتك' },
    send: { en: 'Send message', ar: 'ابعت الرسالة' },
    sending: { en: 'Sending...', ar: 'بيتبعت...' },
    ok: { en: 'Message received. Thank you!', ar: 'وصلت الرسالة، شكرًا ليك.' },
    err: { en: 'Could not send from here.', ar: 'مقدرتش تتبعت من هنا.' },
    errLink: { en: 'Send via email instead', ar: 'ابعتها من الإيميل بدل كده' },
    req: { en: 'Please fill in your name, email, and message.', ar: 'اكتب اسمك وإيميلك ورسالتك الأول.' },
    badEmail: { en: 'That email address looks invalid.', ar: 'الإيميل شكله مش مظبوط، راجعه تاني.' },
  },
  footer: {
    reach: { en: 'Reach me', ar: 'تواصل معايا' },
    explore: { en: 'Explore', ar: 'الصفحة' },
    aboutTitle: { en: 'About', ar: 'نبذة' },
    aboutLine: {
      en: 'Ganna Gehad, UI/UX Designer and Computer Engineer, based in Egypt. Designing interfaces that start from how people actually behave.',
      ar: 'جنة جهاد، مصممة UI/UX ومهندسة حاسبات، مقيمة في مصر. بصمم واجهات بتبدأ من طريقة تعامل الناس فعلاً.',
    },
    copy: { en: 'Ganna Gehad © 2026', ar: 'جنة جهاد © 2026' },
    made: { en: 'Design that starts from understanding people.', ar: 'تصميم يبدأ من فهم الناس.' },
    top: { en: 'Back to top', ar: 'لأعلى' },
  },
  motion: {
    toggle: { en: 'Motion', ar: 'الحركة' },
    title: { en: 'Motion Style', ar: 'أسلوب الحركة' },
    replay: { en: 'Replay intro', ar: 'إعادة الافتتاحية' },
    presets: {
      editorial: { label: { en: 'Editorial', ar: 'هادئ' }, hint: { en: 'Calm silk deceleration', ar: 'انسيابي وناعم' } },
      spring: { label: { en: 'Spring', ar: 'مرن' }, hint: { en: 'Tactile organic bounce', ar: 'حيوي بلمسة ارتداد' } },
      kinetic: { label: { en: 'Kinetic', ar: 'ديناميكي' }, hint: { en: 'Bold depth & parallax', ar: 'حركة أقوى وعمق واضح' } },
    },
  },
  floatingCta: { en: "Let's Talk", ar: 'خلّينا نتكلم' },
};
