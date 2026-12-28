"use client";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { Crane, PALETTE, clamp01 } from "./parts";

const FLOORS = 7;

const backOut = (t: number) => {
  const c = 1.6;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};

/** Une tour s'assemble étage par étage pendant que la grue travaille à côté. */
function Tower({ progress }: { progress: MutableRefObject<number> }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const wall = useMemo(() => new THREE.MeshStandardMaterial({ color: PALETTE.cream, roughness: 0.6 }), []);
  const slab = useMemo(() => new THREE.MeshStandardMaterial({ color: PALETTE.ebene, roughness: 0.5 }), []);
  const glass = useMemo(() => new THREE.MeshStandardMaterial({ color: "#241a14", emissive: PALETTE.gold, emissiveIntensity: 1.1, roughness: 0.2 }), []);
  useFrame(() => {
    const p = progress.current;
    refs.current.forEach((g, i) => {
      if (!g) return;
      const k = clamp01((p * 1.08 - i / FLOORS) * FLOORS);
      g.visible = k > 0;
      g.position.y = i * 0.62 + (1 - backOut(k)) * 2.2;
      g.rotation.y = (1 - k) * 0.6;
    });
  });
  return (
    <group position={[0, -2, 0]}>
      {Array.from({ length: FLOORS }).map((_, i) => (
        <group key={i} ref={(el) => void (refs.current[i] = el)}>
          <mesh material={wall} position={[0, 0.27, 0]}>
            <boxGeometry args={[1.8 - i * 0.04, 0.54, 1.5 - i * 0.03]} />
          </mesh>
          {[-0.5, 0, 0.5].map((x) => (
            <mesh key={x} material={glass} position={[x, 0.28, (1.5 - i * 0.03) / 2 + 0.005]}>
              <planeGeometry args={[0.32, 0.3]} />
            </mesh>
          ))}
          {[-0.4, 0.4].map((z) => (
            <mesh key={z} material={glass} position={[(1.8 - i * 0.04) / 2 + 0.005, 0.28, z]} rotation={[0, Math.PI / 2, 0]}>
              <planeGeometry args={[0.36, 0.3]} />
            </mesh>
          ))}
          <mesh material={slab} position={[0, 0.58, 0]}>
            <boxGeometry args={[2 - i * 0.04, 0.08, 1.7 - i * 0.03]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Rig({ progress }: { progress: MutableRefObject<number> }) {
  const ring = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    const p = progress.current;
    s.camera.position.set(Math.sin(t * 0.35) * 7.5, 1.4 + p * 1.2, Math.cos(t * 0.35) * 7.5);
    s.camera.lookAt(0, 0.4 + p * 0.6, 0);
    if (ring.current) {
      ring.current.rotation.z = t * 0.4;
      ring.current.scale.setScalar(0.8 + p * 0.25);
    }
    if (ring2.current) ring2.current.rotation.z = -t * 0.25;
  });
  return (
    <>
      <mesh ref={ring} position={[0, -1.98, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.7, 2.76, 128]} />
        <meshBasicMaterial color={PALETTE.gold} transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={ring2} position={[0, -1.98, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.2, 3.22, 6, 1]} />
        <meshBasicMaterial color={PALETTE.gold} transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}

export default function LoaderScene({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 2, 7.5], fov: 42 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <hemisphereLight args={["#ffe9cc", "#2a1d1e", 0.8]} />
      <directionalLight position={[4, 6, 3]} intensity={2.4} color="#ffd9a8" />
      <pointLight position={[-3, 1, -2]} intensity={14} color={PALETTE.gold} distance={8} />
      <Tower progress={progress} />
      <Crane position={[2.4, -2, -0.8]} height={5.6} jib={4.2} speed={0.6} />
      <Rig progress={progress} />
      <Sparkles count={80} scale={[8, 6, 8]} size={2.4} speed={0.6} color={PALETTE.gold} opacity={0.8} />
    </Canvas>
  );
}
