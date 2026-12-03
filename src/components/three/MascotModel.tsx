"use client";

import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  type ErrorInfo,
  type ReactNode,
} from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { profile } from "@/data/profile";
import { scrollWorldState, type TimelinePropMode } from "@/lib/scroll-world";
import { SpartanProps } from "@/components/three/SpartanProps";

interface MascotModelProps {
  groupRef: React.RefObject<THREE.Group | null>;
  pointerScaleRef: React.MutableRefObject<number>;
  propModeRef: React.MutableRefObject<TimelinePropMode>;
  certificateIndexRef: React.MutableRefObject<number>;
}

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class MascotErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn("[MascotModel] Falling back from GLTF render:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function SpartanHologramFallback() {
  return (
    <group name="spartan-hologram-fallback">
      <mesh position={[0, 0.72, 0]}>
        <dodecahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial
          color="#0F172A"
          metalness={0.75}
          roughness={0.3}
          wireframe
        />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.36, 0.28, 0.85, 8]} />
        <meshStandardMaterial
          color="#0B111E"
          emissive="#0D9488"
          emissiveIntensity={0.4}
          wireframe
        />
      </mesh>
    </group>
  );
}

const PIVOT_SHIFT: [number, number, number] = [0.09, 0, -0.12];

function SpartanWithProps({
  propModeRef,
  certificateIndexRef,
}: {
  propModeRef: React.MutableRefObject<TimelinePropMode>;
  certificateIndexRef: React.MutableRefObject<number>;
}) {
  const gltf = useGLTF(profile.mascotModelPath, profile.mascotDracoPath);

  const { clonedScene, normScale, offset } = useMemo(() => {
    const cloned = gltf.scene.clone(true);

    const box = new THREE.Box3();
    const meshBox = new THREE.Box3();
    cloned.updateMatrixWorld(true);

    cloned.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.frustumCulled = false;
        meshBox.setFromObject(mesh);
        if (!meshBox.isEmpty()) {
          box.union(meshBox);
        }
      }
    });

    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const targetHeight = 2.55;
    const scale = targetHeight / Math.max(size.y, 0.001);

    return {
      clonedScene: cloned,
      normScale: scale,
      offset: [
        -center.x * scale + PIVOT_SHIFT[0],
        -center.y * scale + PIVOT_SHIFT[1],
        -center.z * scale + PIVOT_SHIFT[2],
      ] as [number, number, number],
    };
  }, [gltf.scene]);

  const poseGroupRef = useRef<THREE.Group>(null);
  const poseWeights = useRef({ certificate: 0, chess: 0 });

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    const mode = propModeRef.current;
    const dampSpeed = 6.5;
    poseWeights.current.certificate = THREE.MathUtils.damp(
      poseWeights.current.certificate,
      mode === "certificate" ? 1 : 0,
      dampSpeed,
      dt
    );
    poseWeights.current.chess = THREE.MathUtils.damp(
      poseWeights.current.chess,
      mode === "chess" ? 1 : 0,
      dampSpeed,
      dt
    );

    const c = poseWeights.current.certificate;
    const ch = poseWeights.current.chess;
    const xSign = scrollWorldState.isRtl && state.size.width >= 768 ? -1 : 1;

    if (poseGroupRef.current) {
      poseGroupRef.current.rotation.x = ch * 0.05 - c * 0.02;
      poseGroupRef.current.rotation.y = (-c * 0.06 - ch * 0.05) * xSign;
    }
  });

  return (
    <group ref={poseGroupRef} name="mascot-pose-root">
      <group position={offset} scale={normScale}>
        <primitive object={clonedScene} />
      </group>
      <SpartanProps
        propModeRef={propModeRef}
        certificateIndexRef={certificateIndexRef}
      />
    </group>
  );
}

// ده الكسلان بطل الموقع، بيلف معاك بالماوس وبيتدلع في الهوا
export function MascotModel({
  groupRef,
  pointerScaleRef,
  propModeRef,
  certificateIndexRef,
}: MascotModelProps) {
  const { camera, gl } = useThree();
  const idleRef = useRef<THREE.Group>(null);
  const dragRef = useRef<THREE.Group>(null);
  const bodyProxyRef = useRef<THREE.Mesh>(null);
  const armsProxyRef = useRef<THREE.Mesh>(null);

  const idleClockRef = useRef(0);
  const prevScrollRef = useRef(scrollWorldState.smooth);
  const scrollVelRef = useRef(0);

  const spring = useRef({
    rotX: 0,
    rotY: 0,
    velX: 0,
    velY: 0,
  });

  const dragState = useRef({
    rotX: 0,
    rotY: 0,
    idleBlend: 1,
  });

  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const pointerNdc = useMemo(() => new THREE.Vector2(), []);

  useEffect(() => {
    scrollWorldState.hitTestMascot = (clientX: number, clientY: number) => {
      const proxies: THREE.Object3D[] = [];
      if (bodyProxyRef.current) proxies.push(bodyProxyRef.current);
      if (armsProxyRef.current) proxies.push(armsProxyRef.current);
      if (proxies.length === 0) return false;

      const rect = gl.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return false;

      pointerNdc.set(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(pointerNdc, camera);
      return raycaster.intersectObjects(proxies, false).length > 0;
    };

    return () => {
      scrollWorldState.hitTestMascot = null;
    };
  }, [camera, gl, pointerNdc, raycaster]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const active = !scrollWorldState.reducedMotion && !scrollWorldState.paused;

    if (active) {
      idleClockRef.current += dt;
    }

    const scrollDelta = scrollWorldState.smooth - prevScrollRef.current;
    prevScrollRef.current = scrollWorldState.smooth;
    const instantVel = scrollDelta / Math.max(dt, 0.008);
    scrollVelRef.current = THREE.MathUtils.damp(
      scrollVelRef.current,
      THREE.MathUtils.clamp(instantVel, -2.5, 2.5),
      5.5,
      dt
    );

    const drag = scrollWorldState.mascotDrag;
    if (!drag.isDragging && Math.abs(scrollDelta) > 0.0008) {
      drag.returnDelay = 0;
    }

    if (drag.isDragging) {
      dragState.current.rotY = THREE.MathUtils.damp(
        dragState.current.rotY,
        drag.targetRotY,
        18,
        dt
      );
      dragState.current.rotX = THREE.MathUtils.damp(
        dragState.current.rotX,
        drag.targetRotX,
        14,
        dt
      );
      dragState.current.idleBlend = THREE.MathUtils.damp(
        dragState.current.idleBlend,
        0.15,
        8,
        dt
      );
    } else {
      if (Math.abs(drag.velY) > 0.04) {
        drag.targetRotY += drag.velY * dt;
        drag.velY *= Math.exp(-3.8 * dt);
      } else {
        drag.velY = 0;
      }

      drag.returnDelay = Math.max(0, drag.returnDelay - dt);

      if (drag.returnDelay === 0 && Math.abs(drag.velY) <= 0.12) {
        // الحسبة دي بتخليه يلف لأقرب زاوية بدل ما يدوخ ويلف عكس الاتجاه
        const twoPi = Math.PI * 2;
        const turns = Math.round(drag.targetRotY / twoPi);
        if (turns !== 0) {
          drag.targetRotY -= turns * twoPi;
          dragState.current.rotY -= turns * twoPi;
        }
        drag.targetRotY = THREE.MathUtils.damp(drag.targetRotY, 0, 2.6, dt);
        drag.targetRotX = THREE.MathUtils.damp(drag.targetRotX, 0, 3.2, dt);
      }

      dragState.current.rotY = THREE.MathUtils.damp(
        dragState.current.rotY,
        drag.targetRotY,
        10,
        dt
      );
      dragState.current.rotX = THREE.MathUtils.damp(
        dragState.current.rotX,
        drag.targetRotX,
        10,
        dt
      );
      dragState.current.idleBlend = THREE.MathUtils.damp(
        dragState.current.idleBlend,
        1,
        3.5,
        dt
      );
    }

    const blend = dragState.current.idleBlend;
    const strength = active ? pointerScaleRef.current * blend : 0;
    const targetRotY = scrollWorldState.pointerX * 0.24 * strength;
    const targetRotX =
      -scrollWorldState.pointerY * 0.16 * strength +
      scrollVelRef.current * 0.065 * blend;

    const stiffness = 24;
    const damping = 9.0;

    const ax =
      (targetRotX - spring.current.rotX) * stiffness -
      spring.current.velX * damping;
    const ay =
      (targetRotY - spring.current.rotY) * stiffness -
      spring.current.velY * damping;

    spring.current.velX += ax * dt;
    spring.current.velY += ay * dt;
    spring.current.rotX += spring.current.velX * dt;
    spring.current.rotY += spring.current.velY * dt;

    if (idleRef.current) {
      const floatY = active
        ? Math.sin(idleClockRef.current * 1.1) * 0.075 * blend
        : 0;
      const swayZ = active
        ? (Math.sin(idleClockRef.current * 0.65) * 0.025 +
            scrollVelRef.current * -0.022) *
          blend
        : 0;
      const zeroGLagY = scrollVelRef.current * 0.14 * blend;

      idleRef.current.position.y = floatY + zeroGLagY;
      idleRef.current.rotation.x = spring.current.rotX;
      idleRef.current.rotation.y = spring.current.rotY;
      idleRef.current.rotation.z = swayZ;
    }

    if (dragRef.current) {
      dragRef.current.rotation.y = dragState.current.rotY;
      dragRef.current.rotation.x = dragState.current.rotX;
    }
  });

  return (
    <group ref={groupRef} name="mascot-choreography-root">
      <group ref={idleRef} name="mascot-idle-spring-root">
        <group ref={dragRef} name="mascot-interactive-drag-root">
          <mesh
            ref={bodyProxyRef}
            name="mascot-hit-proxy-body"
            position={[0, -0.02, 0.08]}
            visible={false}
          >
            <capsuleGeometry args={[0.58, 1.35, 4, 10]} />
            <meshBasicMaterial />
          </mesh>
          <mesh
            ref={armsProxyRef}
            name="mascot-hit-proxy-arms"
            position={[0.04, -0.14, 0.25]}
            visible={false}
          >
            <boxGeometry args={[2.05, 0.62, 0.72]} />
            <meshBasicMaterial />
          </mesh>

          <MascotErrorBoundary fallback={<SpartanHologramFallback />}>
            <Suspense fallback={<SpartanHologramFallback />}>
              <SpartanWithProps
                propModeRef={propModeRef}
                certificateIndexRef={certificateIndexRef}
              />
            </Suspense>
          </MascotErrorBoundary>
        </group>
      </group>
    </group>
  );
}

useGLTF.preload(profile.mascotModelPath, profile.mascotDracoPath);
