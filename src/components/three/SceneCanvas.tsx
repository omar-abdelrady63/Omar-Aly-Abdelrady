"use client";

import dynamic from "next/dynamic";
import { useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { translations } from "@/data/translations";
import { usePreferences } from "@/lib/preferences";
import { scrollWorldState } from "@/lib/scroll-world";

const emptySubscribe = () => () => {};

function subscribeReducedMotion(onStoreChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot(): boolean {
  const matches = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  scrollWorldState.reducedMotion = matches;
  return matches;
}

function supportsWebGL(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const testCanvas = document.createElement("canvas");
    return Boolean(
      testCanvas.getContext("webgl2") || testCanvas.getContext("webgl")
    );
  } catch {
    return false;
  }
}

function isConstrainedDevice(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  if (nav.connection?.saveData) return true;
  if (window.innerWidth < 768) {
    const lowCores =
      typeof nav.hardwareConcurrency === "number" &&
      nav.hardwareConcurrency <= 4;
    const lowMem =
      typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;
    return lowCores || lowMem;
  }
  return false;
}

function StaticAtmosphereFallback() {
  return (
    <div
      aria-hidden="true"
      className="atmosphere-fallback fixed inset-0 z-0 pointer-events-none"
    />
  );
}

const LazySceneCanvasInner = dynamic(
  () => import("./SceneCanvasInner"),
  {
    ssr: false,
    loading: () => <StaticAtmosphereFallback />,
  }
);

// الغلاف اللي بيشيل المشهد الـ 3D ويجهزله الـ WebGL من غير ما يوقع الصفحة
export function SceneCanvas() {
  const { locale } = usePreferences();
  const t = translations[locale];
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const [contextLost, setContextLost] = useState(false);
  const [paused, setPaused] = useState(false);

  const togglePause = () => {
    const next = !paused;
    scrollWorldState.paused = next;
    setPaused(next);
  };

  const canRender3D =
    isClient &&
    !contextLost &&
    !prefersReducedMotion &&
    !isConstrainedDevice() &&
    supportsWebGL();

  if (!canRender3D) {
    return <StaticAtmosphereFallback />;
  }

  return (
    <>
      <LazySceneCanvasInner onContextLost={() => setContextLost(true)} />

      <div className="fixed bottom-4 end-4 z-30">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={togglePause}
        >
          {paused ? (
            <Play data-icon="inline-start" />
          ) : (
            <Pause data-icon="inline-start" />
          )}
          {paused ? t.scene.playMotion : t.scene.pauseMotion}
        </Button>
      </div>
    </>
  );
}
