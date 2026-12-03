"use client";

import type { RefObject } from "react";
import {
  ArrowUpRight,
  Check,
  Download,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";
import { cn } from "cn";
import { CompatibilityRadarChart } from "@/components/compatibility/CompatibilityRadarChart";
import { CvDocumentSheet } from "@/components/cv/CvDocumentSheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { CvDocument } from "@/data/cvs";
import { translations } from "@/data/translations";
import type { AxisKey, CompatibilityResult } from "@/lib/compatibility";
import { triggerCvPrint } from "@/lib/cv-print";
import type { Locale } from "@/lib/preferences";

export interface CompatibilityResultsCopy {
  editAnswers: string;
  resetAnswers: string;
  overallFitLabel: string;
  radarHeading: string;
  radarSubtitle: string;
  radarAria: string;
  axisCol: string;
  scoreCol: string;
  breakdownHeading: string;
  strengthsHeading: string;
  gapsHeading: string;
  matchedReposHeading: string;
  matchedReposSubtitle: string;
  matchLabel: string;
  tailoredCvHeading: string;
  tailoredCvSubtitle: string;
  cvLangLabel: string;
  downloadTailoredPdf: string;
  printHint: string;
  viewRepo: string;
  viewLive: string;
}

interface CompatibilityResultsProps {
  result: CompatibilityResult;
  copy: CompatibilityResultsCopy;
  locale: Locale;
  activeAxis: AxisKey | null;
  onSelectAxis: (key: AxisKey) => void;
  effectiveCvLocale: Locale;
  onCvLocaleChange: (locale: Locale) => void;
  activeTailoredCv: CvDocument;
  resultsHeadingRef: RefObject<HTMLHeadingElement | null>;
  onEditAnswers: () => void;
  onReset: () => void;
}

// عرض نتيجة التوافق والرادار والمشاريع الأقرب والسيرة الذاتية المخصّصة
export function CompatibilityResults({
  result,
  copy,
  locale,
  activeAxis,
  onSelectAxis,
  effectiveCvLocale,
  onCvLocaleChange,
  activeTailoredCv,
  resultsHeadingRef,
  onEditAnswers,
  onReset,
}: CompatibilityResultsProps) {
  const projectTranslations = translations[locale].projects.items;
  const selectedAxisDetail =
    result.axes.find((a) => a.key === activeAxis) ?? result.axes[0];

  const badgeVariant =
    result.verdictBand === "strong"
      ? "default"
      : result.verdictBand === "solid"
        ? "secondary"
        : "outline";

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-6 rounded-2xl border border-border/80 bg-card/90 p-6 shadow-xs backdrop-blur-md dark:shadow-none sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant={badgeVariant}>{result.verdictLabel}</Badge>
              <span className="text-xs font-medium text-muted-foreground">
                {copy.overallFitLabel}
              </span>
            </div>

            <h2
              ref={resultsHeadingRef}
              tabIndex={-1}
              className="max-w-2xl text-2xl font-semibold text-foreground outline-none sm:text-3xl"
            >
              {result.verdictHeadline}
            </h2>
            <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              {result.verdictSummary}
            </p>
          </div>

          <div className="flex flex-col items-start gap-1 rounded-2xl border border-border/80 bg-background/70 px-6 py-4 sm:items-end">
            <span className="font-mono text-4xl font-semibold text-primary tabular-nums sm:text-5xl">
              <bdi dir="ltr">{result.overallScore}%</bdi>
            </span>
            <span className="text-xs text-muted-foreground">
              {copy.overallFitLabel}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            size="lg"
            onClick={() => triggerCvPrint(activeTailoredCv)}
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {copy.downloadTailoredPdf}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={onEditAnswers}
          >
            <SlidersHorizontal data-icon="inline-start" aria-hidden="true" />
            {copy.editAnswers}
          </Button>

          <Button type="button" variant="ghost" size="lg" onClick={onReset}>
            <RotateCcw data-icon="inline-start" aria-hidden="true" />
            {copy.resetAnswers}
          </Button>
        </div>
      </section>

      <section className="grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-4 rounded-2xl border border-border/80 bg-card/85 p-6 shadow-xs dark:shadow-none">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-semibold text-foreground">
              {copy.radarHeading}
            </h3>
            <p className="text-xs text-muted-foreground sm:text-sm">
              {copy.radarSubtitle}
            </p>
          </div>

          <CompatibilityRadarChart
            axes={result.axes}
            activeAxis={activeAxis}
            onSelectAxis={onSelectAxis}
            ariaLabel={copy.radarAria}
            axisColumnLabel={copy.axisCol}
            scoreColumnLabel={copy.scoreCol}
          />

          {selectedAxisDetail ? (
            <div className="rounded-xl border border-border/70 bg-background/70 p-3.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-foreground">
                  {selectedAxisDetail.label}
                </span>
                <span className="font-mono font-semibold text-primary tabular-nums">
                  <bdi dir="ltr">{selectedAxisDetail.score}%</bdi>
                </span>
              </div>
              <p className="mt-1 text-pretty text-muted-foreground">
                {selectedAxisDetail.rationale}
              </p>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-border/80 bg-card/85 p-6 shadow-xs dark:shadow-none">
          <h3 className="text-lg font-semibold text-foreground">
            {copy.breakdownHeading}
          </h3>

          <div className="flex flex-col gap-3">
            {result.axes.map((axis) => {
              const isSelected = activeAxis === axis.key;
              return (
                <button
                  key={axis.key}
                  type="button"
                  onClick={() => onSelectAxis(axis.key)}
                  onMouseEnter={() => onSelectAxis(axis.key)}
                  className={cn(
                    "flex cursor-pointer flex-col gap-2 rounded-xl border p-3.5 text-start transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "border-primary bg-primary/10"
                      : "border-border/70 bg-background/60 hover:border-input"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {axis.label}
                    </span>
                    <span className="font-mono text-sm font-semibold text-foreground tabular-nums">
                      <bdi dir="ltr">{axis.score}%</bdi>
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="h-2 w-full overflow-hidden rounded-full bg-muted"
                  >
                    <div
                      className="h-full rounded-full bg-primary transition-[width] duration-300"
                      style={{ width: `${axis.score}%` }}
                    />
                  </div>

                  <p className="text-xs text-muted-foreground">
                    {axis.rationale}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-2xl border border-border/80 bg-card/85 p-6 shadow-xs dark:shadow-none">
          <h3 className="text-lg font-semibold text-foreground">
            {copy.strengthsHeading}
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground">
            {result.strengths.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="text-pretty">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-border/80 bg-card/85 p-6 shadow-xs dark:shadow-none">
          <h3 className="text-lg font-semibold text-foreground">
            {copy.gapsHeading}
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground">
            {result.gaps.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground"
                />
                <span className="text-pretty">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-semibold text-foreground">
            {copy.matchedReposHeading}
          </h3>
          <p className="text-sm text-muted-foreground">
            {copy.matchedReposSubtitle}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {result.matchedProjects.map(({ project, score, reasons }) => (
            <article
              key={project.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border/80 bg-card/85 p-5 shadow-xs dark:shadow-none"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-base font-semibold text-foreground">
                    <bdi dir="ltr">{project.title}</bdi>
                  </h4>
                  <Badge variant="secondary" className="font-mono tabular-nums">
                    <bdi dir="ltr">
                      {score}% {copy.matchLabel}
                    </bdi>
                  </Badge>
                </div>

                <p className="text-pretty text-sm text-muted-foreground">
                  {projectTranslations[project.id]?.summary ?? project.summary}
                </p>

                {reasons.length > 0 ? (
                  <p className="text-xs font-medium text-accent-cyan">
                    {reasons.join(" · ")}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3">
                <span className="text-xs text-muted-foreground">
                  <bdi dir="ltr">{project.stack.slice(0, 4).join(" · ")}</bdi>
                </span>

                <div className="flex items-center gap-3 text-xs font-medium">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-foreground underline-offset-4 hover:underline"
                  >
                    {copy.viewRepo}
                    <ArrowUpRight
                      className="size-3.5 rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                  </a>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                    >
                      {copy.viewLive}
                      <ArrowUpRight
                        className="size-3.5 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-5 rounded-2xl border border-border/80 bg-card/85 p-5 shadow-xs dark:shadow-none sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="text-xl font-semibold text-foreground">
              {copy.tailoredCvHeading}
            </h3>
            <p className="text-sm text-muted-foreground">
              {copy.tailoredCvSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {copy.cvLangLabel}
              </span>
              <div
                dir="ltr"
                className="inline-flex items-center gap-0.5 rounded-lg border border-border/80 bg-background/70 p-0.5 text-xs font-medium"
              >
                {(["en", "ar"] as const).map((langOpt) => (
                  <button
                    key={langOpt}
                    type="button"
                    onClick={() => onCvLocaleChange(langOpt)}
                    className={cn(
                      "cursor-pointer rounded-md px-2 py-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      effectiveCvLocale === langOpt
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {langOpt === "en" ? "EN" : "عربي"}
                  </button>
                ))}
              </div>
            </div>

            <Button
              type="button"
              onClick={() => triggerCvPrint(activeTailoredCv)}
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {copy.downloadTailoredPdf}
            </Button>
          </div>
        </div>

        <div className="rounded-xl border border-border/70 bg-muted/40 p-3 sm:p-6">
          <CvDocumentSheet doc={activeTailoredCv} />
        </div>

        <p className="text-xs text-muted-foreground">{copy.printHint}</p>
      </section>
    </div>
  );
}
