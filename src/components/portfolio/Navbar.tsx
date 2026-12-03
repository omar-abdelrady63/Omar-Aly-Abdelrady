"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Gamepad2, Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { translations } from "@/data/translations";
import { usePreferences } from "@/lib/preferences";
import { cn } from "cn";

// شريط التنقل اللي فوق، فيه الروابط وتبديل اللغة والدارك مود
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isCompatibilityActive = pathname?.startsWith("/compatibility") ?? false;
  const isPlayActive = pathname?.startsWith("/play") ?? false;
  const { locale, theme, toggleLocale, toggleTheme } = usePreferences();
  const t = translations[locale];

  const navLinks = [
    { href: "/#projects", label: t.nav.projects },
    { href: "/#timeline", label: t.nav.timeline },
    { href: "/#stack", label: t.nav.stack },
    { href: "/#contact", label: t.nav.contact },
  ] as const;

  const langAriaLabel =
    locale === "en" ? t.nav.switchToArabic : t.nav.switchToEnglish;
  const themeAriaLabel =
    theme === "dark" ? t.nav.switchToLight : t.nav.switchToDark;

  // بيفضل ثابت معاك وأنت نازل عشان متتوهش في الموقع
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        {t.nav.skipToContent}
      </a>

      <header className="sticky top-4 z-30 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <nav
          aria-label={t.nav.primaryAria}
          className="flex items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card/75 px-4 py-2.5 shadow-xs backdrop-blur-md dark:shadow-none"
        >
          <Link
            href="/"
            className="truncate text-sm font-semibold tracking-tight text-foreground transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-80"
          >
            {t.profile.name}
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/compatibility"
              aria-current={isCompatibilityActive ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isCompatibilityActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-primary/35 bg-primary/10 text-foreground hover:border-primary/60 hover:bg-primary/15"
              )}
            >
              <Sparkles className="size-3.5" aria-hidden="true" />
              {t.nav.compatibility}
            </Link>
            <Link
              href="/play"
              aria-current={isPlayActive ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isPlayActive
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Gamepad2 className="size-3.5" aria-hidden="true" />
              {t.nav.arcade}
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              dir="ltr"
              onClick={toggleLocale}
              aria-label={langAriaLabel}
              title={langAriaLabel}
              className="inline-flex h-7 cursor-pointer items-center gap-0.5 rounded-lg border border-border/80 bg-background/70 p-0.5 text-xs font-medium outline-none transition-colors hover:border-input focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span
                className={
                  locale === "en"
                    ? "rounded-md bg-primary px-1.5 py-0.5 text-primary-foreground transition-colors"
                    : "rounded-md px-1.5 py-0.5 text-muted-foreground transition-colors hover:text-foreground"
                }
              >
                EN
              </span>
              <span
                lang="ar"
                className={
                  locale === "ar"
                    ? "rounded-md bg-primary px-1.5 py-0.5 text-primary-foreground transition-colors"
                    : "rounded-md px-1.5 py-0.5 text-muted-foreground transition-colors hover:text-foreground"
                }
              >
                عربي
              </span>
            </button>

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={toggleTheme}
              aria-label={themeAriaLabel}
              title={themeAriaLabel}
            >
              {theme === "dark" ? (
                <Sun aria-hidden="true" />
              ) : (
                <Moon aria-hidden="true" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
              nativeButton={false}
              render={
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              {t.nav.github}
              <ArrowUpRight
                data-icon="inline-end"
                className="rtl:-scale-x-100"
              />
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </nav>

        {menuOpen && (
          <div
            id="mobile-nav"
            className="mt-2 flex flex-col gap-1 rounded-2xl border border-border/80 bg-card/95 p-3 shadow-sm backdrop-blur-md dark:shadow-none md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/compatibility"
              aria-current={isCompatibilityActive ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium transition-colors duration-200",
                isCompatibilityActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-primary/10 text-foreground hover:bg-primary/15"
              )}
            >
              <Sparkles className="size-4" aria-hidden="true" />
              {t.nav.compatibility}
            </Link>
            <Link
              href="/play"
              aria-current={isPlayActive ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium transition-colors duration-200",
                isPlayActive
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Gamepad2 className="size-4" aria-hidden="true" />
              {t.nav.arcade}
            </Link>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center justify-between rounded-xl px-3 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground sm:hidden"
            >
              <span>{t.nav.github}</span>
              <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </a>
          </div>
        )}
      </header>
    </>
  );
}
