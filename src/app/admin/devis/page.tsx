"use client";

import { useMemo, useState } from "react";
import { useDemandes } from "@/lib/demo-store";
import { CONSTRUCTION_STAGES } from "@/lib/types";
import { formatFcfa } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type Ligne = { stage: string; label: string; montant: number };

function lignesDepuisBudget(budgetMax: number): Ligne[] {
  const repartition = [0.1, 0.08, 0.05, 0.25, 0.12, 0.08, 0.1, 0.1, 0.06, 0.04, 0.02];
  return CONSTRUCTION_STAGES.map((s, i) => ({
    stage: s.id,
    label: s.label,
    montant: Math.round(budgetMax * repartition[i]),
  }));
}

export default function AdminDevisPage() {
  const demandes = useDemandes();
  const [dossierIdChoisi, setDossierId] = useState<string>("");
  const [version, setVersion] = useState<1 | 2>(1);
  const [remisePct, setRemisePct] = useState(0);
  const [taxePct, setTaxePct] = useState(0);
  const [questions, setQuestions] = useState<Record<string, string>>({});
  const [apercu, setApercu] = useState(false);
  const [envoiStatut, setEnvoiStatut] = useState<Record<string, string>>({});

  const dossierId = dossierIdChoisi || demandes[0]?.dossier || "";
  const demande = demandes.find((d) => d.dossier === dossierId);

  const lignes = useMemo(() => {
    const base = lignesDepuisBudget(demande ? demande.budgetFcfa[1] : 10_000_000);
    if (version === 2) return base.map((l) => ({ ...l, montant: Math.round(l.montant * 1.08) }));
    return base;
  }, [demande, version]);

  const sousTotal = lignes.reduce((a, l) => a + l.montant, 0);
  const remise = sousTotal * (remisePct / 100);
  const taxe = (sousTotal - remise) * (taxePct / 100);
  const total = sousTotal - remise + taxe;

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Devis</p>
      <h1 className="mt-2 font-display text-3xl">Éditeur de devis</h1>

      <div className="mt-6 flex flex-wrap gap-3">
        <select
          value={dossierId}
          onChange={(e) => setDossierId(e.target.value)}
          className="rounded-full border border-ebene/20 bg-transparent px-4 py-2.5 text-sm"
        >
          {demandes.length === 0 && <option>Aucune demande</option>}
          {demandes.map((d) => (
            <option key={d.dossier} value={d.dossier}>{d.dossier} — {d.nom}</option>
          ))}
        </select>

        <div className="flex gap-2">
          {([1, 2] as const).map((v) => (
            <button
              key={v}
              onClick={() => setVersion(v)}
              className={`rounded-full border px-4 py-2 font-mono-plan text-xs uppercase tracking-wider ${
                version === v ? "border-laterite bg-laterite text-aubier" : "border-ebene/20 text-beton"
              }`}
            >
              Version {v}
            </button>
          ))}
        </div>
      </div>

      {!demande ? (
        <p className="mt-10 text-beton">Aucune demande disponible pour l&apos;instant — revenez après une demande reçue via /devis.</p>
      ) : (
        <>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-ebene/10 text-left font-mono-plan text-[11px] uppercase tracking-wider text-beton">
                  <th className="py-3 pr-4">Poste</th>
                  <th className="py-3 pr-4">Montant</th>
                  <th className="py-3 pr-4">Question sur la ligne</th>
                </tr>
              </thead>
              <tbody>
                {lignes.map((l) => (
                  <tr key={l.stage} className="border-b border-ebene/5 align-top">
                    <td className="py-3 pr-4">{l.label}</td>
                    <td className="py-3 pr-4 font-mono-plan">{formatFcfa(l.montant)}</td>
                    <td className="py-3 pr-4">
                      <input
                        value={questions[l.stage] ?? ""}
                        onChange={(e) => setQuestions((q) => ({ ...q, [l.stage]: e.target.value }))}
                        placeholder="Ajouter une note interne..."
                        className="w-full rounded-lg border border-ebene/15 bg-transparent px-3 py-1.5 text-xs"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap gap-6">
            <label className="flex flex-col gap-1 font-mono-plan text-xs uppercase tracking-wider text-beton">
              Remise (%)
              <input type="number" min={0} max={100} value={remisePct} onChange={(e) => setRemisePct(Number(e.target.value))} className="w-24 rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-ebene" />
            </label>
            <label className="flex flex-col gap-1 font-mono-plan text-xs uppercase tracking-wider text-beton">
              Taxes (%)
              <input type="number" min={0} max={100} value={taxePct} onChange={(e) => setTaxePct(Number(e.target.value))} className="w-24 rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-ebene" />
            </label>
          </div>

          <div className="mt-6 max-w-sm rounded-2xl border border-bleu-plan/30 bg-bleu-plan/5 p-6">
            <div className="flex justify-between text-sm"><span>Sous-total</span><span className="font-mono-plan">{formatFcfa(sousTotal)}</span></div>
            <div className="flex justify-between text-sm text-beton"><span>Remise</span><span className="font-mono-plan">-{formatFcfa(remise)}</span></div>
            <div className="flex justify-between text-sm text-beton"><span>Taxes</span><span className="font-mono-plan">+{formatFcfa(taxe)}</span></div>
            <div className="mt-2 flex justify-between border-t border-bleu-plan/20 pt-2 font-display text-lg text-bleu-plan"><span>Total</span><span>{formatFcfa(total)}</span></div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => setApercu((v) => !v)} className="rounded-full border border-ebene/20 px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider">
              {apercu ? "Masquer l'aperçu" : "Aperçu PDF"}
            </button>
            <button
              onClick={() => setEnvoiStatut((s) => ({ ...s, [demande.dossier]: `Envoyé le ${new Date().toLocaleDateString("fr-FR")} — démonstration` }))}
              className="rounded-full bg-laterite px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider text-aubier"
            >
              Envoyer au client
            </button>
            {envoiStatut[demande.dossier] && <Badge tone="bleu">{envoiStatut[demande.dossier]}</Badge>}
          </div>

          {apercu && (
            <div className="mt-6 max-w-lg rounded-2xl border border-ebene/15 bg-aubier p-8 print:border-none">
              <p className="font-mono-plan text-xs uppercase tracking-wider text-beton">Ébène — Devis {demande.dossier} · Version {version}</p>
              <p className="mt-2 font-display text-xl">{demande.nom} — {demande.ville}</p>
              <ul className="mt-4 space-y-1 text-sm">
                {lignes.map((l) => (
                  <li key={l.stage} className="flex justify-between"><span>{l.label}</span><span>{formatFcfa(l.montant)}</span></li>
                ))}
              </ul>
              <p className="mt-4 font-display text-lg">Total : {formatFcfa(total)}</p>
              <p className="mt-2 font-mono-plan text-[10px] text-beton">Estimation non contractuelle — démonstration.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
