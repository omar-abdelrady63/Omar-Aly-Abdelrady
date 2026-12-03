"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Trophy,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  createInitialGameState,
  PLAYER_RADIUS,
  resizeGameWorld,
  stepGame,
  WORLD_H,
  type GamePhase,
  type SlothDashInput,
  type SlothDashState,
} from "@/lib/sloth-dash-engine";
import { usePreferences, type Locale, type Theme } from "@/lib/preferences";
import { cn } from "cn";

const HIGH_SCORE_STORAGE_KEY = "portfolio-sloth-dash-best";

interface HudSnapshot {
  phase: GamePhase;
  score: number;
  combo: number;
  shield: boolean;
  signals: number;
}

const COPY: Record<
  Locale,
  {
    backToPortfolio: string;
    title: string;
    subtitle: string;
    scoreLabel: string;
    bestLabel: string;
    comboLabel: string;
    shieldActive: string;
    shieldNone: string;
    startBtn: string;
    resumeBtn: string;
    pauseBtn: string;
    restartBtn: string;
    idleTitle: string;
    idleDesc: string;
    pausedTitle: string;
    gameOverTitle: string;
    newBestBadge: string;
    finalSummary: (score: number, signals: number) => string;
    controlsHint: string;
    canvasAria: string;
  }
> = {
  en: {
    backToPortfolio: "Back to portfolio",
    title: "Zero-G Sloth Dash",
    subtitle:
      "Pilot the Astronaut Sloth through orbital debris, catch cyan signals for combo multipliers, and grab the golden Chess Knight for a 1-hit shield.",
    scoreLabel: "Score",
    bestLabel: "Best",
    comboLabel: "Combo",
    shieldActive: "Shield Ready",
    shieldNone: "No Shield",
    startBtn: "Launch Dash",
    resumeBtn: "Resume",
    pauseBtn: "Pause",
    restartBtn: "Restart",
    idleTitle: "Ready for Orbit",
    idleDesc: "Hold Space / ArrowUp or press anywhere on the stage to fire thrusters.",
    pausedTitle: "Flight Paused",
    gameOverTitle: "Hull Breached",
    newBestBadge: "New High Score",
    finalSummary: (score, signals) =>
      `Scored ${score} points across ${signals} orbital signals.`,
    controlsHint: "Hold Space / W / Click to thrust · S / Down to dive · P pause · R restart",
    canvasAria: "Zero-G Sloth Dash interactive arcade canvas",
  },
  ar: {
    backToPortfolio: "العودة إلى معرض الأعمال",
    title: "انطلاقة الكسلان الفضائي",
    subtitle:
      "وجّه رائد الفضاء عبر الحطام المداري، التقط الإشارات السماوية لمضاعفة النقاط، واحصل على حصان الشطرنج الذهبي لدرع حماية.",
    scoreLabel: "النقاط",
    bestLabel: "أفضل نتيجة",
    comboLabel: "المضاعف",
    shieldActive: "الدرع مفعّل",
    shieldNone: "بدون درع",
    startBtn: "ابدأ الانطلاقة",
    resumeBtn: "متابعة",
    pauseBtn: "إيقاف مؤقت",
    restartBtn: "إعادة اللعب",
    idleTitle: "جاهز للانطلاق المداري",
    idleDesc: "اضغط باستمرار على Space أو السهم العلوي أو المس الشاشة لتشغيل الدفع.",
    pausedTitle: "تم الإيقاف مؤقتاً",
    gameOverTitle: "انتهت الجولة",
    newBestBadge: "رقم قياسي جديد",
    finalSummary: (score, signals) =>
      `حققت ${score} نقطة وجمعت ${signals} إشارة مدارية.`,
    controlsHint: "اضغط باستمرار Space / W أو انقر للدفع · S للهبوط · P إيقاف · R إعادة",
    canvasAria: "لوحة لعبة انطلاقة الكسلان الفضائي التفاعلية",
  },
};

interface Palette {
  bgTop: string;
  bgBottom: string;
  grid: string;
  star: string;
  signal: string;
  signalCore: string;
  gold: string;
  asteroid: string;
  asteroidStroke: string;
  suit: string;
  visor: string;
  slothFace: string;
  shield: string;
  thruster: string;
  crimson: string;
}

const DARK_PALETTE: Palette = {
  bgTop: "#06090F",
  bgBottom: "#0B1324",
  grid: "rgba(148, 163, 184, 0.08)",
  star: "#E2E8F0",
  signal: "#38BDF8",
  signalCore: "#E0F2FE",
  gold: "#F59E0B",
  asteroid: "#1E293B",
  asteroidStroke: "#F87171",
  suit: "#E2E8F0",
  visor: "#0F766E",
  slothFace: "#CBD5E1",
  shield: "#2DD4BF",
  thruster: "#38BDF8",
  crimson: "#F87171",
};

const LIGHT_PALETTE: Palette = {
  bgTop: "#EFF4F8",
  bgBottom: "#DCE7F2",
  grid: "rgba(15, 23, 42, 0.07)",
  star: "#475569",
  signal: "#0284C7",
  signalCore: "#FFFFFF",
  gold: "#D97706",
  asteroid: "#334155",
  asteroidStroke: "#DC2626",
  suit: "#FFFFFF",
  visor: "#0F766E",
  slothFace: "#64748B",
  shield: "#0F766E",
  thruster: "#0284C7",
  crimson: "#DC2626",
};

// بنرسم الكسلان ببدلة الفضاء والصاروخ والنجوم كله يدوي على الـ Canvas
function drawAstronautSloth(
  ctx: CanvasRenderingContext2D,
  state: SlothDashState,
  palette: Palette
) {
  ctx.save();
  ctx.translate(state.playerX, state.playerY);
  ctx.rotate(state.playerPitch);

  if (state.invulnTimer > 0 && Math.floor(state.invulnTimer * 18) % 2 === 0) {
    ctx.globalAlpha = 0.45;
  }

  if (state.shield) {
    ctx.beginPath();
    ctx.arc(0, 0, PLAYER_RADIUS + 8, 0, Math.PI * 2);
    ctx.strokeStyle = palette.shield;
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }

  if (state.thrusting) {
    ctx.beginPath();
    ctx.moveTo(-14, 2);
    ctx.lineTo(-32 - Math.random() * 10, 7);
    ctx.lineTo(-14, 12);
    ctx.closePath();
    ctx.fillStyle = palette.thruster;
    ctx.fill();
  }

  ctx.fillStyle = palette.slothFace;
  ctx.beginPath();
  ctx.roundRect(-20, -8, 10, 20, 4);
  ctx.fill();

  ctx.fillStyle = palette.suit;
  ctx.strokeStyle = palette.visor;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(-12, -10, 22, 24, 9);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(2, -10, 14, 0, Math.PI * 2);
  ctx.fillStyle = palette.suit;
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.roundRect(-5, -17, 17, 12, 6);
  ctx.fillStyle = palette.visor;
  ctx.fill();

  ctx.fillStyle = "#F8FAFC";
  ctx.beginPath();
  ctx.arc(1, -11, 1.9, 0, Math.PI * 2);
  ctx.arc(7.5, -11, 1.9, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function renderGame(
  ctx: CanvasRenderingContext2D,
  state: SlothDashState,
  palette: Palette,
  cssWidth: number,
  cssHeight: number
) {
  const scaleX = cssWidth / state.worldW;
  const scaleY = cssHeight / state.worldH;

  ctx.save();
  ctx.scale(scaleX, scaleY);

  if (state.shakeTimer > 0) {
    const mag = state.shakeTimer * 18;
    ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
  }

  const bg = ctx.createLinearGradient(0, 0, 0, state.worldH);
  bg.addColorStop(0, palette.bgTop);
  bg.addColorStop(1, palette.bgBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, state.worldW, state.worldH);

  ctx.strokeStyle = palette.grid;
  ctx.lineWidth = 1;
  for (let y = 88; y < state.worldH; y += 88) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(state.worldW, y);
    ctx.stroke();
  }

  ctx.fillStyle = palette.star;
  for (let i = 0; i < state.stars.length; i++) {
    const s = state.stars[i];
    ctx.globalAlpha = 0.28 + s.depth * 0.55;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  for (let i = 0; i < state.particles.length; i++) {
    const p = state.particles[i];
    if (!p.active) continue;
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle =
      p.tone === "gold"
        ? palette.gold
        : p.tone === "crimson"
          ? palette.crimson
          : p.tone === "cyan"
            ? palette.signal
            : palette.thruster;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  for (let i = 0; i < state.entities.length; i++) {
    const ent = state.entities[i];
    ctx.save();
    ctx.translate(ent.x, ent.y);

    if (ent.kind === "signal") {
      ctx.rotate(ent.rot);
      ctx.beginPath();
      ctx.moveTo(0, -ent.radius);
      ctx.lineTo(ent.radius, 0);
      ctx.lineTo(0, ent.radius);
      ctx.lineTo(-ent.radius, 0);
      ctx.closePath();
      ctx.fillStyle = palette.signal;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, ent.radius * 0.32, 0, Math.PI * 2);
      ctx.fillStyle = palette.signalCore;
      ctx.fill();
    } else if (ent.kind === "knight") {
      ctx.fillStyle = palette.gold;
      ctx.beginPath();
      ctx.arc(0, 0, ent.radius, 0, Math.PI * 2);
      ctx.globalAlpha = 0.2;
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.beginPath();
      ctx.moveTo(-7, 10);
      ctx.lineTo(7, 10);
      ctx.lineTo(5, 2);
      ctx.lineTo(8, -4);
      ctx.lineTo(2, -10);
      ctx.lineTo(-5, -6);
      ctx.lineTo(-3, 0);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.rotate(ent.rot);
      ctx.beginPath();
      const sides = 7;
      for (let s = 0; s < sides; s++) {
        const ang = (s / sides) * Math.PI * 2;
        const r = ent.radius * (s % 2 === 0 ? 1 : 0.78);
        const px = Math.cos(ang) * r;
        const py = Math.sin(ang) * r;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = palette.asteroid;
      ctx.fill();
      ctx.strokeStyle = palette.asteroidStroke;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.restore();
  }

  drawAstronautSloth(ctx, state, palette);

  ctx.restore();
}

export function ZeroGSlothDash() {
  const { locale, theme } = usePreferences();
  const copy = COPY[locale];

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<SlothDashState>(createInitialGameState(860, "idle"));
  const inputRef = useRef<SlothDashInput>({ thrust: false, dive: false });
  const themeRef = useRef<Theme>(theme);
  const sizeRef = useRef<{ w: number; h: number; dpr: number }>({
    w: 860,
    h: WORLD_H,
    dpr: 1,
  });

  const [hud, setHud] = useState<HudSnapshot>({
    phase: "idle",
    score: 0,
    combo: 1,
    shield: false,
    signals: 0,
  });
  const [bestScore, setBestScore] = useState<number>(0);
  const [isNewBest, setIsNewBest] = useState<boolean>(false);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(HIGH_SCORE_STORAGE_KEY));
      if (Number.isFinite(saved) && saved > 0) {
        requestAnimationFrame(() => setBestScore(Math.floor(saved)));
      }
    } catch {
    }
  }, []);

  const syncHud = useCallback((state: SlothDashState) => {
    const roundedScore = Math.floor(state.score);
    setHud((prev) => {
      if (
        prev.phase === state.phase &&
        prev.score === roundedScore &&
        prev.combo === state.combo &&
        prev.shield === state.shield &&
        prev.signals === state.signalsCollected
      ) {
        return prev;
      }
      return {
        phase: state.phase,
        score: roundedScore,
        combo: state.combo,
        shield: state.shield,
        signals: state.signalsCollected,
      };
    });
  }, []);

  const startOrRestart = useCallback(() => {
    const fresh = createInitialGameState(stateRef.current.worldW, "playing");
    stateRef.current = fresh;
    inputRef.current = { thrust: false, dive: false };
    setIsNewBest(false);
    syncHud(fresh);
  }, [syncHud]);

  const togglePause = useCallback(() => {
    const s = stateRef.current;
    if (s.phase === "playing") {
      s.phase = "paused";
      syncHud(s);
    } else if (s.phase === "paused") {
      s.phase = "playing";
      syncHud(s);
    }
  }, [syncHud]);

  useEffect(() => {
    const container = stageRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const updateCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(300, Math.round(rect.width));
      const h = Math.max(260, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      sizeRef.current = { w, h, dpr };

      resizeGameWorld(stateRef.current, WORLD_H * (w / h));
    };

    updateCanvasSize();
    const ro = new ResizeObserver(updateCanvasSize);
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  // لوب 60 فريم في الثانية، دوس مسطرة أو كليك وربنا يسترها من الكويكبات
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const s = stateRef.current;
      const prevPhase = s.phase;
      stepGame(s, inputRef.current, dt, reducedMotion);

      if (prevPhase === "playing" && s.phase === "gameover") {
        const finalScore = Math.floor(s.score);
        setBestScore((prevBest) => {
          if (finalScore > prevBest) {
            setIsNewBest(true);
            try {
              window.localStorage.setItem(
                HIGH_SCORE_STORAGE_KEY,
                String(finalScore)
              );
            } catch {
            }
            return finalScore;
          }
          return prevBest;
        });
      }

      syncHud(s);

      const { w, h, dpr } = sizeRef.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const palette = themeRef.current === "light" ? LIGHT_PALETTE : DARK_PALETTE;
      renderGame(ctx, s, palette, w, h);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [syncHud]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        return;
      }

      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        e.preventDefault();
        if (stateRef.current.phase === "idle" || stateRef.current.phase === "gameover") {
          startOrRestart();
          inputRef.current.thrust = true;
          return;
        }
        inputRef.current.thrust = true;
      } else if (e.code === "ArrowDown" || e.code === "KeyS") {
        e.preventDefault();
        inputRef.current.dive = true;
      } else if (e.code === "KeyP") {
        togglePause();
      } else if (e.code === "KeyR") {
        startOrRestart();
      } else if (e.code === "Enter" && stateRef.current.phase !== "playing") {
        startOrRestart();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        inputRef.current.thrust = false;
      } else if (e.code === "ArrowDown" || e.code === "KeyS") {
        inputRef.current.dive = false;
      }
    };

    const onBlur = () => {
      inputRef.current = { thrust: false, dive: false };
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [startOrRestart, togglePause]);

  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 pt-10 pb-20 sm:px-6 sm:pt-12"
    >
      <header className="flex flex-col gap-3">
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
          <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">
            {copy.title}
          </h1>
          <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            {copy.subtitle}
          </p>
        </div>
      </header>

      <section className="flex flex-col gap-3 rounded-2xl border border-border/80 bg-card/90 p-4 shadow-xs backdrop-blur-md dark:shadow-none sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">
                {copy.scoreLabel}
              </span>
              <span className="font-mono text-xl font-semibold text-foreground tabular-nums">
                <bdi dir="ltr">{hud.score}</bdi>
              </span>
            </div>

            <div className="flex flex-col">
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Trophy className="size-3" aria-hidden="true" />
                {copy.bestLabel}
              </span>
              <span className="font-mono text-xl font-semibold text-accent-cyan tabular-nums">
                <bdi dir="ltr">{bestScore}</bdi>
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">
                {copy.comboLabel}
              </span>
              <span className="font-mono text-xl font-semibold text-foreground tabular-nums">
                <bdi dir="ltr">x{hud.combo}</bdi>
              </span>
            </div>

            <Badge variant={hud.shield ? "default" : "outline"} className="gap-1">
              <Shield className="size-3" aria-hidden="true" />
              {hud.shield ? copy.shieldActive : copy.shieldNone}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            {hud.phase === "playing" || hud.phase === "paused" ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={togglePause}
              >
                {hud.phase === "paused" ? (
                  <Play data-icon="inline-start" aria-hidden="true" />
                ) : (
                  <Pause data-icon="inline-start" aria-hidden="true" />
                )}
                {hud.phase === "paused" ? copy.resumeBtn : copy.pauseBtn}
              </Button>
            ) : null}

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={startOrRestart}
            >
              <RotateCcw data-icon="inline-start" aria-hidden="true" />
              {copy.restartBtn}
            </Button>
          </div>
        </div>

        <div
          ref={stageRef}
          className="relative h-[320px] w-full overflow-hidden rounded-xl border border-border/80 bg-background sm:h-[440px]"
        >
          <canvas
            ref={canvasRef}
            aria-label={copy.canvasAria}
            onPointerDown={(e) => {
              if (hud.phase === "playing") {
                e.currentTarget.setPointerCapture(e.pointerId);
                inputRef.current.thrust = true;
              }
            }}
            onPointerUp={() => {
              inputRef.current.thrust = false;
            }}
            onPointerCancel={() => {
              inputRef.current.thrust = false;
            }}
            className="block size-full touch-none select-none cursor-pointer"
          />

          {hud.phase !== "playing" ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/70 p-6 text-center backdrop-blur-xs">
              <div className="flex flex-col items-center gap-2">
                {hud.phase === "gameover" && isNewBest ? (
                  <Badge variant="default">{copy.newBestBadge}</Badge>
                ) : null}

                <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                  {hud.phase === "idle"
                    ? copy.idleTitle
                    : hud.phase === "paused"
                      ? copy.pausedTitle
                      : copy.gameOverTitle}
                </h2>

                <p className="max-w-md text-pretty text-sm text-muted-foreground">
                  {hud.phase === "gameover"
                    ? copy.finalSummary(hud.score, hud.signals)
                    : copy.idleDesc}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {hud.phase === "paused" ? (
                  <Button type="button" size="lg" onClick={togglePause}>
                    <Play data-icon="inline-start" aria-hidden="true" />
                    {copy.resumeBtn}
                  </Button>
                ) : (
                  <Button type="button" size="lg" onClick={startOrRestart}>
                    <Play data-icon="inline-start" aria-hidden="true" />
                    {hud.phase === "gameover" ? copy.restartBtn : copy.startBtn}
                  </Button>
                )}
              </div>
            </div>
          ) : null}
        </div>

        <p className={cn("text-xs text-muted-foreground")}>{copy.controlsHint}</p>
      </section>
    </main>
  );
}
