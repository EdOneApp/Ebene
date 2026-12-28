"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function AvantApres({
  ville,
  avantLabel = "Terrain nu — démonstration",
  apresLabel = "Maison livrée — démonstration",
}: {
  ville: string;
  avantLabel?: string;
  apresLabel?: string;
}) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  function updateFromClientX(clientX: number) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 5));
    if (e.key === "Home") setPosition(0);
    if (e.key === "End") setPosition(100);
  }

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-2xl border border-ebene/10"
      onPointerMove={(e) => dragging.current && updateFromClientX(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerLeave={() => (dragging.current = false)}
    >
      {/* Après : maison livrée, en fond, chaud */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-sable via-aubier to-sable/60">
        <span className="font-mono-plan text-[11px] uppercase tracking-widest text-ebene/50">Après</span>
        <span className="font-display text-2xl text-ebene">{apresLabel}</span>
        <span className="font-mono-plan text-xs text-ebene/60">{ville}</span>
      </div>

      {/* Avant : terrain nu, révélé par le curseur, sombre */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-ebene via-ebene to-beton/40"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <span className="font-mono-plan text-[11px] uppercase tracking-widest text-sable/70">Avant</span>
        <span className="font-display text-2xl text-aubier">{avantLabel}</span>
        <span className="font-mono-plan text-xs text-aubier/60">{ville}</span>
      </div>

      {/* Poignée */}
      <div className="absolute inset-y-0 w-px bg-aubier" style={{ left: `${position}%` }}>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Comparer avant et après"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          onKeyDown={onKeyDown}
          onPointerDown={(e) => {
            dragging.current = true;
            (e.target as HTMLElement).setPointerCapture(e.pointerId);
          }}
          className={cn(
            "absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize",
            "items-center justify-center rounded-full border border-ebene/20 bg-aubier text-ebene shadow-md",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite"
          )}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M5 3 L1 8 L5 13 M11 3 L15 8 L11 13" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </div>
      </div>

      <p className="absolute bottom-3 right-3 font-mono-plan text-[10px] uppercase tracking-wider text-ebene/40">
        Glisser pour comparer
      </p>
    </div>
  );
}
