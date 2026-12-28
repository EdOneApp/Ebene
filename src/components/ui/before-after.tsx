"use client";
import { useState } from "react";

/** Glisser pour comparer, accessible au clavier via le curseur natif. */
export function BeforeAfter({ before, after, label, className = "" }: { before: string; after: string; label: string; className?: string }) {
  const [v, setV] = useState(50);
  return (
    <div className={`relative aspect-[4/3] select-none overflow-hidden rounded-[28px] bg-nuit ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt={`${label}, après`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt={`${label}, avant`} className="absolute inset-0 h-full w-full object-cover saturate-[.7]" loading="lazy" />
      </div>
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${v}%` }}>
        <div className="absolute inset-y-0 -translate-x-1/2 border-l-2 border-laterite" />
        <div className="absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-laterite text-ebene shadow-xl">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M8 7 3 12l5 5M16 7l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-nuit/70 px-3 py-1 font-mono-plan text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur">Avant</span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-laterite px-3 py-1 font-mono-plan text-[10px] font-bold uppercase tracking-[0.2em] text-ebene">Après</span>
      <input
        type="range"
        min={0}
        max={100}
        value={v}
        onChange={(e) => setV(+e.target.value)}
        aria-label={`Comparer avant et après : ${label}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
