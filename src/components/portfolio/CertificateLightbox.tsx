"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { CERTIFICATE_ASSETS, timeline } from "@/data/timeline";
import { translations } from "@/data/translations";
import { usePreferences } from "@/lib/preferences";
import {
  getOpenCertificateIndex,
  setOpenCertificateIndex,
  subscribeCertificateModal,
} from "@/lib/scroll-world";
import { Button } from "@/components/ui/button";

// نافذة بتكبر الشهادة عشان تشوفها كويس وتصدق إنها حقيقية
export function CertificateLightbox() {
  const { locale } = usePreferences();
  const t = translations[locale];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openIndex = useSyncExternalStore(
    subscribeCertificateModal,
    getOpenCertificateIndex,
    () => null
  );

  const activeCertificate =
    openIndex !== null ? CERTIFICATE_ASSETS[openIndex] ?? null : null;
  const activeEntry = activeCertificate
    ? timeline.find(
        (entry) => entry.certificate?.imagePath === activeCertificate.imagePath
      )
    : undefined;
  const activeCopy = activeEntry ? t.timeline.items[activeEntry.id] : undefined;
  const certTitle = activeCopy?.certTitle ?? activeCertificate?.title ?? "";
  const certIssuer = activeCopy?.certIssuer ?? activeCertificate?.issuer ?? "";
  const certDate = activeCopy?.certDate ?? activeCertificate?.date ?? "";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.setAttribute("closedby", "any");

    if (activeCertificate) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeCertificate]);

  const handleClose = () => {
    setOpenCertificateIndex(null);
  };

  const handleDialogClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // لو دوست بره الصورة بتقفل لوحدها من غير وجع دماغ
    if (!("closedBy" in HTMLDialogElement.prototype) && event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      const insideContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!insideContent) {
        handleClose();
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={handleDialogClick}
      aria-labelledby="certificate-dialog-title"
      className="m-auto w-[min(92vw,52rem)] max-h-[90dvh] rounded-2xl border border-border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-background/80 backdrop:backdrop-blur-md open:flex open:flex-col"
    >
      {activeCertificate ? (
        <div className="flex flex-col gap-4 p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4 border-b border-border/70 pb-3">
            <div className="flex flex-col gap-0.5">
              <h3
                id="certificate-dialog-title"
                className="text-base font-semibold text-foreground sm:text-lg"
              >
                {certTitle}
              </h3>
              <p className="font-mono text-xs text-accent-cyan">
                {certIssuer} · {certDate}
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={handleClose}
              aria-label={t.timeline.closeCertificateAria}
            >
              <X aria-hidden="true" />
            </Button>
          </div>

          <div className="flex items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-background/60 p-2 sm:p-4">
            <Image
              src={activeCertificate.imagePath}
              alt={t.timeline.certificateAlt(certTitle, certIssuer, certDate)}
              width={activeCertificate.width}
              height={activeCertificate.height}
              unoptimized
              className="max-h-[70dvh] w-auto rounded-lg object-contain"
            />
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
