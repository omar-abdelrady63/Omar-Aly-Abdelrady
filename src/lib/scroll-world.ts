import { projects } from "@/data/projects";

export const CAVE_STATION_COUNT = 10;
export const CAVE_START_Z = -16;
export const CAVE_STEP_Z = 12.5;
export const CAVE_ENTRANCE_Z = -8.5;
export const CAVE_EXIT_Z = -136.5;

export function getCaveStationZ(index: number): number {
  return CAVE_START_Z - index * CAVE_STEP_Z;
}

export function getCaveCenter(z: number): [number, number] {
  return [Math.sin(z * 0.055) * 1.45, Math.cos(z * 0.042) * 0.55];
}

export function getCaveDioramaPosition(index: number): [number, number, number] {
  const z = getCaveStationZ(index);
  const [cx, cy] = getCaveCenter(z);
  return [cx + 0.68, cy, z];
}

export const CHAPTER_IDS = [
  "hero",
  "project-0",
  "project-1",
  "project-2",
  "project-3",
  "project-4",
  "project-5",
  "project-6",
  "project-7",
  "project-8",
  "project-9",
  "timeline-scu",
  "timeline-iti-php-2024",
  "timeline-iti-php-2025",
  "timeline-nti-web-2025",
  "timeline-iti-node-2025",
  "timeline-thinktree",
  "stack",
  "contact",
] as const;

export type ChapterId = (typeof CHAPTER_IDS)[number];

export type TimelinePropMode = "none" | "graduation" | "certificate" | "chess";

export interface ChapterKeyframe {
  id: ChapterId;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  mascotPos: [number, number, number];
  mascotRotY: number;
  mascotScale: number;
  rimIntensity: number;
  rimColor: string;
  accentColor: string;
  backdropFocus: [number, number];
  backdropAccentMix: number;
  propMode: TimelinePropMode;
  certificateIndex: number;
  caveBlend: number;
  caveProgress: number;
  fogDensity: number;
  mobile?: {
    cameraPos?: [number, number, number];
    cameraTarget?: [number, number, number];
    mascotPos?: [number, number, number];
    mascotRotY?: number;
    mascotScale?: number;
  };
}

const PROJECT_CHAPTERS: ChapterKeyframe[] = projects.map((project, index) => {
  const sz = getCaveStationZ(index);
  const [cx, cy] = getCaveCenter(sz);
  return {
    id: `project-${index}` as ChapterId,
    cameraPos: [cx - 0.22, cy + 0.2, sz + 5.95],
    cameraTarget: [cx - 0.04, cy + 0.02, sz],
    mascotPos: [2.8, 1.4, 2.2],
    mascotRotY: -0.25,
    mascotScale: 0.001,
    rimIntensity: 2.1,
    rimColor: project.accentColor,
    accentColor: project.secondaryColor,
    backdropFocus: [0.64, 0.5],
    backdropAccentMix: 0.72,
    propMode: "none",
    certificateIndex: -1,
    caveBlend: 1,
    caveProgress: index,
    fogDensity: 0.052,
    mobile: {
      cameraPos: [cx + 0.68, cy + 0.1, sz + 6.2],
      cameraTarget: [cx + 0.68, cy - 0.52, sz],
      mascotPos: [0, 1.8, 1.5],
      mascotScale: 0.001,
    },
  };
});

export const CHAPTERS: ChapterKeyframe[] = [
  {
    id: "hero",
    cameraPos: [0, 0.28, 5.2],
    cameraTarget: [0.32, 0.08, 0],
    mascotPos: [1.38, -0.2, 0.25],
    mascotRotY: -0.28,
    mascotScale: 1.0,
    rimIntensity: 2.8,
    rimColor: "#0D9488",
    accentColor: "#38BDF8",
    backdropFocus: [0.68, 0.56],
    backdropAccentMix: 0.72,
    propMode: "none",
    certificateIndex: -1,
    caveBlend: 0,
    caveProgress: 0,
    fogDensity: 0.036,
    mobile: {
      cameraPos: [0, 0.35, 5.8],
      cameraTarget: [0, 0.16, 0],
      mascotPos: [0, 0.32, -0.4],
      mascotRotY: 0,
      mascotScale: 0.74,
    },
  },
  ...PROJECT_CHAPTERS,
  {
    id: "timeline-scu",
    cameraPos: [0.16, 0.2, 5.55],
    cameraTarget: [0.3, 0.06, -0.2],
    mascotPos: [1.86, -0.14, -0.78],
    mascotRotY: -0.2,
    mascotScale: 0.72,
    rimIntensity: 2.55,
    rimColor: "#0D9488",
    accentColor: "#38BDF8",
    backdropFocus: [0.74, 0.52],
    backdropAccentMix: 0.68,
    propMode: "graduation",
    certificateIndex: -1,
    caveBlend: 0,
    caveProgress: 9,
    fogDensity: 0.036,
    mobile: {
      cameraPos: [0, 0.26, 6.0],
      cameraTarget: [0.15, 0.14, -0.2],
      mascotPos: [0.78, 0.88, -1.55],
      mascotRotY: -0.2,
      mascotScale: 0.42,
    },
  },
  {
    id: "timeline-iti-php-2024",
    cameraPos: [0.2, 0.18, 5.45],
    cameraTarget: [0.34, 0.06, -0.2],
    mascotPos: [2.14, -0.16, -0.78],
    mascotRotY: -0.22,
    mascotScale: 0.72,
    rimIntensity: 2.65,
    rimColor: "#14B8A6",
    accentColor: "#38BDF8",
    backdropFocus: [0.72, 0.5],
    backdropAccentMix: 0.74,
    propMode: "certificate",
    certificateIndex: 0,
    caveBlend: 0,
    caveProgress: 9,
    fogDensity: 0.036,
    mobile: {
      mascotPos: [0.8, 0.88, -1.55],
      mascotRotY: -0.2,
      mascotScale: 0.42,
    },
  },
  {
    id: "timeline-iti-php-2025",
    cameraPos: [0.22, 0.16, 5.42],
    cameraTarget: [0.34, 0.06, -0.2],
    mascotPos: [2.14, -0.14, -0.78],
    mascotRotY: -0.24,
    mascotScale: 0.72,
    rimIntensity: 2.7,
    rimColor: "#0284C7",
    accentColor: "#2DD4BF",
    backdropFocus: [0.75, 0.48],
    backdropAccentMix: 0.76,
    propMode: "certificate",
    certificateIndex: 1,
    caveBlend: 0,
    caveProgress: 9,
    fogDensity: 0.036,
    mobile: {
      mascotPos: [0.82, 0.88, -1.55],
      mascotRotY: -0.2,
      mascotScale: 0.42,
    },
  },
  {
    id: "timeline-nti-web-2025",
    cameraPos: [0.2, 0.18, 5.42],
    cameraTarget: [0.34, 0.06, -0.2],
    mascotPos: [2.14, -0.16, -0.78],
    mascotRotY: -0.22,
    mascotScale: 0.72,
    rimIntensity: 2.68,
    rimColor: "#38BDF8",
    accentColor: "#818CF8",
    backdropFocus: [0.74, 0.54],
    backdropAccentMix: 0.78,
    propMode: "certificate",
    certificateIndex: 2,
    caveBlend: 0,
    caveProgress: 9,
    fogDensity: 0.036,
    mobile: {
      mascotPos: [0.8, 0.88, -1.55],
      mascotRotY: -0.2,
      mascotScale: 0.42,
    },
  },
  {
    id: "timeline-iti-node-2025",
    cameraPos: [0.22, 0.16, 5.42],
    cameraTarget: [0.34, 0.06, -0.2],
    mascotPos: [2.14, -0.16, -0.78],
    mascotRotY: -0.26,
    mascotScale: 0.72,
    rimIntensity: 2.7,
    rimColor: "#0D9488",
    accentColor: "#34D399",
    backdropFocus: [0.73, 0.5],
    backdropAccentMix: 0.76,
    propMode: "certificate",
    certificateIndex: 3,
    caveBlend: 0,
    caveProgress: 9,
    fogDensity: 0.036,
    mobile: {
      mascotPos: [0.82, 0.88, -1.55],
      mascotRotY: -0.22,
      mascotScale: 0.42,
    },
  },
  {
    id: "timeline-thinktree",
    cameraPos: [0.22, 0.24, 5.58],
    cameraTarget: [0.32, 0.02, -0.25],
    mascotPos: [1.88, 0.16, -0.82],
    mascotRotY: -0.24,
    mascotScale: 0.72,
    rimIntensity: 2.55,
    rimColor: "#38BDF8",
    accentColor: "#0D9488",
    backdropFocus: [0.72, 0.46],
    backdropAccentMix: 0.72,
    propMode: "chess",
    certificateIndex: -1,
    caveBlend: 0,
    caveProgress: 9,
    fogDensity: 0.036,
    mobile: {
      mascotPos: [0.78, 0.92, -1.62],
      mascotRotY: -0.22,
      mascotScale: 0.4,
    },
  },
  {
    id: "stack",
    cameraPos: [0, 0.24, 6.1],
    cameraTarget: [0, 0.04, -0.5],
    mascotPos: [2.75, 1.05, -2.25],
    mascotRotY: -0.32,
    mascotScale: 0.42,
    rimIntensity: 1.65,
    rimColor: "#0D9488",
    accentColor: "#38BDF8",
    backdropFocus: [0.76, 0.34],
    backdropAccentMix: 0.42,
    propMode: "none",
    certificateIndex: -1,
    caveBlend: 0,
    caveProgress: 9,
    fogDensity: 0.036,
    mobile: {
      mascotPos: [0.9, 1.35, -2.25],
      mascotScale: 0.34,
    },
  },
  {
    id: "contact",
    cameraPos: [0, 0.26, 6.25],
    cameraTarget: [0, 0.04, -0.6],
    mascotPos: [-2.65, 0.68, -2.05],
    mascotRotY: 0.28,
    mascotScale: 0.48,
    rimIntensity: 1.5,
    rimColor: "#0D9488",
    accentColor: "#38BDF8",
    backdropFocus: [0.5, 0.42],
    backdropAccentMix: 0.36,
    propMode: "none",
    certificateIndex: -1,
    caveBlend: 0,
    caveProgress: 9,
    fogDensity: 0.036,
    mobile: {
      mascotPos: [0.95, 1.4, -2.35],
      mascotScale: 0.34,
    },
  },
];

// خريطة السكرول اللي بتربط كل سكشن بمكان الكاميرا والكهف بالمللي
const LAST_PROJECT_INDEX = CAVE_STATION_COUNT;
const FIRST_TIMELINE_INDEX = CAVE_STATION_COUNT + 1;

export interface CertificateHitRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
  certificateIndex: number;
}

export const scrollWorldState = {
  raw: 0,
  smooth: 0,
  pointerX: 0,
  pointerY: 0,
  reducedMotion: false,
  paused: false,
  theme: "dark" as "dark" | "light",
  isRtl: false,
  caveBlend: 0,
  activeChapterIndex: 0,
  chapterAnchors: CHAPTERS.map((_, index) =>
    CHAPTERS.length > 1 ? index / (CHAPTERS.length - 1) : 0
  ),
  certificateHitRect: null as CertificateHitRect | null,
  mascotDrag: {
    isDragging: false,
    targetRotY: 0,
    targetRotX: 0,
    velY: 0,
    returnDelay: 0,
  },
  hitTestMascot: null as ((clientX: number, clientY: number) => boolean) | null,
};

const activeChapterListeners = new Set<() => void>();

export function getActiveChapterIndex(): number {
  return scrollWorldState.activeChapterIndex;
}

export function subscribeActiveChapter(listener: () => void): () => void {
  activeChapterListeners.add(listener);
  return () => {
    activeChapterListeners.delete(listener);
  };
}

export function notifyActiveChapter(index: number) {
  const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, index));
  if (scrollWorldState.activeChapterIndex === clamped) return;
  scrollWorldState.activeChapterIndex = clamped;
  for (const listener of activeChapterListeners) {
    listener();
  }
}

let openCertificateIndex: number | null = null;
const certificateModalListeners = new Set<() => void>();

export function getOpenCertificateIndex(): number | null {
  return openCertificateIndex;
}

export function subscribeCertificateModal(listener: () => void): () => void {
  certificateModalListeners.add(listener);
  return () => {
    certificateModalListeners.delete(listener);
  };
}

export function setOpenCertificateIndex(index: number | null) {
  if (openCertificateIndex === index) return;
  openCertificateIndex = index;
  for (const listener of certificateModalListeners) {
    listener();
  }
}

export function measureChapterAnchors(): number[] {
  if (typeof window === "undefined") {
    return scrollWorldState.chapterAnchors;
  }

  const maxScroll = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const defaultOffset = window.innerHeight * 0.42;
  const projectOffset = window.innerHeight * 0.22;

  const measured = CHAPTERS.map((chapter, index) => {
    const el = document.querySelector<HTMLElement>(
      `[data-chapter="${chapter.id}"]`
    );
    if (!el) {
      return index / Math.max(1, CHAPTERS.length - 1);
    }
    if (index === 0) return 0;

    const rect = el.getBoundingClientRect();
    const docTop = rect.top + window.scrollY;
    const offset = chapter.id.startsWith("project-")
      ? projectOffset
      : defaultOffset;
    const targetScrollY = Math.max(0, docTop - offset);
    return Math.min(1, targetScrollY / maxScroll);
  });

  for (let i = 1; i < measured.length; i++) {
    if (measured[i] < measured[i - 1] + 0.005) {
      measured[i] = Math.min(1, measured[i - 1] + 0.005);
    }
  }
  measured[measured.length - 1] = 1;

  scrollWorldState.chapterAnchors = measured;
  return measured;
}

export function computeChapterProgress(scrollProgress: number): {
  indexA: number;
  indexB: number;
  localT: number;
  nearestIndex: number;
} {
  const anchors = scrollWorldState.chapterAnchors;
  const clamped = Math.max(0, Math.min(1, scrollProgress));

  let nearestIndex = 0;
  let nearestDist = Infinity;
  for (let i = 0; i < anchors.length; i++) {
    const dist = Math.abs(clamped - anchors[i]);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearestIndex = i;
    }
  }

  for (let i = 0; i < anchors.length - 1; i++) {
    const start = anchors[i];
    const end = anchors[i + 1];
    if (clamped <= end || i === anchors.length - 2) {
      const span = Math.max(0.0001, end - start);
      const t = Math.max(0, Math.min(1, (clamped - start) / span));
      const smoothT = t * t * (3 - 2 * t);
      return { indexA: i, indexB: i + 1, localT: smoothT, nearestIndex };
    }
  }

  return {
    indexA: anchors.length - 1,
    indexB: anchors.length - 1,
    localT: 0,
    nearestIndex: anchors.length - 1,
  };
}

function resolveChapter(
  chapter: ChapterKeyframe,
  isMobile: boolean,
  isRtl: boolean
): ChapterKeyframe {
  if (isMobile) {
    if (!chapter.mobile) return chapter;
    return {
      ...chapter,
      cameraPos: chapter.mobile.cameraPos ?? chapter.cameraPos,
      cameraTarget: chapter.mobile.cameraTarget ?? chapter.cameraTarget,
      mascotPos: chapter.mobile.mascotPos ?? chapter.mascotPos,
      mascotRotY: chapter.mobile.mascotRotY ?? chapter.mascotRotY,
      mascotScale: chapter.mobile.mascotScale ?? chapter.mascotScale,
    };
  }

  if (!isRtl) return chapter;

  if (chapter.id.startsWith("project-")) {
    const idx = Number(chapter.id.slice("project-".length));
    const dioramaX = getCaveCenter(getCaveStationZ(idx))[0] + 0.68;
    const mirrorCaveX = (x: number) => 2 * dioramaX - x;
    return {
      ...chapter,
      cameraPos: [
        mirrorCaveX(chapter.cameraPos[0]),
        chapter.cameraPos[1],
        chapter.cameraPos[2],
      ],
      cameraTarget: [
        mirrorCaveX(chapter.cameraTarget[0]),
        chapter.cameraTarget[1],
        chapter.cameraTarget[2],
      ],
      mascotPos: [
        -chapter.mascotPos[0],
        chapter.mascotPos[1],
        chapter.mascotPos[2],
      ],
      mascotRotY: -chapter.mascotRotY,
      backdropFocus: [1 - chapter.backdropFocus[0], chapter.backdropFocus[1]],
    };
  }

  return {
    ...chapter,
    cameraPos: [
      -chapter.cameraPos[0],
      chapter.cameraPos[1],
      chapter.cameraPos[2],
    ],
    cameraTarget: [
      -chapter.cameraTarget[0],
      chapter.cameraTarget[1],
      chapter.cameraTarget[2],
    ],
    mascotPos: [
      -chapter.mascotPos[0],
      chapter.mascotPos[1],
      chapter.mascotPos[2],
    ],
    mascotRotY: -chapter.mascotRotY,
    backdropFocus: [1 - chapter.backdropFocus[0], chapter.backdropFocus[1]],
  };
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerp3Into(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
  out: [number, number, number]
) {
  out[0] = lerp(a[0], b[0], t);
  out[1] = lerp(a[1], b[1], t);
  out[2] = lerp(a[2], b[2], t);
}

export interface SampledChapterState {
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  mascotPos: [number, number, number];
  mascotRotY: number;
  mascotScale: number;
  rimIntensity: number;
  rimColorA: string;
  rimColorB: string;
  accentColorA: string;
  accentColorB: string;
  colorMix: number;
  backdropFocus: [number, number];
  backdropAccentMix: number;
  propMode: TimelinePropMode;
  certificateIndex: number;
  nearestIndex: number;
  caveBlend: number;
  caveProgress: number;
  fogDensity: number;
}

export function createSampledChapterState(): SampledChapterState {
  const hero = CHAPTERS[0];
  return {
    cameraPos: [...hero.cameraPos],
    cameraTarget: [...hero.cameraTarget],
    mascotPos: [...hero.mascotPos],
    mascotRotY: hero.mascotRotY,
    mascotScale: hero.mascotScale,
    rimIntensity: hero.rimIntensity,
    rimColorA: hero.rimColor,
    rimColorB: hero.rimColor,
    accentColorA: hero.accentColor,
    accentColorB: hero.accentColor,
    colorMix: 0,
    backdropFocus: [...hero.backdropFocus],
    backdropAccentMix: hero.backdropAccentMix,
    propMode: hero.propMode,
    certificateIndex: hero.certificateIndex,
    nearestIndex: 0,
    caveBlend: 0,
    caveProgress: 0,
    fogDensity: hero.fogDensity,
  };
}

export function sampleChapterStateInto(
  scrollProgress: number,
  isMobile: boolean,
  out: SampledChapterState
): void {
  const { indexA, indexB, localT, nearestIndex } =
    computeChapterProgress(scrollProgress);
  const a = resolveChapter(CHAPTERS[indexA], isMobile, scrollWorldState.isRtl);
  const b = resolveChapter(CHAPTERS[indexB], isMobile, scrollWorldState.isRtl);
  const nearest = CHAPTERS[nearestIndex];

  // هنا الكاميرا بتخرج من آخر محطة في الكهف على مرحلة التايم لاين بسلاسة
  if (indexA === LAST_PROJECT_INDEX && indexB === FIRST_TIMELINE_INDEX) {
    const [exitX, exitY] = getCaveCenter(CAVE_EXIT_Z);
    if (localT < 0.26) {
      lerp3Into(a.cameraPos, a.cameraPos, 0, out.cameraPos);
      lerp3Into(a.cameraTarget, a.cameraTarget, 0, out.cameraTarget);
      out.caveBlend = 1;
      out.caveProgress = 9;
      out.fogDensity = a.fogDensity;
      out.mascotScale = 0.001;
      lerp3Into(b.mascotPos, b.mascotPos, 0, out.mascotPos);
      out.mascotRotY = b.mascotRotY;
    } else if (localT < 0.62) {
      const u = (localT - 0.26) / 0.36;
      out.cameraPos[0] = lerp(a.cameraPos[0], exitX, u);
      out.cameraPos[1] = lerp(a.cameraPos[1], exitY + 0.1, u);
      out.cameraPos[2] = lerp(a.cameraPos[2], CAVE_EXIT_Z + 2.5, u);

      out.cameraTarget[0] = lerp(a.cameraTarget[0], exitX, u);
      out.cameraTarget[1] = lerp(a.cameraTarget[1], exitY, u);
      out.cameraTarget[2] = lerp(a.cameraTarget[2], CAVE_EXIT_Z - 4, u);

      out.caveBlend = 1 - u * 0.15;
      out.caveProgress = 9;
      out.fogDensity = lerp(a.fogDensity, 0.16, u * u);
      out.mascotScale = 0.001;
      lerp3Into(b.mascotPos, b.mascotPos, 0, out.mascotPos);
      out.mascotRotY = b.mascotRotY;
    } else {
      const u = (localT - 0.62) / 0.38;
      out.cameraPos[0] = lerp(b.cameraPos[0], b.cameraPos[0], u);
      out.cameraPos[1] = lerp(b.cameraPos[1] + 0.08, b.cameraPos[1], u);
      out.cameraPos[2] = lerp(b.cameraPos[2] + 2.6, b.cameraPos[2], u);

      lerp3Into(b.cameraTarget, b.cameraTarget, 1, out.cameraTarget);
      out.caveBlend = 0;
      out.caveProgress = 9;
      out.fogDensity = lerp(0.16, b.fogDensity, u);
      out.mascotScale = lerp(0.001, b.mascotScale, u);
      lerp3Into(b.mascotPos, b.mascotPos, 1, out.mascotPos);
      out.mascotRotY = b.mascotRotY;
    }
  } else {
    lerp3Into(a.cameraPos, b.cameraPos, localT, out.cameraPos);
    lerp3Into(a.cameraTarget, b.cameraTarget, localT, out.cameraTarget);
    lerp3Into(a.mascotPos, b.mascotPos, localT, out.mascotPos);
    out.mascotRotY = lerp(a.mascotRotY, b.mascotRotY, localT);
    out.mascotScale = lerp(a.mascotScale, b.mascotScale, localT);
    out.caveBlend = lerp(a.caveBlend, b.caveBlend, localT);
    out.caveProgress = lerp(a.caveProgress, b.caveProgress, localT);
    out.fogDensity = lerp(a.fogDensity, b.fogDensity, localT);
  }

  out.rimIntensity = lerp(a.rimIntensity, b.rimIntensity, localT);
  out.rimColorA = a.rimColor;
  out.rimColorB = b.rimColor;
  out.accentColorA = a.accentColor;
  out.accentColorB = b.accentColor;
  out.colorMix = localT;
  out.backdropFocus[0] = lerp(a.backdropFocus[0], b.backdropFocus[0], localT);
  out.backdropFocus[1] = lerp(a.backdropFocus[1], b.backdropFocus[1], localT);
  out.backdropAccentMix = lerp(
    a.backdropAccentMix,
    b.backdropAccentMix,
    localT
  );
  out.propMode = nearest.propMode;
  out.certificateIndex = nearest.certificateIndex;
  out.nearestIndex = nearestIndex;
}
