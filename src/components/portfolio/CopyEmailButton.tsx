"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { translations } from "@/data/translations";
import { usePreferences } from "@/lib/preferences";

interface CopyEmailButtonProps {
  email: string;
}

function legacyCopy(text: string): boolean {
  const previousFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
  const field = Object.assign(document.createElement("textarea"), {
    value: text,
  });
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

// زرار بينسخ الإيميل بضغطة واحدة بدل ما تقعد تظلل وتغلط في حرف
export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const { locale } = usePreferences();
  const t = translations[locale];
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const timerRef = useRef<number | null>(null);
  const lastMessageRef = useRef("");

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const announce = (ok: boolean) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    let message = ok ? t.contact.copied : t.contact.copyFailed;
    if (message === lastMessageRef.current) {
      message += "\u00A0";
    }
    lastMessageRef.current = message;

    setCopied(ok);
    setStatusMessage(message);

    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      setStatusMessage("");
      timerRef.current = null;
    }, 2200);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      announce(true);
    } catch {
      announce(legacyCopy(email));
    }
  };

  return (
    <div className="inline-flex items-center gap-2.5">
      <Button type="button" variant="outline" size="default" onClick={handleCopy}>
        {copied ? (
          <Check data-icon="inline-start" />
        ) : (
          <Copy data-icon="inline-start" />
        )}
        {copied ? t.contact.copied : t.contact.copyEmail}
      </Button>

      <span
        role="status"
        className={cn(
          "font-mono text-xs text-muted-foreground transition-opacity duration-200",
          statusMessage ? "opacity-100" : "opacity-0"
        )}
      >
        {statusMessage}
      </span>
    </div>
  );
}
