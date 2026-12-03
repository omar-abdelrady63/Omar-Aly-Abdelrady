import type { TechId } from "@/data/tech-stack";

interface TechLogoProps {
  id: TechId;
  className?: string;
}

// لوجوهات التقنيات مرسومة كود مباشر عشان تبقى خفيفة ومتبكسلش
export function TechLogo({ id, className = "size-9" }: TechLogoProps) {
  switch (id) {
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="nextjs-tail" x1="10.8" y1="11.6" x2="18.2" y2="20.4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="nextjs-bar" x1="15.4" y1="7.2" x2="15.4" y2="14.6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="10.2" fill="#090D16" stroke="#E2E8F0" strokeOpacity="0.28" strokeWidth="1" />
          <path
            d="M8.6 16.3V7.7h1.45l7.45 9.8-1.18.88-6.27-8.24v6.16H8.6Z"
            fill="url(#nextjs-tail)"
          />
          <rect x="14.65" y="7.7" width="1.4" height="6.8" fill="url(#nextjs-bar)" />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.05" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.25">
            <ellipse cx="12" cy="12" rx="10" ry="3.9" />
            <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <path
            d="M6.4 11.4h5.3M9.05 11.4v7.1M18.3 12.6c-.6-.55-1.3-.85-2.15-.85-1.25 0-2.15.62-2.15 1.68 0 1.05.72 1.48 2.2 1.98 1.38.46 2.18.92 2.18 2.1 0 1.25-1.05 2.05-2.62 2.05-1.12 0-2.1-.38-2.76-1.02"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2.2 20.5 7.1v9.8L12 21.8l-8.5-4.9V7.1L12 2.2Z"
            fill="#5FA04E"
          />
          <path
            d="M12 17.6c-2.2 0-3.55-.88-3.82-2.45h1.82c.18.68.82 1.06 2 1.06 1.22 0 1.88-.42 1.88-1.04 0-.55-.38-.82-1.58-.98l-1.15-.16c-1.88-.24-2.85-1.06-2.85-2.44 0-1.62 1.36-2.68 3.55-2.68 2.06 0 3.36.92 3.58 2.38h-1.82c-.18-.62-.75-.98-1.78-.98-1.1 0-1.72.4-1.72.98 0 .52.4.78 1.56.94l1.15.16c1.92.26 2.9 1.04 2.9 2.48 0 1.66-1.38 2.73-3.72 2.73Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "express":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M2.2 13.8c0-3 1.75-5.15 4.25-5.15 2.35 0 3.9 1.85 3.9 4.7v.6H3.75c.18 1.8 1.28 2.95 2.92 2.95 1.15 0 2.08-.45 2.72-1.22l1.02.9c-.88 1.12-2.16 1.74-3.78 1.74-2.68 0-4.43-1.85-4.43-4.52Zm6.65-.95c-.14-1.65-1.04-2.75-2.42-2.75-1.45 0-2.42 1.08-2.64 2.75h5.06ZM12.7 8.9h1.68l2.58 3.62L19.55 8.9h1.65l-3.42 4.65 3.62 4.82h-1.7l-2.76-3.76-2.75 3.76h-1.68l3.6-4.82L12.7 8.9Z"
            fill="currentColor"
          />
        </svg>
      );



    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12.22 2.1c.18.35 4.58 5.2 4.58 10.6 0 3.72-2.06 6.72-4.32 8.24-.18.12-.36.22-.48.28v1.68h-.62v-1.68c-.12-.06-.3-.16-.48-.28-2.26-1.52-4.32-4.52-4.32-8.24 0-5.4 4.4-10.25 4.58-10.6.16-.3.36-.3.52 0h.54Z"
            fill="#47A248"
          />
          <path
            d="M12 2.25v18.88c2.2-1.52 4.18-4.46 4.18-8.13 0-5.15-3.95-9.95-4.18-10.75Z"
            fill="#59B85A"
          />
          <path
            d="M12 10.5v10.5"
            stroke="#E2F5E3"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M16.8 4.4c-1.7-1.1-3.9-1-4.8-.6-.9-.4-3.1-.5-4.8.6C4.7 6 4.2 9.4 5.3 12.6c.7 2.1 2.2 3.7 3.9 4.2l.4 3.4c.1.7.7 1.2 1.4 1.2h1.2c.6 0 1.1-.4 1.2-1l.4-2.5c.8-.1 1.5-.3 2.1-.7.7.9 1.7 1.3 2.6 1 .9-.3 1.4-1.2 1.2-2.2-.2-.9-.9-1.5-1.6-1.5-.4 0-.7.1-1 .4.4-1 .6-2.1.6-3.3 0-3.3-.6-5.7-1.9-7.2Z"
            fill="#336791"
          />
          <path
            d="M8.5 7.4c-1.3.4-2.1 1.9-1.7 3.9.3 1.4 1.2 2.6 2.1 3M15.5 7.4c1.3.4 2.1 1.9 1.7 3.9-.3 1.4-1.2 2.6-2.1 3"
            fill="none"
            stroke="#93C5FD"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <circle cx="10.2" cy="9.4" r="0.85" fill="#FFFFFF" />
          <circle cx="13.8" cy="9.4" r="0.85" fill="#FFFFFF" />
          <path
            d="M12 11.4v4.4c0 1.4-.2 3-.6 4"
            fill="none"
            stroke="#DBEAFE"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );

    case "prisma":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M19.86 16.58 13.08 2.62a1.12 1.12 0 0 0-1.98-.06L3.94 15.16a1.1 1.1 0 0 0 .12 1.26l3.92 4.74a1.12 1.12 0 0 0 1.16.36l9.94-2.92a1.1 1.1 0 0 0 .78-2.02Zm-2.55.5-6.64 1.96 1.75-12.3 4.89 10.34Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "php":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10.8" ry="6.2" fill="#777BB4" />
          <path
            d="M5.4 14.8 6.45 9.6h2.25c1.12 0 1.65.58 1.44 1.6-.22 1.06-.98 1.65-2.15 1.65H6.85l-.4 1.95H5.4Zm1.64-2.88h.92c.62 0 1-.28 1.1-.8.1-.5-.15-.76-.75-.76h-.92l-.35 1.56Zm3.68 2.88 1.38-6.8h1.05l-.44 2.15h1.2c1.1 0 1.55.55 1.35 1.55l-.62 3.1h-1.06l.58-2.9c.1-.5-.08-.78-.62-.78h-.98l-.78 3.68h-1.06Zm5.02 0 1.05-5.2h2.25c1.12 0 1.65.58 1.44 1.6-.22 1.06-.98 1.65-2.15 1.65h-1.14l-.4 1.95h-1.05Zm1.64-2.88h.92c.62 0 1-.28 1.1-.8.1-.5-.15-.76-.75-.76h-.92l-.35 1.56Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "laravel":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M21.4 8.2a.6.6 0 0 0-.3-.52l-3.6-2.08a.6.6 0 0 0-.6 0l-3.6 2.08a.6.6 0 0 0-.3.52v4.14l-3 1.73V6.05a.6.6 0 0 0-.3-.52L6.1 3.45a.6.6 0 0 0-.6 0L1.9 5.53a.6.6 0 0 0-.3.52v8.3c0 .21.11.41.3.52l7.2 4.16c.19.11.42.11.6 0l3.6-2.08 3.6 2.08c.19.11.41.11.6 0l3.6-2.08a.6.6 0 0 0 .3-.52V8.2Zm-12 9.48-6.6-3.81V7.09l3.3 1.9v5.48c0 .21.11.41.3.52l3.6 2.08-.6.61Zm.9-4.14L7 11.63V7.09l3.3-1.9v8.35Zm6.9 4.14-3-1.73 3-1.73 3 1.73-3 1.73Zm3.3-3.15-3-1.73V8.72l3-1.73v7.54Z"
            fill="#FF2D20"
          />
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M11.88 2.4c-3.12 0-2.92 1.35-2.92 1.35v2.05h3.02v.62H6.42c-1.84 0-3.45 1.11-3.45 3.23 0 2.12 1.4 3.42 3.16 3.42h1.36v-1.72c0-1.66 1.42-3.05 3.1-3.05h4.18c1.45 0 2.55-1.15 2.55-2.6V4.95c0-1.56-1.32-2.55-3.44-2.55h-2Zm-1.55 1.46a.62.62 0 1 1 0 1.24.62.62 0 0 1 0-1.24Z"
            fill="#3776AB"
          />
          <path
            d="M12.12 21.6c3.12 0 2.92-1.35 2.92-1.35v-2.05h-3.02v-.62h5.56c1.84 0 3.45-1.11 3.45-3.23 0-2.12-1.4-3.42-3.16-3.42h-1.36v1.72c0 1.66-1.42 3.05-3.1 3.05H9.23c-1.45 0-2.55 1.15-2.55 2.6v.75c0 1.56 1.32 2.55 3.44 2.55h2Zm1.55-1.46a.62.62 0 1 1 0-1.24.62.62 0 0 1 0 1.24Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "docker":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M13.6 9.8h2.2v2.1h-2.2V9.8Zm-2.7 0h2.2v2.1h-2.2V9.8Zm-2.7 0h2.2v2.1H8.2V9.8Zm-2.7 0h2.2v2.1H5.5V9.8Zm2.7-2.6h2.2v2.1H8.2V7.2Zm2.7 0h2.2v2.1h-2.2V7.2Zm2.7 0h2.2v2.1h-2.2V7.2Zm-2.7-2.6h2.2v2.1h-2.2V4.6Zm10.7 6.8c-.55-.42-1.8-.55-2.7-.28-.14-.92-.72-1.72-1.46-2.24l-.3-.2-.24.28c-.48.55-.64 1.48-.52 2.2.08.45.28.92.62 1.28-.5.28-1.12.42-1.72.42H2.15l-.06.42c-.18 1.5.12 3.08.94 4.35 1.22 1.9 3.22 2.86 5.98 2.86 5.06 0 8.92-2.28 10.68-6.48.72.02 2.26.02 3.04-1.48.04-.08.16-.34.2-.44l-.38-.29Z"
            fill="#2496ED"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98.99 2.11 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.16 14.49 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98.99 2.11 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.16 9.49 12 7 12Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "threejs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M3.5 3.6 20.5 8.5 8.1 20.9 3.5 3.6Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path
            d="M5.8 12.2 14.3 14.7 8.1 6 5.8 12.2Zm6.2-3.7 2.3 6.2 6.2-6.2-8.5 0Zm-3.9 9.1 6.2-2.9-3.9-5.3-2.3 8.2Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "socketio":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.8" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.65" />
          <path d="M13.9 6.2 8.2 13.1h4.1l-2.2 4.7 5.7-6.9h-4.1l2.2-4.7Z" fill="#F8FAFC" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M21.42 11.12 12.88 2.58a1.25 1.25 0 0 0-1.76 0l-1.77 1.77 2.24 2.24a1.48 1.48 0 0 1 1.88 1.89l2.16 2.16a1.48 1.48 0 1 1-.89.84l-2.02-2.02v5.32a1.48 1.48 0 1 1-1.22-.04V9.36a1.48 1.48 0 0 1-.8-1.94L8.48 5.21 2.58 11.12a1.25 1.25 0 0 0 0 1.76l8.54 8.54a1.25 1.25 0 0 0 1.76 0l8.54-8.54a1.25 1.25 0 0 0 0-1.76Z"
            fill="#F05032"
          />
        </svg>
      );
  }
}
