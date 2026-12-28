"use client";

import { useState } from "react";
import { useProjetActif } from "@/lib/projet-actif";
import { CONSTRUCTION_STAGES } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { formatDate, formatFcfa } from "@/lib/utils";

export default function DevisEspacePage() {
  const { projet } = useProjetActif();
  const [version, setVersion] = useState<1 | 2>(1);
  const [questions, setQuestions] = useState<Record<string, string>>({});
  const [ligneOuverte, setLigneOuverte] = useState<string | null>(null);
  const [decision, setDecision] = useState<"en-attente" | "accepter-confirme" | "accepte" | "refuse">("en-attente");

  const lignes = CONSTRUCTION_STAGES.flatMap((s) =>
    (projet.postes[s.id] ?? []).map((p) => ({
      id: `${s.id}-${p.nom}`,
      etape: s.label,
      nom: p.nom,
      montant: version === 2 ? Math.round(p.prevu * 1.04) : p.prevu,
    }))
  );
  const total = lignes.reduce((a, l) => a + l.montant, 0);

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Devis</p>
      <h1 className="mt-2 font-display text-3xl">Devis — {projet.nom}</h1>

      <div className="mt-6 flex items-center gap-3">
        <span className="font-mono-plan text-xs uppercase tracking-wider text-beton">Version</span>
        {([1, 2] as const).map((v) => (
          <button
            key={v}
            onClick={() => setVersion(v)}
            className={`rounded-full border px-4 py-1.5 font-mono-plan text-xs ${
              version === v ? "border-laterite bg-laterite text-aubier" : "border-ebene/20 text-beton"
            }`}
          >
            Version {v}
          </button>
        ))}
        <span className="font-mono-plan text-xs text-beton">
          {version === 2 ? "Révision après ajustement des quantités (+4 %, illustratif)" : "Version initiale"}
        </span>
      </div>

      <div className="mt-8 divide-y divide-ebene/10 rounded-2xl border border-ebene/10">
        {lignes.map((l) => (
          <div key={l.id} className="p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono-plan text-[11px] uppercase tracking-wider text-beton">{l.etape}</p>
                <p className="font-display text-lg">{l.nom}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono-plan text-sm">{formatFcfa(l.montant)}</span>
                <button
                  onClick={() => setLigneOuverte(ligneOuverte === l.id ? null : l.id)}
                  className="font-mono-plan text-[11px] uppercase tracking-wider text-laterite underline"
                >
                  Poser une question
                </button>
              </div>
            </div>
            {ligneOuverte === l.id && (
              <div className="mt-3">
                <textarea
                  value={questions[l.id] ?? ""}
                  onChange={(e) => setQuestions((q) => ({ ...q, [l.id]: e.target.value }))}
                  placeholder="Votre question sur cette ligne..."
                  className="w-full rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-sm"
                  rows={2}
                />
                {questions[l.id] && <p className="mt-1 font-mono-plan text-[11px] text-beton">Question enregistrée pour cette session — démonstration.</p>}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-2xl border border-bleu-plan/30 bg-bleu-plan/5 p-6">
        <span className="font-mono-plan text-xs uppercase tracking-wider text-bleu-plan">Total devis ({`version ${version}`})</span>
        <span className="font-display text-2xl text-bleu-plan">{formatFcfa(total)}</span>
      </div>

      <div className="mt-8">
        {decision === "en-attente" && (
          <div className="flex gap-3">
            <button onClick={() => setDecision("accepter-confirme")} className="rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier">
              Accepter
            </button>
            <button onClick={() => setDecision("refuse")} className="rounded-full border border-ebene/20 px-6 py-3 font-mono-plan text-xs uppercase tracking-wider">
              Refuser
            </button>
          </div>
        )}
        {decision === "accepter-confirme" && (
          <div className="rounded-2xl border border-laterite/40 bg-laterite/5 p-5">
            <p>Confirmez-vous l&apos;acceptation de ce devis ({`version ${version}`}) ?</p>
            <div className="mt-3 flex gap-3">
              <button onClick={() => setDecision("accepte")} className="rounded-full bg-laterite px-5 py-2 font-mono-plan text-xs uppercase tracking-wider text-aubier">
                Confirmer l&apos;acceptation
              </button>
              <button onClick={() => setDecision("en-attente")} className="rounded-full border border-ebene/20 px-5 py-2 font-mono-plan text-xs uppercase tracking-wider">
                Annuler
              </button>
            </div>
          </div>
        )}
        {decision === "accepte" && (
          <Badge tone="bleu">Accepté le {formatDate(new Date().toISOString())} par {projet.client} — version {version}</Badge>
        )}
        {decision === "refuse" && <Badge tone="laterite">Devis refusé — une nouvelle version peut être proposée</Badge>}
      </div>
    </div>
  );
}
