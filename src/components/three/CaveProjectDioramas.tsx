"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Project } from "@/data/projects";
import { scrollWorldState } from "@/lib/scroll-world";

function createCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    draw(ctx, width, height);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createChessPieceGeometry(
  kind: "king" | "queen" | "rook" | "bishop"
): THREE.LatheGeometry {
  const base: Array<[number, number]> = [
    [0.0, 0.0],
    [0.145, 0.0],
    [0.15, 0.035],
    [0.125, 0.065],
    [0.105, 0.085],
    [0.072, 0.14],
    [0.056, 0.25],
    [0.064, 0.32],
    [0.095, 0.355],
    [0.07, 0.38],
  ];

  const top: Record<typeof kind, Array<[number, number]>> = {
    king: [
      [0.09, 0.44],
      [0.105, 0.49],
      [0.045, 0.51],
      [0.045, 0.56],
      [0.02, 0.56],
      [0.0, 0.575],
    ],
    queen: [
      [0.095, 0.43],
      [0.11, 0.47],
      [0.055, 0.49],
      [0.038, 0.525],
      [0.0, 0.535],
    ],
    rook: [
      [0.095, 0.4],
      [0.095, 0.47],
      [0.075, 0.47],
      [0.075, 0.445],
      [0.0, 0.445],
    ],
    bishop: [
      [0.088, 0.42],
      [0.075, 0.475],
      [0.035, 0.515],
      [0.028, 0.54],
      [0.0, 0.545],
    ],
  };

  const pts = [...base, ...top[kind]].map(
    ([r, y]) => new THREE.Vector2(r, y)
  );
  return new THREE.LatheGeometry(pts, 24);
}

function StationPedestal({
  accentColor,
  secondaryColor,
}: {
  accentColor: string;
  secondaryColor: string;
}) {
  return (
    <group position={[0, -1.08, 0]}>
      <mesh>
        <cylinderGeometry args={[1.38, 1.54, 0.11, 48]} />
        <meshStandardMaterial
          color="#0C1322"
          metalness={0.82}
          roughness={0.26}
        />
      </mesh>
      <mesh position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.39, 0.016, 12, 64]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.2}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, -0.058, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.53, 0.012, 10, 64]} />
        <meshStandardMaterial
          color={secondaryColor}
          emissive={secondaryColor}
          emissiveIntensity={0.7}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

interface DioramaProps {
  stationIndex: number;
  caveProgressRef: React.MutableRefObject<number>;
}

function isDioramaHidden(
  stationIndex: number,
  caveProgressRef: React.MutableRefObject<number>
): boolean {
  return (
    scrollWorldState.reducedMotion ||
    scrollWorldState.paused ||
    scrollWorldState.caveBlend <= 0.01 ||
    Math.abs(stationIndex - caveProgressRef.current) > 1.65
  );
}

const CYCHESS_FLOATING_PIECES = [
  {
    kind: "king" as const,
    basePos: [-1.24, 0.36, 0.48] as const,
    tilt: [0.12, 0.3, -0.14] as const,
    color: "#F8FAFC",
    collar: "#D97706",
    phase: 0,
  },
  {
    kind: "queen" as const,
    basePos: [1.26, 0.34, 0.42] as const,
    tilt: [-0.1, -0.25, 0.14] as const,
    color: "#1E293B",
    collar: "#34B37B",
    phase: 1.6,
  },
  {
    kind: "rook" as const,
    basePos: [-1.1, -0.4, 0.68] as const,
    tilt: [0.16, 0.1, -0.1] as const,
    color: "#1E293B",
    collar: "#34B37B",
    phase: 3.1,
  },
  {
    kind: "bishop" as const,
    basePos: [1.14, -0.38, 0.66] as const,
    tilt: [0.1, -0.2, 0.12] as const,
    color: "#F8FAFC",
    collar: "#D97706",
    phase: 4.5,
  },
];

// كل مشروع ليه مجسم 3D مخصوص جوه الكهف، من شطرنج لكوباية القهوة بالبخار
function CychessDiorama({ stationIndex, caveProgressRef }: DioramaProps) {
  const { gl } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const piecesRef = useRef<Array<THREE.Group | null>>([]);
  const pieceMeshRefs = useRef<Array<THREE.Mesh | null>>([]);
  const screenMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const clockRef = useRef(0);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    const maxAniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
    let loadedTex: THREE.Texture | null = null;
    const screenMat = screenMatRef.current;

    loader.load("/projects/cychess-preview.png", (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      loadedTex = tex;
      if (screenMat) {
        screenMat.map = tex;
        screenMat.needsUpdate = true;
      }
    });

    const geos = {
      king: createChessPieceGeometry("king"),
      queen: createChessPieceGeometry("queen"),
      rook: createChessPieceGeometry("rook"),
      bishop: createChessPieceGeometry("bishop"),
    };

    CYCHESS_FLOATING_PIECES.forEach((p, idx) => {
      const mesh = pieceMeshRefs.current[idx];
      if (mesh) {
        mesh.geometry.dispose();
        mesh.geometry = geos[p.kind];
      }
    });

    return () => {
      active = false;
      if (screenMat) {
        screenMat.map = null;
        screenMat.needsUpdate = true;
      }
      loadedTex?.dispose();
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [gl]);

  useFrame((_, delta) => {
    if (isDioramaHidden(stationIndex, caveProgressRef)) return;
    const dt = Math.min(delta, 0.05);
    clockRef.current += dt;
    const t = clockRef.current;

    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.9) * 0.04;
    }

    piecesRef.current.forEach((piece, i) => {
      if (!piece) return;
      const cfg = CYCHESS_FLOATING_PIECES[i];
      piece.position.y =
        cfg.basePos[1] + Math.sin(t * 1.35 + cfg.phase) * 0.09;
      piece.rotation.y = cfg.tilt[1] + t * 0.45;
    });
  });

  return (
    <group>
      <StationPedestal accentColor="#34B37B" secondaryColor="#D97706" />
      <group ref={groupRef} position={[0, 0.08, -0.05]}>
        <mesh position={[0, 0, -0.04]}>
          <boxGeometry args={[2.42, 1.44, 0.065]} />
          <meshStandardMaterial
            color="#0B121E"
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>
        <mesh position={[0, 0.725, -0.01]}>
          <boxGeometry args={[1.1, 0.02, 0.04]} />
          <meshStandardMaterial
            color="#34B37B"
            emissive="#34B37B"
            emissiveIntensity={1.2}
          />
        </mesh>
        <mesh position={[0, -0.725, -0.01]}>
          <boxGeometry args={[1.1, 0.02, 0.04]} />
          <meshStandardMaterial
            color="#D97706"
            emissive="#D97706"
            emissiveIntensity={1.0}
          />
        </mesh>
        <mesh position={[0, 0, 0.002]}>
          <planeGeometry args={[2.28, 1.3]} />
          <meshStandardMaterial
            ref={screenMatRef}
            color="#E2E8F0"
            roughness={0.55}
            metalness={0.04}
          />
        </mesh>

        {CYCHESS_FLOATING_PIECES.map((p, idx) => (
          <group
            key={idx}
            ref={(el) => {
              piecesRef.current[idx] = el;
            }}
            position={[p.basePos[0], p.basePos[1], p.basePos[2]]}
            rotation={[p.tilt[0], p.tilt[1], p.tilt[2]]}
            scale={1.05}
          >
            <mesh
              ref={(el) => {
                pieceMeshRefs.current[idx] = el;
              }}
              position={[0, -0.26, 0]}
            >
              <meshStandardMaterial
                color={p.color}
                metalness={0.78}
                roughness={0.2}
              />
            </mesh>
            <mesh position={[0, -0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.14, 0.016, 10, 28]} />
              <meshStandardMaterial
                color={p.collar}
                emissive={p.collar}
                emissiveIntensity={0.8}
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function RkgnDiorama({ stationIndex, caveProgressRef }: DioramaProps) {
  const pulseRefs = useRef<Array<THREE.Mesh | null>>([]);
  const coreRef = useRef<THREE.Mesh>(null);
  const codeMatRefs = useRef<Array<THREE.MeshStandardMaterial | null>>([]);
  const clockRef = useRef(0);

  useEffect(() => {
    const codeTex = createCanvasTexture(512, 640, (ctx, w, h) => {
      ctx.fillStyle = "#08101C";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(16, 185, 129, 0.22)";
      ctx.lineWidth = 2;
      ctx.strokeRect(14, 14, w - 28, h - 28);
      const lines = [
        { w: 0.55, c: "#10B981" },
        { w: 0.78, c: "#38BDF8" },
        { w: 0.42, c: "#94A3B8" },
        { w: 0.68, c: "#34D399" },
        { w: 0.5, c: "#38BDF8" },
        { w: 0.82, c: "#64748B" },
        { w: 0.6, c: "#10B981" },
        { w: 0.72, c: "#94A3B8" },
        { w: 0.45, c: "#38BDF8" },
      ];
      lines.forEach((l, i) => {
        ctx.fillStyle = l.c;
        ctx.fillRect(42, 64 + i * 56, (w - 96) * l.w, 14);
      });
    });

    const mats = codeMatRefs.current;
    mats.forEach((mat) => {
      if (!mat) return;
      mat.map = codeTex;
      mat.emissiveMap = codeTex;
      mat.needsUpdate = true;
    });

    return () => {
      mats.forEach((mat) => {
        if (!mat) return;
        mat.map = null;
        mat.emissiveMap = null;
        mat.needsUpdate = true;
      });
      codeTex.dispose();
    };
  }, []);

  useFrame((_, delta) => {
    if (isDioramaHidden(stationIndex, caveProgressRef)) return;
    const dt = Math.min(delta, 0.05);
    clockRef.current += dt;
    const t = clockRef.current;

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.5;
      coreRef.current.position.y = 0.05 + Math.sin(t * 1.4) * 0.05;
    }

    pulseRefs.current.forEach((bead, idx) => {
      if (!bead) return;
      const cycle = ((t * 0.65 + idx * 0.5) % 1) * 2 - 1;
      bead.position.x = cycle * 0.92;
    });
  });

  return (
    <group>
      <StationPedestal accentColor="#10B981" secondaryColor="#38BDF8" />
      {[
        { x: -0.92, y: -0.04, z: 0.08, h: 1.48, rotY: 0.24 },
        { x: 0, y: 0.12, z: -0.22, h: 1.72, rotY: 0 },
        { x: 0.92, y: -0.02, z: 0.08, h: 1.48, rotY: -0.24 },
      ].map((m, idx) => (
        <group
          key={idx}
          position={[m.x, m.y, m.z]}
          rotation={[0, m.rotY, 0]}
        >
          <mesh>
            <boxGeometry args={[0.64, m.h, 0.14]} />
            <meshStandardMaterial
              color="#0B1324"
              metalness={0.85}
              roughness={0.22}
            />
          </mesh>
          <mesh position={[0, 0, 0.073]}>
            <planeGeometry args={[0.56, m.h - 0.12]} />
            <meshStandardMaterial
              ref={(el) => {
                codeMatRefs.current[idx] = el;
              }}
              emissive="#10B981"
              emissiveIntensity={0.85}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}

      <mesh position={[0, -0.18, 0.24]}>
        <boxGeometry args={[2.05, 0.16, 0.26]} />
        <meshPhysicalMaterial
          color="#0F172A"
          clearcoat={1}
          roughness={0.12}
          metalness={0.15}
          transparent
          opacity={0.42}
        />
      </mesh>
      <mesh position={[0, -0.18, 0.24]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.022, 1.92, 14]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#38BDF8"
          emissiveIntensity={1.1}
        />
      </mesh>

      {[0, 1].map((idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            pulseRefs.current[idx] = el;
          }}
          position={[0, -0.18, 0.24]}
        >
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial
            color={idx === 0 ? "#10B981" : "#38BDF8"}
            emissive={idx === 0 ? "#10B981" : "#38BDF8"}
            emissiveIntensity={1.5}
          />
        </mesh>
      ))}

      <mesh ref={coreRef} position={[0, 0.05, 0.56]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshPhysicalMaterial
          color="#10B981"
          emissive="#059669"
          emissiveIntensity={0.65}
          clearcoat={1}
          roughness={0.12}
          metalness={0.35}
        />
      </mesh>
    </group>
  );
}

function ChatlyDiorama({ stationIndex, caveProgressRef }: DioramaProps) {
  const floatRef = useRef<THREE.Group>(null);
  const packetRef = useRef<THREE.Mesh>(null);
  const chatMatRefs = useRef<Array<THREE.MeshStandardMaterial | null>>([]);
  const arcMeshRef = useRef<THREE.Mesh>(null);
  const clockRef = useRef(0);

  const arcCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.95, 0.25, 0.1),
        new THREE.Vector3(0, 0.62, 0.45),
        new THREE.Vector3(0.95, -0.12, 0.18),
      ]),
    []
  );

  useEffect(() => {
    const chatTexA = createCanvasTexture(512, 320, (ctx, w, h) => {
      ctx.fillStyle = "#091322";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#0D9488";
      ctx.fillRect(28, 28, 170, 34);
      ctx.fillStyle = "#38BDF8";
      ctx.fillRect(28, 92, 330, 52);
      ctx.fillStyle = "#1E293B";
      ctx.fillRect(140, 174, 340, 52);
      ctx.fillStyle = "#38BDF8";
      ctx.fillRect(28, 250, 220, 34);
    });
    const arcGeo = new THREE.TubeGeometry(arcCurve, 32, 0.018, 10, false);

    const mats = chatMatRefs.current;
    mats.forEach((mat) => {
      if (!mat) return;
      mat.map = chatTexA;
      mat.emissiveMap = chatTexA;
      mat.needsUpdate = true;
    });
    if (arcMeshRef.current) {
      arcMeshRef.current.geometry.dispose();
      arcMeshRef.current.geometry = arcGeo;
    }

    return () => {
      mats.forEach((mat) => {
        if (!mat) return;
        mat.map = null;
        mat.emissiveMap = null;
        mat.needsUpdate = true;
      });
      chatTexA.dispose();
      arcGeo.dispose();
    };
  }, [arcCurve]);

  useFrame((_, delta) => {
    if (isDioramaHidden(stationIndex, caveProgressRef)) return;
    const dt = Math.min(delta, 0.05);
    clockRef.current += dt;
    const t = clockRef.current;

    if (floatRef.current) {
      floatRef.current.position.y = Math.sin(t * 1.1) * 0.05;
    }
    if (packetRef.current) {
      const u = (t * 0.45) % 1;
      arcCurve.getPointAt(u, packetRef.current.position);
    }
  });

  return (
    <group>
      <StationPedestal accentColor="#38BDF8" secondaryColor="#0D9488" />
      <group ref={floatRef}>
        {[
          { pos: [-0.88, 0.24, 0.04] as const, rot: [0, 0.22, 0] as const },
          { pos: [0.88, -0.14, 0.14] as const, rot: [0, -0.22, 0] as const },
          { pos: [0.04, -0.32, -0.36] as const, rot: [0, 0, 0] as const },
        ].map((panel, idx) => (
          <group key={idx} position={panel.pos} rotation={panel.rot}>
            <mesh>
              <boxGeometry args={[1.18, 0.74, 0.06]} />
              <meshPhysicalMaterial
                color="#0C1729"
                clearcoat={1}
                roughness={0.14}
                metalness={0.55}
              />
            </mesh>
            <mesh position={[0, 0, 0.034]}>
              <planeGeometry args={[1.08, 0.64]} />
              <meshStandardMaterial
                ref={(el) => {
                  chatMatRefs.current[idx] = el;
                }}
                emissive="#38BDF8"
                emissiveIntensity={0.65}
                roughness={0.25}
              />
            </mesh>
          </group>
        ))}

        <mesh ref={arcMeshRef}>
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={1.15}
          />
        </mesh>
        <mesh ref={packetRef}>
          <sphereGeometry args={[0.058, 16, 16]} />
          <meshStandardMaterial
            color="#E0F2FE"
            emissive="#38BDF8"
            emissiveIntensity={1.6}
          />
        </mesh>
      </group>
    </group>
  );
}

const TRACKING_BEAM_VERT = `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const TRACKING_BEAM_FRAG = `
  uniform float uTime;
  uniform vec3 uColor;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    float fresnel = pow(abs(dot(normalize(vNormalView), normalize(vViewPos))), 1.3);
    float fade = smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.08, vUv.y);
    float scan = 0.65 + 0.35 * sin(vUv.y * 24.0 - uTime * 4.5);
    float alpha = fresnel * fade * scan * 0.36;
    gl_FragColor = vec4(uColor, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function VisionDiorama({ stationIndex, caveProgressRef }: DioramaProps) {
  const beamGroupRef = useRef<THREE.Group>(null);
  const beamMatRef = useRef<THREE.ShaderMaterial>(null);
  const monitorMatRefs = useRef<Array<THREE.MeshStandardMaterial | null>>([]);
  const timeRef = useRef(0);

  const beamUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color("#22D3EE") },
    }),
    []
  );

  useEffect(() => {
    const monitorTex = createCanvasTexture(512, 320, (ctx, w, h) => {
      ctx.fillStyle = "#06111A";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#06B6D4";
      ctx.lineWidth = 3;
      ctx.strokeRect(18, 18, w - 36, h - 36);
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.48, 68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "#22D3EE";
      ctx.beginPath();
      ctx.moveTo(w * 0.5 - 92, h * 0.48);
      ctx.lineTo(w * 0.5 + 92, h * 0.48);
      ctx.moveTo(w * 0.5, h * 0.48 - 92);
      ctx.lineTo(w * 0.5, h * 0.48 + 92);
      ctx.stroke();
    });

    const mats = monitorMatRefs.current;
    mats.forEach((mat) => {
      if (!mat) return;
      mat.map = monitorTex;
      mat.emissiveMap = monitorTex;
      mat.needsUpdate = true;
    });

    return () => {
      mats.forEach((mat) => {
        if (!mat) return;
        mat.map = null;
        mat.emissiveMap = null;
        mat.needsUpdate = true;
      });
      monitorTex.dispose();
    };
  }, []);

  useFrame((_, delta) => {
    if (isDioramaHidden(stationIndex, caveProgressRef)) return;
    const dt = Math.min(delta, 0.05);
    timeRef.current += dt;
    if (beamMatRef.current) {
      beamMatRef.current.uniforms.uTime.value = timeRef.current;
    }
    if (beamGroupRef.current) {
      beamGroupRef.current.rotation.y = Math.sin(timeRef.current * 0.95) * 0.32;
    }
  });

  return (
    <group>
      <StationPedestal accentColor="#06B6D4" secondaryColor="#22D3EE" />
      <mesh position={[0, -0.58, -0.24]}>
        <cylinderGeometry args={[0.055, 0.085, 0.88, 20]} />
        <meshStandardMaterial color="#334155" metalness={0.88} roughness={0.22} />
      </mesh>
      <mesh position={[0, -0.14, -0.22]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.032, 0.032, 1.48, 16]} />
        <meshStandardMaterial color="#475569" metalness={0.88} roughness={0.22} />
      </mesh>

      {[
        { x: -0.74, rotY: 0.24 },
        { x: 0.74, rotY: -0.24 },
      ].map((m, idx) => (
        <group key={idx} position={[m.x, 0.06, -0.15]} rotation={[0, m.rotY, 0]}>
          <mesh>
            <boxGeometry args={[1.28, 0.82, 0.05]} />
            <meshStandardMaterial
              color="#0F172A"
              metalness={0.82}
              roughness={0.22}
            />
          </mesh>
          <mesh position={[0, 0, 0.028]}>
            <planeGeometry args={[1.18, 0.72]} />
            <meshStandardMaterial
              ref={(el) => {
                monitorMatRefs.current[idx] = el;
              }}
              emissive="#06B6D4"
              emissiveIntensity={0.75}
              roughness={0.22}
            />
          </mesh>
        </group>
      ))}

      <group ref={beamGroupRef} position={[0, 0.56, -0.05]}>
        <mesh>
          <boxGeometry args={[0.34, 0.11, 0.14]} />
          <meshStandardMaterial color="#1E293B" metalness={0.86} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.075]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.038, 0.038, 0.02, 20]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#06B6D4"
            emissiveIntensity={1.4}
          />
        </mesh>
        <mesh position={[0, -0.35, 0.65]} rotation={[-1.08, 0, 0]}>
          <coneGeometry args={[0.62, 1.35, 32, 1, true]} />
          <shaderMaterial
            ref={beamMatRef}
            uniforms={beamUniforms}
            vertexShader={TRACKING_BEAM_VERT}
            fragmentShader={TRACKING_BEAM_FRAG}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      <mesh position={[0, -0.25, 0.78]} rotation={[0.15, 0, 0]}>
        <torusGeometry args={[0.24, 0.018, 12, 36]} />
        <meshStandardMaterial
          color="#22D3EE"
          emissive="#22D3EE"
          emissiveIntensity={1.2}
        />
      </mesh>
    </group>
  );
}

function CinemaDiorama() {
  const screenMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useEffect(() => {
    const screenTex = createCanvasTexture(1024, 512, (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#1E0912");
      grad.addColorStop(0.5, "#3F0D1E");
      grad.addColorStop(1, "#12060B");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) {
        const x = 68 + i * 228;
        ctx.fillStyle = "rgba(225, 29, 72, 0.34)";
        ctx.fillRect(x, 76, 188, 296);
        ctx.strokeStyle = "rgba(251, 113, 133, 0.65)";
        ctx.lineWidth = 3;
        ctx.strokeRect(x, 76, 188, 296);
        ctx.fillStyle = "#FDA4AF";
        ctx.fillRect(x + 22, 396, 144, 14);
      }
    });

    const mat = screenMatRef.current;
    if (mat) {
      mat.map = screenTex;
      mat.emissiveMap = screenTex;
      mat.needsUpdate = true;
    }

    return () => {
      if (mat) {
        mat.map = null;
        mat.emissiveMap = null;
        mat.needsUpdate = true;
      }
      screenTex.dispose();
    };
  }, []);

  return (
    <group>
      <StationPedestal accentColor="#E11D48" secondaryColor="#FB7185" />
      <mesh position={[0, 0.14, 1.45]}>
        <cylinderGeometry
          args={[2.35, 2.35, 1.24, 40, 1, true, Math.PI - 0.56, 1.12]}
        />
        <meshStandardMaterial
          ref={screenMatRef}
          emissive="#E11D48"
          emissiveIntensity={0.85}
          roughness={0.35}
          side={THREE.BackSide}
        />
      </mesh>
      <mesh position={[0, 0.8, 1.45]}>
        <cylinderGeometry
          args={[2.4, 2.4, 0.08, 40, 1, true, Math.PI - 0.58, 1.16]}
        />
        <meshStandardMaterial
          color="#180A10"
          metalness={0.82}
          roughness={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, -0.52, 1.45]}>
        <cylinderGeometry
          args={[2.4, 2.4, 0.08, 40, 1, true, Math.PI - 0.58, 1.16]}
        />
        <meshStandardMaterial
          color="#180A10"
          metalness={0.82}
          roughness={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>
      {[0, 1].map((step) => (
        <mesh key={step} position={[0, -0.94 + step * 0.09, 0.35 - step * 0.3]}>
          <boxGeometry args={[1.9 - step * 0.25, 0.07, 0.32]} />
          <meshStandardMaterial
            color="#150910"
            metalness={0.65}
            roughness={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}

function VaultDiorama({ stationIndex, caveProgressRef }: DioramaProps) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (isDioramaHidden(stationIndex, caveProgressRef)) return;
    const dt = Math.min(delta, 0.05);
    if (outerRef.current) outerRef.current.rotation.y += dt * 0.45;
    if (innerRef.current) innerRef.current.rotation.x -= dt * 0.55;
    if (coreRef.current) coreRef.current.rotation.y -= dt * 0.32;
  });

  return (
    <group>
      <StationPedestal accentColor="#10B981" secondaryColor="#34D399" />
      <mesh ref={coreRef} position={[0, 0.05, 0]}>
        <octahedronGeometry args={[0.46, 0]} />
        <meshPhysicalMaterial
          color="#10B981"
          emissive="#059669"
          emissiveIntensity={0.6}
          clearcoat={1}
          metalness={0.6}
          roughness={0.14}
        />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.96, 32, 1, true]} />
        <meshPhysicalMaterial
          color="#0F172A"
          clearcoat={1}
          roughness={0.1}
          transparent
          opacity={0.32}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={outerRef} position={[0, 0.05, 0]} rotation={[0.45, 0, 0]}>
        <torusGeometry args={[1.08, 0.042, 16, 56]} />
        <meshStandardMaterial
          color="#34D399"
          emissive="#10B981"
          emissiveIntensity={0.65}
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>
      <mesh ref={innerRef} position={[0, 0.05, 0]} rotation={[0, 0.6, 0.4]}>
        <torusGeometry args={[0.88, 0.035, 16, 56]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.9} roughness={0.18} />
      </mesh>
    </group>
  );
}

function LaravelDiorama({ stationIndex, caveProgressRef }: DioramaProps) {
  const stackRef = useRef<THREE.Group>(null);
  const clockRef = useRef(0);

  useFrame((_, delta) => {
    if (isDioramaHidden(stationIndex, caveProgressRef) || !stackRef.current)
      return;
    const dt = Math.min(delta, 0.05);
    clockRef.current += dt;
    stackRef.current.rotation.y += dt * 0.25;
    stackRef.current.position.y = Math.sin(clockRef.current * 1.1) * 0.04;
  });

  return (
    <group>
      <StationPedestal accentColor="#F43F5E" secondaryColor="#FB923C" />
      <group ref={stackRef}>
        {[-0.42, 0.04, 0.5].map((y, idx) => (
          <group key={idx} position={[0, y, 0]}>
            <mesh>
              <boxGeometry args={[1.38 - idx * 0.14, 0.08, 1.38 - idx * 0.14]} />
              <meshPhysicalMaterial
                color={idx === 1 ? "#1E1016" : "#110B10"}
                clearcoat={1}
                roughness={0.14}
                metalness={0.65}
              />
            </mesh>
            <mesh position={[0, 0.045, 0]}>
              <boxGeometry args={[1.28 - idx * 0.14, 0.014, 1.28 - idx * 0.14]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#F43F5E" : "#FB923C"}
                emissive={idx % 2 === 0 ? "#F43F5E" : "#FB923C"}
                emissiveIntensity={0.85}
              />
            </mesh>
          </group>
        ))}
        {[
          [-0.46, -0.46],
          [0.46, -0.46],
          [-0.46, 0.46],
          [0.46, 0.46],
        ].map(([px, pz], idx) => (
          <mesh key={idx} position={[px, 0.04, pz]}>
            <cylinderGeometry args={[0.022, 0.022, 1.02, 12]} />
            <meshStandardMaterial color="#64748B" metalness={0.88} roughness={0.22} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function LibraryDiorama({ stationIndex, caveProgressRef }: DioramaProps) {
  const stackRef = useRef<THREE.Group>(null);
  const clockRef = useRef(0);

  useFrame((_, delta) => {
    if (isDioramaHidden(stationIndex, caveProgressRef) || !stackRef.current)
      return;
    const dt = Math.min(delta, 0.05);
    clockRef.current += dt;
    stackRef.current.rotation.y += dt * 0.22;
    stackRef.current.position.y = Math.sin(clockRef.current) * 0.04;
  });

  const books = [
    { pos: [0, -0.46, 0] as const, rot: [0, 0.12, 0] as const, color: "#78350F" },
    { pos: [0.02, -0.26, -0.02] as const, rot: [0, -0.18, 0] as const, color: "#B45309" },
    { pos: [-0.03, -0.06, 0.02] as const, rot: [0, 0.25, 0] as const, color: "#D97706" },
    { pos: [0.58, 0.22, 0.12] as const, rot: [0.22, -0.4, -0.35] as const, color: "#F59E0B" },
  ];

  return (
    <group>
      <StationPedestal accentColor="#F59E0B" secondaryColor="#FCD34D" />
      <group ref={stackRef}>
        {books.map((b, idx) => (
          <group key={idx} position={b.pos} rotation={b.rot}>
            <mesh>
              <boxGeometry args={[0.88, 0.16, 1.14]} />
              <meshStandardMaterial color={b.color} roughness={0.42} metalness={0.28} />
            </mesh>
            <mesh position={[0.04, 0, 0]}>
              <boxGeometry args={[0.82, 0.12, 1.06]} />
              <meshStandardMaterial color="#FEF3C7" roughness={0.72} />
            </mesh>
            <mesh position={[-0.445, 0, 0]}>
              <boxGeometry args={[0.015, 0.14, 0.85]} />
              <meshStandardMaterial color="#FCD34D" metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, -0.1, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[1.15, 0.02, 12, 48, Math.PI]} />
          <meshStandardMaterial
            color="#FCD34D"
            emissive="#F59E0B"
            emissiveIntensity={0.65}
            metalness={0.88}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  );
}

function PharmacyDiorama({ stationIndex, caveProgressRef }: DioramaProps) {
  const crossRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (isDioramaHidden(stationIndex, caveProgressRef) || !crossRef.current)
      return;
    crossRef.current.rotation.y += Math.min(delta, 0.05) * 0.35;
  });

  return (
    <group>
      <StationPedestal accentColor="#14B8A6" secondaryColor="#5EEAD4" />
      <group ref={crossRef} position={[0, 0.08, 0]}>
        <mesh>
          <boxGeometry args={[0.38, 1.24, 0.22]} />
          <meshPhysicalMaterial
            color="#0F2928"
            emissive="#14B8A6"
            emissiveIntensity={0.35}
            clearcoat={1}
            metalness={0.5}
            roughness={0.16}
          />
        </mesh>
        <mesh>
          <boxGeometry args={[1.24, 0.38, 0.22]} />
          <meshPhysicalMaterial
            color="#0F2928"
            emissive="#14B8A6"
            emissiveIntensity={0.35}
            clearcoat={1}
            metalness={0.5}
            roughness={0.16}
          />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[1.08, 0.022, 12, 56]} />
          <meshStandardMaterial
            color="#5EEAD4"
            emissive="#14B8A6"
            emissiveIntensity={0.85}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        {[
          [-0.86, 0.45, 0.35],
          [0.86, -0.35, 0.35],
        ].map(([cx, cy, cz], idx) => (
          <group
            key={idx}
            position={[cx, cy, cz]}
            rotation={[0.4, 0.3, idx === 0 ? 0.6 : -0.5]}
          >
            <mesh position={[0, 0.08, 0]}>
              <capsuleGeometry args={[0.08, 0.14, 8, 16]} />
              <meshPhysicalMaterial
                color="#14B8A6"
                clearcoat={1}
                roughness={0.12}
              />
            </mesh>
            <mesh position={[0, -0.08, 0]}>
              <capsuleGeometry args={[0.078, 0.14, 8, 16]} />
              <meshPhysicalMaterial
                color="#E2E8F0"
                clearcoat={1}
                roughness={0.12}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

const STEAM_VERT = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uPhase;
  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.x += sin(uv.y * 5.0 - uTime * 2.2 + uPhase) * 0.08 * uv.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const STEAM_FRAG = `
  varying vec2 vUv;
  void main() {
    float edgeX = smoothstep(0.0, 0.45, vUv.x) * smoothstep(1.0, 0.55, vUv.x);
    float fadeY = smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
    gl_FragColor = vec4(vec3(0.98, 0.85, 0.68), edgeX * fadeY * 0.34);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function CoffeeDiorama({ stationIndex, caveProgressRef }: DioramaProps) {
  const cupRef = useRef<THREE.Group>(null);
  const cupMeshRef = useRef<THREE.Mesh>(null);
  const saucerMeshRef = useRef<THREE.Mesh>(null);
  const cremaMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const steamMatARef = useRef<THREE.ShaderMaterial>(null);
  const steamMatBRef = useRef<THREE.ShaderMaterial>(null);
  const timeRef = useRef(0);

  const steamUniformsA = useMemo(
    () => ({ uTime: { value: 0 }, uPhase: { value: 0 } }),
    []
  );
  const steamUniformsB = useMemo(
    () => ({ uTime: { value: 0 }, uPhase: { value: 2.2 } }),
    []
  );

  useEffect(() => {
    const cupGeo = new THREE.LatheGeometry(
      [
        [0, 0],
        [0.36, 0],
        [0.42, 0.12],
        [0.52, 0.52],
        [0.54, 0.68],
        [0.49, 0.68],
        [0.46, 0.54],
        [0.0, 0.54],
      ].map(([r, y]) => new THREE.Vector2(r, y)),
      32
    );
    const saucerGeo = new THREE.LatheGeometry(
      [
        [0, 0],
        [0.54, 0],
        [0.86, 0.08],
        [0.88, 0.1],
        [0.52, 0.04],
        [0, 0.04],
      ].map(([r, y]) => new THREE.Vector2(r, y)),
      32
    );
    const cremaTex = createCanvasTexture(256, 256, (ctx, w, h) => {
      const grad = ctx.createRadialGradient(
        w / 2,
        h / 2,
        12,
        w / 2,
        h / 2,
        w / 2
      );
      grad.addColorStop(0, "#F59E0B");
      grad.addColorStop(0.55, "#B45309");
      grad.addColorStop(1, "#451A03");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#FEF3C7";
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2, 42, 26, -0.3, 0, Math.PI * 2);
      ctx.fill();
    });

    if (cupMeshRef.current) {
      cupMeshRef.current.geometry.dispose();
      cupMeshRef.current.geometry = cupGeo;
    }
    if (saucerMeshRef.current) {
      saucerMeshRef.current.geometry.dispose();
      saucerMeshRef.current.geometry = saucerGeo;
    }
    const cremaMat = cremaMatRef.current;
    if (cremaMat) {
      cremaMat.map = cremaTex;
      cremaMat.needsUpdate = true;
    }

    return () => {
      if (cremaMat) {
        cremaMat.map = null;
        cremaMat.needsUpdate = true;
      }
      cupGeo.dispose();
      saucerGeo.dispose();
      cremaTex.dispose();
    };
  }, []);

  useFrame((_, delta) => {
    if (isDioramaHidden(stationIndex, caveProgressRef)) return;
    const dt = Math.min(delta, 0.05);
    timeRef.current += dt;
    if (steamMatARef.current) {
      steamMatARef.current.uniforms.uTime.value = timeRef.current;
    }
    if (steamMatBRef.current) {
      steamMatBRef.current.uniforms.uTime.value = timeRef.current;
    }
    if (cupRef.current) {
      cupRef.current.rotation.y += dt * 0.25;
      cupRef.current.position.y = Math.sin(timeRef.current * 1.1) * 0.04;
    }
  });

  return (
    <group>
      <StationPedestal accentColor="#D97706" secondaryColor="#F59E0B" />
      <group ref={cupRef} position={[0, -0.45, 0]}>
        <mesh ref={saucerMeshRef}>
          <meshStandardMaterial color="#1C120B" roughness={0.32} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.85, 0.012, 10, 48]} />
          <meshStandardMaterial color="#D97706" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh ref={cupMeshRef} position={[0, 0.04, 0]}>
          <meshPhysicalMaterial
            color="#221610"
            clearcoat={0.85}
            roughness={0.22}
            metalness={0.18}
          />
        </mesh>
        <mesh position={[0, 0.59, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.48, 32]} />
          <meshStandardMaterial
            ref={cremaMatRef}
            emissive="#B45309"
            emissiveIntensity={0.28}
            roughness={0.35}
          />
        </mesh>
        <mesh position={[0.53, 0.42, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <torusGeometry args={[0.18, 0.042, 12, 24, Math.PI]} />
          <meshStandardMaterial color="#221610" roughness={0.25} metalness={0.2} />
        </mesh>

        <mesh position={[-0.12, 1.05, 0]}>
          <planeGeometry args={[0.26, 0.78, 8, 16]} />
          <shaderMaterial
            ref={steamMatARef}
            uniforms={steamUniformsA}
            vertexShader={STEAM_VERT}
            fragmentShader={STEAM_FRAG}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0.14, 1.1, 0.05]} rotation={[0, 0.6, 0]}>
          <planeGeometry args={[0.24, 0.82, 8, 16]} />
          <shaderMaterial
            ref={steamMatBRef}
            uniforms={steamUniformsB}
            vertexShader={STEAM_VERT}
            fragmentShader={STEAM_FRAG}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>

        {[
          [-0.95, 0.65, 0.28],
          [0.92, 0.72, -0.26],
          [0.18, 0.98, 0.65],
        ].map(([bx, by, bz], i) => (
          <mesh
            key={i}
            position={[bx, by, bz]}
            scale={[0.11, 0.075, 0.16]}
            rotation={[0.4 * i, 0.9 * i, 0.3]}
          >
            <sphereGeometry args={[1, 16, 14]} />
            <meshStandardMaterial color="#5C2810" roughness={0.45} metalness={0.18} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// هنا بنختار المجسم الصح حسب المشروع اللي واقف قدام الكاميرا
export function ProjectDiorama({
  project,
  stationIndex,
  caveProgressRef,
}: {
  project: Project;
} & DioramaProps) {
  switch (project.themeId) {
    case "cychess":
      return (
        <CychessDiorama
          stationIndex={stationIndex}
          caveProgressRef={caveProgressRef}
        />
      );
    case "rkgn":
      return (
        <RkgnDiorama
          stationIndex={stationIndex}
          caveProgressRef={caveProgressRef}
        />
      );
    case "chatly":
      return (
        <ChatlyDiorama
          stationIndex={stationIndex}
          caveProgressRef={caveProgressRef}
        />
      );
    case "vision":
      return (
        <VisionDiorama
          stationIndex={stationIndex}
          caveProgressRef={caveProgressRef}
        />
      );
    case "cinema":
      return <CinemaDiorama />;
    case "vault":
      return (
        <VaultDiorama
          stationIndex={stationIndex}
          caveProgressRef={caveProgressRef}
        />
      );
    case "laravel":
      return (
        <LaravelDiorama
          stationIndex={stationIndex}
          caveProgressRef={caveProgressRef}
        />
      );
    case "library":
      return (
        <LibraryDiorama
          stationIndex={stationIndex}
          caveProgressRef={caveProgressRef}
        />
      );
    case "pharmacy":
      return (
        <PharmacyDiorama
          stationIndex={stationIndex}
          caveProgressRef={caveProgressRef}
        />
      );
    case "coffee":
      return (
        <CoffeeDiorama
          stationIndex={stationIndex}
          caveProgressRef={caveProgressRef}
        />
      );
  }
}
