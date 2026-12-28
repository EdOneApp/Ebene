"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { IMAGES, img } from "@/lib/images";

export function AvantApres({
  ville,
  avantImage = IMAGES.chantier2,
  apresImage = IMAGES.maisonDusk,
  avantLabel = "Terrain et chantier — photo d'illustration",
  apresLabel = "Maison livrée — photo d'illustration",
}: {
  ville: string;
  avantImage?: string;
  apresImage?: string;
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
      className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-2xl border border-ebene/10 shadow-[0_20px_48px_-20px_rgba(23,20,18,0.35)]"
      onPointerMove={(e) => dragging.current && updateFromClientX(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerLeave={() => (dragging.current = false)}
    >
      {/* Après : maison livrée, en fond */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img(apresImage, 1200)} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ebene/80 via-ebene/10 to-transparent" />
        <div className="absolute bottom-4 right-4 text-right">
          <span className="font-mono-plan text-[11px] uppercase tracking-widest text-sable">Après</span>
          <p className="font-display text-lg text-aubier">{apresLabel}</p>
        </div>
      </div>

      {/* Avant : chantier, révélé par le curseur */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img(avantImage, 1200)} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ebene/80 via-ebene/10 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <span className="font-mono-plan text-[11px] uppercase tracking-widest text-sable">Avant</span>
          <p className="font-display text-lg text-aubier">{avantLabel}</p>
        </div>
      </div>

      <p className="absolute left-4 top-4 rounded-full bg-ebene/60 px-3 py-1 font-mono-plan text-[10px] uppercase tracking-wider text-aubier backdrop-blur-sm">
        {ville}
      </p>

      {/* Poignée */}
      <div className="absolute inset-y-0 w-0.5 bg-aubier" style={{ left: `${position}%` }}>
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
            "absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize",
            "items-center justify-center rounded-full border border-ebene/10 bg-aubier text-ebene shadow-lg",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite"
          )}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M5 3 L1 8 L5 13 M11 3 L15 8 L11 13" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </div>
      </div>

      <p className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono-plan text-[10px] uppercase tracking-wider text-aubier/70">
        Glisser pour comparer
      </p>
    </div>
  );
}
