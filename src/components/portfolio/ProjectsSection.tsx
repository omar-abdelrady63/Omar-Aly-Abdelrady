"use client";

import { useSyncExternalStore } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { projects } from "@/data/projects";
import { PROJECT_LIGHT_ACCENTS, translations } from "@/data/translations";
import { usePreferences } from "@/lib/preferences";
import {
  CHAPTER_IDS,
  getActiveChapterIndex,
  subscribeActiveChapter,
} from "@/lib/scroll-world";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  GitHubIcon,
  ProjectBrandIcon,
} from "@/components/portfolio/ProjectBrandIcon";

function subscribeReducedMotion(cb: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToStation(index: number) {
  const clamped = Math.max(0, Math.min(projects.length - 1, index));
  const el = document.querySelector<HTMLElement>(
    `[data-chapter="project-${clamped}"]`
  );
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const top = rect.top + window.scrollY - window.innerHeight * 0.22;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

// سكشن المشاريع مربوط بالسكرول جوه الكهف، كل ما تنزل بتدخل محطة جديدة
export function ProjectsSection() {
  const { locale, theme } = usePreferences();
  const t = translations[locale];

  const activeChapterIndex = useSyncExternalStore(
    subscribeActiveChapter,
    getActiveChapterIndex,
    () => 0
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const activeChapterId = CHAPTER_IDS[activeChapterIndex];
  const parsedIdx = activeChapterId.startsWith("project-")
    ? Number(activeChapterId.slice("project-".length))
    : -1;
  const activeProjectIndex =
    parsedIdx >= 0 && parsedIdx < projects.length
      ? parsedIdx
      : activeChapterIndex > 10
        ? projects.length - 1
        : 0;
  const activeProject = projects[activeProjectIndex];
  const activeCopy = t.projects.items[activeProject.id];
  const activeAccent =
    theme === "light"
      ? PROJECT_LIGHT_ACCENTS[activeProject.themeId]
      : activeProject.accentColor;

  if (reducedMotion) {
    return (
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="flex flex-col gap-10 py-24"
      >
        <div className="flex flex-col gap-2">
          <h2
            id="projects-heading"
            className="text-3xl font-semibold sm:text-4xl"
          >
            {t.projects.heading}
          </h2>
          <p className="max-w-2xl text-pretty text-base text-muted-foreground">
            {t.projects.reducedMotionIntro}
          </p>
        </div>

        <ol className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => {
            const copy = t.projects.items[project.id];
            const accent =
              theme === "light"
                ? PROJECT_LIGHT_ACCENTS[project.themeId]
                : project.accentColor;

            return (
              <li
                key={project.id}
                data-chapter={`project-${index}`}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border/80 bg-card/90 p-6 shadow-xs backdrop-blur-md dark:shadow-none"
                style={{
                  borderTopColor: accent,
                  borderTopWidth: "2px",
                }}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <ProjectBrandIcon
                        themeId={project.themeId}
                        className="size-8 shrink-0"
                      />
                      <div className="flex flex-col">
                        <span
                          className="font-mono text-xs"
                          style={{ color: accent }}
                        >
                          <span dir="ltr">
                            {String(project.priority).padStart(2, "0")}
                          </span>{" "}
                          · {copy?.category ?? project.category}
                        </span>
                        <h3 className="text-lg font-semibold text-foreground">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={
                            copy?.liveLabel ??
                            project.liveLabel ??
                            t.projects.liveFallbackAria(project.title)
                          }
                          className="inline-flex size-9 items-center justify-center rounded-lg border border-border/80 bg-background/60 transition-colors hover:border-input"
                        >
                          <ProjectBrandIcon
                            themeId={project.themeId}
                            className="size-5"
                          />
                        </a>
                      ) : null}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t.projects.repoAria(project.title)}
                        className="inline-flex size-9 items-center justify-center rounded-lg border border-border/80 bg-background/60 text-foreground transition-colors hover:border-input"
                      >
                        <GitHubIcon className="size-4" />
                      </a>
                    </div>
                  </div>

                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                    {copy?.fullDescription ?? project.fullDescription}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      <code>{tech}</code>
                    </Badge>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    );
  }

  // هنا بنعرض بيانات المشروع الحالي وشريط التقدم اللي في الجنب
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-16"
    >
      <div className="flex flex-col gap-2 pb-10">
        <h2
          id="projects-heading"
          className="text-3xl font-semibold sm:text-4xl"
        >
          {t.projects.heading}
        </h2>
        <p className="max-w-2xl text-pretty text-base text-muted-foreground">
          {t.projects.caveIntro}
        </p>
      </div>

      <div className="relative">
        <div className="pointer-events-none sticky top-0 z-20 flex h-dvh items-end pb-6 lg:items-center lg:pb-0">
          <div className="flex w-full items-center justify-between gap-6">
            <article
              aria-live="polite"
              className="pointer-events-auto relative flex w-full max-w-md flex-col gap-4 overflow-hidden rounded-2xl border border-border/85 bg-card/85 p-5 shadow-sm backdrop-blur-xl transition-[border-color] duration-300 dark:bg-background/72 dark:shadow-none sm:p-6"
              style={{
                borderTopColor: activeAccent,
                borderTopWidth: "2px",
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className="font-mono text-xs"
                  style={{ color: activeAccent }}
                >
                  <span dir="ltr">
                    {String(activeProjectIndex + 1).padStart(2, "0")} /{" "}
                    {String(projects.length).padStart(2, "0")}
                  </span>{" "}
                  · {activeCopy?.category ?? activeProject.category}
                </span>

                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => scrollToStation(activeProjectIndex - 1)}
                    disabled={activeProjectIndex === 0}
                    aria-label={t.projects.prevStation}
                  >
                    <ChevronUp aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => scrollToStation(activeProjectIndex + 1)}
                    disabled={activeProjectIndex === projects.length - 1}
                    aria-label={t.projects.nextStation}
                  >
                    <ChevronDown aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ProjectBrandIcon
                  themeId={activeProject.themeId}
                  className="size-9 shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="wrap-anywhere text-xl font-semibold text-foreground sm:text-2xl">
                    {activeProject.title}
                  </h3>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {activeCopy?.themeLabel ?? activeProject.themeLabel}
                  </p>
                </div>
              </div>

              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                {activeCopy?.fullDescription ?? activeProject.fullDescription}
              </p>

              <ul className="hidden flex-col gap-1.5 text-xs text-secondary-foreground sm:flex">
                {(activeCopy?.highlights ?? activeProject.highlights)
                  .slice(0, 2)
                  .map((highlight) => (
                    <li key={highlight} className="flex items-baseline gap-2">
                      <span
                        aria-hidden="true"
                        className="size-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: activeAccent }}
                      />
                      <span className="text-pretty">{highlight}</span>
                    </li>
                  ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {activeProject.stack.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    <code>{tech}</code>
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-3">
                <div className="flex items-center gap-2">
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.projects.repoAria(activeProject.title)}
                    title={t.projects.repoTitle}
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-border/80 bg-card/80 px-3 text-xs font-medium text-foreground transition-colors hover:border-input hover:bg-accent"
                  >
                    <GitHubIcon className="size-4" />
                    <span>GitHub</span>
                  </a>

                  {activeProject.liveUrl ? (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={
                        activeCopy?.liveLabel ??
                        activeProject.liveLabel ??
                        t.projects.liveFallbackAria(activeProject.title)
                      }
                      title={
                        activeCopy?.liveLabel ??
                        activeProject.liveLabel ??
                        t.projects.liveFallbackTitle
                      }
                      className="inline-flex h-9 items-center gap-2 rounded-lg border border-border/80 bg-card/80 px-3 text-xs font-medium text-foreground transition-colors hover:border-input hover:bg-accent"
                    >
                      <ProjectBrandIcon
                        themeId={activeProject.themeId}
                        className="size-4"
                      />
                      <span>{t.projects.liveLabel}</span>
                    </a>
                  ) : null}
                </div>

                <span className="font-mono text-[11px] text-muted-foreground">
                  {t.projects.scrollHint}
                </span>
              </div>
            </article>

            <nav
              aria-label={t.projects.railAria}
              className="pointer-events-auto hidden flex-col items-end gap-2 rounded-2xl border border-border/70 bg-card/80 p-2.5 shadow-xs backdrop-blur-md dark:bg-background/60 dark:shadow-none lg:flex"
            >
              {projects.map((project, index) => {
                const isActive = index === activeProjectIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => scrollToStation(index)}
                    aria-label={t.projects.jumpToStation(
                      index + 1,
                      project.title
                    )}
                    aria-current={isActive ? "step" : undefined}
                    title={`${String(index + 1).padStart(2, "0")} · ${project.title}`}
                    className={
                      isActive
                        ? "flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-accent-cyan/70 bg-accent-cyan/15 font-mono text-[11px] font-medium text-foreground transition-colors"
                        : "flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg font-mono text-[11px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    }
                  >
                    <span dir="ltr">{String(index + 1).padStart(2, "0")}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <ol className="pointer-events-none relative -mt-[100dvh]">
          {projects.map((project, index) => {
            const copy = t.projects.items[project.id];
            return (
              <li
                key={project.id}
                id={`project-${project.id}`}
                data-chapter={`project-${index}`}
                className="h-[92dvh]"
              >
                <span className="sr-only">
                  {t.projects.stationSrPrefix(
                    index + 1,
                    project.title,
                    copy?.summary ?? project.summary
                  )}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
