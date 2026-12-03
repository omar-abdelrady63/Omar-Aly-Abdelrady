"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, Download, FileText, Sparkles, X } from "lucide-react";
import { CvDocumentSheet } from "@/components/cv/CvDocumentSheet";
import { Button, buttonVariants } from "@/components/ui/button";
import { CV_ROLE_OPTIONS, PRESET_CVS, type CvRoleId } from "@/data/cvs";
import { syncPrintPreview, triggerCvPrint } from "@/lib/cv-print";
import { usePreferences, type Locale } from "@/lib/preferences";
import { cn } from "cn";
import type { VariantProps } from "class-variance-authority";

interface CvDrawerState {
  open: boolean;
  role: CvRoleId;
}

let drawerState: CvDrawerState = { open: false, role: "fullstack" };
const drawerListeners = new Set<() => void>();

function subscribeDrawer(listener: () => void): () => void {
  drawerListeners.add(listener);
  return () => {
    drawerListeners.delete(listener);
  };
}

function getDrawerSnapshot(): CvDrawerState {
  return drawerState;
}

const SERVER_DRAWER_SNAPSHOT: CvDrawerState = { open: false, role: "fullstack" };

function getServerDrawerSnapshot(): CvDrawerState {
  return SERVER_DRAWER_SNAPSHOT;
}

function emitDrawer() {
  for (const listener of drawerListeners) {
    listener();
  }
}

// الدرج اللي بيطلع من الجنب يعرضلك الـ CV بأكتر من تخصص ولغة
export function openCvDrawer(role: CvRoleId = "fullstack") {
  drawerState = { open: true, role };
  emitDrawer();
}

export function closeCvDrawer() {
  if (!drawerState.open) return;
  drawerState = { ...drawerState, open: false };
  emitDrawer();
}

export function selectCvDrawerRole(role: CvRoleId) {
  if (drawerState.role === role) return;
  drawerState = { ...drawerState, role };
  emitDrawer();
}

const DRAWER_COPY: Record<
  Locale,
  {
    triggerLabel: string;
    title: string;
    subtitle: string;
    closeAria: string;
    docLangLabel: string;
    downloadPdf: string;
    printHint: string;
    tailorCta: string;
  }
> = {
  en: {
    triggerLabel: "Download CV",
    title: "Select & Download CV",
    subtitle:
      "Three role-tailored, ATS-friendly resumes grounded in GitHub repos and training.",
    closeAria: "Close CV drawer",
    docLangLabel: "CV Language",
    downloadPdf: "Download PDF",
    printHint: "Choose “Save as PDF” in the print dialog for selectable ATS text.",
    tailorCta: "Tailor CV to your role",
  },
  ar: {
    triggerLabel: "تحميل السيرة الذاتية",
    title: "اختر وحمّل السيرة الذاتية",
    subtitle:
      "ثلاث سير ذاتية مخصّصة متوافقة مع أنظمة الفرز، مبنية على مشاريع GitHub والتدريب العملي.",
    closeAria: "إغلاق نافذة السيرة الذاتية",
    docLangLabel: "لغة السيرة",
    downloadPdf: "تحميل PDF",
    printHint: "اختر «حفظ كملف PDF» من نافذة الطباعة للحصول على نص قابل للقراءة الآلية.",
    tailorCta: "تخصيص سيرة لدور شركتك",
  },
};

export function DownloadCvButton({
  role = "fullstack",
  variant = "outline",
  size = "default",
  className,
}: {
  role?: CvRoleId;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
  className?: string;
}) {
  const { locale } = usePreferences();
  const copy = DRAWER_COPY[locale];

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={() => openCvDrawer(role)}
    >
      <FileText data-icon="inline-start" aria-hidden="true" />
      {copy.triggerLabel}
    </Button>
  );
}

// من هنا تقدر تبدل بين فرونت وباك وفول ستاك وتطبعه بضغطة واحدة
export function CvDrawer() {
  const { locale } = usePreferences();
  const copy = DRAWER_COPY[locale];
  const { open, role } = useSyncExternalStore(
    subscribeDrawer,
    getDrawerSnapshot,
    getServerDrawerSnapshot
  );

  const [docLocaleOverride, setDocLocaleOverride] = useState<Locale | null>(null);
  const effectiveDocLocale = docLocaleOverride ?? locale;
  const activeDoc = PRESET_CVS[role][effectiveDocLocale];

  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    if (open) {
      syncPrintPreview(activeDoc);
    }
  }, [open, activeDoc]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.setAttribute("closedby", "any");

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleClose = () => {
    setDocLocaleOverride(null);
    closeCvDrawer();
  };

  const isOutsideDialog = (event: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDialogElement>) => {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    pressedOutsideRef.current = isOutsideDialog(event, dialog);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDialogElement>) => {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (pressedOutsideRef.current && isOutsideDialog(event, dialog)) {
      handleClose();
    }
    pressedOutsideRef.current = false;
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      aria-labelledby="cv-drawer-title"
      className="m-0 ms-auto h-dvh max-h-dvh w-full max-w-[54rem] border-s border-border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-background/80 backdrop:backdrop-blur-md open:flex open:flex-col"
    >
      {open ? (
        <div className="flex h-full flex-col">
          <div className="flex flex-col gap-3 border-b border-border/80 bg-card px-4 py-4 sm:px-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h1
                  id="cv-drawer-title"
                  className="text-lg font-semibold text-foreground sm:text-xl"
                >
                  {copy.title}
                </h1>
                <p className="text-pretty text-xs text-muted-foreground sm:text-sm">
                  {copy.subtitle}
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={handleClose}
                aria-label={copy.closeAria}
              >
                <X aria-hidden="true" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label={copy.title}
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border/80 bg-background/70 p-1"
              >
                {CV_ROLE_OPTIONS.map((opt) => {
                  const selected = role === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => selectCvDrawerRole(opt.id)}
                      className={cn(
                        "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm",
                        selected
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {locale === "ar" ? opt.labelAr : opt.labelEn}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">
                  {copy.docLangLabel}
                </span>
                <div
                  dir="ltr"
                  className="inline-flex items-center gap-0.5 rounded-lg border border-border/80 bg-background/70 p-0.5 text-xs font-medium"
                >
                  {(["en", "ar"] as const).map((langOption) => {
                    const isCurrent = effectiveDocLocale === langOption;
                    return (
                      <button
                        key={langOption}
                        type="button"
                        onClick={() => setDocLocaleOverride(langOption)}
                        className={cn(
                          "cursor-pointer rounded-md px-2 py-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          isCurrent
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {langOption === "en" ? "EN" : "عربي"}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto bg-muted/40 p-4 sm:p-6">
            <CvDocumentSheet doc={activeDoc} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 bg-card px-4 py-3.5 sm:px-6">
            <p className="text-xs text-muted-foreground">{copy.printHint}</p>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                type="button"
                variant="outline"
                nativeButton={false}
                render={
                  <Link href="/compatibility" onClick={handleClose} />
                }
              >
                <Sparkles data-icon="inline-start" aria-hidden="true" />
                {copy.tailorCta}
                <ArrowRight
                  data-icon="inline-end"
                  className="rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </Button>

              <Button
                type="button"
                onClick={() => triggerCvPrint(activeDoc)}
              >
                <Download data-icon="inline-start" aria-hidden="true" />
                {copy.downloadPdf}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
