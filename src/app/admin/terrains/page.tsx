"use client";

import { useState } from "react";
import { TERRAINS } from "@/lib/demo-data";
import { formatFcfa } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export default function AdminTerrainsPage() {
  const [publies, setPublies] = useState<Record<string, boolean>>(
    Object.fromEntries(TERRAINS.map((t) => [t.slug, true]))
  );

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Terrains</p>
      <h1 className="mt-2 font-display text-3xl">Fiches terrain</h1>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-ebene/10 text-left font-mono-plan text-[11px] uppercase tracking-wider text-beton">
              <th className="py-3 pr-4">Ville / Quartier</th>
              <th className="py-3 pr-4">Surface</th>
              <th className="py-3 pr-4">Prix</th>
              <th className="py-3 pr-4">Documents</th>
              <th className="py-3 pr-4">Publication</th>
            </tr>
          </thead>
          <tbody>
            {TERRAINS.map((t) => (
              <tr key={t.slug} className="border-b border-ebene/5">
                <td className="py-3 pr-4">{t.ville} — {t.quartier}</td>
                <td className="py-3 pr-4">{t.surfaceM2} m²</td>
                <td className="py-3 pr-4 font-mono-plan">{formatFcfa(t.prixFcfa)}</td>
                <td className="py-3 pr-4">
                  <div className="flex flex-wrap gap-1">
                    {t.documents.map((d) => (
                      <Badge key={d.nom} tone={d.statut === "manquant" ? "laterite" : d.statut === "en-verification" ? "bleu" : "neutre"}>
                        {d.nom}
                      </Badge>
                    ))}
                  </div>
                </td>
                <td className="py-3 pr-4">
                  <button
                    onClick={() => setPublies((p) => ({ ...p, [t.slug]: !p[t.slug] }))}
                    className={`rounded-full border px-3 py-1.5 font-mono-plan text-[11px] uppercase tracking-wider ${
                      publies[t.slug] ? "border-bleu-plan/40 bg-bleu-plan/10 text-bleu-plan" : "border-ebene/20 text-beton"
                    }`}
                  >
                    {publies[t.slug] ? "Publié" : "Brouillon"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
