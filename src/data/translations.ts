import { profile } from "@/data/profile";
import { projects, type ProjectThemeId } from "@/data/projects";
import { timeline } from "@/data/timeline";
import type { Locale } from "@/lib/preferences";

// قاموس الموقع كله عربي وإنجليزي عشان محدش يحس إنه غريب
export const PROJECT_LIGHT_ACCENTS: Record<ProjectThemeId, string> = {
  cychess: "#047857",
  rkgn: "#047857",
  chatly: "#0369A1",
  vision: "#0E7490",
  cinema: "#BE123C",
  vault: "#047857",
  laravel: "#BE123C",
  library: "#B45309",
  pharmacy: "#0F766E",
  coffee: "#B45309",
};

export interface ProjectTranslation {
  category: string;
  themeLabel: string;
  summary: string;
  fullDescription: string;
  highlights: string[];
  liveLabel?: string;
}

export interface TimelineTranslation {
  period: string;
  title: string;
  organization: string;
  description: string;
  certTitle?: string;
  certIssuer?: string;
  certDate?: string;
}

export interface TranslationDictionary {
  profile: {
    name: string;
    role: string;
    subheadline: string;
    location: string;
    availability: string;
    mascotAttribution: string;
  };
  nav: {
    skipToContent: string;
    primaryAria: string;
    projects: string;
    timeline: string;
    stack: string;
    contact: string;
    compatibility: string;
    arcade: string;
    github: string;
    openMenu: string;
    closeMenu: string;
    switchToArabic: string;
    switchToEnglish: string;
    switchToLight: string;
    switchToDark: string;
  };
  hero: {
    exploreWork: string;
    checkCompatibility: string;
    github: string;
    linkedin: string;
  };
  projects: {
    heading: string;
    reducedMotionIntro: string;
    caveIntro: string;
    prevStation: string;
    nextStation: string;
    repoAria: (title: string) => string;
    repoTitle: string;
    liveLabel: string;
    liveFallbackAria: (title: string) => string;
    liveFallbackTitle: string;
    scrollHint: string;
    railAria: string;
    jumpToStation: (index: number, title: string) => string;
    stationSrPrefix: (index: number, title: string, summary: string) => string;
    items: Record<string, ProjectTranslation>;
  };
  timeline: {
    heading: string;
    intro: string;
    experience: string;
    education: string;
    inspectCertificate: string;
    openPreviewAria: (title: string) => string;
    thumbnailAlt: (title: string) => string;
    closeCertificateAria: string;
    certificateAlt: (title: string, issuer: string, date: string) => string;
    items: Record<string, TimelineTranslation>;
  };
  stack: {
    heading: string;
    subtitle: string;
    play: string;
    pause: string;
    playAria: string;
    pauseAria: string;
  };
  contact: {
    heading: string;
    intro: string;
    directEmail: string;
    sendEmail: string;
    copyEmail: string;
    copied: string;
    copyFailed: string;
    checkCompatibility: string;
    github: string;
    linkedin: string;
  };
  globe: {
    location: string;
    remoteBadge: string;
    timezoneStatus: string;
    playGlobe: string;
    pauseGlobe: string;
    canvasAria: string;
  };
  scene: {
    playMotion: string;
    pauseMotion: string;
    playArcade: string;
  };
  footer: {
    github: string;
    linkedin: string;
    backToTop: string;
  };
}

export const translations: Record<Locale, TranslationDictionary> = {
  en: {
    profile: {
      name: profile.name,
      role: profile.role,
      subheadline: profile.subheadline,
      location: profile.location,
      availability: profile.availability,
      mascotAttribution: profile.mascotAttribution,
    },
    nav: {
      skipToContent: "Skip to content",
      primaryAria: "Primary",
      projects: "Projects",
      timeline: "Timeline",
      stack: "Stack",
      contact: "Contact",
      compatibility: "Compatibility",
      arcade: "Arcade",
      github: "GitHub",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      switchToArabic: "Switch language to Arabic",
      switchToEnglish: "Switch language to English",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
    },
    hero: {
      exploreWork: "Explore work",
      checkCompatibility: "Am I Compatible?",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    projects: {
      heading: "Selected Projects",
      reducedMotionIntro:
        "Ten engineering builds ordered from flagship real-time platforms to backend architectures and storefront interfaces.",
      caveIntro:
        "Scroll to glide through the 3D cave stations — each showcase frames a live architecture, stack, and repository link.",
      prevStation: "Previous project station",
      nextStation: "Next project station",
      repoAria: (title) => `View ${title} repository on GitHub`,
      repoTitle: "View on GitHub",
      liveLabel: "Live",
      liveFallbackAria: (title) => `Open ${title} live deployment`,
      liveFallbackTitle: "Open live site",
      scrollHint: "Scroll to advance",
      railAria: "Project cave stations",
      jumpToStation: (index, title) => `Jump to station ${index}: ${title}`,
      stationSrPrefix: (index, title, summary) =>
        `Station ${index}: ${title} — ${summary}`,
      items: Object.fromEntries(
        projects.map((p) => [
          p.id,
          {
            category: p.category,
            themeLabel: p.themeLabel,
            liveLabel: p.liveLabel,
            summary: p.summary,
            fullDescription: p.fullDescription,
            highlights: p.highlights,
          },
        ])
      ),
    },
    timeline: {
      heading: "Experience & Education",
      intro:
        "Scroll through each milestone to inspect academic foundations, intensive bootcamps, certificates, and coaching experience.",
      experience: "Experience",
      education: "Education",
      inspectCertificate: "Inspect certificate",
      openPreviewAria: (title) => `Open ${title} preview`,
      thumbnailAlt: (title) => `${title} thumbnail`,
      closeCertificateAria: "Close certificate preview",
      certificateAlt: (title, issuer, date) =>
        `${title} certificate from ${issuer} (${date})`,
      items: Object.fromEntries(
        timeline.map((entry) => [
          entry.id,
          {
            period: entry.period,
            title: entry.title,
            organization: entry.organization,
            description: entry.description,
            ...(entry.certificate
              ? {
                certTitle: entry.certificate.title,
                certIssuer: entry.certificate.issuer,
                certDate: entry.certificate.date,
              }
              : {}),
          },
        ])
      ),
    },
    stack: {
      heading: "Tech Stack",
      subtitle: "Core technologies powering each production build",
      play: "Play",
      pause: "Pause",
      playAria: "Play tech stack carousel",
      pauseAria: "Pause tech stack carousel",
    },
    contact: {
      heading: "Get in Touch",
      intro:
        "Based in Port Said, Egypt and open to Global Remote full-stack engineering roles, product builds, and technical collaborations.",
      directEmail: "Direct email",
      sendEmail: "Send email",
      copyEmail: "Copy email",
      copied: "Copied",
      copyFailed: "Copy failed",
      checkCompatibility: "Am I Compatible?",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    globe: {
      location: "Port Said, Egypt",
      remoteBadge: "Global Remote",
      timezoneStatus: "UTC+2 · Global Remote Available",
      playGlobe: "Play globe",
      pauseGlobe: "Pause globe",
      canvasAria:
        "Interactive globe highlighting Port Said, Egypt and global remote availability",
    },
    scene: {
      playMotion: "Play 3D motion",
      pauseMotion: "Pause 3D motion",
      playArcade: "Play Zero-G Dash",
    },
    footer: {
      github: "GitHub",
      linkedin: "LinkedIn",
      backToTop: "Back to top",
    },
  },

  ar: {
    profile: {
      name: "عمر علي عبدالراضي",
      role: "مطوّر ويب متكامل",
      subheadline:
        "أبني تطبيقات ويب قابلة للتوسع، ومنصات مدعومة بالذكاء الاصطناعي، وأنظمة فورية بهندسة برمجية نظيفة وتجربة مستخدم سلسة.",
      location: "بورسعيد، مصر",
      availability: "العمل عن بُعد عالمياً",
      mascotAttribution: "النموذج ثلاثي الأبعاد: كسلان رائد فضاء مخصّص",
    },
    nav: {
      skipToContent: "انتقل إلى المحتوى",
      primaryAria: "التنقل الرئيسي",
      projects: "المشاريع",
      timeline: "المسار الزمني",
      stack: "التقنيات",
      contact: "تواصل معي",
      compatibility: "فحص التوافق",
      arcade: "لعبة الفضاء",
      github: "GitHub",
      openMenu: "فتح قائمة التنقل",
      closeMenu: "إغلاق قائمة التنقل",
      switchToArabic: "التبديل إلى العربية",
      switchToEnglish: "Switch language to English",
      switchToLight: "التبديل إلى الوضع الفاتح",
      switchToDark: "التبديل إلى الوضع الداكن",
    },
    hero: {
      exploreWork: "استكشف أعمالي",
      checkCompatibility: "هل أنا مناسب لشركتك؟",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    projects: {
      heading: "مشاريع مختارة",
      reducedMotionIntro:
        "عشر تجارب هندسية مرتّبة من المنصات الفورية الرئيسية إلى البنى الخلفية وواجهات المتاجر.",
      caveIntro:
        "مرّر للانسياب عبر محطات الكهف ثلاثية الأبعاد — كل محطة تستعرض البنية التقنية والتقنيات ورابط المستودع.",
      prevStation: "المحطة السابقة",
      nextStation: "المحطة التالية",
      repoAria: (title) => `عرض مستودع ${title} على GitHub`,
      repoTitle: "عرض على GitHub",
      liveLabel: "معاينة حية",
      liveFallbackAria: (title) => `فتح النسخة الحية من ${title}`,
      liveFallbackTitle: "فتح الموقع المباشر",
      scrollHint: "مرّر للمتابعة",
      railAria: "محطات كهف المشاريع",
      jumpToStation: (index, title) => `الانتقال إلى المحطة ${index}: ${title}`,
      stationSrPrefix: (index, title, summary) =>
        `المحطة ${index}: ${title} — ${summary}`,
      items: {
        cychess: {
          category: "مشروع رئيسي · شطرنج فوري وذكاء اصطناعي",
          themeLabel: "ساحة الأوبسيديان والفارس الزمردي",
          liveLabel: "العب CyChess مباشرة",
          summary:
            "منصة شطرنج جماعية فورية (1–60 دقيقة) مع تحليل Stockfish 16 في المتصفح وبطولات سويسرية وأرينا ونُسخ لاعبين عصبية Maia 2.",
          fullDescription:
            "منظومة شطرنج فورية متكاملة تجمع بين ساحة لعب جماعي بـ React وSocket.io وخدمة ذكاء اصطناعي عبر FastAPI/PyTorch لتشغيل تحليل Stockfish 16 وبوتات Maia 2.",
          highlights: [
            "ساعات لعب فورية عبر WebSocket وجداول بطولات Swiss وArena ومحرك نقلات قانوني",
            "تقييم محلي عبر Stockfish 16 في المتصفح مع نُسخ لاعبين عصبية Maia 2 عبر FastAPI",
            "بنية متعددة الخدمات داخل Docker مدعومة بـ Express وMongoDB",
          ],
        },
        rkgn: {
          category: "مشروع رئيسي · مولّد بنى برمجية بالذكاء الاصطناعي",
          themeLabel: "مسلّات الشيفرة المضيئة",
          liveLabel: "تشغيل مولّد RKGN",
          summary:
            "مولّد مشاريع خلفية معزّز بالذكاء الاصطناعي يُنشئ هياكل Express  وDjango وSpring Boot وLaravel مع معاينة Monaco فورية.",
          fullDescription:
            "أداة تفاعلية للمطورين تحوّل نماذج البيانات المكتوبة بلغة طبيعية عبر Google Gemini إلى قواعد برمجية جاهزة للإنتاج مع OAuth وJWT ومعاينة Monaco وتصدير ZIP بضغطة واحدة.",
          highlights: [
            "محرك قوالب EJS متعدد الأطر لـ Node.js وPython وJava وPHP وC#",
            "توليد مخططات البيانات عبر Google Gemini مع فحص حي للشيفرة داخل Monaco Editor",
            "مصادقة GitHub وGoogle عبر Passport مع حزم المشاريع فورياً بواسطة JSZip",
          ],
        },
        chatly: {
          category: "مشروع رئيسي · مراسلة فورية",
          themeLabel: "ألواح الإشارة السماوية الكهربائية",
          summary:
            "تطبيق مراسلة فورية ببنية MERN يجمع بين الربط عبر رمز اتصال خاص وقنوات مجموعات بإدارة صلاحيات متعدّدة.",
          fullDescription:
            "منصة تواصل فورية عبر Socket.io تدعم الاقتران المباشر برمز مستخدم فريد، ومؤشرات الكتابة والحضور الفعلي، وصلاحيات دقيقة لإدارة المجموعات.",
          highlights: [
            "رموز اتصال فريدة لربط غرف المحادثة الخاصة بشكل فوري",
            "إدارة مجموعات بنظام RBAC للمشرفين المساعدين مع الطرد والكتم وتعديل الأدوار",
            "تدفقات Socket.io ثنائية الاتجاه محفوظة عبر Express وJWT وMongoDB",
          ],
        },
        "face-to-screen-detector": {
          category: "رؤية حاسوبية وأتمتة",
          themeLabel: "استوديو البصريات ثنائي الشاشة",
          summary:
            "مبدّل تركيز بين شاشتين بدون لمس ونقرات إيمائية في الهواء باستخدام MediaPipe FaceMesh وHands وOpenCV.",
          fullDescription:
            "أداة رؤية حاسوبية فورية بلغة Python تتتبع اتجاه الرأس لنقل التركيز تلقائياً بين الشاشات مع التعرّف على إيماءات اليد لتنفيذ النقرات.",
          highlights: [
            "تتبّع التفاف الرأس عبر MediaPipe FaceMesh مع تبديل شاشات محمي بفترة تهدئة",
            "التعرّف على إيماءات اليد عبر MediaPipe Hands لتنفيذ نقرات PyAutoGUI تلقائياً",
          ],
        },
        "movie-theater": {
          category: "تطبيق استكشاف وسائط",
          themeLabel: "منصة سينما قرمزية منحنية",
          liveLabel: "فتح Movie-Theater",
          summary:
            "واجهة استكشاف أفلام مدعومة بـ TMDB تضم بحثاً فورياً في الفهرس وأشهر الإصدارات وقائمة مفضلة محفوظة.",
          fullDescription:
            "تطبيق React وVite أنيق لتصفح السينما يتكامل مع واجهة TMDB لعرض الأفلام الرائجة والبحث اللحظي وإدارة المفضلة عبر React Context.",
          highlights: [
            "بث مباشر لأشهر أفلام TMDB مع بحث فوري محسّن الاستجابة",
            "توجيه عبر React Router مع حفظ حالة المفضلة",
          ],
        },
        "crud-nodejs-auth": {
          category: "واجهة خلفية وأمن برمجي",
          themeLabel: "خزنة الأمان الزمردية التيتانيوم",
          summary:
            "واجهة Express REST محصّنة تدير دورة حياة JWT والمسارات المقيدة بالأدوار والتحقق عبر Joi وتحديد المعدّل ورفع الوسائط عبر ImageKit.",
          fullDescription:
            "خدمة Node.js معيارية تفرض تشفير كلمات المرور بـ bcrypt، والتحقق من JWT، وصلاحيات الأدوار، وحماية express-rate-limit، وتخزين الوسائط عبر Multer وImageKit.",
          highlights: [
            "مسارات مقيدة بالأدوار مع مصادقة JWT وتشفير bcrypt وحماية تحديد المعدّل",
            "التحقق من المدخلات عبر Joi وexpress-validator ومعالجة الوسائط بـ ImageKit",
          ],
        },
        "crud-php-laravel": {
          category: "هندسة MVC خلفية",
          themeLabel: "طبقات زجاج المرجان MVC",
          summary:
            "حزمة CRUD متكاملة بـ Laravel 12 لإدارة المستخدمين والمنشورات والفئات والرحلات باستخدام Eloquent وBlade وTailwind CSS.",
          fullDescription:
            "تطبيق ويب متكامل بـ Laravel 12 مبني بوحدات تحكم قياسية ونماذج Eloquent وترحيلات قاعدة البيانات وقوالب Blade المدمجة مع Vite وTailwind CSS.",
          highlights: [
            "عمليات Eloquent CRUD متعددة الموارد للمستخدمين والمنشورات والفئات والرحلات",
            "تحقق خادمي بـ PHP 8.2 متكامل مع Laravel Vite وTailwind CSS 4",
          ],
        },
        "book-store": {
          category: "متجر إلكتروني متكامل",
          themeLabel: "منصة العرض الكهرمانية الدافئة",
          summary:
            "متجر كتب رقمي بـ Flask وSQLAlchemy يضم مصادقة المستخدمين ولوحة مخزون وتصفح الفئات وسلة التسوق.",
          fullDescription:
            "تطبيق ويب بـ Python Flask يجمع بين نماذج SQLAlchemy العلائقية وقاعدة SQLite وقوالب Jinja وتصميم واجهة تفاعلي لتصفح الكتب وإتمام الطلبات.",
          highlights: [
            "توجيه Flask Blueprints مع نماذج SQLAlchemy للمخزون والمستخدمين",
            "لوحة إدارة مصادَق عليها وتصفية حسب الفئات وإدارة تفاعلية لسلة المشتريات",
          ],
        },
        "template-pharmacy": {
          category: "منصة رعاية صحية متكاملة",
          themeLabel: "المجسّم السريري الفيروزي",
          summary:
            "منصة صيدلية عربية متكاملة (صيدلية الجلاء) تدعم العربية RTL، مع كتالوج منتجات ورفع الروشتات وتتبع الطلبات ولوحة إدارة.",
          fullDescription:
            "متجر رعاية صحية متكامل ببنية MERN مصمم بالكامل للغة العربية RTL، يجمع بين واجهة React وTailwind وواجهات Express ومعالجة صور الروشتات عبر Sharp وImageKit.",
          highlights: [
            "واجهة عربية RTL متكاملة مع رفع ومعالجة الروشتات عبر Multer وSharp وImageKit",
            "خادم Express وMongoDB لدعم الكتالوج والطلبات وإدارة الصلاحيات",
          ],
        },
        "bean-scene": {
          category: "واجهة محمصة قهوة مختصة",
          themeLabel: "استوديو الإسبريسو المحمّص",
          liveLabel: "زيارة Bean-Scene",
          summary:
            "تجربة هبوط دافئة لمقهى مختص تعرض قوائم التحميص المختارة وأقسام الاستكشاف بتصميم متجاوب أنيق.",
          fullDescription:
            "واجهة متجر قهوة مختصة مبنية بـ HTML5 الدلالي وتنسيقات CSS3 الدافئة ونظام شبكة Bootstrap 5 المتجاوب مع تفاعلات JavaScript سلسة.",
          highlights: [
            "تخطيط تحريري لقوائم القهوة بلوحة ألوان محمّصة دافئة",
            "أقسام متجاوبة بـ Bootstrap 5 وتنقّل تفاعلي سلس",
          ],
        },
      },
    },
    timeline: {
      heading: "الخبرات والتعليم",
      intro:
        "تصفّح كل محطة لاستعراض الأساس الأكاديمي والمعسكرات التدريبية المكثّفة والشهادات وخبرة التدريب.",
      experience: "خبرة عملية",
      education: "تعليم وتدريب",
      inspectCertificate: "معاينة الشهادة",
      openPreviewAria: (title) => `فتح معاينة شهادة ${title}`,
      thumbnailAlt: (title) => `صورة مصغّرة لشهادة ${title}`,
      closeCertificateAria: "إغلاق معاينة الشهادة",
      certificateAlt: (title, issuer, date) =>
        `شهادة ${title} من ${issuer} (${date})`,
      items: {
        "scu-cs": {
          period: "2023 - 2027",
          title: "كلية الحاسبات والمعلومات",
          organization: "جامعة قناة السويس",
          description:
            "دراسة علوم الحاسب. التخرج المتوقع عام 2027. التقدير العام: C+.",
        },
        "iti-php-2024": {
          period: "2024",
          title: "معسكر تطوير الويب المتكامل PHP",
          organization: "معهد ITI بورسعيد",
          description:
            "برنامج تدريبي مكثّف لمدة 120 ساعة في لغة PHP وتطوير الويب المتكامل.",
          certTitle: "معسكر تطوير الويب المتكامل PHP",
          certIssuer: "معهد ITI بورسعيد",
          certDate: "2024",
        },
        "iti-php-2025": {
          period: "يوليو 2025",
          title: "معسكر PHP المتكامل (تعمّق متقدم)",
          organization: "معهد ITI بورسعيد",
          description: "ترسيخ متقدم لمهارات PHP وتطوير الأنظمة الخلفية.",
          certTitle: "معسكر PHP المتكامل (تعمّق متقدم)",
          certIssuer: "معهد ITI بورسعيد",
          certDate: "يوليو 2025",
        },
        "nti-web-2025": {
          period: "منتصف يوليو 2025",
          title: "دورة تصميم مواقع الويب",
          organization: "المعهد القومي للاتصالات NTI",
          description:
            "تركيز على تصميم واجهات وتجربة المستخدم UI/UX وتطوير الواجهات الأمامية.",
          certTitle: "دورة تصميم مواقع الويب",
          certIssuer: "المعهد القومي للاتصالات NTI",
          certDate: "منتصف يوليو 2025",
        },
        "iti-node-2025": {
          period: "أغسطس 2025",
          title: "معسكر تطوير الخوادم Node.js",
          organization: "معهد ITI الإسماعيلية",
          description:
            "برنامج مكثّف لمدة 163 ساعة لإتقان تطوير الخوادم بـ Node.js.",
          certTitle: "معسكر تطوير الخوادم Node.js",
          certIssuer: "معهد ITI الإسماعيلية",
          certDate: "أغسطس 2025",
        },
        "thinktree-coach": {
          period: "يونيو 2026 - ديسمبر 2026",
          title: "مدرّب شطرنج (المستوى البرونزي)",
          organization: "ThinkTree",
          description:
            "تدريب الأطفال والناشئين من عمر 5 إلى 18 عاماً على الشطرنج من المستوى المبتدئ إلى المتوسط.",
        },
      },
    },
    stack: {
      heading: "التقنيات والأدوات",
      subtitle: "التقنيات الأساسية التي تقوم عليها مشاريعي الإنتاجية",
      play: "تشغيل",
      pause: "إيقاف",
      playAria: "تشغيل شريط التقنيات",
      pauseAria: "إيقاف شريط التقنيات مؤقتاً",
    },
    contact: {
      heading: "تواصل معي",
      intro:
        "مقيم في بورسعيد، مصر، ومتاح للعمل عن بُعد عالمياً في وظائف هندسة البرمجيات المتكاملة وبناء المنتجات والتعاون التقني.",
      directEmail: "البريد الإلكتروني المباشر",
      sendEmail: "إرسال رسالة",
      copyEmail: "نسخ البريد",
      copied: "تم النسخ",
      copyFailed: "تعذّر النسخ",
      checkCompatibility: "هل أنا مناسب لشركتك؟",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    globe: {
      location: "بورسعيد، مصر",
      remoteBadge: "العمل عن بُعد عالمياً",
      timezoneStatus: "UTC+2 · متاح للعمل عن بُعد عالمياً",
      playGlobe: "تشغيل الكرة",
      pauseGlobe: "إيقاف الكرة",
      canvasAria:
        "كرة أرضية تفاعلية تُبرز موقع بورسعيد، مصر وإتاحة العمل عن بُعد عالمياً",
    },
    scene: {
      playMotion: "تشغيل الحركة ثلاثية الأبعاد",
      pauseMotion: "إيقاف الحركة ثلاثية الأبعاد",
      playArcade: "انطلاقة الفضاء",
    },
    footer: {
      github: "GitHub",
      linkedin: "LinkedIn",
      backToTop: "العودة للأعلى",
    },
  },
};
