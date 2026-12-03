"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { CERTIFICATE_ASSETS } from "@/data/timeline";
import { scrollWorldState, type TimelinePropMode } from "@/lib/scroll-world";

interface SpartanPropsComponentProps {
  propModeRef: React.MutableRefObject<TimelinePropMode>;
  certificateIndexRef: React.MutableRefObject<number>;
}

function createChessboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const sq = 512 / 8;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const isLight = (r + c) % 2 === 0;
        ctx.fillStyle = isLight ? "#CBD5E1" : "#111A2B";
        ctx.fillRect(c * sq, r * sq, sq, sq);
      }
    }
    ctx.strokeStyle = "#38BDF8";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 508, 508);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

const CHESS_PIECES: Array<{
  col: number;
  row: number;
  isWhite: boolean;
  height: number;
  crown: "king" | "queen" | "rook" | "pawn";
}> = [
  { col: 2, row: 1, isWhite: false, height: 0.16, crown: "rook" },
  { col: 4, row: 1, isWhite: false, height: 0.22, crown: "king" },
  { col: 5, row: 2, isWhite: false, height: 0.12, crown: "pawn" },
  { col: 3, row: 3, isWhite: false, height: 0.19, crown: "queen" },
  { col: 3, row: 4, isWhite: true, height: 0.2, crown: "queen" },
  { col: 4, row: 5, isWhite: true, height: 0.12, crown: "pawn" },
  { col: 6, row: 5, isWhite: true, height: 0.16, crown: "rook" },
  { col: 5, row: 6, isWhite: true, height: 0.22, crown: "king" },
];

// إكسسوارات الكسلان في كل مرحلة: روب التخرج واللابتوب والشهادة والشطرنج
export function SpartanProps({
  propModeRef,
  certificateIndexRef,
}: SpartanPropsComponentProps) {
  const { gl } = useThree();

  const stoleRef = useRef<THREE.Group>(null);
  const capRef = useRef<THREE.Group>(null);
  const laptopRef = useRef<THREE.Group>(null);
  const certGroupRef = useRef<THREE.Group>(null);
  const certPlaneRef = useRef<THREE.Mesh>(null);
  const certBezelRef = useRef<THREE.Mesh>(null);
  const certTopBarRef = useRef<THREE.Mesh>(null);
  const certBottomBarRef = useRef<THREE.Mesh>(null);
  const chessGroupRef = useRef<THREE.Group>(null);
  const chessMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const certTexturesRef = useRef<Array<THREE.Texture | null>>([]);
  const gradScaleRef = useRef(0.001);
  const certScaleRef = useRef(0.001);
  const chessScaleRef = useRef(0.001);
  const timeRef = useRef(0);

  const cornerTemp = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    const maxAniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
    const loadedTextures: THREE.Texture[] = [];

    const chessTex = createChessboardTexture();
    if (chessMatRef.current) {
      chessMatRef.current.map = chessTex;
      chessMatRef.current.needsUpdate = true;
    }

    CERTIFICATE_ASSETS.forEach((asset, index) => {
      loader.load(asset.imagePath, (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        tex.needsUpdate = true;
        certTexturesRef.current[index] = tex;
        loadedTextures.push(tex);
      });
    });

    return () => {
      active = false;
      for (const tex of loadedTextures) {
        tex.dispose();
      }
      certTexturesRef.current = [];
      chessTex.dispose();
    };
  }, [gl]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!scrollWorldState.reducedMotion && !scrollWorldState.paused) {
      timeRef.current += dt;
    }

    const mode = propModeRef.current;
    const isMobile = state.size.width < 768;
    const xSign = scrollWorldState.isRtl && !isMobile ? -1 : 1;
    const dampSpeed = 7.5;

    gradScaleRef.current = THREE.MathUtils.damp(
      gradScaleRef.current,
      mode === "graduation" ? 1 : 0.0001,
      dampSpeed,
      dt
    );
    certScaleRef.current = THREE.MathUtils.damp(
      certScaleRef.current,
      mode === "certificate" && !isMobile ? 1 : 0.0001,
      dampSpeed,
      dt
    );
    chessScaleRef.current = THREE.MathUtils.damp(
      chessScaleRef.current,
      mode === "chess" ? 1 : 0.0001,
      dampSpeed,
      dt
    );

    const applyScale = (
      group: THREE.Group | null,
      scaleValue: number
    ): boolean => {
      if (!group) return false;
      const visible = scaleValue > 0.02;
      group.visible = visible;
      if (visible) {
        group.scale.setScalar(scaleValue);
      }
      return visible;
    };

    if (applyScale(stoleRef.current, gradScaleRef.current) && stoleRef.current) {
      stoleRef.current.position.set(0, 0.2, 0.35);
    }
    if (applyScale(capRef.current, gradScaleRef.current) && capRef.current) {
      capRef.current.position.set(
        -0.78 * xSign,
        -0.24 + Math.sin(timeRef.current * 1.4) * 0.02,
        0.54
      );
    }
    if (
      applyScale(laptopRef.current, gradScaleRef.current) &&
      laptopRef.current
    ) {
      laptopRef.current.position.set(
        0.76 * xSign,
        -0.26 + Math.cos(timeRef.current * 1.2) * 0.02,
        0.52
      );
    }

    const certVisible = applyScale(certGroupRef.current, certScaleRef.current);
    if (certGroupRef.current && certVisible) {
      const idx = Math.max(
        0,
        Math.min(CERTIFICATE_ASSETS.length - 1, certificateIndexRef.current)
      );
      const asset = CERTIFICATE_ASSETS[idx];

      const baseHeight = asset.aspectRatio >= 1 ? 0.84 : 1.08;
      const frameW = baseHeight * asset.aspectRatio;
      const frameH = baseHeight;

      certGroupRef.current.position.set(
        -0.78 * xSign,
        0.38 + Math.sin(timeRef.current * 1.1) * 0.022,
        1.05
      );
      certGroupRef.current.rotation.set(
        -0.03,
        (0.18 + Math.sin(timeRef.current * 0.65) * 0.03) * xSign,
        0.01 * xSign
      );

      if (certBezelRef.current) {
        certBezelRef.current.scale.set(frameW + 0.08, frameH + 0.08, 1);
      }
      if (certTopBarRef.current) {
        certTopBarRef.current.position.y = frameH * 0.5 + 0.03;
      }
      if (certBottomBarRef.current) {
        certBottomBarRef.current.position.y = -(frameH * 0.5 + 0.03);
      }

      if (certPlaneRef.current) {
        certPlaneRef.current.scale.set(frameW, frameH, 1);
        const mat = certPlaneRef.current
          .material as THREE.MeshStandardMaterial;
        const nextTex = certTexturesRef.current[idx] ?? null;
        if (nextTex && mat.map !== nextTex) {
          mat.map = nextTex;
          mat.needsUpdate = true;
        }

        if (certScaleRef.current > 0.65) {
          certPlaneRef.current.updateWorldMatrix(true, false);
          const halfW = 0.5;
          const halfH = 0.5;
          let minX = Infinity;
          let maxX = -Infinity;
          let minY = Infinity;
          let maxY = -Infinity;
          const corners = [
            [-halfW, -halfH],
            [halfW, -halfH],
            [-halfW, halfH],
            [halfW, halfH],
          ];
          for (const [cx, cy] of corners) {
            cornerTemp
              .set(cx, cy, 0)
              .applyMatrix4(certPlaneRef.current.matrixWorld)
              .project(state.camera);
            const sx = (cornerTemp.x + 1) * 0.5 * state.size.width;
            const sy = (1 - cornerTemp.y) * 0.5 * state.size.height;
            minX = Math.min(minX, sx);
            maxX = Math.max(maxX, sx);
            minY = Math.min(minY, sy);
            maxY = Math.max(maxY, sy);
          }
          scrollWorldState.certificateHitRect = {
            left: minX,
            right: maxX,
            top: minY,
            bottom: maxY,
            certificateIndex: idx,
          };
        } else {
          scrollWorldState.certificateHitRect = null;
        }
      }
    } else if (scrollWorldState.certificateHitRect) {
      scrollWorldState.certificateHitRect = null;
    }

    const chessVisible = applyScale(
      chessGroupRef.current,
      chessScaleRef.current * 0.8
    );
    if (chessGroupRef.current && chessVisible) {
      chessGroupRef.current.position.set(
        0.06 * xSign,
        -0.56 + Math.sin(timeRef.current * 0.9) * 0.022,
        1.38
      );
      chessGroupRef.current.rotation.set(
        0.34,
        (-0.24 + Math.sin(timeRef.current * 0.4) * 0.05) * xSign,
        0.02 * xSign
      );
    }
  });

  return (
    <>
      <group
        ref={stoleRef}
        name="prop-graduation-stole"
        rotation={[0.04, 0.14, 0]}
        visible={false}
      >
        <mesh position={[0, 0.22, -0.26]} rotation={[0.16, 0, 0]}>
          <boxGeometry args={[0.58, 0.06, 0.22]} />
          <meshStandardMaterial
            color="#11192A"
            roughness={0.58}
            metalness={0.18}
          />
        </mesh>
        <mesh position={[-0.24, 0.17, -0.14]} rotation={[0.1, 0.08, 0.18]}>
          <boxGeometry args={[0.14, 0.18, 0.2]} />
          <meshStandardMaterial
            color="#11192A"
            roughness={0.58}
            metalness={0.18}
          />
        </mesh>
        <mesh position={[0.24, 0.17, -0.14]} rotation={[0.1, -0.08, -0.18]}>
          <boxGeometry args={[0.14, 0.18, 0.2]} />
          <meshStandardMaterial
            color="#11192A"
            roughness={0.58}
            metalness={0.18}
          />
        </mesh>

        <mesh position={[-0.23, 0.01, 0.02]} rotation={[-0.06, 0.06, 0.05]}>
          <boxGeometry args={[0.11, 0.54, 0.026]} />
          <meshStandardMaterial
            color="#0F172A"
            roughness={0.45}
            metalness={0.22}
          />
        </mesh>
        <mesh position={[0.23, 0.01, 0.02]} rotation={[-0.06, -0.06, -0.05]}>
          <boxGeometry args={[0.11, 0.54, 0.026]} />
          <meshStandardMaterial
            color="#0F172A"
            roughness={0.45}
            metalness={0.22}
          />
        </mesh>

        <mesh position={[-0.23, -0.21, 0.032]} rotation={[-0.06, 0.06, 0.05]}>
          <boxGeometry args={[0.114, 0.065, 0.03]} />
          <meshStandardMaterial
            color="#0D9488"
            emissive="#38BDF8"
            emissiveIntensity={1.1}
          />
        </mesh>
        <mesh position={[0.23, -0.21, 0.032]} rotation={[-0.06, -0.06, -0.05]}>
          <boxGeometry args={[0.114, 0.065, 0.03]} />
          <meshStandardMaterial
            color="#0D9488"
            emissive="#38BDF8"
            emissiveIntensity={1.1}
          />
        </mesh>
      </group>

      <group ref={capRef} name="prop-graduation-cap" visible={false}>
        <group scale={0.96} rotation={[0.42, 0.38, -0.18]}>
          <mesh position={[0, -0.04, 0]}>
            <cylinderGeometry args={[0.125, 0.145, 0.11, 20]} />
            <meshStandardMaterial
              color="#1A2438"
              roughness={0.38}
              metalness={0.32}
            />
          </mesh>
          <mesh position={[0, 0.02, 0]} rotation={[0, Math.PI / 4, 0]}>
            <boxGeometry args={[0.38, 0.024, 0.38]} />
            <meshStandardMaterial
              color="#1A2438"
              roughness={0.36}
              metalness={0.34}
            />
          </mesh>
          <mesh position={[0, 0.036, 0]}>
            <cylinderGeometry args={[0.022, 0.022, 0.012, 12]} />
            <meshStandardMaterial
              color="#0D9488"
              emissive="#38BDF8"
              emissiveIntensity={0.85}
            />
          </mesh>
          <mesh position={[0.13, -0.045, 0.13]} rotation={[0.22, 0, -0.2]}>
            <cylinderGeometry args={[0.013, 0.022, 0.17, 10]} />
            <meshStandardMaterial
              color="#38BDF8"
              emissive="#38BDF8"
              emissiveIntensity={1.4}
            />
          </mesh>
        </group>
      </group>

      <group ref={laptopRef} name="prop-glowing-laptop" visible={false}>
        <group scale={0.88} rotation={[0.16, -0.52, 0.08]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.48, 0.024, 0.34]} />
            <meshStandardMaterial
              color="#1E293B"
              metalness={0.82}
              roughness={0.28}
            />
          </mesh>
          <group position={[0, 0.012, -0.16]} rotation={[-0.35, 0, 0]}>
            <mesh position={[0, 0.16, 0]}>
              <boxGeometry args={[0.48, 0.32, 0.02]} />
              <meshStandardMaterial
                color="#0F172A"
                metalness={0.85}
                roughness={0.25}
              />
            </mesh>
            <mesh position={[0, 0.16, 0.013]}>
              <planeGeometry args={[0.43, 0.27]} />
              <meshStandardMaterial
                color="#38BDF8"
                emissive="#0D9488"
                emissiveIntensity={1.7}
                roughness={0.2}
              />
            </mesh>
            <mesh position={[-0.05, 0.18, 0.016]}>
              <planeGeometry args={[0.24, 0.025]} />
              <meshBasicMaterial color="#E0F2FE" />
            </mesh>
          </group>
        </group>
      </group>

      <group ref={certGroupRef} name="prop-certificate-frame" visible={false}>
        <pointLight
          position={[0.15, 0.2, 1.35]}
          intensity={0.85}
          distance={3.2}
          decay={2}
          color="#F8FAFC"
        />

        <mesh ref={certPlaneRef} position={[0, 0, 0.022]}>
          <planeGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#E8EEF5"
            roughness={0.8}
            metalness={0.02}
          />
        </mesh>

        <mesh ref={certBezelRef} position={[0, 0, -0.01]}>
          <boxGeometry args={[1, 1, 0.036]} />
          <meshStandardMaterial
            color="#0B111E"
            metalness={0.78}
            roughness={0.28}
          />
        </mesh>

        <mesh ref={certTopBarRef} position={[0, 0.8, 0.012]}>
          <boxGeometry args={[0.42, 0.018, 0.02]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={1.35}
          />
        </mesh>
        <mesh ref={certBottomBarRef} position={[0, -0.8, 0.012]}>
          <boxGeometry args={[0.42, 0.018, 0.02]} />
          <meshStandardMaterial
            color="#0D9488"
            emissive="#0D9488"
            emissiveIntensity={1.25}
          />
        </mesh>
      </group>

      <group ref={chessGroupRef} name="prop-chessboard" visible={false}>
        <pointLight
          position={[0, 1.1, 0.7]}
          intensity={1.6}
          distance={3.2}
          decay={2}
          color="#BAE6FD"
        />
        <mesh position={[0, -0.04, 0]}>
          <boxGeometry args={[1.46, 0.08, 1.46]} />
          <meshStandardMaterial
            color="#0B111E"
            metalness={0.85}
            roughness={0.26}
          />
        </mesh>
        <mesh position={[0, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.32, 1.32]} />
          <meshStandardMaterial
            ref={chessMatRef}
            roughness={0.42}
            metalness={0.18}
          />
        </mesh>

        {CHESS_PIECES.map((piece, idx) => {
          const sq = 1.32 / 8;
          const x = (piece.col - 3.5) * sq;
          const z = (piece.row - 3.5) * sq;
          const color = piece.isWhite ? "#E2E8F0" : "#1E293B";
          const emissive = piece.isWhite ? "#38BDF8" : "#0D9488";
          return (
            <group key={idx} position={[x, 0.005, z]}>
              <mesh position={[0, piece.height * 0.5, 0]}>
                <cylinderGeometry args={[0.032, 0.056, piece.height, 14]} />
                <meshStandardMaterial
                  color={color}
                  emissive={emissive}
                  emissiveIntensity={piece.isWhite ? 0.22 : 0.35}
                  metalness={0.65}
                  roughness={0.3}
                />
              </mesh>
              <mesh position={[0, piece.height + 0.025, 0]}>
                {piece.crown === "king" ? (
                  <boxGeometry args={[0.04, 0.05, 0.04]} />
                ) : piece.crown === "rook" ? (
                  <cylinderGeometry args={[0.042, 0.042, 0.04, 8]} />
                ) : (
                  <sphereGeometry args={[0.034, 12, 12]} />
                )}
                <meshStandardMaterial
                  color={color}
                  emissive={emissive}
                  emissiveIntensity={piece.isWhite ? 0.25 : 0.38}
                  metalness={0.7}
                  roughness={0.25}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </>
  );
}
