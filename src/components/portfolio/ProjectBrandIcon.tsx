import type { ProjectThemeId } from "@/data/projects";

export function GitHubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

// أيقونات مرسومة بالـ SVG لكل مشروع عشان كل واحد يبقى ليه شخصيته
export function ProjectBrandIcon({
  themeId,
  className = "size-6",
}: {
  themeId: ProjectThemeId;
  className?: string;
}) {
  switch (themeId) {
    case "cychess":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect width="32" height="32" rx="8" fill="#181818" />
          <rect
            x="0.75"
            y="0.75"
            width="30.5"
            height="30.5"
            rx="7.25"
            stroke="#313131"
            strokeWidth="1.5"
          />
          <path
            d="M23.5 24.5H8.5V22H23.5V24.5ZM10.2 20C10.55 16.65 12.65 14.1 15.1 12.4L12.85 13.1L10.8 11.25L13.55 7.05C14.35 5.8 15.85 5.1 17.35 5.1H19.4L20.55 7.05C22.85 8.45 24.35 10.95 24.35 13.85C24.35 16.25 23.3 18.4 21.7 20H10.2Z"
            fill="#34B37B"
          />
        </svg>
      );

    case "rkgn":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect width="32" height="32" rx="8" fill="#0B131E" stroke="#1E293B" strokeWidth="1.5" />
          <path
            d="M16 6.5 24 11.1v9.8L16 25.5 8 20.9v-9.8L16 6.5Z"
            stroke="#10B981"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 13.5 10 16l2.5 2.5M19.5 13.5 22 16l-2.5 2.5M17 12.5l-2 7"
            stroke="#38BDF8"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "chatly":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect width="32" height="32" rx="8" fill="#0B131E" stroke="#1E293B" strokeWidth="1.5" />
          <path
            d="M8.5 11.5a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H14l-4.5 3.5v-3.5a3 3 0 0 1-1-2.2v-6.8Z"
            stroke="#38BDF8"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="13" cy="14.5" r="1.15" fill="#0D9488" />
          <circle cx="16" cy="14.5" r="1.15" fill="#38BDF8" />
          <circle cx="19" cy="14.5" r="1.15" fill="#0D9488" />
        </svg>
      );

    case "vision":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect width="32" height="32" rx="8" fill="#08141B" stroke="#164E63" strokeWidth="1.5" />
          <path
            d="M6.5 16s3.6-5.5 9.5-5.5S25.5 16 25.5 16s-3.6 5.5-9.5 5.5S6.5 16 6.5 16Z"
            stroke="#06B6D4"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="2.75" fill="#22D3EE" />
        </svg>
      );

    case "cinema":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect width="32" height="32" rx="8" fill="#17090E" stroke="#4C1D2D" strokeWidth="1.5" />
          <rect
            x="7"
            y="9"
            width="18"
            height="14"
            rx="2.5"
            stroke="#E11D48"
            strokeWidth="1.75"
          />
          <path d="M14 13v6l5.2-3-5.2-3Z" fill="#FB7185" />
        </svg>
      );

    case "vault":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect width="32" height="32" rx="8" fill="#081611" stroke="#14532D" strokeWidth="1.5" />
          <path
            d="M16 7.5 23 10.6v5.2c0 4.4-3 7.7-7 8.9-4-1.2-7-4.5-7-8.9v-5.2L16 7.5Z"
            stroke="#10B981"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="15.2" r="2" fill="#34D399" />
          <path d="M16 17.2v2.4" stroke="#34D399" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );

    case "laravel":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect width="32" height="32" rx="8" fill="#180A0D" stroke="#4C1D24" strokeWidth="1.5" />
          <path
            d="m9 10.5 4.2-2.4 4.2 2.4v4.8l4.2-2.4 3.4 1.95v4.8L17.4 24 9 19.2v-8.7Z"
            stroke="#F43F5E"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="m9 10.5 4.2 2.4 4.2-2.4M13.2 12.9v8.7M17.4 15.3l4.2 2.4V22"
            stroke="#FB923C"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "library":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect width="32" height="32" rx="8" fill="#171107" stroke="#451A03" strokeWidth="1.5" />
          <path
            d="M8.5 9.5h5.2a2.3 2.3 0 0 1 2.3 2.3v10.7a1.8 1.8 0 0 0-1.8-1.8H8.5V9.5ZM23.5 9.5h-5.2a2.3 2.3 0 0 0-2.3 2.3v10.7a1.8 1.8 0 0 1 1.8-1.8h5.7V9.5Z"
            stroke="#F59E0B"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "pharmacy":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect width="32" height="32" rx="8" fill="#071615" stroke="#115E59" strokeWidth="1.5" />
          <path
            d="M14 8.5h4v5.5h5.5v4H18v5.5h-4V18H8.5v-4H14V8.5Z"
            fill="#14B8A6"
          />
        </svg>
      );

    case "coffee":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect width="32" height="32" rx="8" fill="#160E07" stroke="#451A03" strokeWidth="1.5" />
          <path
            d="M9.5 13.5h10.2v5.4a4.6 4.6 0 0 1-4.6 4.6h-1a4.6 4.6 0 0 1-4.6-4.6v-5.4ZM19.7 15h1.9a2.1 2.1 0 0 1 0 4.2h-1.9"
            stroke="#D97706"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 9.2c0 1.1.9 1.6.9 2.5M16.2 8.7c0 1.1.9 1.6.9 2.5"
            stroke="#F59E0B"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
