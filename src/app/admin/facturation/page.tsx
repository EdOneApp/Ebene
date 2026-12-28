"use client";

import { useMemo, useState } from "react";
import { PROJETS } from "@/lib/demo-data";
import { formatDate, formatFcfa } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type Facture = { id: string; projet: string; montant: number; echeanceISO: string; statut: "à payer" | "payée" };

function facturesDepuisProjets(): Facture[] {
  return PROJETS.flatMap((p) => {
    const tranche = Math.round(p.budgetTotalFcfa / 3);
    return [0, 1, 2].map((n) => ({
      id: `F-${p.id}-${n + 1}`,
      projet: p.nom,
      montant: tranche,
      echeanceISO: new Date(new Date(p.dateDebutISO).getTime() + n * 60 * 24 * 60 * 60 * 1000).toISOString(),
      statut: (n < Math.floor((p.avancementPct / 100) * 3) ? "payée" : "à payer") as Facture["statut"],
    }));
  });
}

export default function AdminFacturationPage() {
  const [factures] = useState<Facture[]>(facturesDepuisProjets());
  const [relances, setRelances] = useState<Record<string, boolean>>({});

  const totalDu = useMemo(() => factures.filter((f) => f.statut === "à payer").reduce((a, f) => a + f.montant, 0), [factures]);

  function exporter() {
    const lignes = ["id,projet,montant,echeance,statut", ...factures.map((f) => `${f.id},${f.projet},${f.montant},${f.echeanceISO.slice(0, 10)},${f.statut}`)];
    const blob = new Blob([lignes.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ebene-facturation-demonstration.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Facturation</p>
      <h1 className="mt-2 font-display text-3xl">Échéanciers et règlements</h1>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <p className="font-mono-plan text-sm text-laterite">Total à percevoir : {formatFcfa(totalDu)}</p>
        <button onClick={exporter} className="rounded-full border border-ebene/20 px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider">
          Exporter en CSV
        </button>
      </div>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-ebene/10 text-left font-mono-plan text-[11px] uppercase tracking-wider text-beton">
              <th className="py-3 pr-4">Facture</th>
              <th className="py-3 pr-4">Projet</th>
              <th className="py-3 pr-4">Montant</th>
              <th className="py-3 pr-4">Échéance</th>
              <th className="py-3 pr-4">Statut</th>
              <th className="py-3 pr-4">Relance</th>
            </tr>
          </thead>
          <tbody>
            {factures.map((f) => (
              <tr key={f.id} className="border-b border-ebene/5">
                <td className="py-3 pr-4 font-mono-plan">{f.id}</td>
                <td className="py-3 pr-4">{f.projet}</td>
                <td className="py-3 pr-4">{formatFcfa(f.montant)}</td>
                <td className="py-3 pr-4">{formatDate(f.echeanceISO)}</td>
                <td className="py-3 pr-4"><Badge tone={f.statut === "payée" ? "bleu" : "laterite"}>{f.statut}</Badge></td>
                <td className="py-3 pr-4">
                  {f.statut === "à payer" && (
                    <button onClick={() => setRelances((r) => ({ ...r, [f.id]: true }))} className="font-mono-plan text-[11px] uppercase tracking-wider text-laterite underline">
                      {relances[f.id] ? "Relancé" : "Relancer"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 font-mono-plan text-[11px] text-beton">Les règlements sont simulés dans cette démonstration — aucun paiement réel.</p>
    </div>
  );
}
