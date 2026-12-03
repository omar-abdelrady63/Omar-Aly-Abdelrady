"use client";

import { useSyncExternalStore } from "react";
import { CvDocumentSheet } from "@/components/cv/CvDocumentSheet";
import { PRESET_CVS, type CvDocument } from "@/data/cvs";

let activePrintDoc: CvDocument = PRESET_CVS.fullstack.en;
const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): CvDocument {
  return activePrintDoc;
}

function getServerSnapshot(): CvDocument {
  return PRESET_CVS.fullstack.en;
}

export function syncPrintPreview(doc: CvDocument) {
  if (activePrintDoc === doc) return;
  activePrintDoc = doc;
  for (const listener of listeners) {
    listener();
  }
}

export function triggerCvPrint(doc: CvDocument) {
  syncPrintPreview(doc);
  if (typeof window === "undefined") return;

  const previousTitle = document.title;
  document.title = doc.fileName;

  let restored = false;
  const restoreTitle = () => {
    if (restored) return;
    restored = true;
    document.title = previousTitle;
    window.removeEventListener("afterprint", restoreTitle);
  };

  window.addEventListener("afterprint", restoreTitle, { once: true });

  // بنستنى فريمين بس عشان React يجهز الورقة قبل ما نفتح نافذة الطباعة
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      window.print();
      window.setTimeout(restoreTitle, 1500);
    });
  });
}

// ده المكان المستخبي اللي بتتحط فيه ورقة الـ CV وقت الطباعة بس
export function CvPrintHost() {
  const doc = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div
      id="cv-print-root"
      aria-hidden="true"
      className="hidden print:block"
    >
      <CvDocumentSheet doc={doc} forPrint />
    </div>
  );
}
