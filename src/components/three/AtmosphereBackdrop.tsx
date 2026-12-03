"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollWorldState } from "@/lib/scroll-world";

const vertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uFocus;
  uniform float uAccentMix;
  uniform float uLightMix;
  uniform vec2 uResolution;
  uniform vec3 uBaseNavy;
  uniform vec3 uSlate;
  uniform vec3 uLightBase;
  uniform vec3 uLightIce;
  uniform vec3 uTeal;
  uniform vec3 uCyan;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p *= 2.04;
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 uv = vUv;
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
    vec2 focus = vec2((uFocus.x - 0.5) * aspect, uFocus.y - 0.5);

    float t = uTime * 0.035;
    float nebulaA = fbm(p * 1.9 + vec2(t, -t * 0.65));
    float nebulaB = fbm(p * 3.1 - vec2(t * 0.7, t * 0.4) + vec2(nebulaA * 0.8));

    float halo = exp(-dot(p - focus, p - focus) * 2.85);
    float cosmicHorizon = smoothstep(0.0, 0.9, 1.0 - uv.y) * 0.25;

    vec3 darkColor = mix(uBaseNavy, uSlate, cosmicHorizon * 0.65 + nebulaA * 0.14);
    darkColor += uTeal * smoothstep(0.32, 0.88, nebulaB) * 0.016 * (0.3 + 0.7 * halo);
    darkColor += mix(uTeal, uCyan, 0.52) * halo * (0.014 + 0.022 * uAccentMix);

    float edgeDist = length(uv - vec2(0.5));
    darkColor *= 1.0 - smoothstep(0.42, 0.94, edgeDist) * 0.55;

    vec3 lightColor = mix(uLightBase, uLightIce, cosmicHorizon * 0.72 + nebulaA * 0.18);
    lightColor = mix(lightColor, mix(uTeal, uCyan, 0.6), smoothstep(0.35, 0.9, nebulaB) * 0.055 * (0.35 + 0.65 * halo));
    lightColor = mix(lightColor, mix(uCyan, uLightBase, 0.45), halo * (0.08 + 0.08 * uAccentMix));
    lightColor *= 1.0 - smoothstep(0.48, 0.96, edgeDist) * 0.05;

    vec3 color = mix(darkColor, lightColor, uLightMix);

    color += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export interface AtmosphereBackdropProps {
  focusRef: React.MutableRefObject<[number, number]>;
  accentMixRef: React.MutableRefObject<number>;
  rimColorRef: React.MutableRefObject<THREE.Color>;
  accentColorRef: React.MutableRefObject<THREE.Color>;
}

// شيدر الخلفية اللي بيظبط جو الفضاء والضوء عشان المشهد ميكسرش في الألوان
export function AtmosphereBackdrop({
  focusRef,
  accentMixRef,
  rimColorRef,
  accentColorRef,
}: AtmosphereBackdropProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const timeRef = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uFocus: { value: new THREE.Vector2(0.68, 0.56) },
      uAccentMix: { value: 0.72 },
      uLightMix: { value: 0 },
      uResolution: { value: new THREE.Vector2(1440, 900) },
      uBaseNavy: { value: new THREE.Color("#06090F") },
      uSlate: { value: new THREE.Color("#0B111E") },
      uLightBase: { value: new THREE.Color("#F8FAFC") },
      uLightIce: { value: new THREE.Color("#DDE8F4") },
      uTeal: { value: new THREE.Color("#0D9488") },
      uCyan: { value: new THREE.Color("#38BDF8") },
    }),
    []
  );

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    const dt = Math.min(delta, 0.05);
    if (!scrollWorldState.reducedMotion && !scrollWorldState.paused) {
      timeRef.current += dt;
    }

    const targetLight = scrollWorldState.theme === "light" ? 1 : 0;
    mat.uniforms.uLightMix.value = scrollWorldState.reducedMotion
      ? targetLight
      : THREE.MathUtils.damp(mat.uniforms.uLightMix.value, targetLight, 5.5, dt);

    mat.uniforms.uTime.value = timeRef.current;
    mat.uniforms.uFocus.value.set(focusRef.current[0], focusRef.current[1]);
    mat.uniforms.uAccentMix.value = accentMixRef.current;
    mat.uniforms.uResolution.value.set(state.size.width, state.size.height);
    mat.uniforms.uTeal.value.copy(rimColorRef.current);
    mat.uniforms.uCyan.value.copy(accentColorRef.current);
  });

  return (
    <mesh frustumCulled={false} renderOrder={-100}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
