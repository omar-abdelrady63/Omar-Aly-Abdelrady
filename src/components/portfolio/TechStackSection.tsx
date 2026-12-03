"use client";

import { useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";
import { techStack, type TechItem } from "@/data/tech-stack";
import { translations } from "@/data/translations";
import { usePreferences } from "@/lib/preferences";
import { Button } from "@/components/ui/button";
import { TechLogo } from "@/components/portfolio/TechLogo";

function subscribeReducedMotion(cb: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function TechLogoItem({
  item,
  isClone = false,
  openId,
  onOpenChange,
}: {
  item: TechItem;
  isClone?: boolean;
  openId: string | null;
  onOpenChange: (id: string | null) => void;
}) {
  const itemKey = isClone ? `${item.id}-dup` : item.id;
  const isOpen = openId === itemKey;

  return (
    <div
      className="group relative flex shrink-0 items-center justify-center"
      onMouseEnter={() => onOpenChange(itemKey)}
      onMouseLeave={() => {
        if (openId === itemKey) onOpenChange(null);
      }}
    >
      <button
        type="button"
        aria-label={item.name}
        aria-describedby={isClone ? undefined : `tech-tip-${item.id}`}
        tabIndex={isClone ? -1 : undefined}
        onFocus={() => onOpenChange(itemKey)}
        onBlur={() => {
          if (openId === itemKey) onOpenChange(null);
        }}
        onClick={() => onOpenChange(isOpen ? null : itemKey)}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            onOpenChange(null);
          }
        }}
        className="flex size-14 cursor-pointer items-center justify-center rounded-xl transition-[transform,opacity,filter] duration-150 ease-out opacity-75 grayscale-[20%] hover:scale-110 hover:opacity-100 hover:grayscale-0 focus-visible:scale-110 focus-visible:opacity-100 focus-visible:grayscale-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:size-16"
      >
        <TechLogo id={item.id} className="size-9 sm:size-10" />
      </button>

      <div
        id={isClone ? undefined : `tech-tip-${item.id}`}
        role="tooltip"
        className={
          isOpen
            ? "pointer-events-auto absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 translate-y-0 whitespace-nowrap rounded-md border border-border/90 bg-surface-elevated/95 px-2.5 py-1 text-xs font-medium text-foreground opacity-100 shadow-sm transition-[opacity,transform] duration-150 ease-out"
            : "pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md border border-border/90 bg-surface-elevated/95 px-2.5 py-1 text-xs font-medium text-foreground opacity-0 shadow-sm transition-[opacity,transform] duration-150 ease-out"
        }
      >
        {item.name}
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
  openId,
  onOpenChange,
}: {
  items: TechItem[];
  direction: "left" | "right";
  openId: string | null;
  onOpenChange: (id: string | null) => void;
}) {
  const trackClass =
    direction === "left"
      ? "tech-marquee-track flex w-max"
      : "tech-marquee-track-reverse flex w-max";

  return (
    <div className="tech-marquee-row overflow-x-clip pt-10 pb-3">
      <div className={trackClass}>
        <div className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16">
          {items.map((item) => (
            <TechLogoItem
              key={item.id}
              item={item}
              openId={openId}
              onOpenChange={onOpenChange}
            />
          ))}
        </div>
        <div
          className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
          aria-hidden="true"
        >
          {items.map((item) => (
            <TechLogoItem
              key={`${item.id}-dup`}
              item={item}
              isClone
              openId={openId}
              onOpenChange={onOpenChange}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// العدة اللي بشتغل بيها متقسمة فرونت وباك وداتا عشان تبقى واضحة
export function TechStackSection() {
  const { locale } = usePreferences();
  const t = translations[locale];
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [openTooltipId, setOpenTooltipId] = useState<string | null>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const rowA = techStack.slice(0, 9);
  const rowB = techStack.slice(9);

  return (
    <div id="stack" data-chapter="stack" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            {t.stack.heading}
          </h2>
          <p className="max-w-xl text-pretty text-base text-muted-foreground">
            {t.stack.subtitle}
          </p>
        </div>

        {!reducedMotion ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => setMarqueePaused((p) => !p)}
            aria-label={marqueePaused ? t.stack.playAria : t.stack.pauseAria}
          >
            {marqueePaused ? (
              <Play data-icon="inline-start" aria-hidden="true" />
            ) : (
              <Pause data-icon="inline-start" aria-hidden="true" />
            )}
            {marqueePaused ? t.stack.play : t.stack.pause}
          </Button>
        ) : null}
      </div>

      {!reducedMotion ? (
        <div
          dir="ltr"
          data-paused={marqueePaused ? "true" : "false"}
          className="tech-marquee-group flex flex-col gap-2"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 9%, black 91%, transparent)",
          }}
        >
          <MarqueeRow
            items={rowA}
            direction="left"
            openId={openTooltipId}
            onOpenChange={setOpenTooltipId}
          />
          <MarqueeRow
            items={rowB}
            direction="right"
            openId={openTooltipId}
            onOpenChange={setOpenTooltipId}
          />
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-10 pt-10 pb-4 sm:gap-14">
          {techStack.map((item) => (
            <TechLogoItem
              key={item.id}
              item={item}
              openId={openTooltipId}
              onOpenChange={setOpenTooltipId}
            />
          ))}
        </div>
      )}
    </div>
  );
}
