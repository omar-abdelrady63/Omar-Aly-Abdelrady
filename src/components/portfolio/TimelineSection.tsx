"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { CERTIFICATE_ASSETS, timeline } from "@/data/timeline";
import { translations } from "@/data/translations";
import { usePreferences } from "@/lib/preferences";
import {
  CHAPTER_IDS,
  getActiveChapterIndex,
  setOpenCertificateIndex,
  subscribeActiveChapter,
} from "@/lib/scroll-world";
import { Button } from "@/components/ui/button";
import { CertificateLightbox } from "@/components/portfolio/CertificateLightbox";

// رحلة الكفاح بالترتيب: الجامعة والتدريبات والشهادات خطوة بخطوة
export function TimelineSection() {
  const { locale } = usePreferences();
  const t = translations[locale];

  const activeChapterIndex = useSyncExternalStore(
    subscribeActiveChapter,
    getActiveChapterIndex,
    () => 0
  );
  const activeChapterId = CHAPTER_IDS[activeChapterIndex];

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="flex min-h-dvh items-center py-24"
    >
      <div className="flex w-full max-w-xl flex-col gap-10">
        <div className="flex flex-col gap-2">
          <h2
            id="timeline-heading"
            className="text-3xl font-semibold sm:text-4xl"
          >
            {t.timeline.heading}
          </h2>
          <p className="text-pretty text-base text-muted-foreground">
            {t.timeline.intro}
          </p>
        </div>

        <ol className="relative flex flex-col gap-10 ps-7">
          <span
            aria-hidden="true"
            className="absolute top-3 bottom-3 start-2 w-px bg-border"
          />

          {timeline.map((entry) => {
            const isActive = activeChapterId === entry.chapterId;
            const entryCopy = t.timeline.items[entry.id];
            const certIndex = entry.certificate
              ? CERTIFICATE_ASSETS.findIndex(
                  (c) => c.imagePath === entry.certificate?.imagePath
                )
              : -1;
            const certTitle =
              entryCopy?.certTitle ?? entry.certificate?.title ?? "";

            return (
              <li
                key={entry.id}
                data-chapter={entry.chapterId}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className={
                    isActive
                      ? "absolute top-6 -start-[1.4375rem] size-2.5 rounded-full border border-background bg-accent-cyan transition-colors duration-300"
                      : "absolute top-6 -start-[1.4375rem] size-2.5 rounded-full border border-background bg-primary/70 transition-colors duration-300"
                  }
                />

                <article
                  className={
                    isActive
                      ? "flex flex-col gap-3 rounded-2xl border border-accent-cyan/70 bg-card/95 p-6 shadow-xs backdrop-blur-md transition-colors duration-300 dark:shadow-none"
                      : "flex flex-col gap-3 rounded-2xl border border-border/80 bg-card/85 p-6 shadow-xs backdrop-blur-md transition-colors duration-300 dark:shadow-none"
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      {entry.propMode === "graduation" ? (
                        <GraduationCap
                          className="size-3.5 text-accent-cyan"
                          aria-hidden="true"
                        />
                      ) : entry.propMode === "certificate" ? (
                        <Award
                          className="size-3.5 text-accent-cyan"
                          aria-hidden="true"
                        />
                      ) : null}
                      {entry.kind === "experience"
                        ? t.timeline.experience
                        : t.timeline.education}
                    </span>
                    <code className="font-mono text-xs text-accent-cyan">
                      {entryCopy?.period ?? entry.period}
                    </code>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-lg font-semibold text-foreground">
                      {entryCopy?.title ?? entry.title}
                    </h3>
                    <p className="text-sm font-medium text-accent-cyan">
                      {entryCopy?.organization ?? entry.organization}
                    </p>
                  </div>

                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                    {entryCopy?.description ?? entry.description}
                  </p>

                  {entry.certificate && certIndex >= 0 ? (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setOpenCertificateIndex(certIndex)}
                      >
                        <ExternalLink
                          data-icon="inline-start"
                          className="rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                        {t.timeline.inspectCertificate}
                      </Button>

                      <button
                        type="button"
                        onClick={() => setOpenCertificateIndex(certIndex)}
                        aria-label={t.timeline.openPreviewAria(certTitle)}
                        className="overflow-hidden rounded-lg border border-border/80 bg-background/60 p-1 transition-colors hover:border-accent-cyan/70 md:hidden"
                      >
                        <Image
                          src={entry.certificate.imagePath}
                          alt={t.timeline.thumbnailAlt(certTitle)}
                          width={entry.certificate.width}
                          height={entry.certificate.height}
                          unoptimized
                          className="h-14 w-auto rounded object-contain"
                        />
                      </button>
                    </div>
                  ) : null}
                </article>
              </li>
            );
          })}
        </ol>
      </div>

      <CertificateLightbox />
    </section>
  );
}
