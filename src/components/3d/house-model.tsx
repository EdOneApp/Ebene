"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const EBENE = "#171412";
const AUBIER = "#efe8da";
const LATERITE = "#b4472b";
const BLEU_PLAN = "#1f3c5b";
const SABLE = "#c8b183";
const BETON = "#8e8f8b";

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export type HouseModelProps = {
  /** 0 = terrain nu, 1 = maison livrée et finie. */
  progress: number;
  /** Rotation lente automatique. */
  autoRotate?: boolean;
  /** Teinte d'accent, par ex. pour signaler un retard dans l'espace client. */
  accent?: string;
  scale?: number;
  /** Nombre de niveaux — utilisé par le configurateur. */
  niveaux?: 1 | 2;
  /** Forme de toiture — utilisée par le configurateur. */
  toiture?: "quatre-pans" | "deux-pans" | "plat";
  /** Teinte de façade imposée (sinon dépend de l'avancement). */
  facadeColor?: string;
  /** Teinte de la terrasse / des sols extérieurs. */
  solColor?: string;
};

export function HouseModel({
  progress,
  autoRotate = true,
  accent = LATERITE,
  scale = 1,
  niveaux = 1,
  toiture = "quatre-pans",
  facadeColor,
  solColor = SABLE,
}: HouseModelProps) {
  const group = useRef<THREE.Group>(null);
  const planRef = useRef<THREE.LineSegments>(null);
  const foundationRef = useRef<THREE.Mesh>(null);
  const wallsRef = useRef<THREE.Mesh>(null);
  const wallsMat = useRef<THREE.MeshStandardMaterial>(null);
  const roofRef = useRef<THREE.Mesh>(null);
  const roofMat = useRef<THREE.MeshStandardMaterial>(null);
  const windowsRef = useRef<THREE.Group>(null);
  const terraceRef = useRef<THREE.Mesh>(null);
  const targetProgress = useRef(progress);
  const current = useRef(0);

  useEffect(() => {
    targetProgress.current = progress;
  }, [progress]);

  const planEdges = useMemo(() => {
    const footprint = new THREE.BoxGeometry(2.6, 0.02, 2.0);
    return new THREE.EdgesGeometry(footprint);
  }, []);

  useFrame((_, delta) => {
    current.current = THREE.MathUtils.damp(current.current, targetProgress.current, 4, delta);
    const p = current.current;

    if (group.current && autoRotate) {
      group.current.rotation.y += delta * 0.15;
    }

    if (planRef.current) {
      const mat = planRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = 1 - smoothstep(0.08, 0.26, p);
      mat.transparent = true;
    }

    if (foundationRef.current) {
      const s = smoothstep(0.04, 0.16, p);
      foundationRef.current.scale.y = Math.max(0.001, s);
      foundationRef.current.position.y = -0.38 + (0.38 * s) / 2;
    }

    const niveauxExtra = (niveaux - 1) * 1.1;

    if (wallsRef.current) {
      const s = smoothstep(0.16, 0.46, p);
      wallsRef.current.scale.y = Math.max(0.001, s * niveaux);
      wallsRef.current.position.y = -0.42 + (1.1 * wallsRef.current.scale.y) / 2;
    }
    if (wallsMat.current) {
      if (facadeColor) {
        wallsMat.current.color.set(facadeColor);
      } else {
        const finitionT = smoothstep(0.68, 0.86, p);
        wallsMat.current.color.set(BETON).lerp(new THREE.Color(AUBIER), finitionT);
      }
    }

    if (roofRef.current) {
      const s = smoothstep(0.44, 0.56, p);
      roofRef.current.scale.setScalar(Math.max(0.001, s));
      roofRef.current.position.y = 1.55 + niveauxExtra - (1 - s) * 0.8;
    }
    if (roofMat.current) {
      roofMat.current.opacity = smoothstep(0.44, 0.56, p);
      roofMat.current.transparent = true;
    }

    if (windowsRef.current) {
      const s = smoothstep(0.56, 0.72, p);
      windowsRef.current.visible = s > 0.02;
      windowsRef.current.scale.setScalar(Math.max(0.001, s));
      windowsRef.current.position.y = 0.5 + niveauxExtra / 2;
    }

    if (terraceRef.current) {
      const s = smoothstep(0.86, 1, p);
      terraceRef.current.scale.setScalar(Math.max(0.001, s));
      const mat = terraceRef.current.material as THREE.MeshStandardMaterial;
      mat.color.set(solColor);
    }
  });

  return (
    <group ref={group} scale={scale}>
      {/* Terrain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.4, 0]} receiveShadow>
        <circleGeometry args={[3.2, 48]} />
        <meshStandardMaterial color={EBENE} roughness={1} />
      </mesh>
      <gridHelper args={[6.4, 16, SABLE, "#3a332c"]} position={[0, -0.39, 0]} />

      {/* Le trait : plan doré */}
      <lineSegments ref={planRef} geometry={planEdges} position={[0, -0.39, 0]}>
        <lineBasicMaterial color={SABLE} />
      </lineSegments>

      {/* Fondations */}
      <mesh ref={foundationRef} position={[0, -0.38, 0]}>
        <boxGeometry args={[2.3, 0.18, 1.7]} />
        <meshStandardMaterial color={BETON} />
      </mesh>

      {/* Murs */}
      <mesh ref={wallsRef} position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[2.2, 1.1, 1.6]} />
        <meshStandardMaterial ref={wallsMat} color={BETON} roughness={0.8} />
      </mesh>

      {/* Toiture */}
      {toiture === "quatre-pans" && (
        <mesh ref={roofRef} position={[0, 1.55, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[1.75, 0.85, 4]} />
          <meshStandardMaterial ref={roofMat} color={BLEU_PLAN} roughness={0.5} />
        </mesh>
      )}
      {toiture === "deux-pans" && (
        <mesh ref={roofRef} position={[0, 1.55, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[1.15, 1.15, 2.3, 3]} />
          <meshStandardMaterial ref={roofMat} color={BLEU_PLAN} roughness={0.5} />
        </mesh>
      )}
      {toiture === "plat" && (
        <mesh ref={roofRef} position={[0, 1.55, 0]} castShadow>
          <boxGeometry args={[2.3, 0.18, 1.7]} />
          <meshStandardMaterial ref={roofMat} color={BLEU_PLAN} roughness={0.5} />
        </mesh>
      )}

      {/* Menuiseries */}
      <group ref={windowsRef} position={[0, 0.5, 0]}>
        <mesh position={[0, -0.15, 0.81]}>
          <boxGeometry args={[0.34, 0.6, 0.04]} />
          <meshStandardMaterial color={EBENE} />
        </mesh>
        <mesh position={[0.65, 0.05, 0.81]}>
          <boxGeometry args={[0.4, 0.4, 0.04]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[-0.65, 0.05, 0.81]}>
          <boxGeometry args={[0.4, 0.4, 0.04]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.25} />
        </mesh>
      </group>

      {/* Terrasse et extérieurs */}
      <mesh ref={terraceRef} position={[0, -0.3, 1.15]}>
        <boxGeometry args={[2.0, 0.05, 0.7]} />
        <meshStandardMaterial color={SABLE} />
      </mesh>
    </group>
  );
}
