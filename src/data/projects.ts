export type ProjectTier = "flagship" | "featured" | "compact";

export type ProjectThemeId =
  | "cychess"
  | "rkgn"
  | "chatly"
  | "vision"
  | "cinema"
  | "vault"
  | "laravel"
  | "library"
  | "pharmacy"
  | "coffee";

export interface Project {
  id: string;
  priority: number;
  tier: ProjectTier;
  title: string;
  repoName: string;
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  category: string;
  themeId: ProjectThemeId;
  themeLabel: string;
  accentColor: string;
  secondaryColor: string;
  summary: string;
  fullDescription: string;
  highlights: string[];
  stack: string[];
}

// ليستة المشاريع كلها بتفاصيلها وألوانها ولينكات جيتهاب
export const projects: Project[] = [
  {
    id: "cychess",
    priority: 1,
    tier: "flagship",
    title: "cychess",
    repoName: "cychess",
    repoUrl: "https://github.com/omar-abdelrady63/cychess",
    liveUrl: "https://cychess.vercel.app/",
    liveLabel: "Play CyChess live",
    category: "Flagship · Real-Time Chess & AI",
    themeId: "cychess",
    themeLabel: "Obsidian Arena & Emerald Knight",
    accentColor: "#34B37B",
    secondaryColor: "#D97706",
    summary:
      "Live 1–60 min multiplayer chess platform with Stockfish 16 browser review, Swiss/Arena tournaments, and Maia 2 neural player clones.",
    fullDescription:
      "Full-stack real-time chess ecosystem pairing a React + Socket.io multiplayer arena with a FastAPI/PyTorch AI service running Stockfish 16 analysis and Maia 2 player-clone bots.",
    highlights: [
      "Live WebSocket game clocks, Swiss & Arena tournament brackets, and legal-move engine",
      "Local Stockfish 16 browser grading paired with FastAPI Maia 2 neural player clones",
      "Dockerized multi-service architecture backed by Express and MongoDB",
    ],
    stack: [
      "React",
      "Node.js",
      "Socket.io",
      "MongoDB",
      "FastAPI",
      "Stockfish 16",
    ],
  },
  {
    id: "rkgn",
    priority: 2,
    tier: "flagship",
    title: "RKGN",
    repoName: "RKGN",
    repoUrl: "https://github.com/omar-abdelrady63/RKGN",
    liveUrl: "https://rkgn.vercel.app/",
    liveLabel: "Launch RKGN generator",
    category: "Flagship · AI Architecture Generator",
    themeId: "rkgn",
    themeLabel: "Illuminated Code Monoliths",
    accentColor: "#10B981",
    secondaryColor: "#38BDF8",
    summary:
      "AI-enhanced backend project generator scaffolding Express, NestJS, Django, Spring Boot, and Laravel architectures with live Monaco preview.",
    fullDescription:
      "Interactive developer wizard that turns natural-language data models via Google Gemini into production-ready backend codebases with OAuth, JWT auth, Monaco Editor inspection, and one-click ZIP export.",
    highlights: [
      "Multi-framework EJS blueprint engine for Node.js, Python, Java, PHP, and C#",
      "Google Gemini schema generation with live Monaco Editor code inspection",
      "GitHub & Google OAuth via Passport plus instant JSZip project bundling",
    ],
    stack: [
      "React",
      "Material UI",
      "Monaco Editor",
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini AI",
    ],
  },
  {
    id: "chatly",
    priority: 3,
    tier: "flagship",
    title: "chatly",
    repoName: "chatly",
    repoUrl: "https://github.com/omar-abdelrady63/chatly",
    category: "Flagship · Real-Time Messenger",
    themeId: "chatly",
    themeLabel: "Electric Cyan Signal Planes",
    accentColor: "#38BDF8",
    secondaryColor: "#0D9488",
    summary:
      "MERN real-time messenger pairing private connection-code onboarding with moderated co-admin RBAC group channels.",
    fullDescription:
      "Code-based Socket.io communication platform supporting instant 1-to-1 pairing via unique user codes, live typing & presence indicators, and granular group admin permissions.",
    highlights: [
      "Unique user connection codes for private P2P room pairing",
      "Co-admin RBAC group management with kick, mute, and role controls",
      "Bi-directional Socket.io streams persisted with Express, JWT, and MongoDB",
    ],
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Socket.io",
      "MongoDB",
      "JWT",
    ],
  },
  {
    id: "face-to-screen-detector",
    priority: 4,
    tier: "featured",
    title: "face-to-screen detector",
    repoName: "face-to-screen-detector",
    repoUrl: "https://github.com/omar-abdelrady63/face-to-screen-detector",
    category: "Computer Vision & Automation",
    themeId: "vision",
    themeLabel: "Dual-Monitor Optical Studio",
    accentColor: "#06B6D4",
    secondaryColor: "#22D3EE",
    summary:
      "Hands-free dual-monitor focus switcher and air-gesture clicker powered by MediaPipe FaceMesh, Hands, and OpenCV.",
    fullDescription:
      "Real-time Python computer-vision utility tracking head orientation across sorted monitors to shift active screen focus automatically while recognizing raised-hand click gestures.",
    highlights: [
      "MediaPipe FaceMesh yaw tracking with cooldown-guarded multi-monitor switching",
      "MediaPipe Hands gesture recognition driving automated PyAutoGUI clicks",
    ],
    stack: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI", "ScreenInfo"],
  },
  {
    id: "movie-theater",
    priority: 5,
    tier: "featured",
    title: "Movie-Theater",
    repoName: "Movie-Theater",
    repoUrl: "https://github.com/omar-abdelrady63/Movie-Theater",
    liveUrl: "https://movie-theater-9esm-nine.vercel.app/",
    liveLabel: "Open Movie-Theater",
    category: "Media Discovery App",
    themeId: "cinema",
    themeLabel: "Curved Crimson Cinema Stage",
    accentColor: "#E11D48",
    secondaryColor: "#FB7185",
    summary:
      "TMDB-powered movie discovery storefront featuring instant catalog search, popular releases, and persistent favorites.",
    fullDescription:
      "Sleek React & Vite cinema browsing application integrating The Movie Database (TMDB) REST API for live popular films, instant query search, and context-managed favorite collections.",
    highlights: [
      "Live TMDB popular feed and debounced movie search integration",
      "React Router navigation with persistent favorites context state",
    ],
    stack: ["React", "Vite", "React Router", "TMDB API", "CSS3"],
  },
  {
    id: "crud-nodejs-auth",
    priority: 6,
    tier: "featured",
    title: "CRUD-NODEJS-with-authentication-and-authorization",
    repoName: "CRUD-NODEJS-with-authentication-and-authorization",
    repoUrl:
      "https://github.com/omar-abdelrady63/CRUD-NODEJS-with-authentication-and-authorization",
    category: "Backend Security API",
    themeId: "vault",
    themeLabel: "Emerald Titanium Security Vault",
    accentColor: "#10B981",
    secondaryColor: "#34D399",
    summary:
      "Hardened Express REST API implementing JWT auth lifecycles, role-restricted routes, Joi validation, rate limiting, and ImageKit uploads.",
    fullDescription:
      "Modular Node.js backend service enforcing bcrypt password hashing, stateless JWT verification, role-based authorization middleware, express-rate-limit protection, and Multer + ImageKit media storage.",
    highlights: [
      "Role-restricted routes with JWT auth, bcrypt hashing, and rate limiting",
      "Schema validation via Joi / express-validator and ImageKit media pipeline",
    ],
    stack: [
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Bcrypt",
      "Joi",
      "ImageKit",
    ],
  },
  {
    id: "crud-php-laravel",
    priority: 7,
    tier: "compact",
    title: "CRUD-Operations-using-PHP-laravel",
    repoName: "CRUD-Operations-using-PHP-laravel",
    repoUrl:
      "https://github.com/omar-abdelrady63/CRUD-Operations-using-PHP-laravel",
    category: "Backend MVC Architecture",
    themeId: "laravel",
    themeLabel: "Coral Glass MVC Tiers",
    accentColor: "#F43F5E",
    secondaryColor: "#FB923C",
    summary:
      "Laravel 12 MVC CRUD suite managing Users, Posts, Categories, and Flights with Eloquent ORM, Blade views, and Tailwind CSS.",
    fullDescription:
      "Full Laravel 12 web application structured with resourceful controllers, Eloquent models, database migrations, and Vite-bundled Tailwind CSS + Blade templates.",
    highlights: [
      "Multi-resource Eloquent CRUD across Users, Posts, Categories, and Flights",
      "PHP 8.2 server validation paired with Laravel Vite and Tailwind CSS 4",
    ],
    stack: [
      "PHP 8.2",
      "Laravel 12",
      "Blade",
      "Tailwind CSS",
      "Vite",
      "SQLite",
    ],
  },
  {
    id: "book-store",
    priority: 8,
    tier: "compact",
    title: "Book-Store",
    repoName: "Book-Store",
    repoUrl: "https://github.com/omar-abdelrady63/Book-Store",
    category: "Full-Stack Storefront",
    themeId: "library",
    themeLabel: "Warm Amber Exhibition Plinth",
    accentColor: "#F59E0B",
    secondaryColor: "#FCD34D",
    summary:
      "Flask and SQLAlchemy digital bookstore featuring user authentication, seeded inventory dashboard, category browsing, and cart workflows.",
    fullDescription:
      "Python Flask web application combining SQLAlchemy relational models, SQLite storage, Jinja templates, and custom interactive frontend styling for book discovery and cart checkout.",
    highlights: [
      "Flask blueprint routing with SQLAlchemy inventory & user models",
      "Authenticated dashboard, category filtering, and interactive cart state",
    ],
    stack: [
      "Python",
      "Flask",
      "SQLAlchemy",
      "SQLite",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
  },
  {
    id: "template-pharmacy",
    priority: 9,
    tier: "compact",
    title: "template-pharmacy",
    repoName: "template-pharmacy",
    repoUrl: "https://github.com/omar-abdelrady63/template-pharmacy",
    category: "Healthcare Full-Stack",
    themeId: "pharmacy",
    themeLabel: "Surgical Teal Clinical Monolith",
    accentColor: "#14B8A6",
    secondaryColor: "#5EEAD4",
    summary:
      "Full-stack RTL Arabic pharmacy platform (Alglaa Pharmacy) with product catalog, prescription uploads, order tracking, and admin controls.",
    fullDescription:
      "End-to-end MERN healthcare storefront localized in RTL Arabic featuring React + Tailwind UI, Express APIs, Sharp + ImageKit prescription image processing, and role-managed orders.",
    highlights: [
      "RTL Arabic storefront with prescription upload via Multer, Sharp, and ImageKit",
      "Express + MongoDB backend supporting catalog, orders, and admin management",
    ],
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Sharp",
      "ImageKit",
    ],
  },
  {
    id: "bean-scene",
    priority: 10,
    tier: "compact",
    title: "Bean-Scene",
    repoName: "Bean-Scene",
    repoUrl: "https://github.com/omar-abdelrady63/Bean-Scene",
    liveUrl: "https://omar-abdelrady63.github.io/Bean-Scene/",
    liveLabel: "Visit Bean-Scene",
    category: "Specialty Roastery UI",
    themeId: "coffee",
    themeLabel: "Dark Roast Espresso Studio",
    accentColor: "#D97706",
    secondaryColor: "#F59E0B",
    summary:
      "Warm artisanal coffeehouse landing experience showcasing specialty roast menus, discovery sections, and responsive storefront polish.",
    fullDescription:
      "Crafted specialty coffee storefront built with semantic HTML5, custom CSS3 dark-roast styling, Bootstrap 5 grid responsiveness, and interactive vanilla JavaScript controls.",
    highlights: [
      "Editorial roastery menu layout with custom dark-roast warmth palette",
      "Responsive Bootstrap 5 sections and interactive storefront navigation",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"],
  },
];
