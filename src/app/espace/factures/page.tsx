"use client";

import { useState } from "react";
import { useProjetActif } from "@/lib/projet-actif";
import { Badge } from "@/components/ui/badge";
import { formatDate, formatFcfa } from "@/lib/utils";

export default function FacturesPage() {
  const { projet } = useProjetActif();
  const [payees, setPayees] = useState<Set<number>>(new Set([0]));

  const echeancier = [0.3, 0.3, 0.25, 0.15].map((part, i) => {
    const debut = new Date(projet.dateDebutISO).getTime();
    const fin = new Date(projet.dateLivraisonPrevueISO).getTime();
    const date = new Date(debut + ((fin - debut) * (i + 1)) / 4).toISOString();
    return { index: i, label: `Échéance ${i + 1}`, montant: Math.round(projet.budgetTotalFcfa * part), date };
  });

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Factures et paiements</p>
      <h1 className="mt-2 font-display text-3xl">{projet.nom}</h1>
      <p className="mt-2 max-w-xl text-sm text-beton">
        Dans cette démonstration, le paiement est simulé : aucune transaction réelle n&apos;a lieu.
      </p>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-ebene/10 text-left font-mono-plan text-[11px] uppercase tracking-wider text-beton">
              <th className="py-3 pr-4">Facture</th>
              <th className="py-3 pr-4">Échéance</th>
              <th className="py-3 pr-4">Montant</th>
              <th className="py-3 pr-4">Statut</th>
              <th className="py-3 pr-4">Reçu</th>
              <th className="py-3 pr-4" />
            </tr>
          </thead>
          <tbody>
            {echeancier.map((e) => {
              const payee = payees.has(e.index);
              return (
                <tr key={e.index} className="border-b border-ebene/5">
                  <td className="py-3 pr-4 font-mono-plan">FA-{projet.id.toUpperCase()}-{e.index + 1}</td>
                  <td className="py-3 pr-4">{formatDate(e.date)}</td>
                  <td className="py-3 pr-4">{formatFcfa(e.montant)}</td>
                  <td className="py-3 pr-4"><Badge tone={payee ? "bleu" : "laterite"}>{payee ? "payée" : "à payer"}</Badge></td>
                  <td className="py-3 pr-4">{payee ? "Reçu disponible" : "—"}</td>
                  <td className="py-3 pr-4">
                    {!payee && (
                      <button
                        onClick={() => setPayees((s) => new Set(s).add(e.index))}
                        className="rounded-full bg-laterite px-4 py-1.5 font-mono-plan text-[11px] uppercase tracking-wider text-aubier"
                      >
                        Payer (simulé)
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
