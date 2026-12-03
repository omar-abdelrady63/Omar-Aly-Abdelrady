"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { SceneRig } from "@/components/three/SceneRig";
import {
  measureChapterAnchors,
  scrollWorldState,
  setOpenCertificateIndex,
} from "@/lib/scroll-world";

const INTERACTIVE_SELECTOR =
  'a, button, dialog, input, select, textarea, summary, [role="button"], [role="link"]';
const BLOCKED_DRAG_SELECTOR =
  'a, button, dialog, input, select, textarea, summary, [role="button"], [role="link"], article, header, footer, .tech-marquee-group';

type CursorKind = "" | "zoom-in" | "grab" | "grabbing";

function pointInHitRect(x: number, y: number): number | null {
  const rect = scrollWorldState.certificateHitRect;
  if (!rect) return null;
  if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
    return rect.certificateIndex;
  }
  return null;
}

interface SceneCanvasInnerProps {
  onContextLost?: () => void;
}

// جوه الـ Canvas نفسه: الإضاءة والكاميرا والمشهد كله شغال هنا
export default function SceneCanvasInner({
  onContextLost,
}: SceneCanvasInnerProps) {
  const [dpr, setDpr] = useState<[number, number]>([1, 1.5]);
  const [enableBloom, setEnableBloom] = useState(true);
  const cursorRef = useRef<CursorKind>("");
  const canvasDomRef = useRef<HTMLCanvasElement | null>(null);

  const handleDegrade = useCallback(() => {
    setDpr([1, 1.25]);
    setEnableBloom(false);
  }, []);

  const handleRecover = useCallback(() => {
    setDpr([1, 1.5]);
    setEnableBloom(true);
  }, []);

  const handleContextLost = useCallback(
    (e: Event) => {
      e.preventDefault();
      onContextLost?.();
    },
    [onContextLost]
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      scrollWorldState.reducedMotion = mq.matches;
    };
    syncMotion();
    mq.addEventListener("change", syncMotion);

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollWorldState.raw = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const remeasure = () => {
      measureChapterAnchors();
      updateScroll();
    };

    const setCursor = (next: CursorKind) => {
      if (cursorRef.current === next) return;
      cursorRef.current = next;
      document.body.style.cursor = next;
    };

    let activePointerId: number | null = null;
    let lastX = 0;
    let lastY = 0;
    let lastTime = 0;
    let totalDragDist = 0;
    let suppressNextClick = false;
    let pendingTouch: { id: number; startX: number; startY: number } | null =
      null;

    const stopDrag = () => {
      scrollWorldState.mascotDrag.isDragging = false;
      activePointerId = null;
      pendingTouch = null;
      setCursor("");
    };

    const onPointerDown = (e: PointerEvent) => {
      if (document.querySelector("dialog[open]")) return;
      if (scrollWorldState.caveBlend >= 0.25) return;
      if (e.pointerType !== "touch" && e.button !== 0) return;

      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest(BLOCKED_DRAG_SELECTOR)) return;
      if (pointInHitRect(e.clientX, e.clientY) !== null) return;
      if (!scrollWorldState.hitTestMascot?.(e.clientX, e.clientY)) return;

      if (e.pointerType === "touch") {
        pendingTouch = {
          id: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
        };
        return;
      }

      e.preventDefault();
      activePointerId = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      lastTime = performance.now();
      totalDragDist = 0;
      scrollWorldState.mascotDrag.isDragging = true;
      scrollWorldState.mascotDrag.velY = 0;
      scrollWorldState.mascotDrag.returnDelay = 0.85;
      setCursor("grabbing");
    };

    const onPointerMove = (e: PointerEvent) => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      scrollWorldState.pointerX = (e.clientX / w) * 2 - 1;
      scrollWorldState.pointerY = (e.clientY / h) * 2 - 1;

      if (pendingTouch && e.pointerId === pendingTouch.id) {
        const dx = e.clientX - pendingTouch.startX;
        const dy = e.clientY - pendingTouch.startY;
        if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
          activePointerId = pendingTouch.id;
          lastX = e.clientX;
          lastY = e.clientY;
          lastTime = performance.now();
          totalDragDist = Math.abs(dx);
          scrollWorldState.mascotDrag.isDragging = true;
          scrollWorldState.mascotDrag.velY = 0;
          scrollWorldState.mascotDrag.returnDelay = 0.85;
          pendingTouch = null;
        } else if (Math.abs(dy) > 8) {
          pendingTouch = null;
        }
      }

      if (
        scrollWorldState.mascotDrag.isDragging &&
        e.pointerId === activePointerId
      ) {
        const now = performance.now();
        const dtSec = Math.max(0.012, (now - lastTime) / 1000);
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        lastTime = now;
        totalDragDist += Math.hypot(dx, dy);

        const dRotY = dx * 0.0115;
        const drag = scrollWorldState.mascotDrag;
        drag.targetRotY += dRotY;
        drag.targetRotX = Math.max(
          -0.42,
          Math.min(0.42, drag.targetRotX + dy * 0.0045)
        );
        const instantVel = Math.max(-14, Math.min(14, dRotY / dtSec));
        drag.velY = instantVel * 0.65 + drag.velY * 0.35;
        drag.returnDelay = 0.85;
        setCursor("grabbing");
        return;
      }

      if (document.querySelector("dialog[open]")) {
        setCursor("");
        return;
      }

      const target = e.target instanceof Element ? e.target : null;
      const overInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      const hitIdx = overInteractive
        ? null
        : pointInHitRect(e.clientX, e.clientY);

      if (hitIdx !== null) {
        setCursor("zoom-in");
      } else if (
        scrollWorldState.caveBlend < 0.25 &&
        !target?.closest(BLOCKED_DRAG_SELECTOR) &&
        scrollWorldState.hitTestMascot?.(e.clientX, e.clientY)
      ) {
        setCursor("grab");
      } else {
        setCursor("");
      }
    };

    const onPointerUpOrCancel = (e: PointerEvent) => {
      if (pendingTouch && e.pointerId === pendingTouch.id) {
        pendingTouch = null;
      }
      if (e.pointerId !== activePointerId) return;
      if (totalDragDist > 5) {
        suppressNextClick = true;
      }
      stopDrag();
    };

    const onDocumentClick = (e: MouseEvent) => {
      if (suppressNextClick) {
        suppressNextClick = false;
        return;
      }
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest(INTERACTIVE_SELECTOR)) return;
      const hitIdx = pointInHitRect(e.clientX, e.clientY);
      if (hitIdx !== null) {
        setOpenCertificateIndex(hitIdx);
      }
    };

    remeasure();
    const rafId = requestAnimationFrame(remeasure);
    const resizeObserver = new ResizeObserver(remeasure);
    resizeObserver.observe(document.body);

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", remeasure, { passive: true });
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUpOrCancel);
    window.addEventListener("pointercancel", onPointerUpOrCancel);
    window.addEventListener("blur", stopDrag);
    window.addEventListener("click", onDocumentClick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      mq.removeEventListener("change", syncMotion);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUpOrCancel);
      window.removeEventListener("pointercancel", onPointerUpOrCancel);
      window.removeEventListener("blur", stopDrag);
      window.removeEventListener("click", onDocumentClick);
      canvasDomRef.current?.removeEventListener(
        "webglcontextlost",
        handleContextLost
      );
      stopDrag();
    };
  }, [handleContextLost]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0.28, 5.2], fov: 42, near: 0.1, far: 65 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMappingExposure: 1.05,
        }}
        onCreated={({ gl }) => {
          canvasDomRef.current = gl.domElement;
          gl.domElement.addEventListener(
            "webglcontextlost",
            handleContextLost,
            { once: true }
          );
        }}
        style={{ pointerEvents: "none" }}
      >
        <SceneRig
          enableBloom={enableBloom}
          onDegrade={handleDegrade}
          onRecover={handleRecover}
        />
      </Canvas>
    </div>
  );
}
