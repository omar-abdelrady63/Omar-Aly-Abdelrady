"use client";

import { useEffect, useRef, useState } from "react";
import createGlobe, { type COBEOptions, type Globe } from "cobe";
import { Globe as GlobeIcon, MapPin, Pause, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { translations } from "@/data/translations";
import { type Theme, usePreferences } from "@/lib/preferences";

function getGlobeThemeOptions(theme: Theme): Partial<COBEOptions> {
  if (theme === "light") {
    return {
      dark: 0,
      diffuse: 1.25,
      mapBrightness: 5.5,
      mapBaseBrightness: 0.12,
      baseColor: [0.95, 0.97, 1.0],
      markerColor: [0.01, 0.41, 0.63],
      glowColor: [0.84, 0.92, 0.98],
      arcColor: [0.06, 0.46, 0.43],
    };
  }
  return {
    dark: 1,
    diffuse: 1.35,
    mapBrightness: 6,
    mapBaseBrightness: 0.08,
    baseColor: [0.06, 0.11, 0.18],
    markerColor: [0.22, 0.74, 0.97],
    glowColor: [0.05, 0.24, 0.28],
    arcColor: [0.05, 0.58, 0.53],
  };
}

const PORT_SAID: [number, number] = [31.2653, 32.3019];
const INITIAL_PHI = Math.PI * 1.5 - (PORT_SAID[1] * Math.PI) / 180;
const INITIAL_THETA = 0.28;

// خطوط طيران من بورسعيد للندن ونيويورك ودبي وطوكيو، العالمية يا باشا
const REMOTE_ARCS = [
  { from: PORT_SAID, to: [51.5072, -0.1276] as [number, number] },
  { from: PORT_SAID, to: [40.7128, -74.006] as [number, number] },
  { from: PORT_SAID, to: [25.2048, 55.2708] as [number, number] },
  { from: PORT_SAID, to: [35.6762, 139.6503] as [number, number] },
];

// الكرة الأرضية بتلف بالـ Canvas ولو سحبتها بتتجاوب معاك عادي
export function LocationGlobe() {
  const { locale, theme } = usePreferences();
  const t = translations[locale];

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const globeRef = useRef<Globe | null>(null);

  const phiRef = useRef(INITIAL_PHI);
  const thetaRef = useRef(INITIAL_THETA);
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const visibleRef = useRef(true);
  const hiddenRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const userPausedRef = useRef(false);

  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = motionQuery.matches;
    hiddenRef.current = document.hidden;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = container.getBoundingClientRect();
    const initialSize = Math.max(220, Math.round(rect.width || 320));

    let globe: Globe | null = null;
    try {
      const initialTheme: Theme = document.documentElement.classList.contains(
        "dark"
      )
        ? "dark"
        : "light";
      const themeOpts = getGlobeThemeOptions(initialTheme);
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: initialSize,
        height: initialSize,
        phi: phiRef.current,
        theta: thetaRef.current,
        dark: themeOpts.dark ?? 1,
        diffuse: themeOpts.diffuse ?? 1.35,
        mapSamples: 14000,
        mapBrightness: themeOpts.mapBrightness ?? 6,
        mapBaseBrightness: themeOpts.mapBaseBrightness ?? 0.08,
        baseColor: themeOpts.baseColor ?? [0.06, 0.11, 0.18],
        markerColor: themeOpts.markerColor ?? [0.22, 0.74, 0.97],
        glowColor: themeOpts.glowColor ?? [0.05, 0.24, 0.28],
        arcColor: themeOpts.arcColor ?? [0.05, 0.58, 0.53],
        arcWidth: 0.45,
        arcHeight: 0.22,
        opacity: 0.95,
        markers: [{ location: PORT_SAID, size: 0.09 }],
        arcs: REMOTE_ARCS,
      });
      globeRef.current = globe;
    } catch {
      return;
    }

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || !globeRef.current) return;
      const side = Math.max(220, Math.round(entry.contentRect.width));
      globeRef.current.update({ width: side, height: side });
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visibleRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const handleVisibility = () => {
      hiddenRef.current = document.hidden;
    };
    const handleMotionChange = () => {
      reducedMotionRef.current = motionQuery.matches;
    };

    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);

    let rafId = 0;
    const tick = () => {
      if (
        globeRef.current &&
        !draggingRef.current &&
        visibleRef.current &&
        !hiddenRef.current &&
        !reducedMotionRef.current &&
        !userPausedRef.current
      ) {
        phiRef.current += 0.0028;
        globeRef.current.update({ phi: phiRef.current, theta: thetaRef.current });
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
      globe?.destroy();
      globeRef.current = null;
    };
  }, []);

  useEffect(() => {
    globeRef.current?.update(getGlobeThemeOptions(theme));
  }, [theme]);

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    draggingRef.current = true;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current || !globeRef.current) return;
    const dx = event.clientX - lastPointerRef.current.x;
    const dy = event.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };

    phiRef.current += dx * 0.0065;
    thetaRef.current = Math.max(-0.6, Math.min(0.85, thetaRef.current + dy * 0.005));
    globeRef.current.update({ phi: phiRef.current, theta: thetaRef.current });
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const togglePause = () => {
    const next = !paused;
    userPausedRef.current = next;
    setPaused(next);
  };

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border/80 bg-card/75 p-5 shadow-xs backdrop-blur-md dark:shadow-none">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MapPin className="size-4 text-accent-cyan" aria-hidden="true" />
          <span className="text-sm font-medium">{t.globe.location}</span>
        </div>
        <Badge variant="secondary">
          <GlobeIcon data-icon="inline-start" />
          <span>{t.globe.remoteBadge}</span>
        </Badge>
      </div>

      <div
        ref={containerRef}
        className="relative mx-auto aspect-square w-full max-w-[320px]"
      >
        <canvas
          ref={canvasRef}
          aria-label={t.globe.canvasAria}
          className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
        />
      </div>

      <Separator />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <code dir="ltr" className="w-fit font-mono text-xs text-foreground">
            31.2653° N, 32.3019° E
          </code>
          <span className="font-mono text-xs text-muted-foreground">
            {t.globe.timezoneStatus}
          </span>
        </div>

        <Button type="button" variant="outline" size="sm" onClick={togglePause}>
          {paused ? (
            <Play data-icon="inline-start" />
          ) : (
            <Pause data-icon="inline-start" />
          )}
          {paused ? t.globe.playGlobe : t.globe.pauseGlobe}
        </Button>
      </div>
    </div>
  );
}
