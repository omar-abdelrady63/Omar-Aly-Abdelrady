"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { projects } from "@/data/projects";
import {
  CAVE_ENTRANCE_Z,
  CAVE_EXIT_Z,
  getCaveCenter,
  getCaveDioramaPosition,
  getCaveStationZ,
  scrollWorldState,
} from "@/lib/scroll-world";
import { ProjectDiorama } from "@/components/three/CaveProjectDioramas";

const DARK_TUNNEL_COLOR = new THREE.Color("#223659");
const LIGHT_TUNNEL_COLOR = new THREE.Color("#E6EFF8");
const DARK_TUNNEL_EMISSIVE = new THREE.Color("#000000");
const LIGHT_TUNNEL_EMISSIVE = new THREE.Color("#CBD8E8");
const DARK_WALKWAY_COLOR = new THREE.Color("#09101D");
const LIGHT_WALKWAY_COLOR = new THREE.Color("#CBD5E1");
const DARK_RIBS_COLOR = new THREE.Color("#131E33");
const LIGHT_RIBS_COLOR = new THREE.Color("#94A3B8");
const DARK_CRYSTALS_EMISSIVE = new THREE.Color("#1E293B");
const LIGHT_CRYSTALS_EMISSIVE = new THREE.Color("#BAE6FD");

interface CaveWalkthroughProps {
  caveBlendRef: React.MutableRefObject<number>;
  caveProgressRef: React.MutableRefObject<number>;
}

const CAVE_Z_START = CAVE_ENTRANCE_Z;
const CAVE_Z_END = CAVE_EXIT_Z - 1.5;

function seededNoise(x: number, y: number, z: number): number {
  const n = Math.sin(x * 1.7 + y * 2.3 + z * 0.41) * 43758.5453;
  return n - Math.floor(n);
}

function createTunnelGeometry(): THREE.BufferGeometry {
  const radialSegs = 26;
  const lengthSegs = 108;
  const ringStride = radialSegs + 1;
  const vertCount = (lengthSegs + 1) * ringStride;

  const positions = new Float32Array(vertCount * 3);
  const colors = new Float32Array(vertCount * 3);
  const indices: number[] = [];

  const colorCrevice = new THREE.Color(0.46, 0.46, 0.46);
  const colorRidge = new THREE.Color(1, 1, 1);
  const colorFloor = new THREE.Color(0.62, 0.62, 0.62);
  const tempColor = new THREE.Color();

  for (let iz = 0; iz <= lengthSegs; iz++) {
    const u = iz / lengthSegs;
    const z = THREE.MathUtils.lerp(CAVE_Z_START, CAVE_Z_END, u);
    const [cx, cy] = getCaveCenter(z);

    for (let ir = 0; ir <= radialSegs; ir++) {
      const v = (ir / radialSegs) * Math.PI * 2;
      const cosV = Math.cos(v);
      const sinV = Math.sin(v);

      const rockA = Math.sin(v * 3.0 + z * 0.28) * 0.34;
      const rockB = Math.cos(v * 5.0 - z * 0.52) * 0.18;
      const rockC = (seededNoise(cosV * 2, sinV * 2, z * 0.3) - 0.5) * 0.16;

      let rx = 4.25 + rockA + rockB + rockC;
      let ry = 3.25 + rockA * 0.8 + rockB * 0.7;

      // بنفرد أرضية الكهف عشان تبقى ممر طبيعي مش حفرة نقع فيها
      if (sinV < -0.38) {
        const floorFlatten = Math.min(1, (-sinV - 0.38) / 0.62);
        ry = THREE.MathUtils.lerp(ry, 2.08, floorFlatten * 0.88);
        rx = THREE.MathUtils.lerp(rx, 4.45, floorFlatten * 0.35);
      }

      const idx = (iz * ringStride + ir) * 3;
      positions[idx] = cx + cosV * rx;
      positions[idx + 1] = cy + sinV * ry;
      positions[idx + 2] = z;

      const ridgeFactor = THREE.MathUtils.clamp((rockA + rockB + 0.45) / 0.9, 0, 1);
      tempColor.copy(colorCrevice).lerp(colorRidge, ridgeFactor);
      if (sinV < -0.45) {
        tempColor.lerp(colorFloor, 0.55);
      }
      colors[idx] = tempColor.r;
      colors[idx + 1] = tempColor.g;
      colors[idx + 2] = tempColor.b;
    }
  }

  for (let iz = 0; iz < lengthSegs; iz++) {
    for (let ir = 0; ir < radialSegs; ir++) {
      const a = iz * ringStride + ir;
      const b = a + 1;
      const c = a + ringStride;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createWalkwayGeometry(): THREE.BufferGeometry {
  const lengthSegs = 96;
  const halfWidth = 1.65;
  const positions = new Float32Array((lengthSegs + 1) * 2 * 3);
  const indices: number[] = [];

  for (let i = 0; i <= lengthSegs; i++) {
    const z = THREE.MathUtils.lerp(CAVE_Z_START, CAVE_Z_END, i / lengthSegs);
    const [cx, cy] = getCaveCenter(z);
    const y = cy - 1.94;
    const base = i * 6;
    positions[base] = cx - halfWidth;
    positions[base + 1] = y;
    positions[base + 2] = z;
    positions[base + 3] = cx + halfWidth;
    positions[base + 4] = y;
    positions[base + 5] = z;
  }

  for (let i = 0; i < lengthSegs; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, c, b, b, c, d);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function nearestStationColor(z: number): THREE.Color {
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < projects.length; i++) {
    const d = Math.abs(z - getCaveStationZ(i));
    if (d < bestDist) {
      bestDist = d;
      bestIdx = i;
    }
  }
  return new THREE.Color(projects[bestIdx].accentColor);
}

const ARCH_COUNT = 28;
const CRYSTAL_COUNT = 60;

// الكهف كله بالكريستالات والإضاءة والـ 10 محطات متجمعين هنا
export function CaveWalkthrough({
  caveBlendRef,
  caveProgressRef,
}: CaveWalkthroughProps) {
  const rootRef = useRef<THREE.Group>(null);
  const tunnelMeshRef = useRef<THREE.Mesh>(null);
  const walkwayMeshRef = useRef<THREE.Mesh>(null);
  const ribsRef = useRef<THREE.InstancedMesh>(null);
  const stripsRef = useRef<THREE.InstancedMesh>(null);
  const crystalsRef = useRef<THREE.InstancedMesh>(null);
  const tunnelMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const walkwayMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const ribsMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const crystalsMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const lightBlendRef = useRef(0);
  const stationRefs = useRef<Array<THREE.Group | null>>([]);
  const primaryLightRef = useRef<THREE.PointLight>(null);
  const secondaryLightRef = useRef<THREE.PointLight>(null);

  const colorA = useMemo(() => new THREE.Color(), []);
  const colorB = useMemo(() => new THREE.Color(), []);

  const stationPositions = useMemo(
    () => projects.map((_, idx) => getCaveDioramaPosition(idx)),
    []
  );
  const entranceCenter = useMemo(() => getCaveCenter(CAVE_ENTRANCE_Z), []);
  const exitCenter = useMemo(() => getCaveCenter(CAVE_EXIT_Z), []);

  useEffect(() => {
    const tunnelGeo = createTunnelGeometry();
    const walkwayGeo = createWalkwayGeometry();
    const ribGeo = new THREE.TorusGeometry(3.55, 0.085, 10, 32);
    const stripGeo = new THREE.TorusGeometry(
      3.45,
      0.024,
      8,
      32,
      Math.PI * 1.15
    );
    const crystalGeo = new THREE.OctahedronGeometry(0.28, 0);
    crystalGeo.scale(0.55, 1.85, 0.55);

    if (tunnelMeshRef.current) {
      tunnelMeshRef.current.geometry.dispose();
      tunnelMeshRef.current.geometry = tunnelGeo;
    }
    if (walkwayMeshRef.current) {
      walkwayMeshRef.current.geometry.dispose();
      walkwayMeshRef.current.geometry = walkwayGeo;
    }

    const dummy = new THREE.Object3D();

    if (ribsRef.current && stripsRef.current) {
      ribsRef.current.geometry.dispose();
      ribsRef.current.geometry = ribGeo;
      stripsRef.current.geometry.dispose();
      stripsRef.current.geometry = stripGeo;

      for (let i = 0; i < ARCH_COUNT; i++) {
        const z = THREE.MathUtils.lerp(
          CAVE_ENTRANCE_Z - 1.5,
          CAVE_EXIT_Z + 1.5,
          i / (ARCH_COUNT - 1)
        );
        const [cx, cy] = getCaveCenter(z);
        const [nx, ny] = getCaveCenter(z - 0.5);

        dummy.position.set(cx, cy + 0.08, z);
        dummy.lookAt(nx, ny + 0.08, z - 0.5);
        dummy.scale.set(1, 0.8, 1);
        dummy.updateMatrix();
        ribsRef.current.setMatrixAt(i, dummy.matrix);

        dummy.rotation.z += Math.PI * 0.42;
        dummy.updateMatrix();
        stripsRef.current.setMatrixAt(i, dummy.matrix);
        stripsRef.current.setColorAt(i, nearestStationColor(z));
      }
      ribsRef.current.instanceMatrix.needsUpdate = true;
      stripsRef.current.instanceMatrix.needsUpdate = true;
      if (stripsRef.current.instanceColor) {
        stripsRef.current.instanceColor.needsUpdate = true;
      }
    }

    if (crystalsRef.current) {
      crystalsRef.current.geometry.dispose();
      crystalsRef.current.geometry = crystalGeo;

      for (let i = 0; i < CRYSTAL_COUNT; i++) {
        const z = THREE.MathUtils.lerp(
          CAVE_ENTRANCE_Z - 2.0,
          CAVE_EXIT_Z + 2.0,
          i / (CRYSTAL_COUNT - 1)
        );
        const [cx, cy] = getCaveCenter(z);
        const angle = ((i * 137.5) % 210) * (Math.PI / 180) - 0.25;
        const radius = 3.65 + (i % 3) * 0.18;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * (radius * 0.72);

        dummy.position.set(x, y, z);
        dummy.rotation.set(
          Math.sin(i * 1.3) * 0.5,
          Math.cos(i * 0.9) * 0.8,
          angle + Math.PI * 0.5
        );
        const s = 0.65 + (i % 4) * 0.22;
        dummy.scale.set(s, s * 1.2, s);
        dummy.updateMatrix();
        crystalsRef.current.setMatrixAt(i, dummy.matrix);
        crystalsRef.current.setColorAt(i, nearestStationColor(z));
      }
      crystalsRef.current.instanceMatrix.needsUpdate = true;
      if (crystalsRef.current.instanceColor) {
        crystalsRef.current.instanceColor.needsUpdate = true;
      }
    }

    return () => {
      tunnelGeo.dispose();
      walkwayGeo.dispose();
      ribGeo.dispose();
      stripGeo.dispose();
      crystalGeo.dispose();
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetLight = scrollWorldState.theme === "light" ? 1 : 0;
    lightBlendRef.current = scrollWorldState.reducedMotion
      ? targetLight
      : THREE.MathUtils.damp(lightBlendRef.current, targetLight, 5.5, dt);
    const lb = lightBlendRef.current;

    const blend = caveBlendRef.current;
    const progress = caveProgressRef.current;

    if (rootRef.current) {
      rootRef.current.visible = blend > 0.01;
    }
    if (blend <= 0.01) return;

    if (tunnelMatRef.current) {
      tunnelMatRef.current.color
        .copy(DARK_TUNNEL_COLOR)
        .lerp(LIGHT_TUNNEL_COLOR, lb);
      tunnelMatRef.current.emissive
        .copy(DARK_TUNNEL_EMISSIVE)
        .lerp(LIGHT_TUNNEL_EMISSIVE, lb);
      tunnelMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(0, 0.42, lb);
      tunnelMatRef.current.roughness = THREE.MathUtils.lerp(0.68, 0.45, lb);
      tunnelMatRef.current.metalness = THREE.MathUtils.lerp(0.32, 0.15, lb);
    }

    if (walkwayMatRef.current) {
      walkwayMatRef.current.color
        .copy(DARK_WALKWAY_COLOR)
        .lerp(LIGHT_WALKWAY_COLOR, lb);
      walkwayMatRef.current.metalness = THREE.MathUtils.lerp(0.78, 0.35, lb);
      walkwayMatRef.current.roughness = THREE.MathUtils.lerp(0.24, 0.22, lb);
    }

    if (ribsMatRef.current) {
      ribsMatRef.current.color
        .copy(DARK_RIBS_COLOR)
        .lerp(LIGHT_RIBS_COLOR, lb);
      ribsMatRef.current.metalness = THREE.MathUtils.lerp(0.82, 0.55, lb);
    }

    if (crystalsMatRef.current) {
      crystalsMatRef.current.emissive
        .copy(DARK_CRYSTALS_EMISSIVE)
        .lerp(LIGHT_CRYSTALS_EMISSIVE, lb);
      crystalsMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        0.45,
        0.25,
        lb
      );
    }

    const clamped = THREE.MathUtils.clamp(progress, 0, projects.length - 1);
    const idxA = Math.floor(clamped);
    const idxB = Math.min(projects.length - 1, idxA + 1);
    const frac = clamped - idxA;

    const posA = stationPositions[idxA];
    const posB = stationPositions[idxB];
    const lx = THREE.MathUtils.lerp(posA[0], posB[0], frac);
    const ly = THREE.MathUtils.lerp(posA[1], posB[1], frac);
    const lz = THREE.MathUtils.lerp(posA[2], posB[2], frac);

    const lightScale = THREE.MathUtils.lerp(1, 0.58, lb);

    colorA.set(projects[idxA].accentColor);
    colorB.set(projects[idxB].accentColor);
    colorA.lerp(colorB, frac);

    if (primaryLightRef.current) {
      primaryLightRef.current.position.set(lx - 0.6, ly + 1.35, lz + 2.35);
      primaryLightRef.current.color.copy(colorA);
      primaryLightRef.current.intensity = blend * 36 * lightScale;
    }

    colorA.set(projects[idxA].secondaryColor);
    colorB.set(projects[idxB].secondaryColor);
    colorA.lerp(colorB, frac);

    if (secondaryLightRef.current) {
      secondaryLightRef.current.position.set(lx + 1.4, ly - 0.4, lz - 1.8);
      secondaryLightRef.current.color.copy(colorA);
      secondaryLightRef.current.intensity = blend * 24 * lightScale;
    }

    for (let i = 0; i < stationRefs.current.length; i++) {
      const grp = stationRefs.current[i];
      if (!grp) continue;
      grp.visible = Math.abs(i - clamped) <= 1.65;
    }
  });

  return (
    <group ref={rootRef} name="cosmic-cave-walkthrough" visible={false}>
      <pointLight
        ref={primaryLightRef}
        intensity={0}
        distance={22}
        decay={2}
        color="#38BDF8"
      />
      <pointLight
        ref={secondaryLightRef}
        intensity={0}
        distance={18}
        decay={2}
        color="#0D9488"
      />

      <mesh ref={tunnelMeshRef}>
        <meshStandardMaterial
          ref={tunnelMatRef}
          vertexColors
          color="#223659"
          roughness={0.68}
          metalness={0.32}
          side={THREE.BackSide}
        />
      </mesh>

      <mesh ref={walkwayMeshRef}>
        <meshStandardMaterial
          ref={walkwayMatRef}
          color="#09101D"
          metalness={0.78}
          roughness={0.24}
        />
      </mesh>

      <instancedMesh
        ref={ribsRef}
        args={[undefined, undefined, ARCH_COUNT]}
        frustumCulled={false}
      >
        <meshStandardMaterial
          ref={ribsMatRef}
          color="#131E33"
          metalness={0.82}
          roughness={0.28}
        />
      </instancedMesh>

      <instancedMesh
        ref={stripsRef}
        args={[undefined, undefined, ARCH_COUNT]}
        frustumCulled={false}
      >
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>

      <instancedMesh
        ref={crystalsRef}
        args={[undefined, undefined, CRYSTAL_COUNT]}
        frustumCulled={false}
      >
        <meshStandardMaterial
          ref={crystalsMatRef}
          roughness={0.18}
          metalness={0.55}
          emissive="#1E293B"
          emissiveIntensity={0.45}
        />
      </instancedMesh>

      <mesh position={[entranceCenter[0], entranceCenter[1], CAVE_ENTRANCE_Z]}>
        <torusGeometry args={[3.1, 0.04, 12, 48]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#38BDF8"
          emissiveIntensity={1.2}
        />
      </mesh>
      <mesh position={[exitCenter[0], exitCenter[1], CAVE_EXIT_Z]}>
        <torusGeometry args={[2.9, 0.05, 12, 48]} />
        <meshStandardMaterial
          color="#0D9488"
          emissive="#38BDF8"
          emissiveIntensity={1.35}
        />
      </mesh>

      {projects.map((project, idx) => (
        <group
          key={project.id}
          ref={(el) => {
            stationRefs.current[idx] = el;
          }}
          position={stationPositions[idx]}
          visible={false}
        >
          <ProjectDiorama
            project={project}
            stationIndex={idx}
            caveProgressRef={caveProgressRef}
          />
        </group>
      ))}
    </group>
  );
}
