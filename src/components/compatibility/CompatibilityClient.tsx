"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { cn } from "cn";
import {
  CompatibilityResults,
  type CompatibilityResultsCopy,
} from "@/components/compatibility/CompatibilityResults";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  COMPLEXITY_OPTIONS,
  DEFAULT_COMPATIBILITY_ANSWERS,
  ENVIRONMENT_OPTIONS,
  evaluateCompatibility,
  LEVEL_OPTIONS,
  ROLE_OPTIONS,
  STACK_OPTIONS,
  TIMELINE_OPTIONS,
  WORK_MODE_OPTIONS,
  type AxisKey,
  type CompatibilityAnswers,
  type StackOptionId,
} from "@/lib/compatibility";
import { syncPrintPreview } from "@/lib/cv-print";
import { usePreferences, type Locale } from "@/lib/preferences";

const TOTAL_STEPS = 6;

const PAGE_COPY: Record<
  Locale,
  CompatibilityResultsCopy & {
    backToPortfolio: string;
    pageTitle: string;
    pageSubtitle: string;
    progressAria: string;
    stepOf: (step: number, total: number) => string;
    stepTitles: readonly [string, string, string, string, string, string];
    stepHints: readonly [string, string, string, string, string, string];
    coreStackHeading: string;
    stretchStackHeading: string;
    stackValidationError: string;
    levelLegend: string;
    timelineLegend: string;
    companyLabel: string;
    companyPlaceholder: string;
    companyHint: string;
    previous: string;
    next: string;
    calculate: string;
  }
> = {
  en: {
    backToPortfolio: "Back to portfolio",
    pageTitle: "Am I Compatible With Your Company?",
    pageSubtitle:
      "Answer six quick questions about your role and stack to see an honest compatibility breakdown and generate a tailored, ATS-ready PDF CV.",
    progressAria: "Compatibility questionnaire steps",
    stepOf: (step, total) => `Step ${step} of ${total}`,
    stepTitles: [
      "Primary role needed",
      "Preferred tech stack",
      "Project complexity",
      "Team environment",
      "Work mode & location",
      "Seniority, timeline & company",
    ],
    stepHints: [
      "Select the main engineering seat you are hiring for.",
      "Select all technologies your team relies on daily.",
      "Pick the closest architectural scope of your product.",
      "Choose the team structure that best describes your company.",
      "Port Said, Egypt based — global remote ready with UTC+2 overlap.",
      "Set target seniority, start window, and optional company name for your tailored CV.",
    ],
    coreStackHeading: "Core Web, Backend & AI Stack",
    stretchStackHeading: "Additional / Stretch Technologies",
    stackValidationError: "Select at least one technology to continue.",
    levelLegend: "Target seniority level",
    timelineLegend: "Expected start window",
    companyLabel: "Company name (optional)",
    companyPlaceholder: "e.g., Acme Labs",
    companyHint: "Used locally in the browser to personalize your tailored CV header and filename.",
    previous: "Previous",
    next: "Next step",
    calculate: "Calculate compatibility",
    editAnswers: "Edit answers",
    resetAnswers: "Start over",
    overallFitLabel: "Overall Compatibility",
    radarHeading: "5-Axis Compatibility Radar",
    radarSubtitle: "Select or hover any axis to inspect its score and engineering basis.",
    radarAria: "Five-axis compatibility radar chart",
    axisCol: "Dimension",
    scoreCol: "Match",
    breakdownHeading: "Skill Category Breakdown",
    strengthsHeading: "Strongest Matching Areas",
    gapsHeading: "Honest Gaps & Ramp-Up Notes",
    matchedReposHeading: "Top Matching GitHub Repositories",
    matchedReposSubtitle: "Selected automatically from my 10 portfolio repositories.",
    matchLabel: "match",
    tailoredCvHeading: "Custom Tailored CV Generator",
    tailoredCvSubtitle:
      "Assembled dynamically from your answers with matching skills and repositories prioritized.",
    cvLangLabel: "CV Language",
    downloadTailoredPdf: "Download Tailored PDF",
    printHint: "Uses native browser print-to-PDF for selectable ATS text.",
    viewRepo: "GitHub",
    viewLive: "Live",
  },
  ar: {
    backToPortfolio: "العودة إلى معرض الأعمال",
    pageTitle: "هل أنا مناسب للعمل في شركتكم؟",
    pageSubtitle:
      "أجب عن ست خطوات سريعة حول الدور والتقنيات المطلوبة للحصول على تحليل توافق صريح، وتوليد سيرة ذاتية مخصّصة جاهزة للطباعة بصيغة PDF.",
    progressAria: "خطوات استبيان التوافق",
    stepOf: (step, total) => `الخطوة ${step} من ${total}`,
    stepTitles: [
      "الدور الوظيفي المطلوب",
      "التقنيات المعتمدة لديكم",
      "مستوى تعقيد المشروع",
      "بيئة عمل الفريق",
      "نمط العمل والموقع",
      "المستوى والجدول الزمني والشركة",
    ],
    stepHints: [
      "اختر المسار الهندسي الأساسي للوظيفة المتاحة.",
      "اختر جميع التقنيات التي يعتمد عليها فريقكم يومياً.",
      "حدّد النطاق المعماري الأقرب لمنتجكم.",
      "اختر طبيعة بيئة العمل الأقرب لشركتكم.",
      "مقيم في بورسعيد، مصر — متاح للعمل عن بُعد عالمياً بتوقيت UTC+2.",
      "حدّد المستوى المطلوب ووقت الانضمام واسم الشركة الاختياري لتخصيص السيرة الذاتية.",
    ],
    coreStackHeading: "التقنيات الأساسية (الواجهات والخوادم والذكاء الاصطناعي)",
    stretchStackHeading: "تقنيات إضافية / خارج المسار الأساسي",
    stackValidationError: "يرجى اختيار تقنية واحدة على الأقل للمتابعة.",
    levelLegend: "المستوى الوظيفي المطلوب",
    timelineLegend: "موعد الانضمام المتوقع",
    companyLabel: "اسم الشركة (اختياري)",
    companyPlaceholder: "مثال: شركة أفق للتقنية",
    companyHint: "يُستخدم محلياً في المتصفح فقط لتخصيص ترويسة واسم ملف السيرة الذاتية.",
    previous: "السابق",
    next: "الخطوة التالية",
    calculate: "حساب نسبة التوافق",
    editAnswers: "تعديل الإجابات",
    resetAnswers: "البدء من جديد",
    overallFitLabel: "نسبة التوافق الإجمالية",
    radarHeading: "مخطط التوافق خماسي المحاور",
    radarSubtitle: "مرّر أو انقر على أي محور لعرض نتيجته وأساس التقييم.",
    radarAria: "مخطط رادار التوافق خماسي المحاور",
    axisCol: "المحور",
    scoreCol: "النسبة",
    breakdownHeading: "تفصيل محاور المهارات",
    strengthsHeading: "أقوى نقاط التطابق",
    gapsHeading: "فجوات صريحة وملاحظات التأهيل",
    matchedReposHeading: "أقرب المشاريع من مستودعات GitHub",
    matchedReposSubtitle: "تم اختيارها وترتيبها تلقائياً من بين مشاريعي العشرة.",
    matchLabel: "تطابق",
    tailoredCvHeading: "مولّد السيرة الذاتية المخصّصة",
    tailoredCvSubtitle:
      "سيرة ذاتية مبنية فورياً وفق إجاباتكم مع تقديم المهارات والمشاريع الأكثر صلة.",
    cvLangLabel: "لغة السيرة",
    downloadTailoredPdf: "تحميل السيرة المخصّصة PDF",
    printHint: "يعتمد على الطباعة المباشرة للمتصفح لإنتاج نص PDF قابل للقراءة الآلية.",
    viewRepo: "GitHub",
    viewLive: "معاينة حية",
  },
};

interface OptionCardProps {
  type: "radio" | "checkbox";
  id: string;
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  label: string;
  description: string;
  ltrLabel?: boolean;
  compact?: boolean;
}

function OptionCard({
  type,
  id,
  name,
  value,
  checked,
  onChange,
  label,
  description,
  ltrLabel = false,
  compact = false,
}: OptionCardProps) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "relative flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border transition-colors",
        compact ? "p-3.5" : "p-4",
        checked
          ? "border-primary bg-primary/10"
          : "border-border/80 bg-background/60 hover:border-input hover:bg-muted/40"
      )}
    >
      <input
        id={id}
        type={type}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          "mt-0.5 flex shrink-0 items-center justify-center border transition-colors peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
          type === "radio" ? "size-5 rounded-full" : "size-4.5 rounded",
          checked
            ? "border-primary bg-primary text-primary-foreground"
            : "border-input bg-background"
        )}
      >
        {checked ? <Check className="size-3" /> : null}
      </span>
      <span className={cn("flex flex-col", compact ? "gap-0.5" : "gap-1")}>
        <span
          className={cn(
            "text-sm text-foreground",
            type === "radio" ? "font-semibold" : "font-medium"
          )}
        >
          {ltrLabel ? <bdi dir="ltr">{label}</bdi> : label}
        </span>
        <span
          className={cn(
            "text-xs text-muted-foreground",
            !compact && "leading-relaxed"
          )}
        >
          {description}
        </span>
      </span>
    </label>
  );
}

// ده الاختبار التفاعلي اللي بيسأل كام سؤال ويطلعلك نسبة التوافق بضمير
export function CompatibilityClient() {
  const { locale } = usePreferences();
  const copy = PAGE_COPY[locale];

  const [step, setStep] = useState(1);
  const [showResults, setShowResults] = useState(false);
  const [answers, setAnswers] = useState<CompatibilityAnswers>(
    DEFAULT_COMPATIBILITY_ANSWERS
  );
  const [stackError, setStackError] = useState(false);
  const [activeAxis, setActiveAxis] = useState<AxisKey | null>(null);
  const [cvLocaleOverride, setCvLocaleOverride] = useState<Locale | null>(null);

  const stepHeadingRef = useRef<HTMLLegendElement>(null);
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);
  const hasNavigatedRef = useRef(false);

  const result = useMemo(
    () => evaluateCompatibility(answers, locale),
    [answers, locale]
  );

  const effectiveCvLocale = cvLocaleOverride ?? locale;
  const activeTailoredCv =
    effectiveCvLocale === "ar" ? result.tailoredCvAr : result.tailoredCvEn;

  useEffect(() => {
    if (showResults) {
      syncPrintPreview(activeTailoredCv);
    }
  }, [showResults, activeTailoredCv]);

  useEffect(() => {
    if (!hasNavigatedRef.current) return;
    if (showResults) {
      resultsHeadingRef.current?.focus();
    } else {
      stepHeadingRef.current?.focus();
    }
  }, [step, showResults]);

  const toggleStack = (id: StackOptionId) => {
    setStackError(false);
    setAnswers((prev) => {
      const exists = prev.stack.includes(id);
      const nextStack = exists
        ? prev.stack.filter((item) => item !== id)
        : [...prev.stack, id];
      return { ...prev, stack: nextStack };
    });
  };

  const goToStep = (nextStep: number) => {
    if (step === 2 && nextStep > 2 && answers.stack.length === 0) {
      setStackError(true);
      return;
    }
    hasNavigatedRef.current = true;
    setShowResults(false);
    setStep(Math.max(1, Math.min(TOTAL_STEPS, nextStep)));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === 2 && answers.stack.length === 0) {
      setStackError(true);
      return;
    }
    if (step < TOTAL_STEPS) {
      goToStep(step + 1);
      return;
    }
    hasNavigatedRef.current = true;
    setShowResults(true);
    setActiveAxis(result.axes[0]?.key ?? null);
  };

  const handleReset = () => {
    hasNavigatedRef.current = true;
    setAnswers(DEFAULT_COMPATIBILITY_ANSWERS);
    setStackError(false);
    setShowResults(false);
    setStep(1);
  };

  // بعد ما يخلص الأسئلة بنعرضله النتيجة والرادار و CV متفصل على مقاسه
  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pt-10 pb-20 sm:px-6 sm:pt-14"
    >
      <header className="flex flex-col gap-4">
        <div className="w-fit">
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href="/" />}
          >
            <ArrowLeft
              data-icon="inline-start"
              className="rtl:-scale-x-100"
              aria-hidden="true"
            />
            {copy.backToPortfolio}
          </Button>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="max-w-3xl text-3xl font-semibold text-foreground sm:text-4xl">
            {copy.pageTitle}
          </h1>
          <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            {copy.pageSubtitle}
          </p>
        </div>
      </header>

      {!showResults ? (
        <section
          aria-label={copy.progressAria}
          className="flex flex-col gap-6 rounded-2xl border border-border/80 bg-card/85 p-5 shadow-xs backdrop-blur-md dark:shadow-none sm:p-8"
        >
          <nav aria-label={copy.progressAria} className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
              <span className="font-mono tabular-nums">
                {copy.stepOf(step, TOTAL_STEPS)}
              </span>
              <span className="font-medium text-foreground">
                {copy.stepTitles[step - 1]}
              </span>
            </div>

            <ol className="grid grid-cols-6 gap-2">
              {copy.stepTitles.map((title, idx) => {
                const stepNum = idx + 1;
                const isCurrent = stepNum === step;
                const isCompleted = stepNum < step;
                return (
                  <li key={title}>
                    <button
                      type="button"
                      aria-current={isCurrent ? "step" : undefined}
                      aria-label={`${copy.stepOf(stepNum, TOTAL_STEPS)}: ${title}`}
                      onClick={() => {
                        if (stepNum <= step) goToStep(stepNum);
                      }}
                      disabled={stepNum > step}
                      className={cn(
                        "flex h-2 w-full rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isCurrent
                          ? "bg-primary cursor-pointer"
                          : isCompleted
                            ? "bg-primary/50 cursor-pointer hover:bg-primary/75"
                            : "bg-muted cursor-not-allowed"
                      )}
                    />
                  </li>
                );
              })}
            </ol>
          </nav>

          <Separator />

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {step === 1 && (
              <fieldset className="flex flex-col gap-4">
                <legend
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="text-xl font-semibold text-foreground outline-none"
                >
                  {copy.stepTitles[0]}
                </legend>
                <p className="text-sm text-muted-foreground">
                  {copy.stepHints[0]}
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {ROLE_OPTIONS.map((option) => (
                    <OptionCard
                      key={option.id}
                      type="radio"
                      id={`role-${option.id}`}
                      name="role"
                      value={option.id}
                      checked={answers.role === option.id}
                      onChange={() =>
                        setAnswers((prev) => ({ ...prev, role: option.id }))
                      }
                      label={option.label[locale]}
                      description={option.description[locale]}
                    />
                  ))}
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset className="flex flex-col gap-4">
                <legend
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="text-xl font-semibold text-foreground outline-none"
                >
                  {copy.stepTitles[1]}
                </legend>
                <p className="text-sm text-muted-foreground">
                  {copy.stepHints[1]}
                </p>

                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2.5">
                    <h2 className="text-sm font-medium text-foreground">
                      {copy.coreStackHeading}
                    </h2>
                    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {STACK_OPTIONS.filter((s) => s.isCore).map((option) => (
                        <OptionCard
                          key={option.id}
                          type="checkbox"
                          id={`stack-${option.id}`}
                          name="stack"
                          value={option.id}
                          checked={answers.stack.includes(option.id)}
                          onChange={() => toggleStack(option.id)}
                          label={option.label[locale]}
                          description={option.description[locale]}
                          ltrLabel
                          compact
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <h2 className="text-sm font-medium text-muted-foreground">
                      {copy.stretchStackHeading}
                    </h2>
                    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                      {STACK_OPTIONS.filter((s) => !s.isCore).map((option) => (
                        <OptionCard
                          key={option.id}
                          type="checkbox"
                          id={`stack-${option.id}`}
                          name="stack"
                          value={option.id}
                          checked={answers.stack.includes(option.id)}
                          onChange={() => toggleStack(option.id)}
                          label={option.label[locale]}
                          description={option.description[locale]}
                          ltrLabel
                          compact
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <p
                  aria-live="polite"
                  className={cn(
                    "text-sm text-destructive",
                    stackError ? "block" : "sr-only"
                  )}
                >
                  {stackError ? copy.stackValidationError : ""}
                </p>
              </fieldset>
            )}

            {step === 3 && (
              <fieldset className="flex flex-col gap-4">
                <legend
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="text-xl font-semibold text-foreground outline-none"
                >
                  {copy.stepTitles[2]}
                </legend>
                <p className="text-sm text-muted-foreground">
                  {copy.stepHints[2]}
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {COMPLEXITY_OPTIONS.map((option) => (
                    <OptionCard
                      key={option.id}
                      type="radio"
                      id={`complexity-${option.id}`}
                      name="complexity"
                      value={option.id}
                      checked={answers.complexity === option.id}
                      onChange={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          complexity: option.id,
                        }))
                      }
                      label={option.label[locale]}
                      description={option.description[locale]}
                    />
                  ))}
                </div>
              </fieldset>
            )}

            {step === 4 && (
              <fieldset className="flex flex-col gap-4">
                <legend
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="text-xl font-semibold text-foreground outline-none"
                >
                  {copy.stepTitles[3]}
                </legend>
                <p className="text-sm text-muted-foreground">
                  {copy.stepHints[3]}
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {ENVIRONMENT_OPTIONS.map((option) => (
                    <OptionCard
                      key={option.id}
                      type="radio"
                      id={`env-${option.id}`}
                      name="environment"
                      value={option.id}
                      checked={answers.environment === option.id}
                      onChange={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          environment: option.id,
                        }))
                      }
                      label={option.label[locale]}
                      description={option.description[locale]}
                    />
                  ))}
                </div>
              </fieldset>
            )}

            {step === 5 && (
              <fieldset className="flex flex-col gap-4">
                <legend
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="text-xl font-semibold text-foreground outline-none"
                >
                  {copy.stepTitles[4]}
                </legend>
                <p className="text-sm text-muted-foreground">
                  {copy.stepHints[4]}
                </p>

                <div className="grid gap-3 md:grid-cols-3">
                  {WORK_MODE_OPTIONS.map((option) => (
                    <OptionCard
                      key={option.id}
                      type="radio"
                      id={`workmode-${option.id}`}
                      name="workMode"
                      value={option.id}
                      checked={answers.workMode === option.id}
                      onChange={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          workMode: option.id,
                        }))
                      }
                      label={option.label[locale]}
                      description={option.description[locale]}
                    />
                  ))}
                </div>
              </fieldset>
            )}

            {step === 6 && (
              <div className="flex flex-col gap-6">
                <fieldset className="flex flex-col gap-3">
                  <legend
                    ref={stepHeadingRef}
                    tabIndex={-1}
                    className="text-xl font-semibold text-foreground outline-none"
                  >
                    {copy.levelLegend}
                  </legend>
                  <p className="text-sm text-muted-foreground">
                    {copy.stepHints[5]}
                  </p>

                  <div className="grid gap-3 md:grid-cols-3">
                    {LEVEL_OPTIONS.map((option) => (
                      <OptionCard
                        key={option.id}
                        type="radio"
                        id={`level-${option.id}`}
                        name="level"
                        value={option.id}
                        checked={answers.level === option.id}
                        onChange={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            level: option.id,
                          }))
                        }
                        label={option.label[locale]}
                        description={option.description[locale]}
                      />
                    ))}
                  </div>
                </fieldset>

                <fieldset className="flex flex-col gap-3">
                  <legend className="text-base font-semibold text-foreground">
                    {copy.timelineLegend}
                  </legend>

                  <div className="grid gap-3 md:grid-cols-3">
                    {TIMELINE_OPTIONS.map((option) => (
                      <OptionCard
                        key={option.id}
                        type="radio"
                        id={`timeline-${option.id}`}
                        name="timeline"
                        value={option.id}
                        checked={answers.timeline === option.id}
                        onChange={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            timeline: option.id,
                          }))
                        }
                        label={option.label[locale]}
                        description={option.description[locale]}
                      />
                    ))}
                  </div>
                </fieldset>

                <div className="flex max-w-md flex-col gap-1.5">
                  <label
                    htmlFor="company-name"
                    className="text-sm font-medium text-foreground"
                  >
                    {copy.companyLabel}
                  </label>
                  <input
                    id="company-name"
                    name="companyName"
                    type="text"
                    maxLength={60}
                    autoComplete="organization"
                    value={answers.companyName}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        companyName: e.target.value,
                      }))
                    }
                    placeholder={copy.companyPlaceholder}
                    className="min-h-12 rounded-xl border border-input bg-background px-3.5 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  />
                  <span className="text-xs text-muted-foreground">
                    {copy.companyHint}
                  </span>
                </div>
              </div>
            )}

            <Separator />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button
                type="button"
                variant="outline"
                size="lg"
                disabled={step === 1}
                onClick={() => goToStep(step - 1)}
              >
                <ArrowLeft
                  data-icon="inline-start"
                  className="rtl:-scale-x-100"
                  aria-hidden="true"
                />
                {copy.previous}
              </Button>

              <Button type="submit" size="lg">
                {step < TOTAL_STEPS ? (
                  <>
                    {copy.next}
                    <ArrowRight
                      data-icon="inline-end"
                      className="rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  copy.calculate
                )}
              </Button>
            </div>
          </form>
        </section>
      ) : (
        <CompatibilityResults
          result={result}
          copy={copy}
          locale={locale}
          activeAxis={activeAxis}
          onSelectAxis={setActiveAxis}
          effectiveCvLocale={effectiveCvLocale}
          onCvLocaleChange={setCvLocaleOverride}
          activeTailoredCv={activeTailoredCv}
          resultsHeadingRef={resultsHeadingRef}
          onEditAnswers={() => {
            hasNavigatedRef.current = true;
            setShowResults(false);
          }}
          onReset={handleReset}
        />
      )}
    </main>
  );
}
