import { buildSharedContactBase, type CvDocument, type CvProjectEntry, type CvRoleId } from "@/data/cvs";
import { projects, type Project } from "@/data/projects";
import type { Locale } from "@/lib/preferences";

export type TargetRole = "frontend" | "backend" | "fullstack" | "ai-realtime";

export type StackOptionId =
  | "react-nextjs"
  | "typescript"
  | "tailwind"
  | "nodejs-express"
  | "websockets"
  | "databases"
  | "php-laravel"
  | "python-api"
  | "ai-vision"
  | "docker"
  | "vue-angular"
  | "go-rust-java"
  | "mobile"
  | "cloud-k8s";

export type ProjectComplexity =
  | "storefront"
  | "crud-saas"
  | "realtime"
  | "ai-multiservice"
  | "enterprise-scale";

export type TeamEnvironment =
  | "startup"
  | "product-team"
  | "agency"
  | "enterprise";

export type WorkMode = "remote" | "hybrid-egypt" | "onsite-abroad";
export type SeniorityLevel = "junior" | "mid" | "senior";
export type StartTimeline = "immediate" | "1-3-months" | "2027-grad";

export interface CompatibilityAnswers {
  role: TargetRole;
  stack: StackOptionId[];
  complexity: ProjectComplexity;
  environment: TeamEnvironment;
  workMode: WorkMode;
  level: SeniorityLevel;
  timeline: StartTimeline;
  companyName: string;
}

export const DEFAULT_COMPATIBILITY_ANSWERS: CompatibilityAnswers = {
  role: "fullstack",
  stack: ["react-nextjs", "typescript", "nodejs-express", "databases"],
  complexity: "realtime",
  environment: "product-team",
  workMode: "remote",
  level: "junior",
  timeline: "immediate",
  companyName: "",
};

export interface OptionMeta<T extends string> {
  id: T;
  label: Record<Locale, string>;
  description: Record<Locale, string>;
}

export interface StackOptionMeta extends OptionMeta<StackOptionId> {
  isCore: boolean;
  category: "frontend" | "backend" | "realtimeAi" | "stretch";
}

export const ROLE_OPTIONS: readonly OptionMeta<TargetRole>[] = [
  {
    id: "frontend",
    label: { en: "Frontend Engineer", ar: "مهندس واجهات أمامية" },
    description: {
      en: "React, Next.js, TypeScript, UI systems, RTL/accessibility, and WebGL.",
      ar: "React وNext.js وTypeScript وأنظمة الواجهات والوصولية ودعم RTL.",
    },
  },
  {
    id: "backend",
    label: { en: "Backend Engineer", ar: "مهندس أنظمة خلفية" },
    description: {
      en: "Node.js, Express, PHP/Laravel, Python APIs, auth/RBAC, and databases.",
      ar: "Node.js وExpress وPHP/Laravel وPython وأنظمة المصادقة وقواعد البيانات.",
    },
  },
  {
    id: "fullstack",
    label: { en: "Full-Stack Developer", ar: "مطوّر ويب متكامل" },
    description: {
      en: "End-to-end delivery from responsive React/Next.js UI to APIs and data models.",
      ar: "تسليم متكامل من واجهات React/Next.js حتى الخوادم وقواعد البيانات.",
    },
  },
  {
    id: "ai-realtime",
    label: { en: "Real-Time & AI Systems", ar: "الأنظمة الفورية والذكاء الاصطناعي" },
    description: {
      en: "WebSockets (Socket.io), LLM/Gemini tooling, Python vision, and multi-service builds.",
      ar: "اتصالات Socket.io الفورية وأدوات Gemini وخدمات الرؤية بـ Python.",
    },
  },
];

export const STACK_OPTIONS: readonly StackOptionMeta[] = [
  {
    id: "react-nextjs",
    isCore: true,
    category: "frontend",
    label: { en: "React / Next.js", ar: "React / Next.js" },
    description: {
      en: "Modern SPA & App Router UIs",
      ar: "واجهات تفاعلية وتطبيقات حديثة",
    },
  },
  {
    id: "typescript",
    isCore: true,
    category: "frontend",
    label: { en: "TypeScript / ES6+", ar: "TypeScript / ES6+" },
    description: {
      en: "Typed components & shared contracts",
      ar: "شيفرة موثّقة الأنواع وعقود بيانات واضحة",
    },
  },
  {
    id: "tailwind",
    isCore: true,
    category: "frontend",
    label: { en: "Tailwind CSS / UI Kits", ar: "Tailwind CSS / UI Kits" },
    description: {
      en: "Tailwind v4, Material UI, Bootstrap",
      ar: "Tailwind v4 وMaterial UI وBootstrap",
    },
  },
  {
    id: "nodejs-express",
    isCore: true,
    category: "backend",
    label: { en: "Node.js / Express", ar: "Node.js / Express S" },
    description: {
      en: "REST APIs, JWT, Joi, rate limiting",
      ar: "واجهات REST والمصادقة والتحقق",
    },
  },
  {
    id: "websockets",
    isCore: true,
    category: "realtimeAi",
    label: { en: "Socket.io / WebSockets", ar: "Socket.io / WebSockets" },
    description: {
      en: "Live rooms, presence, game clocks",
      ar: "غرف فورية ومؤشرات حضور وساعات لعب",
    },
  },
  {
    id: "databases",
    isCore: true,
    category: "backend",
    label: { en: "MongoDB / PostgreSQL / SQL", ar: "MongoDB / PostgreSQL / SQL" },
    description: {
      en: "Mongoose, Prisma, Eloquent, SQLAlchemy",
      ar: "نماذج البيانات وأدوات ORM المتنوعة",
    },
  },
  {
    id: "php-laravel",
    isCore: true,
    category: "backend",
    label: { en: "PHP / Laravel", ar: "PHP / Laravel" },
    description: {
      en: "MVC CRUD, Blade, migrations (ITI trained)",
      ar: "تطبيقات MVC وقواعد علائقية (تدريب ITI)",
    },
  },
  {
    id: "python-api",
    isCore: true,
    category: "backend",
    label: { en: "Python (FastAPI / Flask)", ar: "Python (FastAPI / Flask)" },
    description: {
      en: "AI services, Blueprints, SQLite/ORM",
      ar: "خدمات استدلال وتطبيقات ويب سريعة",
    },
  },
  {
    id: "ai-vision",
    isCore: true,
    category: "realtimeAi",
    label: { en: "AI / Gemini / OpenCV", ar: "الذكاء الاصطناعي / Gemini / OpenCV" },
    description: {
      en: "LLM schema gen, Stockfish, MediaPipe",
      ar: "توليد البنى بـ Gemini والرؤية الحاسوبية",
    },
  },
  {
    id: "docker",
    isCore: true,
    category: "backend",
    label: { en: "Docker & Git Workflows", ar: "Docker وبيئات Git" },
    description: {
      en: "Containerized services & Vercel CI",
      ar: "حاويات متعددة الخدمات والنشر السحابي",
    },
  },
  {
    id: "vue-angular",
    isCore: false,
    category: "stretch",
    label: { en: "Vue / Angular", ar: "Vue / Angular" },
    description: {
      en: "Non-React frontend framework",
      ar: "إطار واجهات خارج منظومة React",
    },
  },
  {
    id: "go-rust-java",
    isCore: false,
    category: "stretch",
    label: { en: "Go / Rust / Spring Java", ar: "Go / Rust / Spring Java" },
    description: {
      en: "Systems or JVM backend runtime",
      ar: "خوادم بلغات أنظمة أو بيئة JVM",
    },
  },
  {
    id: "mobile",
    isCore: false,
    category: "stretch",
    label: { en: "React Native / Flutter", ar: "React Native / Flutter" },
    description: {
      en: "Dedicated native mobile apps",
      ar: "تطبيقات جوال مخصّصة",
    },
  },
  {
    id: "cloud-k8s",
    isCore: false,
    category: "stretch",
    label: { en: "Kubernetes / Terraform", ar: "Kubernetes / Terraform" },
    description: {
      en: "Large-scale cloud orchestration",
      ar: "إدارة عناقيد سحابية واسعة النطاق",
    },
  },
];

export const COMPLEXITY_OPTIONS: readonly OptionMeta<ProjectComplexity>[] = [
  {
    id: "storefront",
    label: { en: "Marketing Site or Storefront", ar: "موقع تعريفي أو متجر واجهة" },
    description: {
      en: "Responsive UI, localization, clean SEO, and API integration.",
      ar: "واجهات متجاوبة وتوطين وتكامل سلس مع واجهات البرمجة.",
    },
  },
  {
    id: "crud-saas",
    label: { en: "Authenticated SaaS / Admin CRUD", ar: "منصة SaaS ولوحات تحكم بصلاحيات" },
    description: {
      en: "JWT/OAuth, RBAC roles, validation, uploads, and relational/NoSQL data.",
      ar: "مصادقة JWT وOAuth وصلاحيات RBAC ورفع ملفات وقواعد بيانات.",
    },
  },
  {
    id: "realtime",
    label: { en: "Real-Time Collaborative App", ar: "تطبيق تفاعلي فوري" },
    description: {
      en: "Bi-directional WebSockets, live state sync, presence, and rooms.",
      ar: "اتصالات WebSocket ثنائية الاتجاه ومزامنة لحظية للحالة.",
    },
  },
  {
    id: "ai-multiservice",
    label: { en: "AI-Enhanced / Multi-Service Product", ar: "منتج معزّز بالذكاء الاصطناعي ومتعدد الخدمات" },
    description: {
      en: "LLM workflows, inference microservices, Docker, and rich browser tooling.",
      ar: "تدفقات LLM وخدمات Python داخل Docker وأدوات متصفح متقدمة.",
    },
  },
  {
    id: "enterprise-scale",
    label: { en: "High-Scale Distributed Platform", ar: "منصة موزّعة عالية الكثافة" },
    description: {
      en: "Multi-region Kubernetes, event buses, and heavy SRE infrastructure.",
      ar: "بنية سحابية موزّعة وإدارة عناقيد Kubernetes واسعة.",
    },
  },
];

export const ENVIRONMENT_OPTIONS: readonly OptionMeta<TeamEnvironment>[] = [
  {
    id: "startup",
    label: { en: "Early-Stage Startup", ar: "شركة ناشئة سريعة الحركة" },
    description: {
      en: "High ownership, rapid prototyping, wearing both frontend and backend hats.",
      ar: "ملكية عالية للمنتج، بناء نماذج سريعة، ومرونة بين الواجهة والخادم.",
    },
  },
  {
    id: "product-team",
    label: { en: "Agile Product Engineering Team", ar: "فريق منتج رشيق (Agile)" },
    description: {
      en: "Cross-functional sprints, code reviews, clear tickets, and steady releases.",
      ar: "دورات تطوير منتظمة، مراجعات شيفرة، وتعاون بين الواجهة والخلفية.",
    },
  },
  {
    id: "agency",
    label: { en: "Digital Agency / Client Studio", ar: "وكالة رقمية أو استوديو منتجات" },
    description: {
      en: "Diverse client builds, localized storefronts, tight visual craft, fast turnarounds.",
      ar: "تنوع مشاريع العملاء، متاجر موطّنة، ودقة بصرية مع تسليم سريع.",
    },
  },
  {
    id: "enterprise",
    label: { en: "Large Enterprise Organization", ar: "مؤسسة تقنية كبيرة" },
    description: {
      en: "Strict compliance processes, multi-team governance, and deep legacy systems.",
      ar: "عمليات حوكمة صارمة وتكامل مع أنظمة مؤسسية ضخمة.",
    },
  },
];

export const WORK_MODE_OPTIONS: readonly OptionMeta<WorkMode>[] = [
  {
    id: "remote",
    label: { en: "Global Remote (UTC+2 Friendly)", ar: "عمل عن بُعد عالمياً (متوافق مع UTC+2)" },
    description: {
      en: "Async + overlapping hours from Port Said, Egypt with zero relocation friction.",
      ar: "عمل مرن متزامن وغير متزامن من بورسعيد دون الحاجة للانتقال.",
    },
  },
  {
    id: "hybrid-egypt",
    label: { en: "Hybrid / On-site in Egypt", ar: "عمل هجين أو حضوري في مصر" },
    description: {
      en: "Port Said / Canal region or scheduled Cairo/Ismailia hybrid collaboration.",
      ar: "بورسعيد ومنطقة القناة أو تنسيق هجين في القاهرة والإسماعيلية.",
    },
  },
  {
    id: "onsite-abroad",
    label: { en: "Full-Time On-site Abroad", ar: "دوام كامل حضوري خارج مصر" },
    description: {
      en: "Requires immediate relocation outside Egypt.",
      ar: "يتطلب انتقالاً فورياً للإقامة خارج مصر.",
    },
  },
];

export const LEVEL_OPTIONS: readonly OptionMeta<SeniorityLevel>[] = [
  {
    id: "junior",
    label: { en: "Junior / Intern / New-Grad", ar: "مبتدئ / متدرب / حديث التخرج" },
    description: {
      en: "0–2 years production experience; strong CS + bootcamp + shipped portfolio.",
      ar: "0–2 سنوات خبرة؛ أساس أكاديمي + معسكرات ITI/NTI + مشاريع حية.",
    },
  },
  {
    id: "mid",
    label: { en: "Mid-Level Engineer", ar: "مطوّر متوسط الخبرة" },
    description: {
      en: "Independent feature ownership across frontend/backend modules.",
      ar: "استقلالية في تسليم الميزات المتكاملة عبر الواجهة والخادم.",
    },
  },
  {
    id: "senior",
    label: { en: "Senior / Staff / Tech Lead", ar: "مهندس أول / قائد تقني" },
    description: {
      en: "5+ years leading large distributed teams and multi-year production ops.",
      ar: "أكثر من 5 سنوات في قيادة الفرق والأنظمة الموزّعة.",
    },
  },
];

export const TIMELINE_OPTIONS: readonly OptionMeta<StartTimeline>[] = [
  {
    id: "immediate",
    label: { en: "Immediate / Part-Time Remote", ar: "فوري / دوام مرن عن بُعد" },
    description: {
      en: "Available now for part-time, contract, or flexible remote engineering.",
      ar: "متاح الآن للعمل الجزئي أو التعاقدي أو المرن عن بُعد.",
    },
  },
  {
    id: "1-3-months",
    label: { en: "Within 1–3 Months", ar: "خلال 1 إلى 3 أشهر" },
    description: {
      en: "Aligned with upcoming academic breaks or structured onboarding.",
      ar: "متوافق مع الجدول الدراسي وخطة الانضمام التدريجية.",
    },
  },
  {
    id: "2027-grad",
    label: { en: "Full-Time Post-Graduation (2027)", ar: "دوام كامل بعد التخرج (2027)" },
    description: {
      en: "Pipeline for full-time graduation conversion (B.Sc. CS 2027).",
      ar: "توظيف دائم متزامن مع التخرج من علوم الحاسب في 2027.",
    },
  },
];

export type AxisKey =
  | "frontend"
  | "backend"
  | "realtimeAi"
  | "teamDelivery"
  | "roleReadiness";

export interface CompatibilityAxis {
  key: AxisKey;
  label: string;
  shortLabel: string;
  score: number;
  rationale: string;
}

export interface MatchedProject {
  project: Project;
  score: number;
  reasons: string[];
}

export interface CompatibilityResult {
  overallScore: number;
  verdictBand: "strong" | "solid" | "stretch";
  verdictLabel: string;
  verdictHeadline: string;
  verdictSummary: string;
  axes: CompatibilityAxis[];
  strengths: string[];
  gaps: string[];
  matchedProjects: MatchedProject[];
  tailoredCvEn: CvDocument;
  tailoredCvAr: CvDocument;
}

function clampScore(value: number): number {
  return Math.max(20, Math.min(99, Math.round(value)));
}

function sanitizeCompanyName(raw: string): string {
  return raw.replace(/[\r\n\t]+/g, " ").trim().slice(0, 60);
}

function slugifyFilePart(raw: string): string {
  const ascii = raw
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 32);
  return ascii;
}

const PROJECT_TAGS: Record<
  string,
  {
    roles: TargetRole[];
    stacks: StackOptionId[];
    complexities: ProjectComplexity[];
    subtitle: Record<Locale, string>;
    bullets: Record<Locale, string[]>;
  }
> = {
  cychess: {
    roles: ["fullstack", "ai-realtime", "frontend", "backend"],
    stacks: ["react-nextjs", "tailwind", "nodejs-express", "websockets", "databases", "python-api", "ai-vision", "docker"],
    complexities: ["realtime", "ai-multiservice", "crud-saas"],
    subtitle: {
      en: "Real-Time Multiplayer Chess & Stockfish / Maia 2 AI Platform",
      ar: "منصة شطرنج جماعية فورية مع Stockfish 16 وMaia 2",
    },
    bullets: {
      en: [
        "Engineered live 1–60 min WebSocket game rooms, Swiss/Arena tournaments, and legal-move validation across React, Node.js, Socket.io, and MongoDB.",
        "Paired browser-side Stockfish 16 review with a Dockerized Python FastAPI/PyTorch inference service for Maia 2 neural player clones.",
      ],
      ar: [
        "تطوير غرف لعب فورية عبر WebSocket وبطولات Swiss وArena باستخدام React وNode.js وSocket.io وMongoDB.",
        "ربط تحليل Stockfish 16 في المتصفح بخدمة Python FastAPI/PyTorch داخل Docker لنُسخ اللاعبين العصبية Maia 2.",
      ],
    },
  },
  rkgn: {
    roles: ["fullstack", "ai-realtime", "backend", "frontend"],
    stacks: ["react-nextjs", "tailwind", "nodejs-express", "databases", "ai-vision", "docker", "php-laravel", "python-api"],
    complexities: ["ai-multiservice", "crud-saas"],
    subtitle: {
      en: "AI-Enhanced Multi-Framework Backend Architecture Generator",
      ar: "مولّد بنى برمجية متعددة الأطر بالذكاء الاصطناعي",
    },
    bullets: {
      en: [
        "Built an EJS template engine turning natural-language models via Google Gemini into downloadable Express, Django, Spring Boot, and Laravel codebases.",
        "Integrated Material UI, live Monaco Editor file inspection, Passport GitHub/Google OAuth, and JSZip bundling.",
      ],
      ar: [
        "بناء محرك قوالب EJS يحوّل النماذج عبر Google Gemini إلى مشاريع Express  وDjango وSpring Boot وLaravel.",
        "دمج Material UI ومحرر Monaco للمعاينة الفورية ومصادقة Passport OAuth والتصدير عبر JSZip.",
      ],
    },
  },
  chatly: {
    roles: ["fullstack", "ai-realtime", "backend", "frontend"],
    stacks: ["react-nextjs", "tailwind", "nodejs-express", "websockets", "databases"],
    complexities: ["realtime", "crud-saas"],
    subtitle: {
      en: "MERN Real-Time Messenger with Connection-Code Pairing & RBAC",
      ar: "تطبيق مراسلة فورية MERN مع الربط برموز الاتصال وصلاحيات RBAC",
    },
    bullets: {
      en: [
        "Built Socket.io rooms with unique user connection codes, live typing/presence indicators, and co-admin group moderation (kick, mute, role updates).",
      ],
      ar: [
        "بناء غرف Socket.io برموز اتصال خاصة ومؤشرات حضور فورية وإدارة مجموعات بصلاحيات المشرفين المساعدين.",
      ],
    },
  },
  "crud-nodejs-auth": {
    roles: ["backend", "fullstack"],
    stacks: ["nodejs-express", "databases", "typescript"],
    complexities: ["crud-saas", "enterprise-scale"],
    subtitle: {
      en: "Hardened Node.js & Express Security REST API",
      ar: "واجهة Express REST محصّنة بالمصادقة والصلاحيات",
    },
    bullets: {
      en: [
        "Implemented JWT auth lifecycles, role-restricted routes, bcrypt hashing, Joi schema validation, express-rate-limit, and Multer + ImageKit uploads.",
      ],
      ar: [
        "تطبيق مصادقة JWT وصلاحيات الأدوار وتشفير bcrypt والتحقق بـ Joi وتحديد المعدّل ورفع الملفات عبر ImageKit.",
      ],
    },
  },
  "template-pharmacy": {
    roles: ["fullstack", "frontend", "backend"],
    stacks: ["react-nextjs", "tailwind", "nodejs-express", "databases"],
    complexities: ["storefront", "crud-saas"],
    subtitle: {
      en: "Full-Stack RTL Arabic Healthcare Storefront (Alglaa Pharmacy)",
      ar: "منصة صيدلية عربية متكاملة بنظام RTL (صيدلية الجلاء)",
    },
    bullets: {
      en: [
        "Built a localized RTL Arabic storefront in React and Tailwind CSS with prescription image uploads processed via Multer, Sharp, and ImageKit.",
      ],
      ar: [
        "بناء متجر رعاية صحية عربي متكامل بـ React وTailwind مع رفع ومعالجة الروشتات عبر Multer وSharp وImageKit.",
      ],
    },
  },
  "face-to-screen-detector": {
    roles: ["ai-realtime", "backend"],
    stacks: ["python-api", "ai-vision"],
    complexities: ["ai-multiservice", "realtime"],
    subtitle: {
      en: "Hands-Free Computer Vision Dual-Monitor & Gesture Controller",
      ar: "أداة رؤية حاسوبية للتنقل بين الشاشات والإيماءات بدون لمس",
    },
    bullets: {
      en: [
        "Tracked head yaw across monitors using MediaPipe FaceMesh and OpenCV, paired with MediaPipe Hands gesture detection for automated clicks.",
      ],
      ar: [
        "تتبّع التفاف الرأس عبر MediaPipe FaceMesh وOpenCV مع التعرّف على إيماءات اليد لتنفيذ النقرات تلقائياً.",
      ],
    },
  },
  "crud-php-laravel": {
    roles: ["backend", "fullstack"],
    stacks: ["php-laravel", "databases", "tailwind"],
    complexities: ["crud-saas"],
    subtitle: {
      en: "Laravel 12 MVC Multi-Resource CRUD Platform",
      ar: "تطبيق Laravel 12 متكامل بهندسة MVC وعلاقات Eloquent",
    },
    bullets: {
      en: [
        "Built resourceful controllers, Eloquent relationships across Users, Posts, Categories, and Flights, database migrations, and PHP 8.2 validation.",
      ],
      ar: [
        "تطوير وحدات تحكم قياسية وعلاقات Eloquent وترحيلات قاعدة البيانات مع التحقق الخادمي بـ PHP 8.2.",
      ],
    },
  },
  "movie-theater": {
    roles: ["frontend"],
    stacks: ["react-nextjs", "tailwind", "typescript"],
    complexities: ["storefront"],
    subtitle: {
      en: "TMDB Movie Discovery & Persistent Favorites Storefront",
      ar: "منصة استكشاف الأفلام عبر TMDB وحفظ المفضلات",
    },
    bullets: {
      en: [
        "Built a responsive React + Vite discovery experience integrating live TMDB search, React Router navigation, and persistent favorites state.",
      ],
      ar: [
        "بناء واجهة React وVite متجاوبة للبحث الفوري في TMDB مع التوجيه عبر React Router وحفظ المفضلات.",
      ],
    },
  },
  "book-store": {
    roles: ["backend", "fullstack"],
    stacks: ["python-api", "databases"],
    complexities: ["crud-saas", "storefront"],
    subtitle: {
      en: "Python Flask & SQLAlchemy Digital Bookstore",
      ar: "متجر كتب رقمي بـ Python Flask وSQLAlchemy",
    },
    bullets: {
      en: [
        "Implemented Flask Blueprints, SQLAlchemy relational models over SQLite, user authentication, category filtering, and shopping cart state.",
      ],
      ar: [
        "تنفيذ مسارات Flask Blueprints ونماذج SQLAlchemy العلائقية مع المصادقة وتصفية الفئات وسلة المشتريات.",
      ],
    },
  },
  "bean-scene": {
    roles: ["frontend"],
    stacks: ["tailwind"],
    complexities: ["storefront"],
    subtitle: {
      en: "Editorial Specialty Coffee Roastery Landing Experience",
      ar: "واجهة هبوط متجاوبة لمحمصة قهوة مختصة",
    },
    bullets: {
      en: [
        "Crafted a responsive storefront with semantic HTML5, custom CSS3 palette tokens, Bootstrap 5 grid layout, and interactive JS controls.",
      ],
      ar: [
        "تصميم صفحة هبوط متجاوبة بـ HTML5 الدلالي وCSS3 وBootstrap 5 مع تفاعلات JavaScript سلسة.",
      ],
    },
  },
};

const ROLE_WEIGHTS: Record<
  TargetRole,
  Record<AxisKey, number>
> = {
  frontend: {
    frontend: 0.36,
    backend: 0.14,
    realtimeAi: 0.16,
    teamDelivery: 0.17,
    roleReadiness: 0.17,
  },
  backend: {
    frontend: 0.12,
    backend: 0.38,
    realtimeAi: 0.18,
    teamDelivery: 0.16,
    roleReadiness: 0.16,
  },
  fullstack: {
    frontend: 0.25,
    backend: 0.27,
    realtimeAi: 0.18,
    teamDelivery: 0.15,
    roleReadiness: 0.15,
  },
  "ai-realtime": {
    frontend: 0.15,
    backend: 0.27,
    realtimeAi: 0.3,
    teamDelivery: 0.14,
    roleReadiness: 0.14,
  },
};

function scoreProjectForAnswers(
  project: Project,
  answers: CompatibilityAnswers,
  locale: Locale
): MatchedProject {
  const meta = PROJECT_TAGS[project.id];
  if (!meta) {
    return { project, score: 50, reasons: [] };
  }

  let score = 46;
  const reasons: string[] = [];

  if (meta.roles[0] === answers.role) {
    score += 22;
    reasons.push(
      locale === "ar"
        ? "تطابق مباشر مع الدور المطلوب"
        : "Direct match for target role"
    );
  } else if (meta.roles.includes(answers.role)) {
    score += 13;
  }

  const stackMatches = answers.stack.filter((s) => meta.stacks.includes(s));
  if (stackMatches.length > 0) {
    score += Math.min(24, stackMatches.length * 7);
    const labelList = stackMatches
      .slice(0, 3)
      .map((id) => STACK_OPTIONS.find((opt) => opt.id === id)?.label[locale] ?? id)
      .join(" · ");
    reasons.push(
      locale === "ar"
        ? `يغطي تقنيات مطلوبة: ${labelList}`
        : `Uses requested stack: ${labelList}`
    );
  }

  if (meta.complexities.includes(answers.complexity)) {
    score += 10;
    reasons.push(
      locale === "ar"
        ? "يطابق مستوى تعقيد المشروع"
        : "Matches target architecture complexity"
    );
  }

  if (project.tier === "flagship") {
    score += 5;
  }

  return {
    project,
    score: clampScore(score),
    reasons: reasons.slice(0, 2),
  };
}

function buildTailoredCv(
  answers: CompatibilityAnswers,
  matchedProjects: MatchedProject[],
  locale: Locale
): CvDocument {
  const company = sanitizeCompanyName(answers.companyName);
  const roleMap: Record<TargetRole, CvRoleId> = {
    frontend: "frontend",
    backend: "backend",
    fullstack: "fullstack",
    "ai-realtime": "fullstack",
  };
  const roleId = roleMap[answers.role];

  const roleTitleByTarget: Record<TargetRole, Record<Locale, string>> = {
    frontend: {
      en: "Frontend Web Developer (React · Next.js · TypeScript)",
      ar: "مطوّر واجهات أمامية (React · Next.js · TypeScript)",
    },
    backend: {
      en: "Backend Web Developer (Node.js · Express · PHP/Laravel · Python)",
      ar: "مطوّر أنظمة خلفية (Node.js · Express · PHP/Laravel · Python)",
    },
    fullstack: {
      en: "Full-Stack Web Developer (Next.js · React · Node.js · Databases)",
      ar: "مطوّر ويب متكامل (Next.js · React · Node.js · Databases)",
    },
    "ai-realtime": {
      en: "Real-Time & AI Full-Stack Developer (Socket.io · Node.js · Python)",
      ar: "مطوّر أنظمة فورية وذكاء اصطناعي (Socket.io · Node.js · Python)",
    },
  };

  const selectedStackNames = answers.stack
    .map((id) => STACK_OPTIONS.find((s) => s.id === id))
    .filter((s): s is StackOptionMeta => Boolean(s && s.isCore))
    .map((s) => s.label.en);

  const summary =
    locale === "ar"
      ? `${company ? `سيرة ذاتية مخصّصة لفريق ${company}. ` : ""}طالب علوم حاسب (التخرج المتوقع 2027) مع تدريب عملي مكثّف في معسكرات ITI (Node.js وPHP) وNTI (تصميم الويب). أبرز التقنيات المتقاطعة مع متطلباتكم: ${selectedStackNames.length > 0
        ? selectedStackNames.join("، ")
        : "React وNode.js وقواعد البيانات"
      }، مدعومة بمشاريع منشورة فعلياً على GitHub.`
      : `${company ? `Tailored for ${company}. ` : ""}Computer Science undergraduate (expected 2027) combining intensive ITI Node.js & PHP bootcamps with NTI Web Design training. Directly aligned with your stack focus (${selectedStackNames.length > 0
        ? selectedStackNames.join(", ")
        : "React, Node.js, Databases"
      }) and backed by live production builds on GitHub.`;

  const coreSkillsByTarget: Record<TargetRole, Array<{ label: string; items: string[] }>> = {
    frontend: [
      {
        label: locale === "ar" ? "الأولوية المطلوبة" : "Matched Priorities",
        items: selectedStackNames.length > 0 ? selectedStackNames : ["React 19", "Next.js", "TypeScript"],
      },
      {
        label: locale === "ar" ? "الواجهات والتجربة" : "Frontend & UI",
        items: ["React 19", "Next.js", "TypeScript", "Tailwind CSS v4", "Material UI", "RTL Arabic UI", "Three.js"],
      },
      {
        label: locale === "ar" ? "التكامل والخوادم" : "Integration & Backend",
        items: ["REST APIs", "Socket.io", "Node.js", "Express", "Git", "Vercel"],
      },
    ],
    backend: [
      {
        label: locale === "ar" ? "الأولوية المطلوبة" : "Matched Priorities",
        items: selectedStackNames.length > 0 ? selectedStackNames : ["Node.js", "Express", "MongoDB"],
      },
      {
        label: locale === "ar" ? "الخوادم وقواعد البيانات" : "Backend & Data",
        items: ["Node.js", "Express", "PHP 8.2 / Laravel 12", "Python (FastAPI / Flask)", "MongoDB", "PostgreSQL", "SQLite"],
      },
      {
        label: locale === "ar" ? "الأمان والبنية" : "Security & Infrastructure",
        items: ["JWT / Passport OAuth", "RBAC", "bcrypt", "Joi", "express-rate-limit", "Docker"],
      },
    ],
    fullstack: [
      {
        label: locale === "ar" ? "الأولوية المطلوبة" : "Matched Priorities",
        items: selectedStackNames.length > 0 ? selectedStackNames : ["React / Next.js", "Node.js", "MongoDB / SQL"],
      },
      {
        label: locale === "ar" ? "الواجهات الأمامية" : "Frontend",
        items: ["React 19", "Next.js", "TypeScript", "Tailwind CSS v4", "Material UI", "Vite"],
      },
      {
        label: locale === "ar" ? "الخوادم والبيانات" : "Backend & Data",
        items: ["Node.js", "Express", "Socket.io", "PHP / Laravel 12", "Python / FastAPI", "MongoDB", "PostgreSQL", "Docker"],
      },
    ],
    "ai-realtime": [
      {
        label: locale === "ar" ? "الأولوية المطلوبة" : "Matched Priorities",
        items: selectedStackNames.length > 0 ? selectedStackNames : ["Socket.io", "Node.js", "Python / AI"],
      },
      {
        label: locale === "ar" ? "الأنظمة الفورية والذكاء" : "Real-Time & AI",
        items: ["Socket.io", "Google Gemini API", "Stockfish 16", "FastAPI", "OpenCV", "MediaPipe"],
      },
      {
        label: locale === "ar" ? "الواجهات والخوادم" : "Full-Stack Core",
        items: ["React 19", "Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Docker"],
      },
    ],
  };

  const cvProjects: CvProjectEntry[] = matchedProjects.slice(0, 4).map(({ project }) => {
    const meta = PROJECT_TAGS[project.id];
    return {
      id: project.id,
      title: project.title,
      subtitle: meta ? meta.subtitle[locale] : project.category,
      repoUrl: project.repoUrl,
      liveUrl: project.liveUrl,
      bullets: meta ? meta.bullets[locale] : project.highlights.slice(0, 2),
      stack: project.stack,
    };
  });

  const companySlug = company ? slugifyFilePart(company) : "";
  const fileName = companySlug
    ? `Omar_Aly_CV_for_${companySlug}`
    : `Omar_Aly_Tailored_${answers.role}_CV`;

  return {
    id: `cv-custom-${answers.role}-${locale}`,
    roleId,
    fileName,
    roleTitle: roleTitleByTarget[answers.role][locale],
    tailoredFor: company || undefined,
    summary,
    skills: coreSkillsByTarget[answers.role],
    projects: cvProjects,
    ...buildSharedContactBase(locale),
  };
}

export function evaluateCompatibility(
  answers: CompatibilityAnswers,
  locale: Locale
): CompatibilityResult {
  const selected = new Set(answers.stack);
  const coreSelected = answers.stack.filter(
    (id) => STACK_OPTIONS.find((s) => s.id === id)?.isCore
  );
  const stretchSelected = answers.stack.filter(
    (id) => STACK_OPTIONS.find((s) => s.id === id)?.isCore === false
  );

  // المعادلة اللي بتحسب التوافق على 5 محاور بكل صراحة ومن غير تطبيل
  let frontendScore = 66;
  if (selected.has("react-nextjs")) frontendScore += 14;
  if (selected.has("typescript")) frontendScore += 8;
  if (selected.has("tailwind")) frontendScore += 8;
  if (answers.role === "frontend" || answers.role === "fullstack") frontendScore += 4;
  if (selected.has("vue-angular")) frontendScore -= 18;
  if (selected.has("mobile")) frontendScore -= 12;

  let backendScore = 64;
  if (selected.has("nodejs-express")) backendScore += 13;
  if (selected.has("databases")) backendScore += 10;
  if (selected.has("php-laravel")) backendScore += 7;
  if (selected.has("python-api")) backendScore += 6;
  if (selected.has("docker")) backendScore += 5;
  if (answers.role === "backend" || answers.role === "fullstack") backendScore += 4;
  if (selected.has("go-rust-java")) backendScore -= 22;
  if (selected.has("cloud-k8s")) backendScore -= 14;

  let realtimeAiScore = 65;
  if (selected.has("websockets")) realtimeAiScore += 14;
  if (selected.has("ai-vision")) realtimeAiScore += 14;
  if (selected.has("python-api")) realtimeAiScore += 6;
  if (answers.complexity === "realtime" || answers.complexity === "ai-multiservice") {
    realtimeAiScore += 6;
  }
  if (answers.complexity === "enterprise-scale") realtimeAiScore -= 14;

  let teamDeliveryScore = 76;
  if (answers.workMode === "remote") teamDeliveryScore += 18;
  else if (answers.workMode === "hybrid-egypt") teamDeliveryScore += 10;
  else teamDeliveryScore -= 30;

  if (answers.environment === "startup" || answers.environment === "product-team") {
    teamDeliveryScore += 4;
  } else if (answers.environment === "agency") {
    teamDeliveryScore += 2;
  } else {
    teamDeliveryScore -= 8;
  }

  let roleReadinessScore = 78;
  if (answers.level === "junior") roleReadinessScore += 16;
  else if (answers.level === "mid") roleReadinessScore += 2;
  else roleReadinessScore -= 30;

  if (answers.timeline === "immediate") roleReadinessScore += 4;
  else if (answers.timeline === "1-3-months") roleReadinessScore += 5;
  else roleReadinessScore += 6;

  if (answers.complexity === "enterprise-scale") roleReadinessScore -= 12;

  const axisScores: Record<AxisKey, number> = {
    frontend: clampScore(frontendScore),
    backend: clampScore(backendScore),
    realtimeAi: clampScore(realtimeAiScore),
    teamDelivery: clampScore(teamDeliveryScore),
    roleReadiness: clampScore(roleReadinessScore),
  };

  const weights = ROLE_WEIGHTS[answers.role];
  let weighted =
    axisScores.frontend * weights.frontend +
    axisScores.backend * weights.backend +
    axisScores.realtimeAi * weights.realtimeAi +
    axisScores.teamDelivery * weights.teamDelivery +
    axisScores.roleReadiness * weights.roleReadiness;

  const totalSelected = Math.max(1, answers.stack.length);
  const stretchRatio = stretchSelected.length / totalSelected;
  weighted -= stretchRatio * 14;
  if (coreSelected.length >= 3 && stretchSelected.length === 0) {
    weighted += 4;
  }

  const overallScore = clampScore(weighted);

  const verdictBand: CompatibilityResult["verdictBand"] =
    overallScore >= 80 ? "strong" : overallScore >= 64 ? "solid" : "stretch";

  const company = sanitizeCompanyName(answers.companyName);
  const companyTagEn = company ? ` at ${company}` : "";
  const companyTagAr = company ? ` في ${company}` : "";

  const verdictLabel =
    verdictBand === "strong"
      ? locale === "ar"
        ? "توافق عالٍ"
        : "Strong Fit"
      : verdictBand === "solid"
        ? locale === "ar"
          ? "توافق جيد مع نقاط تعلّم"
          : "Solid Fit"
        : locale === "ar"
          ? "دور يتطلب تأهيلاً إضافياً"
          : "Stretch Role";

  const verdictHeadline =
    verdictBand === "strong"
      ? locale === "ar"
        ? `توافق مباشر بنسبة ${overallScore}% مع احتياجات فريقكم${companyTagAr}`
        : `${overallScore}% direct alignment for your team${companyTagEn}`
      : verdictBand === "solid"
        ? locale === "ar"
          ? `توافق جيد بنسبة ${overallScore}% مع مسار تأهيل واضح${companyTagAr}`
          : `${overallScore}% solid match with focused ramp-up${companyTagEn}`
        : locale === "ar"
          ? `توافق ${overallScore}% — يتضمن فجوات واضحة يجدر مناقشتها${companyTagAr}`
          : `${overallScore}% fit — notable scope or location gaps to weigh${companyTagEn}`;

  const verdictSummary =
    verdictBand === "strong"
      ? locale === "ar"
        ? "المهارات المطلوبة، نمط العمل، ومشاريعي المنشورة على GitHub تتقاطع مباشرة مع هذا الدور دون احتكاك يُذكر."
        : "Your core stack, work setup, and role scope map directly onto shipped projects in my GitHub repositories and bootcamp training."
      : verdictBand === "solid"
        ? locale === "ar"
          ? "الأساس الهندسي والمشاريع العملية متقاربة جداً، مع وجود عنصر أو عنصرين يتطلبان فترة تعلّم قصيرة."
          : "Strong overlap across core web engineering and shipped builds, alongside one or two specific areas that will take structured ramp-up."
        : locale === "ar"
          ? "أفضّل الصراحة مع فرق التوظيف: هذا الدور يتضمن تقنيات خارج خبرتي الأساسية أو يتطلب مستوى خبرة أو حضوراً خارج مصر يصعب تغطيته حالياً."
          : "Being candid up front: this role leans on infrastructure, seniority years, or on-site relocation outside my current baseline.";

  // بنطلعلك نقط القوة والحاجات اللي لسه محتاجة وقت عشان تبقى الصورة كاملة
  const strengths: string[] = [];
  if (
    selected.has("react-nextjs") ||
    selected.has("typescript") ||
    answers.role === "frontend" ||
    answers.role === "fullstack"
  ) {
    strengths.push(
      locale === "ar"
        ? "خبرة عملية في React 19 وNext.js وTypeScript وTailwind CSS، مع دعم كامل لواجهات العربية RTL كما في منصة صيدلية الجلاء."
        : "Proven React 19, Next.js, TypeScript, and Tailwind CSS delivery—including full RTL Arabic localization in template-pharmacy."
    );
  }
  if (
    selected.has("nodejs-express") ||
    selected.has("databases") ||
    selected.has("php-laravel") ||
    answers.role === "backend"
  ) {
    strengths.push(
      locale === "ar"
        ? "تأهيل عملي يتجاوز 400 ساعة في معسكرات ITI (Node.js 163 ساعة وPHP/Laravel)، مطبّق في واجهات REST محصّنة بـ JWT وRBAC وJoi."
        : "400+ hours of intensive ITI backend training (163h Node.js + PHP/Laravel), applied in hardened JWT/RBAC/Joi APIs and MVC apps."
    );
  }
  if (
    selected.has("websockets") ||
    selected.has("ai-vision") ||
    answers.role === "ai-realtime" ||
    answers.complexity === "realtime" ||
    answers.complexity === "ai-multiservice"
  ) {
    strengths.push(
      locale === "ar"
        ? "بناء أنظمة فورية ومعزّزة بالذكاء الاصطناعي من الصفر: منصة الشطرنج CyChess (Socket.io + Stockfish 16 + FastAPI) ومولّد RKGN بـ Google Gemini."
        : "Built real-time & AI products end-to-end: CyChess (Socket.io + Stockfish 16 + FastAPI Maia 2) and RKGN (Google Gemini architecture generator)."
    );
  }
  if (answers.workMode === "remote") {
    strengths.push(
      locale === "ar"
        ? "جاهزية للعمل عن بُعد بتوقيت UTC+2 مع مهارات تواصل واضحة وتبسيط المفاهيم المعقدة المكتسبة من تدريب الشطرنج في ThinkTree."
        : "Global-remote ready (UTC+2) with structured communication honed through coaching students aged 5–18 at ThinkTree."
    );
  } else if (strengths.length < 3) {
    strengths.push(
      locale === "ar"
        ? "أساس أكاديمي متواصل في كلية الحاسبات والمعلومات بجامعة قناة السويس (2023–2027) مع التزام واضح بالتسليم النظيف."
        : "Ongoing B.Sc. Computer Science foundation at Suez Canal University (2023–2027) paired with live deployed GitHub builds."
    );
  }

  const gaps: string[] = [];
  if (stretchSelected.length > 0) {
    const stretchLabels = stretchSelected
      .map((id) => STACK_OPTIONS.find((s) => s.id === id)?.label[locale] ?? id)
      .join(locale === "ar" ? "، " : ", ");
    gaps.push(
      locale === "ar"
        ? `فجوة تقنية محدّدة (${stretchLabels}): أعمالي الحالية ترتكز على منظومة JS/TS وPHP وPython، لذا سيتطلب العمل بهذه الأدوات فترة تأهيل مركّزة.`
        : `Selected stack ramp-up (${stretchLabels}): my shipped GitHub repos focus on JS/TS, PHP/Laravel, and Python, so this stack requires dedicated onboarding time.`
    );
  }
  if (answers.level === "senior") {
    gaps.push(
      locale === "ar"
        ? "مستوى الأقدمية: ما زلت طالباً جامعياً وأساسي مناسب لأدوار Junior أو Mid بدعم هندسي، وليس لقيادة تقنية بخبرة +5 سنوات."
        : "Seniority calibration: currently an undergraduate (2027) suited for Junior/early-Mid roles with mentorship rather than a 5+ year Senior/Staff seat."
    );
  } else if (answers.level === "mid") {
    gaps.push(
      locale === "ar"
        ? "تغطية مستوى Mid: أمتلك مشاريع متكاملة منشورة، لكن العمل ضمن فرق إنتاجية كبيرة ومراقبة الأداء المستمر سيكونان مجال نمو سريع لي."
        : "Mid-level ramp-up: I ship end-to-end projects independently, while large-team observability and long-lived production operations remain growth areas."
    );
  }
  if (answers.workMode === "onsite-abroad") {
    gaps.push(
      locale === "ar"
        ? "موقع العمل: مقيم في بورسعيد وأدرس حتى 2027، لذا التفرغ الحضوري الكامل خارج مصر غير متاح حالياً مقارنة بالعمل عن بُعد."
        : "Location constraint: based in Port Said, Egypt while completing my CS degree (2027), making immediate international on-site relocation impractical."
    );
  }
  if (answers.complexity === "enterprise-scale" || answers.environment === "enterprise") {
    gaps.push(
      locale === "ar"
        ? "الأنظمة المؤسسية واسعة النطاق: خبرتي في Docker وخدمات الويب متعددة المكونات متينة، أما إدارة العناقيد الموزّعة عالية الكثافة فتحتاج توجيهاً أولياً."
        : "Enterprise scale: experienced with Dockerized multi-service apps, while multi-region orchestration and heavy enterprise compliance pipelines need onboarding."
    );
  }
  if (gaps.length === 0) {
    gaps.push(
      locale === "ar"
        ? "الجدول الأكاديمي حتى 2027: متاح للعمل المرن عن بُعد أو بدوام جزئي فوراً مع تنسيق فترات الامتحانات الجامعية مسبقاً."
        : "Academic schedule (graduating 2027): available immediately for remote/flexible engineering with exam weeks coordinated ahead of time."
    );
    gaps.push(
      locale === "ar"
        ? "توسيع الاختبارات الآلية: أستخدم التحقق والفحص في مشاريعي، وأسعى لتعميق اختبارات E2E وCI واسعة النطاق داخل بيئة فريق إنتاجي."
        : "Production CI/E2E depth: looking forward to adopting your team's automated E2E testing and observability conventions at scale."
    );
  }

  const axes: CompatibilityAxis[] = [
    {
      key: "frontend",
      label: locale === "ar" ? "هندسة الواجهات الأمامية" : "Frontend Craft",
      shortLabel: locale === "ar" ? "الواجهات" : "Frontend",
      score: axisScores.frontend,
      rationale:
        locale === "ar"
          ? "React 19 وNext.js وTypeScript وTailwind CSS وتوطين RTL وإمكانية الوصول."
          : "React 19, Next.js, TypeScript, Tailwind CSS, RTL localization, and accessibility.",
    },
    {
      key: "backend",
      label: locale === "ar" ? "الخوادم وقواعد البيانات" : "Backend & APIs",
      shortLabel: locale === "ar" ? "الخوادم" : "Backend",
      score: axisScores.backend,
      rationale:
        locale === "ar"
          ? "Node.js/Express وPHP/Laravel وPython مع JWT وRBAC وMongoDB وSQL."
          : "Node.js/Express, PHP/Laravel, Python APIs, JWT/RBAC security, MongoDB & SQL.",
    },
    {
      key: "realtimeAi",
      label: locale === "ar" ? "الأنظمة الفورية والذكاء" : "Real-Time & AI",
      shortLabel: locale === "ar" ? "فوري وAI" : "Real-Time & AI",
      score: axisScores.realtimeAi,
      rationale:
        locale === "ar"
          ? "غرف Socket.io الفورية، تكامل Gemini AI، وخدمات FastAPI وOpenCV."
          : "Bi-directional Socket.io streams, Gemini AI workflows, FastAPI & OpenCV.",
    },
    {
      key: "teamDelivery",
      label: locale === "ar" ? "بيئة الفريق ونمط العمل" : "Team & Work Mode",
      shortLabel: locale === "ar" ? "نمط العمل" : "Team Fit",
      score: axisScores.teamDelivery,
      rationale:
        locale === "ar"
          ? "توافق مع العمل عن بُعد (UTC+2) والتعاون المرن ومشاركة المعرفة."
          : "Alignment with your work location, team cadence, and async collaboration.",
    },
    {
      key: "roleReadiness",
      label: locale === "ar" ? "جاهزية المستوى والنطاق" : "Role Readiness",
      shortLabel: locale === "ar" ? "الجاهزية" : "Readiness",
      score: axisScores.roleReadiness,
      rationale:
        locale === "ar"
          ? "مواءمة مستوى الأقدمية وتعقيد المشروع وجدول الانضمام."
          : "Fit between requested seniority level, project scope, and start window.",
    },
  ];

  const matchedProjects = projects
    .map((project) => scoreProjectForAnswers(project, answers, locale))
    .sort((a, b) => b.score - a.score || a.project.priority - b.project.priority);

  return {
    overallScore,
    verdictBand,
    verdictLabel,
    verdictHeadline,
    verdictSummary,
    axes,
    strengths: strengths.slice(0, 4),
    gaps: gaps.slice(0, 3),
    matchedProjects: matchedProjects.slice(0, 4),
    tailoredCvEn: buildTailoredCv(answers, matchedProjects, "en"),
    tailoredCvAr: buildTailoredCv(answers, matchedProjects, "ar"),
  };
}
