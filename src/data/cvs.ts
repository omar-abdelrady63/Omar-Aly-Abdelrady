import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import type { Locale } from "@/lib/preferences";

export type CvRoleId = "frontend" | "backend" | "fullstack";

export interface CvSkillGroup {
  label: string;
  items: string[];
}

export interface CvProjectEntry {
  id: string;
  title: string;
  subtitle: string;
  repoUrl: string;
  liveUrl?: string;
  bullets: string[];
  stack: string[];
}

export interface CvTimelineEntry {
  period: string;
  title: string;
  organization: string;
  details: string;
}

export interface CvDocument {
  id: string;
  roleId: CvRoleId | "custom";
  locale: Locale;
  fileName: string;
  name: string;
  roleTitle: string;
  tailoredFor?: string;
  location: string;
  availability: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  summary: string;
  skills: CvSkillGroup[];
  projects: CvProjectEntry[];
  experience: CvTimelineEntry[];
  education: CvTimelineEntry[];
  certifications: CvTimelineEntry[];
  sectionLabels: {
    summary: string;
    skills: string;
    projects: string;
    experience: string;
    education: string;
    certifications: string;
    repoLink: string;
    liveLink: string;
    tailoredPrefix: string;
  };
}

// نسخ الـ CV الجاهزة بالعربي والإنجليزي لكل تخصص، متستفة وجاهزة للطباعة
export const CV_ROLE_OPTIONS: ReadonlyArray<{
  id: CvRoleId;
  labelEn: string;
  labelAr: string;
}> = [
    { id: "frontend", labelEn: "Frontend", labelAr: "واجهات أمامية" },
    { id: "backend", labelEn: "Backend", labelAr: "تطوير الخوادم" },
    { id: "fullstack", labelEn: "Full-Stack", labelAr: "تطوير متكامل" },
  ];

const projectById = Object.fromEntries(projects.map((p) => [p.id, p]));

const SECTION_LABELS: Record<Locale, CvDocument["sectionLabels"]> = {
  en: {
    summary: "Professional Summary",
    skills: "Technical Skills",
    projects: "Selected Engineering Projects",
    experience: "Experience",
    education: "Education",
    certifications: "Intensive Bootcamps & Certificates",
    repoLink: "GitHub",
    liveLink: "Live",
    tailoredPrefix: "Tailored for",
  },
  ar: {
    summary: "الملخص المهني",
    skills: "المهارات التقنية",
    projects: "مشاريع هندسية مختارة",
    experience: "الخبرة العملية",
    education: "التعليم الأكاديمي",
    certifications: "المعسكرات التدريبية والشهادات",
    repoLink: "GitHub",
    liveLink: "معاينة حية",
    tailoredPrefix: "سيرة مخصّصة لـ",
  },
};

export const SHARED_CV_TIMELINE: Record<
  Locale,
  {
    experience: CvTimelineEntry[];
    education: CvTimelineEntry[];
    certifications: CvTimelineEntry[];
  }
> = {
  en: {
    experience: [
      {
        period: "Jun 2026 – Dec 2026",
        title: "Bronze Chess Coach",
        organization: "ThinkTree",
        details:
          "Coached students aged 5–18 from beginner to intermediate tactical and positional play, translating complex decision-making into structured lessons.",
      },
    ],
    education: [
      {
        period: "2023 – 2027",
        title: "B.Sc. in Computer Science",
        organization: "Faculty of Computer Science, Suez Canal University",
        details:
          "Undergraduate Computer Science coursework covering algorithms, databases, computer graphics, and digital image processing. Expected graduation: 2027 (Grade: C+).",
      },
    ],
    certifications: [
      {
        period: "Aug 2025",
        title: "Backend Node.js Camp (163 hours)",
        organization: "ITI Ismailia",
        details:
          "Intensive backend engineering track covering Node.js, Express, REST architecture, authentication, and MongoDB.",
      },
      {
        period: "Mid Jul 2025",
        title: "Web Designer Course",
        organization: "NTI",
        details:
          "Focused training in UI/UX fundamentals, responsive layout systems, and modern frontend design.",
      },
      {
        period: "Jul 2025",
        title: "Full Stack PHP Camp (Advanced Consolidation)",
        organization: "ITI Port Said",
        details:
          "Consolidated MVC architecture, Eloquent ORM, and relational database workflows in PHP & Laravel.",
      },
      {
        period: "2024",
        title: "Full Stack PHP Camp (120 hours)",
        organization: "ITI Port Said",
        details:
          "120-hour full-stack web development bootcamp spanning server-side PHP, SQL databases, and frontend integration.",
      },
    ],
  },
  ar: {
    experience: [
      {
        period: "يونيو 2026 – ديسمبر 2026",
        title: "مدرّب شطرنج (المستوى البرونزي)",
        organization: "ThinkTree",
        details:
          "تدريب الطلاب من عمر 5 إلى 18 عاماً من المستوى المبتدئ إلى المتوسط في التكتيك والتفكير الموضعي، مع تبسيط القرارات المعقدة في مناهج منظمة.",
      },
    ],
    education: [
      {
        period: "2023 – 2027",
        title: "بكالوريوس علوم الحاسب",
        organization: "كلية الحاسبات والمعلومات، جامعة قناة السويس",
        details:
          "دراسة الخوارزميات وقواعد البيانات والرسوميات الحاسوبية ومعالجة الصور الرقمية. التخرج المتوقع: 2027 (التقدير: C+).",
      },
    ],
    certifications: [
      {
        period: "أغسطس 2025",
        title: "معسكر تطوير الخوادم Node.js (163 ساعة)",
        organization: "معهد تكنولوجيا المعلومات ITI — الإسماعيلية",
        details:
          "مسار مكثّف لهندسة الخوادم باستخدام Node.js وExpress وبناء واجهات REST والمصادقة وقواعد MongoDB.",
      },
      {
        period: "منتصف يوليو 2025",
        title: "دورة تصميم مواقع الويب",
        organization: "المعهد القومي للاتصالات NTI",
        details:
          "تدريب عملي على أساسيات UI/UX وأنظمة التخطيط المتجاوبة وتصميم الواجهات الأمامية الحديثة.",
      },
      {
        period: "يوليو 2025",
        title: "معسكر PHP المتكامل (تعمّق متقدم)",
        organization: "معهد تكنولوجيا المعلومات ITI — بورسعيد",
        details:
          "ترسيخ هندسة MVC وEloquent ORM وبناء تطبيقات الويب العلائقية باستخدام PHP وLaravel.",
      },
      {
        period: "2024",
        title: "معسكر تطوير الويب المتكامل PHP (120 ساعة)",
        organization: "معهد تكنولوجيا المعلومات ITI — بورسعيد",
        details:
          "برنامج مكثّف لمدة 120 ساعة يغطي تطوير الخوادم بـ PHP وقواعد البيانات وربط الواجهات الأمامية.",
      },
    ],
  },
};

function makeProject(
  id: string,
  subtitle: string,
  bullets: string[],
  stackOverride?: string[]
): CvProjectEntry {
  const source = projectById[id];
  return {
    id,
    title: source?.title ?? id,
    subtitle,
    repoUrl: source?.repoUrl ?? `${profile.links.github}/${id}`,
    liveUrl: source?.liveUrl,
    bullets,
    stack: stackOverride ?? source?.stack ?? [],
  };
}

export function buildSharedContactBase(locale: Locale) {
  return {
    locale,
    name: locale === "ar" ? profile.arabicName : profile.name,
    location: locale === "ar" ? "بورسعيد، مصر" : profile.location,
    availability: locale === "ar" ? "متاح للعمل عن بُعد عالمياً" : profile.availability,
    email: profile.email,
    githubUrl: profile.links.github,
    linkedinUrl: profile.links.linkedin,
    experience: SHARED_CV_TIMELINE[locale].experience,
    education: SHARED_CV_TIMELINE[locale].education,
    certifications: SHARED_CV_TIMELINE[locale].certifications,
    sectionLabels: SECTION_LABELS[locale],
  };
}

export const PRESET_CVS: Record<CvRoleId, Record<Locale, CvDocument>> = {
  frontend: {
    en: {
      id: "cv-frontend-en",
      roleId: "frontend",
      fileName: "Omar_Aly_Frontend_Developer_CV",
      roleTitle: "Frontend Web Developer (React · Next.js · TypeScript)",
      summary:
        "Computer Science undergraduate (2027) and NTI Web Design graduate specializing in React 19, Next.js, TypeScript, and Tailwind CSS. Built and deployed live interactive web applications spanning real-time chess UIs, AI developer tooling with Monaco Editor, bilingual RTL Arabic storefronts, and accessible 3D WebGL interfaces.",
      skills: [
        {
          label: "Frontend Frameworks",
          items: ["React 19", "Next.js", "TypeScript", "JavaScript (ES6+)", "Vite"],
        },
        {
          label: "UI Systems & Styling",
          items: [
            "Tailwind CSS v4",
            "Material UI",
            "Bootstrap 5",
            "CSS3",
            "HTML5",
            "RTL / Arabic Localization",
          ],
        },
        {
          label: "Interactive & Browser APIs",
          items: [
            "Monaco Editor",
            "Three.js / R3F",
            "Socket.io Client",
            "React Router",
            "REST API Integration",
          ],
        },
        {
          label: "Quality & Tooling",
          items: ["Accessibility (WCAG / ARIA)", "Responsive Layout", "Git", "GitHub", "Vercel"],
        },
      ],
      projects: [
        makeProject(
          "cychess",
          "Real-Time Multiplayer Chess & Browser Analysis UI",
          [
            "Built responsive multiplayer chess board, live millisecond game clocks, and Swiss/Arena tournament views in React and Tailwind CSS v4.",
            "Integrated client-side Stockfish 16 browser evaluation and real-time Socket.io state synchronization with zero-lag move rendering.",
          ],
          ["React", "Vite", "Tailwind CSS", "Socket.io", "Stockfish 16"]
        ),
        makeProject(
          "rkgn",
          "AI Backend Architecture Wizard & Live Code Previewer",
          [
            "Engineered a multi-step architecture configurator in React and Material UI with embedded Monaco Editor for live generated file inspection.",
            "Implemented client-side JSZip bundling and OAuth onboarding flows so developers preview and export complete codebases immediately.",
          ],
          ["React", "Material UI", "Monaco Editor", "JSZip", "REST APIs"]
        ),
        makeProject(
          "template-pharmacy",
          "RTL Arabic Healthcare E-Commerce Interface (Alglaa Pharmacy)",
          [
            "Designed and built a full RTL Arabic shopping experience in React and Tailwind CSS with category filtering, cart workflows, and order tracking.",
            "Built client prescription upload flows paired with optimized image preview and admin inventory views.",
          ],
          ["React", "Tailwind CSS", "RTL Arabic UI", "REST APIs"]
        ),
        makeProject(
          "movie-theater",
          "TMDB Cinema Discovery Storefront",
          [
            "Developed a responsive React + Vite discovery app consuming TMDB REST APIs with debounced title search and persistent favorites via localStorage.",
          ],
          ["React", "Vite", "React Router", "TMDB API", "CSS3"]
        ),
        makeProject(
          "bean-scene",
          "Specialty Roastery Editorial Landing Page",
          [
            "Crafted responsive multi-section coffee storefront using semantic HTML5, custom CSS3 palette tokens, Bootstrap 5 grid, and vanilla JavaScript.",
          ],
          ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"]
        ),
      ],
      ...buildSharedContactBase("en"),
    },
    ar: {
      id: "cv-frontend-ar",
      roleId: "frontend",
      fileName: "Omar_Aly_Frontend_Developer_CV_AR",
      roleTitle: "مطوّر واجهات أمامية (React · Next.js · TypeScript)",
      summary:
        "طالب علوم حاسب (التخرج المتوقع 2027) وخريج منحة NTI لتصميم الويب، متخصّص في بناء واجهات حديثة بـ React 19 وNext.js وTypeScript وTailwind CSS. طوّرت ونشرت تطبيقات حية تشمل منصات شطرنج فورية، وأدوات مطورين بـ Monaco Editor، ومتاجر عربية RTL متكاملة وتجارب ويب ثلاثية الأبعاد.",
      skills: [
        {
          label: "أطر الواجهات الأمامية",
          items: ["React 19", "Next.js", "TypeScript", "JavaScript (ES6+)", "Vite"],
        },
        {
          label: "التصميم وأنظمة الواجهة",
          items: [
            "Tailwind CSS v4",
            "Material UI",
            "Bootstrap 5",
            "CSS3",
            "HTML5",
            "توطين RTL والعربية",
          ],
        },
        {
          label: "التفاعل وواجهات المتصفح",
          items: [
            "Monaco Editor",
            "Three.js / R3F",
            "Socket.io Client",
            "React Router",
            "ربط واجهات REST",
          ],
        },
        {
          label: "الجودة والأدوات",
          items: ["إتاحة الوصول (ARIA)", "التصميم المتجاوب", "Git", "GitHub", "Vercel"],
        },
      ],
      projects: [
        makeProject(
          "cychess",
          "واجهة شطرنج جماعي فوري وتحليل داخل المتصفح",
          [
            "بناء رقعة شطرنج متجاوبة وساعات لعب لحظية وجداول بطولات Swiss وArena باستخدام React وTailwind CSS v4.",
            "دمج تحليل Stockfish 16 محلياً في المتصفح مع مزامنة فورية للحالة عبر Socket.io.",
          ],
          ["React", "Vite", "Tailwind CSS", "Socket.io", "Stockfish 16"]
        ),
        makeProject(
          "rkgn",
          "معالج توليد البنى البرمجية بالذكاء الاصطناعي ومعاينة الشيفرة",
          [
            "تطوير واجهة إعداد متعددة الخطوات بـ React وMaterial UI مع محرر Monaco Editor لفحص الملفات المولّدة لحظياً.",
            "تنفيذ حزم التحميل المباشر عبر JSZip وتدفقات تسجيل الدخول بـ OAuth.",
          ],
          ["React", "Material UI", "Monaco Editor", "JSZip", "REST APIs"]
        ),
        makeProject(
          "template-pharmacy",
          "واجهة متجر صيدلية عربية متكاملة بنظام RTL (صيدلية الجلاء)",
          [
            "تصميم وبناء تجربة تسوّق عربية متكاملة RTL بـ React وTailwind CSS مع تصفية المنتجات وسلة الشراء وتتبع الطلبات.",
            "تطوير واجهة رفع الروشتات الطبية مع معاينة فورية ولوحة متابعة الإدارة.",
          ],
          ["React", "Tailwind CSS", "RTL Arabic UI", "REST APIs"]
        ),
        makeProject(
          "movie-theater",
          "منصة استكشاف الأفلام عبر TMDB",
          [
            "بناء تطبيق React وVite متجاوب يتكامل مع TMDB API للبحث الفوري وحفظ المفضلات محلياً.",
          ],
          ["React", "Vite", "React Router", "TMDB API", "CSS3"]
        ),
        makeProject(
          "bean-scene",
          "صفحة هبوط تحريرية لمحمصة قهوة مختصة",
          [
            "تطوير واجهة متجاوبة بـ HTML5 الدلالي وCSS3 وBootstrap 5 مع تفاعلات JavaScript نظيفة.",
          ],
          ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"]
        ),
      ],
      ...buildSharedContactBase("ar"),
    },
  },

  backend: {
    en: {
      id: "cv-backend-en",
      roleId: "backend",
      fileName: "Omar_Aly_Backend_Developer_CV",
      roleTitle: "Backend Developer (Node.js · Express · PHP/Laravel · Python)",
      summary:
        "Backend-focused Computer Science undergraduate trained through 400+ intensive ITI bootcamp hours across Node.js (163h) and Full-Stack PHP/Laravel (120h + advanced track). Experienced in designing hardened REST APIs, real-time WebSocket servers, JWT/OAuth/RBAC security pipelines, and Dockerized multi-service backends.",
      skills: [
        {
          label: "Runtimes & Frameworks",
          items: ["Node.js", "Express", "PHP 8.2", "Laravel 12", "Python (FastAPI, Flask)"],
        },
        {
          label: "Real-Time & Architecture",
          items: ["Socket.io", "RESTful API Design", "MVC Pattern", "EJS Blueprint Engine", "Docker"],
        },
        {
          label: "Databases & ORMs",
          items: ["MongoDB (Mongoose)", "PostgreSQL", "SQLite", "Prisma", "Eloquent ORM", "SQLAlchemy"],
        },
        {
          label: "Security & Infrastructure",
          items: [
            "JWT & Passport OAuth",
            "RBAC Middleware",
            "bcrypt",
            "Joi Validation",
            "express-rate-limit",
            "Multer / Sharp / ImageKit",
          ],
        },
      ],
      projects: [
        makeProject(
          "crud-nodejs-auth",
          "Hardened Express REST API with Auth, RBAC & Media Pipeline",
          [
            "Architected modular Node.js/Express REST API with stateless JWT authentication, bcrypt hashing, and role-restricted authorization middleware.",
            "Added Joi schema validation, express-rate-limit brute-force protection, centralized error handling, and Multer + ImageKit CDN uploads.",
          ],
          ["Node.js", "Express", "MongoDB", "JWT", "Bcrypt", "Joi", "ImageKit"]
        ),
        makeProject(
          "cychess",
          "Real-Time Multiplayer Game Server & FastAPI AI Microservice",
          [
            "Engineered authoritative WebSocket game rooms, Swiss/Arena tournament pairing, and live clock persistence via Node.js, Socket.io, and MongoDB.",
            "Connected a Dockerized Python FastAPI/PyTorch inference service powering Maia 2 neural player-clone move predictions.",
          ],
          ["Node.js", "Express", "Socket.io", "MongoDB", "FastAPI", "Docker"]
        ),
        makeProject(
          "rkgn",
          "Multi-Framework AI Code & Architecture Generator Engine",
          [
            "Built an EJS template compilation engine generating Express, Django, Spring Boot, and Laravel backends from Google Gemini schemas.",
            "Integrated GitHub & Google OAuth via Passport, JWT auth scaffolding, and server-ready project structures.",
          ],
          ["Node.js", "Express", "MongoDB", "EJS", "Passport OAuth", "Gemini AI", "Docker"]
        ),
        makeProject(
          "chatly",
          "Real-Time Socket.io Messaging & Co-Admin RBAC Backend",
          [
            "Implemented unique connection-code room pairing, live presence/typing channels, and granular co-admin kick/mute/role APIs over Socket.io and MongoDB.",
          ],
          ["Node.js", "Express", "Socket.io", "MongoDB", "JWT"]
        ),
        makeProject(
          "crud-php-laravel",
          "Laravel 12 Relational MVC CRUD Suite",
          [
            "Structured resourceful controllers, Eloquent model relationships across Users, Posts, Categories, and Flights, migrations, and server validation in PHP 8.2.",
          ],
          ["PHP 8.2", "Laravel 12", "Eloquent ORM", "SQLite", "Blade"]
        ),
        makeProject(
          "book-store",
          "Flask & SQLAlchemy Relational Storefront Backend",
          [
            "Built Flask Blueprints, SQLAlchemy inventory/user models, seeded SQLite database workflows, and session-backed cart management.",
          ],
          ["Python", "Flask", "SQLAlchemy", "SQLite"]
        ),
      ],
      ...buildSharedContactBase("en"),
    },
    ar: {
      id: "cv-backend-ar",
      roleId: "backend",
      fileName: "Omar_Aly_Backend_Developer_CV_AR",
      roleTitle: "مطوّر أنظمة خلفية (Node.js · Express · PHP/Laravel · Python)",
      summary:
        "طالب علوم حاسب متخصّص في تطوير الخوادم، أتمّ أكثر من 400 ساعة تدريب مكثّف في معسكرات ITI بين مسار Node.js (163 ساعة) ومعسكرات PHP/Laravel المتكاملة. خبرة عملية في بناء واجهات REST محصّنة، وخوادم Socket.io الفورية، وأنظمة المصادقة JWT وOAuth وRBAC، والخدمات المعزولة بـ Docker.",
      skills: [
        {
          label: "بيئات التشغيل والأطر",
          items: ["Node.js", "Express", "PHP 8.2", "Laravel 12", "Python (FastAPI, Flask)"],
        },
        {
          label: "الأنظمة الفورية والهندسة",
          items: ["Socket.io", "تصميم REST APIs", "هندسة MVC", "قوالب EJS", "Docker"],
        },
        {
          label: "قواعد البيانات وأدوات الربط",
          items: ["MongoDB (Mongoose)", "PostgreSQL", "SQLite", "Prisma", "Eloquent ORM", "SQLAlchemy"],
        },
        {
          label: "الأمان ومعالجة الوسائط",
          items: [
            "JWT وPassport OAuth",
            "صلاحيات RBAC",
            "bcrypt",
            "التحقق بـ Joi",
            "express-rate-limit",
            "Multer / Sharp / ImageKit",
          ],
        },
      ],
      projects: [
        makeProject(
          "crud-nodejs-auth",
          "واجهة Express REST محصّنة بالمصادقة والصلاحيات ومعالجة الصور",
          [
            "تصميم خادم Node.js وExpress معياري يطبّق مصادقة JWT وتشفير bcrypt وصلاحيات مقيدة بالأدوار.",
            "إضافة التحقق عبر Joi وحماية تحديد المعدّل express-rate-limit ومعالجة الأخطاء المركزية ورفع الملفات عبر ImageKit.",
          ],
          ["Node.js", "Express", "MongoDB", "JWT", "Bcrypt", "Joi", "ImageKit"]
        ),
        makeProject(
          "cychess",
          "خادم ألعاب فوري وخدمة ذكاء اصطناعي عبر FastAPI",
          [
            "تطوير غرف لعب فورية وإدارة بطولات Swiss وArena وحفظ الساعات والنتائج عبر Node.js وSocket.io وMongoDB.",
            "ربط خدمة استدلال بلغة Python FastAPI/PyTorch داخل Docker لتشغيل نُسخ اللاعبين العصبية Maia 2.",
          ],
          ["Node.js", "Express", "Socket.io", "MongoDB", "FastAPI", "Docker"]
        ),
        makeProject(
          "rkgn",
          "محرك توليد البنى الخلفية متعددة الأطر بالذكاء الاصطناعي",
          [
            "بناء محرك قوالب EJS يولّد مشاريع Express وDjango وSpring Boot وLaravel انطلاقاً من مخططات Google Gemini.",
            "دمج مصادقة GitHub وGoogle عبر Passport وتوليد هياكل JWT الجاهزة للإنتاج.",
          ],
          ["Node.js", "Express", "MongoDB", "EJS", "Passport OAuth", "Gemini AI", "Docker"]
        ),
        makeProject(
          "chatly",
          "خادم مراسلة فورية بـ Socket.io وإدارة مجموعات RBAC",
          [
            "بناء نظام اقتران برموز اتصال فريدة وقنوات حضور فورية وصلاحيات المشرفين المساعدين عبر Express وMongoDB.",
          ],
          ["Node.js", "Express", "Socket.io", "MongoDB", "JWT"]
        ),
        makeProject(
          "crud-php-laravel",
          "حزمة CRUD علائقية بهندسة MVC في Laravel 12",
          [
            "بناء وحدات تحكم قياسية وعلاقات Eloquent بين المستخدمين والمنشورات والفئات والرحلات مع التحقق الخادمي بـ PHP 8.2.",
          ],
          ["PHP 8.2", "Laravel 12", "Eloquent ORM", "SQLite", "Blade"]
        ),
        makeProject(
          "book-store",
          "خادم متجر كتب علائقي بـ Flask وSQLAlchemy",
          [
            "تطوير مسارات Flask Blueprints ونماذج SQLAlchemy للمخزون والمستخدمين وإدارة سلة المشتريات.",
          ],
          ["Python", "Flask", "SQLAlchemy", "SQLite"]
        ),
      ],
      ...buildSharedContactBase("ar"),
    },
  },

  fullstack: {
    en: {
      id: "cv-fullstack-en",
      roleId: "fullstack",
      fileName: "Omar_Aly_FullStack_Developer_CV",
      roleTitle: "Full-Stack Web Developer (Next.js · React · Node.js · Databases)",
      summary:
        "Full-Stack Web Developer and Computer Science undergraduate (expected 2027) combining formal ITI Node.js & PHP/Laravel bootcamps with NTI UI/UX training. Proven record shipping end-to-end production systems—from real-time WebSocket platforms and Gemini AI code generators to RTL Arabic e-commerce and Dockerized Python services.",
      skills: [
        {
          label: "Frontend",
          items: ["React 19", "Next.js", "TypeScript", "Tailwind CSS v4", "Material UI", "Three.js"],
        },
        {
          label: "Backend & Real-Time",
          items: ["Node.js", "Express", "Socket.io", "PHP 8.2 / Laravel 12", "Python / FastAPI"],
        },
        {
          label: "Databases & ORMs",
          items: ["MongoDB", "PostgreSQL", "SQLite", "Prisma", "Mongoose", "Eloquent"],
        },
        {
          label: "Security, AI & DevOps",
          items: ["JWT / OAuth / RBAC", "Joi & Rate Limiting", "Google Gemini API", "Docker", "Git & Vercel"],
        },
      ],
      projects: [
        makeProject(
          "cychess",
          "Real-Time Chess Ecosystem with Stockfish 16 & Maia 2 AI",
          [
            "Built end-to-end multiplayer chess platform pairing a React + Tailwind UI with Node.js/Socket.io game servers and MongoDB persistence.",
            "Added local Stockfish 16 browser review alongside a Dockerized FastAPI/PyTorch Maia 2 neural player-clone service.",
          ]
        ),
        makeProject(
          "rkgn",
          "AI-Powered Multi-Framework Backend Architecture Generator",
          [
            "Developed a full-stack generator converting natural-language specs via Google Gemini into downloadable Express, Django, Spring Boot, or Laravel projects.",
            "Integrated live Monaco Editor file inspection, Passport GitHub/Google OAuth, and JSZip export.",
          ]
        ),
        makeProject(
          "chatly",
          "Real-Time MERN Messenger with Co-Admin RBAC",
          [
            "Shipped private connection-code pairing, live typing & presence updates over Socket.io, and moderated co-admin group role controls.",
          ]
        ),
        makeProject(
          "template-pharmacy",
          "Full-Stack RTL Arabic Pharmacy Platform (Alglaa Pharmacy)",
          [
            "Delivered localized RTL Arabic storefront in React/Tailwind backed by Express, MongoDB, JWT auth, and Multer + Sharp + ImageKit prescription processing.",
          ]
        ),
        makeProject(
          "crud-nodejs-auth",
          "Hardened Express Security & Media REST API",
          [
            "Implemented JWT lifecycles, role-based guards, bcrypt hashing, Joi validation, express-rate-limit, and ImageKit cloud media uploads.",
          ]
        ),
      ],
      ...buildSharedContactBase("en"),
    },
    ar: {
      id: "cv-fullstack-ar",
      roleId: "fullstack",
      fileName: "Omar_Aly_FullStack_Developer_CV_AR",
      roleTitle: "مطوّر ويب متكامل (Next.js · React · Node.js · Databases)",
      summary:
        "مطوّر ويب متكامل وطالب علوم حاسب (التخرج المتوقع 2027) أجمع بين معسكرات ITI المتخصصة في Node.js وPHP/Laravel وتدريب NTI في تصميم الواجهات. خبرة في بناء وإطلاق أنظمة متكاملة من الواجهة حتى قاعدة البيانات: منصات Socket.io الفورية، ومولّدات الشيفرة بـ Gemini، والمتاجر العربية RTL، وخدمات Python المعزولة بـ Docker.",
      skills: [
        {
          label: "الواجهات الأمامية",
          items: ["React 19", "Next.js", "TypeScript", "Tailwind CSS v4", "Material UI", "Three.js"],
        },
        {
          label: "الخوادم والأنظمة الفورية",
          items: ["Node.js", "Express", "Socket.io", "PHP 8.2 / Laravel 12", "Python / FastAPI"],
        },
        {
          label: "قواعد البيانات",
          items: ["MongoDB", "PostgreSQL", "SQLite", "Prisma", "Mongoose", "Eloquent"],
        },
        {
          label: "الأمان والذكاء الاصطناعي وDevOps",
          items: ["JWT / OAuth / RBAC", "Joi وRate Limiting", "Google Gemini API", "Docker", "Git وVercel"],
        },
      ],
      projects: [
        makeProject(
          "cychess",
          "منصة شطرنج فورية متكاملة مع Stockfish 16 وMaia 2",
          [
            "بناء منصة لعب جماعي متكاملة تجمع واجهة React وTailwind مع خادم Node.js وSocket.io وقاعدة MongoDB.",
            "دمج تحليل Stockfish 16 في المتصفح مع خدمة FastAPI/PyTorch داخل Docker لنُسخ اللاعبين العصبية Maia 2.",
          ]
        ),
        makeProject(
          "rkgn",
          "مولّد بنى برمجية متعددة الأطر بالذكاء الاصطناعي",
          [
            "تطوير أداة متكاملة تحوّل وصف البيانات عبر Google Gemini إلى مشاريع Express وDjango وSpring Boot وLaravel قابلة للتنزيل.",
            "دمج معاينة Monaco Editor ومصادقة GitHub/Google عبر Passport والتصدير الفوري بـ JSZip.",
          ]
        ),
        makeProject(
          "chatly",
          "تطبيق مراسلة فورية ببنية MERN وصلاحيات RBAC",
          [
            "تطوير نظام ربط برموز اتصال خاصة ومؤشرات حضور فورية عبر Socket.io مع إدارة صلاحيات المشرفين المساعدين.",
          ]
        ),
        makeProject(
          "template-pharmacy",
          "منصة صيدلية عربية متكاملة بنظام RTL (صيدلية الجلاء)",
          [
            "تسليم متجر رعاية صحية عربي متكامل بـ React وTailwind وExpress وMongoDB مع معالجة صور الروشتات عبر Multer وSharp وImageKit.",
          ]
        ),
        makeProject(
          "crud-nodejs-auth",
          "واجهة Express REST محصّنة بالمصادقة ومعالجة الوسائط",
          [
            "تنفيذ دورة حياة JWT وصلاحيات الأدوار وتشفير bcrypt والتحقق بـ Joi وتحديد المعدّل ورفع الوسائط عبر ImageKit.",
          ]
        ),
      ],
      ...buildSharedContactBase("ar"),
    },
  },
};
