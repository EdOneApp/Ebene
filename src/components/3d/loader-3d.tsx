"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { CanvasErrorBoundary } from "./canvas-error-boundary";

const LoaderScene = dynamic(() => import("@/components/three/loader-scene"), { ssr: false });

const DUREE_MS = 3400;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function Loader3D({ onFinish }: { onFinish: () => void }) {
  const progress = useRef(0);
  const [pct, setPct] = useState(0);
  const [sortie, setSortie] = useState(false);
  const start = useRef<number | null>(null);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    function tick(ts: number) {
      if (start.current === null) start.current = ts;
      const t = Math.min(1, (ts - start.current) / DUREE_MS);
      progress.current = easeOutCubic(t);
      setPct(Math.round(progress.current * 100));
      if (t < 1) {
        raf.current = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setSortie(true), 250);
        setTimeout(onFinish, 800);
      }
    }
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Chargement du chantier"
      className={`eb-noise fixed inset-0 z-[100] flex flex-col items-center justify-center bg-nuit text-aubier transition-opacity duration-700 ${
        sortie ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <CanvasErrorBoundary className="h-[52vh] w-[80vw] max-w-[640px]">
        <LoaderScene progress={progress} />
      </CanvasErrorBoundary>

      <div className="mt-2 flex w-full max-w-sm flex-col items-center gap-3 px-6 font-mono-plan text-xs tracking-wide text-sable">
        <div className="flex w-full items-center justify-between">
          <span>ÉBÈNE — DÉMONSTRATION</span>
          <span>{String(pct).padStart(3, "0")} %</span>
        </div>
        <div className="h-px w-full bg-beton/40">
          <div className="eb-gold-fill h-px transition-[width] duration-100" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex w-full items-center justify-between text-beton">
          <span>étage {Math.min(7, Math.ceil((pct / 100) * 7))} / 7</span>
          <span>le chantier se monte</span>
        </div>
      </div>

      <span className="sr-only">Chargement, {pct} pour cent.</span>
    </div>
  );
}
