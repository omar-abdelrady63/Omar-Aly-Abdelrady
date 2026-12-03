"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollWorldState } from "@/lib/scroll-world";

const particleVertexShader = `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;

  varying float vPhase;
  varying vec3 vColor;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScrollY;
  uniform float uDriftSpeed;
  uniform float uCameraZ;

  void main() {
    vPhase = aPhase;
    vColor = aColor;

    vec3 pos = position;
    pos.y += uScrollY;
    pos.y += sin(uTime * uDriftSpeed + aPhase * 6.28318) * 0.14;
    pos.x += cos(uTime * (uDriftSpeed * 0.8) + aPhase * 6.28318) * 0.08;

    pos.y = mod(pos.y + 8.0, 16.0) - 8.0;
    pos.z = mod(pos.z - uCameraZ + 18.0, 36.0) - 18.0 + uCameraZ;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * uPixelRatio * (5.2 / max(1.2, -mvPosition.z));
  }
`;

const particleFragmentShader = `
  varying float vPhase;
  varying vec3 vColor;

  uniform float uTime;
  uniform float uOpacity;
  uniform float uTwinkleSpeed;
  uniform float uLightMix;

  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);
    if (dist > 0.5) discard;

    float alpha = smoothstep(0.5, 0.08, dist);
    float twinkle = 0.68 + 0.32 * sin(uTime * uTwinkleSpeed + vPhase * 12.566);

    vec3 lightMote = vec3(0.20, 0.42, 0.64);
    vec3 finalColor = mix(vColor, lightMote, uLightMix);
    float finalOpacity = uOpacity * mix(1.0, 0.58, uLightMix);

    gl_FragColor = vec4(finalColor, alpha * finalOpacity * twinkle);
  }
`;

function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function createStarBuffer(
  count: number,
  seed: number,
  xRange: number,
  yRange: number,
  zMin: number,
  zMax: number,
  minSize: number,
  maxSize: number
): THREE.BufferGeometry {
  const rand = seededRandom(seed);
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const colors = new Float32Array(count * 3);

  const palette = [
    new THREE.Color("#E2E8F0"),
    new THREE.Color("#BAE6FD"),
    new THREE.Color("#99F6E4"),
    new THREE.Color("#94A3B8"),
  ];

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (rand() - 0.5) * xRange;
    positions[i * 3 + 1] = (rand() - 0.5) * yRange;
    positions[i * 3 + 2] = zMin + rand() * (zMax - zMin);

    sizes[i] = minSize + rand() * (maxSize - minSize);
    phases[i] = rand();

    const tone = palette[Math.floor(rand() * palette.length)];
    colors[i * 3] = tone.r;
    colors[i * 3 + 1] = tone.g;
    colors[i * 3 + 2] = tone.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  return geometry;
}

// شوية نجوم وغبار فضائي بيعدوا حوالين الكاميرا يدوا عمق للمشهد
export function SpaceParticles() {
  const farPointsRef = useRef<THREE.Points>(null);
  const nearPointsRef = useRef<THREE.Points>(null);
  const farMatRef = useRef<THREE.ShaderMaterial>(null);
  const nearMatRef = useRef<THREE.ShaderMaterial>(null);
  const timeRef = useRef(0);

  const farUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uScrollY: { value: 0 },
      uDriftSpeed: { value: 0.14 },
      uCameraZ: { value: 0 },
      uOpacity: { value: 0.78 },
      uTwinkleSpeed: { value: 1.25 },
      uLightMix: { value: 0 },
    }),
    []
  );

  const nearUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uScrollY: { value: 0 },
      uDriftSpeed: { value: 0.36 },
      uCameraZ: { value: 0 },
      uOpacity: { value: 0.36 },
      uTwinkleSpeed: { value: 0.85 },
      uLightMix: { value: 0 },
    }),
    []
  );

  useEffect(() => {
    const farGeo = createStarBuffer(850, 4219, 26, 16, -15.5, -3.5, 4.5, 11.5);
    const nearGeo = createStarBuffer(110, 8821, 14, 14, -1.8, 2.8, 6.0, 14.0);
    const farPoints = farPointsRef.current;
    const nearPoints = nearPointsRef.current;

    if (farPoints) {
      farPoints.geometry.dispose();
      farPoints.geometry = farGeo;
      farPoints.visible = true;
    }
    if (nearPoints) {
      nearPoints.geometry.dispose();
      nearPoints.geometry = nearGeo;
      nearPoints.visible = true;
    }

    return () => {
      farGeo.dispose();
      nearGeo.dispose();
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!scrollWorldState.reducedMotion && !scrollWorldState.paused) {
      timeRef.current += dt;
    }

    const dpr = state.gl.getPixelRatio();
    const scrollShift = scrollWorldState.smooth * 5.2;
    const camZ = state.camera.position.z;
    const targetLight = scrollWorldState.theme === "light" ? 1 : 0;

    if (farMatRef.current) {
      farMatRef.current.uniforms.uTime.value = timeRef.current;
      farMatRef.current.uniforms.uPixelRatio.value = dpr;
      farMatRef.current.uniforms.uScrollY.value = scrollShift * 0.45;
      farMatRef.current.uniforms.uCameraZ.value = camZ;
      farMatRef.current.uniforms.uLightMix.value = scrollWorldState.reducedMotion
        ? targetLight
        : THREE.MathUtils.damp(
            farMatRef.current.uniforms.uLightMix.value,
            targetLight,
            5.5,
            dt
          );
    }

    if (nearMatRef.current) {
      nearMatRef.current.uniforms.uTime.value = timeRef.current;
      nearMatRef.current.uniforms.uPixelRatio.value = dpr;
      nearMatRef.current.uniforms.uScrollY.value = scrollShift * 1.15;
      nearMatRef.current.uniforms.uCameraZ.value = camZ;
      nearMatRef.current.uniforms.uLightMix.value = scrollWorldState.reducedMotion
        ? targetLight
        : THREE.MathUtils.damp(
            nearMatRef.current.uniforms.uLightMix.value,
            targetLight,
            5.5,
            dt
          );
    }
  });

  return (
    <group name="space-particles">
      <points ref={farPointsRef} visible={false} frustumCulled={false}>
        <shaderMaterial
          ref={farMatRef}
          uniforms={farUniforms}
          vertexShader={particleVertexShader}
          fragmentShader={particleFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </points>

      <points ref={nearPointsRef} visible={false} frustumCulled={false}>
        <shaderMaterial
          ref={nearMatRef}
          uniforms={nearUniforms}
          vertexShader={particleVertexShader}
          fragmentShader={particleFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </points>
    </group>
  );
}
