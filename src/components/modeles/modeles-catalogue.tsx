"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MODELES } from "@/lib/demo-data";
import { formatFcfa } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { CardImage } from "@/components/ui/card-image";
import { IMAGES } from "@/lib/images";

const IMAGE_PAR_MODELE: Record<string, string> = {
  latanier: IMAGES.maisonBlancBrun,
  acajou: IMAGES.maisonBlancheCiel,
  iroko: IMAGES.maisonPatio,
  samba: IMAGES.maisonDeuxEtages,
  fraké: IMAGES.maisonPiscineJardin,
  tiama: IMAGES.maisonBlancheModerne,
  doussié: IMAGES.maisonBlancheCiel2,
  bété: IMAGES.maisonPiscineTransats,
};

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
              className="group flex flex-col gap-4 overflow-hidden rounded-2xl p-2 card-elevated"
            >
              <div className="relative">
                <CardImage src={IMAGE_PAR_MODELE[m.slug] ?? IMAGES.maisonBlancheCiel} className="rounded-lg" />
                <div className="absolute left-2 top-2 flex gap-1">
                  {m.usage.map((u) => (
                    <Badge key={u} tone={u === "louer" ? "bleu" : "neutre"}>{u}</Badge>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between px-2">
                <h3 className="font-display text-xl group-hover:text-laterite">{m.nom}</h3>
              </div>
              <p className="px-2 text-sm text-beton">{m.description}</p>
              <div className="mt-auto flex flex-wrap gap-4 px-2 font-mono-plan text-xs text-bleu-plan">
                <span>{m.pieces} pièces</span>
                <span>{m.niveaux} niveau{m.niveaux > 1 ? "x" : ""}</span>
                <span>{m.surfaceM2} m²</span>
              </div>
              <p className="px-2 pb-2 font-mono-plan text-sm text-laterite">
                {formatFcfa(m.budgetMinFcfa)} — {formatFcfa(m.budgetMaxFcfa)}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
