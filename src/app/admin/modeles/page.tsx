"use client";

import { useState } from "react";
import Link from "next/link";
import { MODELES } from "@/lib/demo-data";
import { formatFcfa } from "@/lib/utils";

export default function AdminModelesPage() {
  const [publies, setPublies] = useState<Record<string, boolean>>(
    Object.fromEntries(MODELES.map((m) => [m.slug, true]))
  );

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Modèles</p>
      <h1 className="mt-2 font-display text-3xl">Catalogue de modèles</h1>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MODELES.map((m) => (
          <div key={m.slug} className="rounded-2xl border border-ebene/10 p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg">{m.nom}</h2>
              <button
                onClick={() => setPublies((p) => ({ ...p, [m.slug]: !p[m.slug] }))}
                className={`rounded-full border px-3 py-1 font-mono-plan text-[10px] uppercase tracking-wider ${
                  publies[m.slug] ? "border-bleu-plan/40 bg-bleu-plan/10 text-bleu-plan" : "border-ebene/20 text-beton"
                }`}
              >
                {publies[m.slug] ? "Publié" : "Brouillon"}
              </button>
            </div>
            <p className="mt-1 text-sm text-beton">{m.pieces} pièces · {m.surfaceM2} m² · {m.niveaux} niveau(x)</p>
            <p className="mt-2 font-mono-plan text-xs">{formatFcfa(m.budgetMinFcfa)} — {formatFcfa(m.budgetMaxFcfa)}</p>
            <p className="mt-2 font-mono-plan text-[11px] text-beton">Fichier 3D : rattaché au modèle fil rouge (house-canvas)</p>
            <Link href={`/modeles/${m.slug}`} className="mt-3 inline-block font-mono-plan text-[11px] uppercase tracking-wider text-laterite underline">
              Aperçu public →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
