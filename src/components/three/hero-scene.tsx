"use client";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sky, Sparkles } from "@react-three/drei";
import { Crane, House, Palm, PALETTE, clamp01, ease, houseSpec, rng, windowMat, type HouseSpec } from "./parts";

const COLS = 6;
const ROWS = 4;
const LOT = 5.4;
const GAP = 0.7;
const ROAD = 2.6;

type Lot = { x: number; z: number; spec: HouseSpec; start: number; built: boolean; crane: boolean };

function makeLots(): Lot[] {
  const r = rng(11);
  const lots: Lot[] = [];
  const order: number[] = [];
  for (let i = 0; i < COLS * ROWS; i++) order.push(i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const prebuilt = new Set([0, 5, 19, 22]);
  const craneLot = 8;
  for (let row = 0; row < ROWS; row++)
    for (let col = 0; col < COLS; col++) {
      const i = row * COLS + col;
      const x = (col - (COLS - 1) / 2) * (LOT + GAP);
      const z = (row - (ROWS - 1) / 2) * (LOT + GAP) + (row >= 2 ? ROAD / 2 : -ROAD / 2);
      const rank = order.indexOf(i);
      lots.push({ x, z, spec: houseSpec(r), start: 0.42 + (rank / (COLS * ROWS)) * 0.36, built: prebuilt.has(i), crane: i === craneLot });
    }
  return lots;
}

function Ground() {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(160, 160, 120, 120);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    const colors: number[] = [];
    const lat = new THREE.Color(PALETTE.laterite);
    const grass = new THREE.Color(PALETTE.grass);
    const dark = new THREE.Color("#3f5a26");
    const soil = new THREE.Color("#c48a62");
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const z = p.getZ(i);
      const d = Math.max(Math.abs(x) / 21, Math.abs(z) / 15);
      const n = Math.sin(x * 0.21) * Math.cos(z * 0.17) + Math.sin((x + z) * 0.07) * 0.8;
      const hill = clamp01(d - 1) * (2 + n * 1.6);
      p.setY(i, d < 1 ? -0.02 : hill * 1.2 - 0.02);
      const k = clamp01(d - 0.98) * 3;
      if (d < 1) c.copy(lat).lerp(soil, 0.5 + 0.5 * Math.sin(x * 0.9 + z * 0.4) * Math.cos(z * 0.7));
      else c.copy(lat).lerp(n > 0 ? grass : dark, clamp01(k + n * 0.15));
      colors.push(c.r, c.g, c.b);
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geo} receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.95} />
    </mesh>
  );
}

function Roads() {
  const asphalt = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2e2521", roughness: 0.9 }), []);
  const W = COLS * (LOT + GAP) + 6;
  return (
    <group position={[0, 0.01, 0]}>
      <mesh material={asphalt} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[W + 60, ROAD]} />
      </mesh>
      {Array.from({ length: 28 }).map((_, i) => (
        <mesh key={i} position={[-W / 2 - 30 + i * 3.4, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.4, 0.1]} />
          <meshBasicMaterial color={PALETTE.cream} />
        </mesh>
      ))}
      <mesh material={asphalt} receiveShadow rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0, 0]}>
        <planeGeometry args={[ROWS * (LOT + GAP) + ROAD + 40, 1.6]} />
      </mesh>
    </group>
  );
}

/** Lignes de bornage dorées : elles se tracent avec l'avancement. */
function Boundaries({ lots, progress }: { lots: Lot[]; progress: MutableRefObject<number> }) {
  const mat = useMemo(() => new THREE.LineBasicMaterial({ color: PALETTE.gold, transparent: true, opacity: 0.2 }), []);
  const geo = useMemo(() => {
    const pts: number[] = [];
    const h = LOT / 2;
    for (const l of lots) {
      const c = [
        [l.x - h, l.z - h],
        [l.x + h, l.z - h],
        [l.x + h, l.z + h],
        [l.x - h, l.z + h],
      ];
      for (let i = 0; i < 4; i++) {
        const a = c[i];
        const b = c[(i + 1) % 4];
        pts.push(a[0], 0.04, a[1], b[0], 0.04, b[1]);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, [lots]);
  const posts = useRef<THREE.InstancedMesh>(null);
  const corners = useMemo(() => {
    const out: [number, number][] = [];
    const h = LOT / 2;
    for (const l of lots) out.push([l.x - h, l.z - h], [l.x + h, l.z - h], [l.x + h, l.z + h], [l.x - h, l.z + h]);
    return out;
  }, [lots]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  // Mutation directe du matériau/géométrie à chaque frame : le repère idiomatique de
  // react-three-fiber pour une animation 60 fps, sans passer par un re-rendu React.
  // eslint-disable-next-line react-hooks/immutability
  useFrame(() => {
    const p = progress.current;
    const k = ease(clamp01(p / 0.18));
    // eslint-disable-next-line react-hooks/immutability
    mat.opacity = 0.25 + k * 0.75 - clamp01((p - 0.8) / 0.2) * 0.4;
    geo.setDrawRange(0, Math.floor(geo.attributes.position.count * (0.35 + 0.65 * k)));
    if (posts.current) {
      corners.forEach(([x, z], i) => {
        const s = ease(clamp01(k * 1.6 - (i / corners.length) * 0.6));
        dummy.position.set(x, 0.18 * s, z);
        dummy.scale.set(1, Math.max(0.001, s), 1);
        dummy.updateMatrix();
        posts.current!.setMatrixAt(i, dummy.matrix);
      });
      posts.current.instanceMatrix.needsUpdate = true;
    }
  });
  return (
    <group>
      <lineSegments geometry={geo} material={mat} />
      <instancedMesh ref={posts} args={[undefined, undefined, corners.length]} castShadow>
        <cylinderGeometry args={[0.07, 0.09, 0.36, 6]} />
        <meshStandardMaterial color={PALETTE.cream} emissive={PALETTE.gold} emissiveIntensity={0.25} />
      </instancedMesh>
    </group>
  );
}

const wallMat = new THREE.MeshStandardMaterial({ color: "#e9dfd0", roughness: 0.9 });
const gateMat = new THREE.MeshStandardMaterial({ color: PALETTE.ebene, roughness: 0.6, metalness: 0.3 });
const lawnMat = new THREE.MeshStandardMaterial({ color: "#6f8f3a", roughness: 1 });

function LotWall() {
  const h = LOT / 2 - 0.2;
  const H = 0.42;
  const t = 0.08;
  const seg: [number, number, number, number][] = [
    [0, -h, LOT - 0.4, t],
    [-h, 0, t, LOT - 0.4],
    [h, 0, t, LOT - 0.4],
    [-h / 2 - 0.55, h, h - 1.1, t],
    [h / 2 + 0.55, h, h - 1.1, t],
  ];
  return (
    <group>
      <mesh material={lawnMat} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <planeGeometry args={[LOT - 0.5, LOT - 0.5]} />
      </mesh>
      {seg.map(([x, z, w, d], i) => (
        <mesh key={i} material={wallMat} position={[x, H / 2, z]} castShadow receiveShadow>
          <boxGeometry args={[w, H, d]} />
        </mesh>
      ))}
      <mesh material={gateMat} position={[0, H / 2 + 0.03, h]}>
        <boxGeometry args={[2.1, H + 0.06, 0.05]} />
      </mesh>
    </group>
  );
}

function Houses({ lots, progress }: { lots: Lot[]; progress: MutableRefObject<number> }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const walls = useRef<(THREE.Group | null)[]>([]);
  useFrame(() => {
    const p = progress.current;
    lots.forEach((l, i) => {
      const g = refs.current[i];
      if (!g) return;
      const inner = g.children[0];
      const plan = inner.getObjectByName("plan") as THREE.LineSegments;
      const body = inner.getObjectByName("body") as THREE.Group;
      const showPlan = l.built ? 0 : clamp01((p - 0.2) / 0.12) * (1 - clamp01((p - l.start) / 0.1));
      plan.visible = showPlan > 0.02;
      plan.scale.setScalar(0.92 + showPlan * 0.08);
      const b = l.built ? 1 : ease(clamp01((p - l.start) / 0.12));
      body.visible = b > 0.001;
      body.scale.set(1, Math.max(0.001, b), 1);
      const w = walls.current[i];
      if (w) {
        const k = l.built ? 1 : ease(clamp01((p - l.start - 0.06) / 0.1));
        w.visible = k > 0.001;
        w.scale.set(1, Math.max(0.001, k), 1);
      }
    });
    windowMat.emissiveIntensity = 0.15 + clamp01((p - 0.7) / 0.25) * 1.8;
  });
  return (
    <group>
      {lots.map((l, i) =>
        l.crane ? null : (
          <group key={i}>
            <group position={[l.x, 0, l.z]} ref={(el) => void (walls.current[i] = el)}>
              <LotWall />
            </group>
            <House
              ref={(el) => {
                refs.current[i] = el;
              }}
              spec={l.spec}
              position={[l.x + (l.spec.pool ? 0.2 : 0), 0, l.z - (l.spec.pool ? 0.6 : 0)]}
            />
          </group>
        ),
      )}
    </group>
  );
}

/** Ossature béton sur le lot de la grue, étage par étage. */
function Frame({ x, z, progress }: { x: number; z: number; progress: MutableRefObject<number> }) {
  const floors = useRef<(THREE.Group | null)[]>([]);
  const concrete = useMemo(() => new THREE.MeshStandardMaterial({ color: "#c9c0b4", roughness: 0.9 }), []);
  const N = 4;
  useFrame(() => {
    const p = progress.current;
    floors.current.forEach((f, i) => {
      if (!f) return;
      const k = i === 0 ? 1 : ease(clamp01((p - (0.36 + i * 0.12)) / 0.12));
      f.visible = k > 0.001;
      f.scale.set(1, Math.max(0.001, k), 1);
    });
  });
  return (
    <group position={[x, 0, z]}>
      {Array.from({ length: N }).map((_, i) => (
        <group key={i} position={[0, i * 1.1, 0]} ref={(el) => void (floors.current[i] = el)}>
          {[
            [-1.6, -1.3],
            [1.6, -1.3],
            [-1.6, 1.3],
            [1.6, 1.3],
            [0, -1.3],
            [0, 1.3],
          ].map(([cx, cz], j) => (
            <mesh key={j} material={concrete} position={[cx, 0.5, cz]} castShadow>
              <boxGeometry args={[0.2, 1, 0.2]} />
            </mesh>
          ))}
          <mesh material={concrete} position={[0, 1.05, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.7, 0.12, 3]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Vegetation() {
  const palms = useMemo(() => {
    const r = rng(42);
    const out: { p: [number, number, number]; h: number; l: number; ry: number }[] = [];
    for (let i = 0; i < 70; i++) {
      const a = r() * Math.PI * 2;
      const rad = 22 + r() * 28;
      out.push({ p: [Math.cos(a) * rad * 1.1, 0, Math.sin(a) * rad * 0.8], h: 2.2 + r() * 1.6, l: (r() - 0.5) * 0.4, ry: r() * 6 });
    }
    for (let i = 0; i < 10; i++) out.push({ p: [-17 + i * 3.8, 0, i % 2 ? 1.7 : -1.7], h: 2.4, l: 0.05, ry: i });
    return out;
  }, []);
  return (
    <group>
      {palms.map((p, i) => (
        <Palm key={i} position={p.p} height={p.h} lean={p.l} rotation={[0, p.ry, 0]} />
      ))}
    </group>
  );
}

const KEYS = [
  { t: 0, pos: [-21, 17, 33], look: [3, 0, 1] },
  { t: 0.22, pos: [0.5, 44, 4], look: [0, 0, 0] },
  { t: 0.55, pos: [26, 17, 24], look: [0, 1, 0] },
  { t: 1, pos: [19, 7.5, 21], look: [2, 1, 1] },
] as const;

function Rig({ progress }: { progress: MutableRefObject<number> }) {
  const { camera, pointer, scene } = useThree();
  const pos = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const cur = useRef(new THREE.Vector3(-21, 17, 33));
  const curLook = useRef(new THREE.Vector3());
  const smooth = useRef(0);
  const sun = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const fog = useMemo(() => new THREE.Color(), []);
  const dayFog = useMemo(() => new THREE.Color("#ead6bb"), []);
  const duskFog = useMemo(() => new THREE.Color("#c98d66"), []);

  // eslint-disable-next-line react-hooks/immutability -- mutation de vecteurs Three.js par frame, motif idiomatique r3f
  useFrame((s, dt) => {
    smooth.current += (progress.current - smooth.current) * Math.min(1, dt * 4);
    const p = smooth.current;
    let i = 0;
    while (i < KEYS.length - 2 && p > KEYS[i + 1].t) i++;
    const a = KEYS[i];
    const b = KEYS[i + 1];
    const k = ease(clamp01((p - a.t) / (b.t - a.t)));
    pos.set(...(a.pos as unknown as [number, number, number])).lerp(new THREE.Vector3(...(b.pos as unknown as [number, number, number])), k);
    look.set(...(a.look as unknown as [number, number, number])).lerp(new THREE.Vector3(...(b.look as unknown as [number, number, number])), k);
    const t = s.clock.elapsedTime;
    // eslint-disable-next-line react-hooks/immutability
    pos.x += Math.sin(t * 0.15) * 1.2 + pointer.x * 1.5;
    pos.y += pointer.y * 0.8;
    cur.current.lerp(pos, Math.min(1, dt * 3));
    curLook.current.lerp(look, Math.min(1, dt * 3));
    camera.position.copy(cur.current);
    camera.lookAt(curLook.current);

    const dusk = clamp01((p - 0.55) / 0.45);
    if (sun.current) {
      sun.current.position.set(30 - dusk * 10, 34 - dusk * 26, 18 - dusk * 4);
      sun.current.intensity = 2.6 - dusk * 0.7;
      sun.current.color.set("#ffe2bd").lerp(new THREE.Color("#ff9b56"), dusk);
    }
    if (hemi.current) hemi.current.intensity = 0.9 - dusk * 0.2;
    fog.copy(dayFog).lerp(duskFog, dusk);
    if (scene.fog) (scene.fog as THREE.Fog).color.copy(fog);
  });

  return (
    <>
      <hemisphereLight ref={hemi} args={["#fff3e2", "#3a241c", 0.9]} />
      <directionalLight
        ref={sun}
        position={[30, 34, 18]}
        intensity={2.6}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-bias={-0.0004}
      />
    </>
  );
}

function SkyRig() {
  const sky = useRef<THREE.Mesh<THREE.BoxGeometry, THREE.ShaderMaterial>>(null);
  return <Sky ref={sky} distance={4000} sunPosition={[100, 22, -100]} turbidity={7} rayleigh={1.4} mieCoefficient={0.006} mieDirectionalG={0.86} />;
}

export default function HeroScene({ progress, lite = false }: { progress: MutableRefObject<number>; lite?: boolean }) {
  const lots = useMemo(() => makeLots(), []);
  const craneLot = lots.find((l) => l.crane)!;
  return (
    <Canvas shadows={!lite} dpr={lite ? [1, 1.5] : [1, 2]} camera={{ position: [-21, 17, 33], fov: 38, near: 0.5, far: 5000 }} gl={{ antialias: true }}>
      <fog attach="fog" args={["#ead6bb", 55, 170]} />
      <SkyRig />
      <Rig progress={progress} />
      <Ground />
      <Roads />
      <Boundaries lots={lots} progress={progress} />
      <Houses lots={lots} progress={progress} />
      <Frame x={craneLot.x} z={craneLot.z} progress={progress} />
      <Crane position={[craneLot.x + 2.8, 0, craneLot.z - 2.2]} height={11} jib={10} />
      <Vegetation />
      <Sparkles count={lite ? 40 : 90} scale={[50, 10, 40]} position={[0, 5, 0]} size={3} speed={0.3} color={PALETTE.gold} opacity={0.6} />
    </Canvas>
  );
}
