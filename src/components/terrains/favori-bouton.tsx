"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function FavoriBouton({ slug }: { slug: string }) {
  const [favori, setFavori] = useState(false);

  return (
    <button
      onClick={() => setFavori((v) => !v)}
      aria-pressed={favori}
      aria-label={favori ? `Retirer ${slug} des favoris` : `Ajouter ${slug} aux favoris`}
      className={cn(
        "flex items-center gap-2 rounded-full border px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider transition-colors",
        favori ? "border-laterite/50 bg-laterite/10 text-laterite" : "border-ebene/20 text-ebene hover:border-laterite/50"
      )}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill={favori ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 21s-7.5-4.6-10-9.3C.5 8 2 4 6 4c2.1 0 3.6 1.2 4.5 2.4C11.4 5.2 12.9 4 15 4c4 0 5.5 4 4 7.7C19.5 16.4 12 21 12 21Z" />
      </svg>
      {favori ? "Dans vos favoris" : "Ajouter aux favoris"}
    </button>
  );
}
