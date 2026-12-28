"use client";

import { useEffect, useRef, useState } from "react";
import { HouseCanvas } from "./house-canvas";

const DUREE_MS = 2600;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function Loader3D({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);
  const [sortie, setSortie] = useState(false);
  const start = useRef<number | null>(null);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    function tick(ts: number) {
      if (start.current === null) start.current = ts;
      const t = Math.min(1, (ts - start.current) / DUREE_MS);
      setProgress(easeOutCubic(t));
      if (t < 1) {
        raf.current = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setSortie(true), 220);
        setTimeout(onFinish, 700);
      }
    }
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const surface = Math.round(45 + progress * (72 - 45));
  const pct = Math.round(progress * 100);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Chargement de la maquette 3D"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ebene text-aubier transition-opacity duration-700 ${
        sortie ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <HouseCanvas
        className="h-[46vh] w-[70vw] max-w-[560px]"
        progress={progress}
        autoRotate
        cameraPosition={[3.6, 2.2, 4]}
      />

      <div className="mt-6 flex w-full max-w-sm flex-col items-center gap-3 px-6 font-mono-plan text-xs tracking-wide text-sable">
        <div className="flex w-full items-center justify-between">
          <span>ÉBÈNE — DÉMONSTRATION</span>
          <span>{String(pct).padStart(3, "0")} %</span>
        </div>
        <div className="h-px w-full bg-beton/40">
          <div
            className="h-px bg-laterite transition-[width] duration-100"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex w-full items-center justify-between text-beton">
          <span>aire posée · {surface.toFixed(1)} m²</span>
          <span>le plan se dessine</span>
        </div>
      </div>

      <span className="sr-only">Chargement de la maquette 3D, {pct} pour cent.</span>
    </div>
  );
}
