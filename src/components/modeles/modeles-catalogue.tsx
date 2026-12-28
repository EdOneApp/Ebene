"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MODELES } from "@/lib/demo-data";
import { formatFcfa } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function ModelesCatalogue() {
  const [usage, setUsage] = useState<"tous" | "habiter" | "louer">("tous");
  const [piecesMax, setPiecesMax] = useState(6);
  const [budgetMax, setBudgetMax] = useState(50_000_000);

  const filtres = useMemo(
    () =>
      MODELES.filter(
        (m) =>
          (usage === "tous" || m.usage.includes(usage)) &&
          m.pieces <= piecesMax &&
          m.budgetMinFcfa <= budgetMax
      ),
    [usage, piecesMax, budgetMax]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-6 border-b border-ebene/10 pb-8">
        <label className="flex flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
          Usage
          <select
            value={usage}
            onChange={(e) => setUsage(e.target.value as typeof usage)}
            className="rounded-full border border-ebene/20 bg-transparent px-4 py-2 text-ebene"
          >
            <option value="tous">Tous</option>
            <option value="habiter">Habiter</option>
            <option value="louer">Louer</option>
          </select>
        </label>
        <label className="flex flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
          Pièces maximum : {piecesMax}
          <input type="range" min={2} max={6} value={piecesMax} onChange={(e) => setPiecesMax(Number(e.target.value))} className="accent-laterite" />
        </label>
        <label className="flex flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
          Budget max : {formatFcfa(budgetMax)}
          <input
            type="range"
            min={4_000_000}
            max={50_000_000}
            step={1_000_000}
            value={budgetMax}
            onChange={(e) => setBudgetMax(Number(e.target.value))}
            className="accent-laterite"
          />
        </label>
      </div>

      {filtres.length === 0 ? (
        <p className="mt-10 text-beton">Aucun modèle ne correspond à ces filtres. Essayez d&apos;élargir le budget ou le nombre de pièces.</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtres.map((m) => (
            <Link
              key={m.slug}
              href={`/modeles/${m.slug}`}
              className="group flex flex-col gap-4 rounded-2xl border border-ebene/10 p-6 transition-colors hover:border-laterite/50"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl group-hover:text-laterite">{m.nom}</h3>
                <div className="flex gap-1">
                  {m.usage.map((u) => (
                    <Badge key={u} tone={u === "louer" ? "bleu" : "neutre"}>{u}</Badge>
                  ))}
                </div>
              </div>
              <p className="text-sm text-beton">{m.description}</p>
              <div className="mt-auto flex flex-wrap gap-4 font-mono-plan text-xs text-bleu-plan">
                <span>{m.pieces} pièces</span>
                <span>{m.niveaux} niveau{m.niveaux > 1 ? "x" : ""}</span>
                <span>{m.surfaceM2} m²</span>
              </div>
              <p className="font-mono-plan text-sm text-laterite">
                {formatFcfa(m.budgetMinFcfa)} — {formatFcfa(m.budgetMaxFcfa)}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
