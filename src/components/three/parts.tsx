"use client";
import { forwardRef, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, type ThreeElements } from "@react-three/fiber";

export const PALETTE = {
  ebene: "#19120d",
  nuit: "#120d0a",
  gold: "#cc9e4f",
  goldDeep: "#a8762f",
  goldSoft: "#ecd49b",
  sable: "#d9bf8c",
  cream: "#f2e8d6",
  laterite: "#9c5a3a",
  grass: "#6f8f3a",
  glass: "#241a14",
} as const;

/** Seeded pseudo-random so the scene is identical on every visit. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/* ---------------------------------------------------------------- crane */

type CraneProps = ThreeElements["group"] & { height?: number; jib?: number; color?: string; speed?: number };

/** Grue de chantier en poutrelles ; la partie pivotante tourne lentement, le crochet oscille. */
export function Crane({ height = 12, jib = 9, color = PALETTE.gold, speed = 0.12, ...rest }: CraneProps) {
  const slew = useRef<THREE.Group>(null);
  const hook = useRef<THREE.Group>(null);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color, metalness: 0.35, roughness: 0.45 }), [color]);
  const dark = useMemo(() => new THREE.MeshStandardMaterial({ color: PALETTE.ebene, metalness: 0.2, roughness: 0.6 }), []);
  const w = 0.5;
  const seg = Math.round(height / 0.9);

  const beams = useMemo(() => {
    const list: { p: [number, number, number]; r: [number, number, number]; s: [number, number, number] }[] = [];
    for (const [x, z] of [
      [-w / 2, -w / 2],
      [w / 2, -w / 2],
      [-w / 2, w / 2],
      [w / 2, w / 2],
    ])
      list.push({ p: [x, height / 2, z], r: [0, 0, 0], s: [0.05, height, 0.05] });
    const h = height / seg;
    const diag = Math.hypot(w, h);
    const ang = Math.atan2(h, w);
    for (let i = 0; i < seg; i++) {
      const y = i * h + h / 2;
      const flip = i % 2 ? 1 : -1;
      list.push({ p: [0, y, -w / 2], r: [0, 0, ang * flip], s: [diag, 0.03, 0.03] });
      list.push({ p: [0, y, w / 2], r: [0, 0, -ang * flip], s: [diag, 0.03, 0.03] });
      list.push({ p: [-w / 2, y, 0], r: [ang * flip, 0, 0], s: [0.03, 0.03, diag] });
      list.push({ p: [w / 2, y, 0], r: [-ang * flip, 0, 0], s: [0.03, 0.03, diag] });
    }
    return list;
  }, [height, seg]);

  const jibBeams = useMemo(() => {
    const list: { p: [number, number, number]; r: [number, number, number]; s: [number, number, number] }[] = [];
    const L = jib + 3.2;
    const x0 = -3.2;
    list.push({ p: [x0 + L / 2, 0, -0.18], r: [0, 0, 0], s: [L, 0.05, 0.05] });
    list.push({ p: [x0 + L / 2, 0, 0.18], r: [0, 0, 0], s: [L, 0.05, 0.05] });
    list.push({ p: [x0 + L / 2, 0.42, 0], r: [0, 0, 0], s: [L, 0.05, 0.05] });
    const n = Math.round(L / 0.6);
    const dx = L / n;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * dx + dx / 2;
      const a = Math.atan2(0.42, dx) * (i % 2 ? 1 : -1);
      list.push({ p: [x, 0.21, -0.09], r: [0, 0, a], s: [Math.hypot(dx, 0.42), 0.025, 0.025] });
      list.push({ p: [x, 0.21, 0.09], r: [0, 0, a], s: [Math.hypot(dx, 0.42), 0.025, 0.025] });
    }
    return list;
  }, [jib]);

  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (slew.current) slew.current.rotation.y = Math.sin(t * speed) * 1.3 + 0.4;
    if (hook.current) {
      const k = 0.5 + 0.5 * Math.sin(t * 0.45);
      hook.current.position.x = 2.6 + k * (jib - 3.6);
      const drop = 1.6 + (1 - k) * (height * 0.55);
      const cable = hook.current.children[0] as THREE.Mesh;
      cable.scale.y = drop;
      cable.position.y = -drop / 2;
      (hook.current.children[1] as THREE.Object3D).position.y = -drop;
    }
  });

  return (
    <group {...rest}>
      <mesh material={dark} position={[0, 0.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.3, 1.6]} />
      </mesh>
      {beams.map((b, i) => (
        <mesh key={i} material={mat} position={b.p} rotation={b.r} castShadow>
          <boxGeometry args={b.s} />
        </mesh>
      ))}
      <group ref={slew} position={[0, height, 0]}>
        <mesh material={dark} position={[0.55, 0.25, 0]} castShadow>
          <boxGeometry args={[0.6, 0.5, 0.55]} />
        </mesh>
        <mesh material={mat} position={[0, 1.1, 0]} castShadow>
          <coneGeometry args={[0.32, 1.9, 4]} />
        </mesh>
        {jibBeams.map((b, i) => (
          <mesh key={i} material={mat} position={b.p} rotation={b.r} castShadow>
            <boxGeometry args={b.s} />
          </mesh>
        ))}
        <mesh material={dark} position={[-2.7, -0.25, 0]} castShadow>
          <boxGeometry args={[0.9, 0.7, 0.7]} />
        </mesh>
        <Tie from={[0, 2, 0]} to={[jib * 0.75, 0.42, 0]} mat={dark} />
        <Tie from={[0, 2, 0]} to={[-3, 0.42, 0]} mat={dark} />
        <group ref={hook} position={[4, 0, 0]}>
          <mesh material={dark}>
            <cylinderGeometry args={[0.012, 0.012, 1, 4]} />
          </mesh>
          <group>
            <mesh material={dark} position={[0, -0.12, 0]}>
              <boxGeometry args={[0.22, 0.24, 0.14]} />
            </mesh>
            <mesh position={[0, -0.6, 0]} castShadow>
              <boxGeometry args={[1.5, 0.22, 0.22]} />
              <meshStandardMaterial color={PALETTE.cream} roughness={0.8} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

function Tie({ from, to, mat }: { from: [number, number, number]; to: [number, number, number]; mat: THREE.Material }) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const len = a.distanceTo(b);
  const rot = Math.atan2(b.y - a.y, b.x - a.x);
  return (
    <mesh material={mat} position={mid} rotation={[0, 0, rot]}>
      <boxGeometry args={[len, 0.02, 0.02]} />
    </mesh>
  );
}

/* ---------------------------------------------------------------- house */

export type HouseSpec = { w: number; d: number; floors: number; pool: boolean; shift: number; accent: boolean; rot: number };

export function houseSpec(r: () => number): HouseSpec {
  return {
    w: 3 + r() * 1.2,
    d: 2.6 + r() * 0.9,
    floors: r() > 0.3 ? 2 : 1,
    pool: r() > 0.55,
    shift: (r() - 0.5) * 0.8,
    accent: r() > 0.5,
    rot: r() > 0.5 ? 0 : Math.PI,
  };
}

const wallMat = new THREE.MeshStandardMaterial({ color: PALETTE.cream, roughness: 0.85 });
const slabMat = new THREE.MeshStandardMaterial({ color: PALETTE.ebene, roughness: 0.7 });
const laterMat = new THREE.MeshStandardMaterial({ color: PALETTE.laterite, roughness: 0.8 });
const poolMat = new THREE.MeshStandardMaterial({ color: "#3fa7bf", roughness: 0.1, metalness: 0.2, emissive: "#0d3a46", emissiveIntensity: 0.4 });
const deckMat = new THREE.MeshStandardMaterial({ color: "#d9c7ad", roughness: 0.9 });
export const windowMat = new THREE.MeshStandardMaterial({ color: PALETTE.glass, emissive: PALETTE.gold, emissiveIntensity: 0.15, roughness: 0.15, metalness: 0.4 });
const blueprintMat = new THREE.LineBasicMaterial({ color: PALETTE.gold, transparent: true, opacity: 0.9 });

/**
 * Une villa ivoirienne : murs clairs, bandeaux ébène, vitrages dorés, piscine en option.
 * `plan` (via le nom "plan") montre le tracé doré ; `body` monte progressivement.
 */
export const House = forwardRef<THREE.Group, { spec: HouseSpec } & ThreeElements["group"]>(function House({ spec, ...rest }, ref) {
  const fh = 1.05;
  const H = spec.floors * fh;
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(spec.w, H, spec.d)), [spec.w, spec.d, H]);
  return (
    <group ref={ref} {...rest}>
      <group rotation={[0, spec.rot, 0]}>
        <lineSegments name="plan" geometry={edges} material={blueprintMat} position={[0, H / 2, 0]} />
        <group name="body">
          <mesh material={wallMat} position={[0, fh / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[spec.w, fh, spec.d]} />
          </mesh>
          <mesh material={slabMat} position={[0, fh + 0.05, 0]} castShadow>
            <boxGeometry args={[spec.w + 0.3, 0.1, spec.d + 0.3]} />
          </mesh>
          <mesh material={windowMat} position={[spec.w * 0.12, fh * 0.45, spec.d / 2 + 0.01]}>
            <planeGeometry args={[spec.w * 0.55, fh * 0.65]} />
          </mesh>
          <mesh material={windowMat} position={[-spec.w / 2 - 0.01, fh * 0.5, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[spec.d * 0.4, fh * 0.45]} />
          </mesh>
          {spec.floors > 1 && (
            <group position={[spec.shift, fh + 0.1, -0.15]}>
              <mesh material={spec.accent ? laterMat : wallMat} position={[0, fh / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[spec.w * 0.7, fh, spec.d * 0.75]} />
              </mesh>
              <mesh material={windowMat} position={[0, fh * 0.5, (spec.d * 0.75) / 2 + 0.01]}>
                <planeGeometry args={[spec.w * 0.45, fh * 0.55]} />
              </mesh>
              <mesh material={slabMat} position={[0, fh + 0.05, 0.1]} castShadow>
                <boxGeometry args={[spec.w * 0.7 + 0.5, 0.1, spec.d * 0.75 + 0.5]} />
              </mesh>
            </group>
          )}
          {spec.pool && (
            <group position={[-spec.w * 0.15, 0, spec.d / 2 + 0.95]}>
              <mesh material={deckMat} position={[0, 0.03, 0]} receiveShadow>
                <boxGeometry args={[spec.w * 0.75, 0.06, 1.3]} />
              </mesh>
              <mesh material={poolMat} position={[0, 0.065, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[spec.w * 0.6, 0.9]} />
              </mesh>
            </group>
          )}
        </group>
      </group>
    </group>
  );
});

/* ---------------------------------------------------------------- palm */

const trunkMat = new THREE.MeshStandardMaterial({ color: "#7a5b45", roughness: 0.9 });
const frondMat = new THREE.MeshStandardMaterial({ color: "#5f8a34", roughness: 0.8, side: THREE.DoubleSide });

export function Palm({ height = 2.6, lean = 0.15, ...rest }: ThreeElements["group"] & { height?: number; lean?: number }) {
  const fronds = useMemo(() => {
    const g = new THREE.PlaneGeometry(1.5, 0.32, 6, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) + 0.75;
      p.setX(i, x);
      p.setY(i, p.getY(i) * (1 - x / 1.6));
      p.setZ(i, -0.35 * x * x);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <group {...rest}>
      <group rotation={[0, 0, lean]}>
        <mesh material={trunkMat} position={[0, height / 2, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.1, height, 6]} />
        </mesh>
        <group position={[0, height, 0]}>
          {Array.from({ length: 8 }).map((_, i) => (
            <mesh key={i} geometry={fronds} material={frondMat} rotation={[0.25, (i / 8) * Math.PI * 2, 0.1]} castShadow />
          ))}
        </group>
      </group>
    </group>
  );
}
