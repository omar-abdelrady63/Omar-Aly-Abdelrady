"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight, Gamepad2, Sparkles } from "lucide-react";
import { DownloadCvButton } from "@/components/cv/CvDrawer";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { Navbar } from "@/components/portfolio/Navbar";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { TimelineSection } from "@/components/portfolio/TimelineSection";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { profile } from "@/data/profile";
import { translations } from "@/data/translations";
import { usePreferences } from "@/lib/preferences";
import { buildHomeJsonLd, serializeJsonLd } from "@/lib/seo";

// الصفحة الرئيسية: الكسلان والكهف والمشاريع والليلة الكبيرة كلها هنا
export default function Home() {
  const { locale } = usePreferences();
  const t = translations[locale];

  // بنرص السكاشن فوق المشهد الـ 3D عشان الزائر يسكرول ويعيش اللحظة
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildHomeJsonLd()) }}
      />
      <SceneCanvas />
      <Navbar />

      <div className="fixed bottom-4 start-4 z-30 print:hidden">
        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={<Link href="/play" />}
          className="bg-card/85 backdrop-blur-md"
        >
          <Gamepad2 data-icon="inline-start" aria-hidden="true" />
          <span className="hidden sm:inline">{t.scene.playArcade}</span>
          <span className="sm:hidden">{t.nav.arcade}</span>
        </Button>
      </div>

      <main
        id="main-content"
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-4 sm:px-6"
      >
        <section
          id="hero"
          data-chapter="hero"
          aria-labelledby="hero-heading"
          className="flex min-h-[calc(100dvh-5rem)] items-center pt-16 pb-24 sm:py-16"
        >
          <div className="flex max-w-xl flex-col gap-6 rounded-2xl border border-border/70 bg-card/80 p-6 shadow-xs backdrop-blur-md dark:bg-background/75 dark:shadow-none lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none">
            <p className="font-mono text-sm text-accent-cyan">
              {t.profile.role}
            </p>

            <div className="flex flex-col gap-4">
              <h1
                id="hero-heading"
                className="text-4xl font-semibold text-foreground sm:text-5xl"
              >
                {t.profile.name}
              </h1>
              <p className="max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                {t.profile.subheadline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" nativeButton={false} render={<a href="#projects" />}>
                {t.hero.exploreWork}
                <ArrowDown data-icon="inline-end" />
              </Button>

              <DownloadCvButton size="lg" variant="outline" />

              <Button
                variant="secondary"
                size="lg"
                nativeButton={false}
                render={<Link href="/compatibility" />}
              >
                <Sparkles data-icon="inline-start" aria-hidden="true" />
                {t.hero.checkCompatibility}
              </Button>

              <Button
                variant="outline"
                size="lg"
                nativeButton={false}
                render={
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                {t.hero.github}
                <ArrowUpRight
                  data-icon="inline-end"
                  className="rtl:-scale-x-100"
                />
              </Button>

              <Button
                variant="outline"
                size="lg"
                nativeButton={false}
                render={
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                {t.hero.linkedin}
                <ArrowUpRight
                  data-icon="inline-end"
                  className="rtl:-scale-x-100"
                />
              </Button>
            </div>
          </div>
        </section>

        <ProjectsSection />
        <TimelineSection />
        <ContactSection />

        <footer className="flex flex-col gap-6 py-12">
          <Separator />
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex flex-col gap-1">
              <span className="font-medium text-foreground">
                {t.profile.name}
              </span>
              <p className="text-xs text-muted-foreground">
                {t.profile.mascotAttribution}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-foreground"
              >
                {t.footer.github}
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-foreground"
              >
                {t.footer.linkedin}
              </a>
              <a
                href="#hero"
                className="transition-colors duration-200 hover:text-foreground"
              >
                {t.footer.backToTop}
              </a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
