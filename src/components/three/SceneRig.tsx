"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  PerformanceMonitor,
} from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import { AtmosphereBackdrop } from "@/components/three/AtmosphereBackdrop";
import { CaveWalkthrough } from "@/components/three/CaveWalkthrough";
import { SpaceParticles } from "@/components/three/SpaceParticles";
import { MascotModel } from "@/components/three/MascotModel";
import { usePreferences } from "@/lib/preferences";
import {
  createSampledChapterState,
  notifyActiveChapter,
  sampleChapterStateInto,
  scrollWorldState,
  type TimelinePropMode,
} from "@/lib/scroll-world";

const DARK_BG = new THREE.Color("#06090F");
const LIGHT_BG = new THREE.Color("#EEF4FA");
const DARK_AMBIENT = new THREE.Color("#94A3B8");
const LIGHT_AMBIENT = new THREE.Color("#E2E8F0");
const DARK_HEMI_SKY = new THREE.Color("#1E293B");
const LIGHT_HEMI_SKY = new THREE.Color("#F8FAFC");
const DARK_HEMI_GROUND = new THREE.Color("#06090F");
const LIGHT_HEMI_GROUND = new THREE.Color("#CBD5E1");
const DARK_KEY = new THREE.Color("#E2E8F0");
const LIGHT_KEY = new THREE.Color("#FFFFFF");
const LIGHT_RIM_TINT = new THREE.Color("#38BDF8");

interface SceneRigProps {
  enableBloom: boolean;
  onDegrade: () => void;
  onRecover: () => void;
}

// المصور بتاع الموقع: بيحرك الكاميرا بنعومة مع السكرول وحركة الماوس
export function SceneRig({
  enableBloom,
  onDegrade,
  onRecover,
}: SceneRigProps) {
  const { theme } = usePreferences();

  const mascotGroupRef = useRef<THREE.Group>(null);
  const bgColorRef = useRef<THREE.Color>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const accentPointLightRef = useRef<THREE.PointLight>(null);
  const fogRef = useRef<THREE.FogExp2>(null);

  const lightBlendRef = useRef(0);
  const pointerScaleRef = useRef(1);
  const propModeRef = useRef<TimelinePropMode>("none");
  const certificateIndexRef = useRef<number>(-1);
  const caveBlendRef = useRef(0);
  const caveProgressRef = useRef(0);
  const backdropFocusRef = useRef<[number, number]>([0.68, 0.56]);
  const backdropAccentMixRef = useRef(0.72);
  const rimColorRef = useRef(new THREE.Color("#0D9488"));
  const accentColorRef = useRef(new THREE.Color("#38BDF8"));

  const sampled = useMemo(() => createSampledChapterState(), []);
  const lookAtTarget = useMemo(() => new THREE.Vector3(), []);
  const colorA = useMemo(() => new THREE.Color(), []);
  const colorB = useMemo(() => new THREE.Color(), []);

  // كل فريم بنقرب الكاميرا للمكان المطلوب واحدة واحدة عشان مفيش نط
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (scrollWorldState.reducedMotion || scrollWorldState.paused) {
      scrollWorldState.smooth = scrollWorldState.raw;
    } else {
      scrollWorldState.smooth = THREE.MathUtils.damp(
        scrollWorldState.smooth,
        scrollWorldState.raw,
        6.2,
        dt
      );
    }

    const targetLight = scrollWorldState.theme === "light" ? 1 : 0;
    lightBlendRef.current = scrollWorldState.reducedMotion
      ? targetLight
      : THREE.MathUtils.damp(lightBlendRef.current, targetLight, 5.5, dt);
    const lb = lightBlendRef.current;

    const isMobile = state.size.width < 768;
    sampleChapterStateInto(scrollWorldState.smooth, isMobile, sampled);

    notifyActiveChapter(sampled.nearestIndex);
    propModeRef.current = sampled.propMode;
    certificateIndexRef.current = sampled.certificateIndex;
    caveBlendRef.current = sampled.caveBlend;
    caveProgressRef.current = sampled.caveProgress;
    scrollWorldState.caveBlend = sampled.caveBlend;

    if (bgColorRef.current) {
      bgColorRef.current.copy(DARK_BG).lerp(LIGHT_BG, lb);
    }

    if (fogRef.current) {
      fogRef.current.color.copy(DARK_BG).lerp(LIGHT_BG, lb);
      fogRef.current.density =
        sampled.fogDensity * THREE.MathUtils.lerp(1, 0.68, lb);
    }

    state.scene.environmentIntensity = THREE.MathUtils.lerp(1.0, 1.38, lb);

    if (ambientLightRef.current) {
      ambientLightRef.current.color.copy(DARK_AMBIENT).lerp(LIGHT_AMBIENT, lb);
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(0.34, 0.62, lb);
    }

    if (hemiLightRef.current) {
      hemiLightRef.current.color
        .copy(DARK_HEMI_SKY)
        .lerp(LIGHT_HEMI_SKY, lb);
      hemiLightRef.current.groundColor
        .copy(DARK_HEMI_GROUND)
        .lerp(LIGHT_HEMI_GROUND, lb);
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(0.15, 1.05, lb);
    }

    if (keyLightRef.current) {
      keyLightRef.current.color.copy(DARK_KEY).lerp(LIGHT_KEY, lb);
      keyLightRef.current.intensity = THREE.MathUtils.lerp(1.75, 2.35, lb);
    }

    pointerScaleRef.current = THREE.MathUtils.damp(
      pointerScaleRef.current,
      sampled.propMode === "certificate" ? 0.45 : 1,
      5,
      dt
    );

    backdropFocusRef.current[0] = sampled.backdropFocus[0];
    backdropFocusRef.current[1] = sampled.backdropFocus[1];
    backdropAccentMixRef.current = sampled.backdropAccentMix;

    colorA.set(sampled.rimColorA);
    colorB.set(sampled.rimColorB);
    rimColorRef.current.copy(colorA).lerp(colorB, sampled.colorMix);

    colorA.set(sampled.accentColorA);
    colorB.set(sampled.accentColorB);
    accentColorRef.current.copy(colorA).lerp(colorB, sampled.colorMix);

    if (mascotGroupRef.current) {
      const visible = sampled.mascotScale > 0.03;
      mascotGroupRef.current.visible = visible;
      if (visible) {
        mascotGroupRef.current.position.set(...sampled.mascotPos);
        mascotGroupRef.current.rotation.y = sampled.mascotRotY;
        mascotGroupRef.current.scale.setScalar(sampled.mascotScale);
      }
    }

    if (rimLightRef.current) {
      rimLightRef.current.color
        .copy(rimColorRef.current)
        .lerp(LIGHT_RIM_TINT, lb * 0.25);
      rimLightRef.current.intensity =
        sampled.rimIntensity * THREE.MathUtils.lerp(1.25, 0.85, lb);
    }

    if (accentPointLightRef.current) {
      accentPointLightRef.current.color.copy(accentColorRef.current);
      accentPointLightRef.current.intensity = THREE.MathUtils.lerp(
        1.6,
        2.1,
        lb
      );
    }

    state.camera.position.set(...sampled.cameraPos);
    lookAtTarget.set(...sampled.cameraTarget);
    state.camera.lookAt(lookAtTarget);
  });

  return (
    <>
      <PerformanceMonitor
        onDecline={onDegrade}
        onIncline={onRecover}
        flipflops={3}
      />

      <color ref={bgColorRef} attach="background" args={["#06090F"]} />
      <fogExp2 ref={fogRef} attach="fog" args={["#06090F", 0.036]} />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#E0F2FE"
          position={[3.5, 2.8, 3.2]}
          scale={[3.2, 4.4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.6}
          color="#0D9488"
          position={[-4.2, 1.4, -2.5]}
          scale={[4.2, 3.4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.2}
          color="#38BDF8"
          position={[2.4, 3.4, -3.2]}
          scale={2.6}
          target={[0, 0, 0]}
        />
      </Environment>

      <ambientLight ref={ambientLightRef} intensity={0.34} color="#94A3B8" />

      <hemisphereLight
        ref={hemiLightRef}
        args={["#1E293B", "#06090F", 0.15]}
      />

      <directionalLight
        ref={keyLightRef}
        position={[3.2, 3.8, 4.2]}
        intensity={1.75}
        color="#E2E8F0"
      />

      <directionalLight
        ref={rimLightRef}
        position={[-3.4, 2.1, -2.6]}
        intensity={2.8}
        color="#0D9488"
      />

      <pointLight
        ref={accentPointLightRef}
        position={[2.8, -1.2, 2.2]}
        intensity={1.6}
        distance={9}
        decay={2}
        color="#38BDF8"
      />

      <AtmosphereBackdrop
        focusRef={backdropFocusRef}
        accentMixRef={backdropAccentMixRef}
        rimColorRef={rimColorRef}
        accentColorRef={accentColorRef}
      />

      <SpaceParticles />

      <CaveWalkthrough
        caveBlendRef={caveBlendRef}
        caveProgressRef={caveProgressRef}
      />

      <MascotModel
        groupRef={mascotGroupRef}
        pointerScaleRef={pointerScaleRef}
        propModeRef={propModeRef}
        certificateIndexRef={certificateIndexRef}
      />

      {enableBloom ? (
        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            luminanceThreshold={theme === "light" ? 1.4 : 1}
            luminanceSmoothing={0.22}
            intensity={theme === "light" ? 0.14 : 0.42}
          />
        </EffectComposer>
      ) : null}
    </>
  );
}
