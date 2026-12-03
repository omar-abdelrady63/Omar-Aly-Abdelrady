import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import { CvDrawer } from "@/components/cv/CvDrawer";
import { profile } from "@/data/profile";
import { CvPrintHost } from "@/lib/cv-print";
import { PreferencesSync } from "@/lib/preferences";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-jakarta",
});

const ibmPlexSansArabic = localFont({
  src: [
    {
      path: "./fonts/ibm-plex-sans-arabic-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-arabic",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: "#06090F",
};

// العنوان والوصف اللي بيظهروا في جوجل ولما حد يشير اللينك
export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: `Frontend portfolio for ${profile.name}, ${profile.role}.`,
};

const PREPAINT_PREFERENCES_SCRIPT = `(function(){try{var r=document.documentElement;var t=localStorage.getItem("portfolio-theme");if(t==="light"){r.classList.remove("dark");}else{r.classList.add("dark");}var l=localStorage.getItem("portfolio-locale");if(l==="ar"){r.lang="ar";r.dir="rtl";}else{r.lang="en";r.dir="ltr";}}catch(e){}})();`;

// الهيكل الأساسي للموقع، كله بيعدي من هنا الأول
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${ibmPlexSansArabic.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: PREPAINT_PREFERENCES_SCRIPT }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-dvh bg-background font-sans text-foreground antialiased transition-colors duration-300"
      >
        <PreferencesSync />
        <div className="print:hidden">
          {children}
          <CvDrawer />
        </div>
        <CvPrintHost />
      </body>
    </html>
  );
}
