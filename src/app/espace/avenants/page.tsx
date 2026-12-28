"use client";

import { useState } from "react";
import { useProjetActif } from "@/lib/projet-actif";
import { Badge } from "@/components/ui/badge";
import { formatFcfa } from "@/lib/utils";

type Avenant = {
  id: string;
  description: string;
  impactPrix: number;
  impactDelaiJours: number;
  statut: "en-attente" | "acceptee" | "refusee";
};

export default function AvenantsPage() {
  const { projet } = useProjetActif();
  const [description, setDescription] = useState("");
  const [avenants, setAvenants] = useState<Avenant[]>([
    { id: "a1", description: "Agrandissement de la terrasse de 6 m²", impactPrix: 850_000, impactDelaiJours: 7, statut: "acceptee" },
  ]);

  function demander() {
    if (!description.trim()) return;
    const impactPrix = Math.round(10_000 * description.length);
    setAvenants((a) => [
      { id: `a${a.length + 1}`, description, impactPrix, impactDelaiJours: Math.max(2, Math.round(description.length / 10)), statut: "en-attente" },
      ...a,
    ]);
    setDescription("");
  }

  function decider(id: string, statut: "acceptee" | "refusee") {
    setAvenants((a) => a.map((x) => (x.id === id ? { ...x, statut } : x)));
  }

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Avenants</p>
      <h1 className="mt-2 font-display text-3xl">{projet.nom}</h1>

      <div className="mt-8 rounded-2xl border border-ebene/10 p-6">
        <h2 className="font-display text-xl">Demander un changement</h2>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Décrivez le changement souhaité..."
          rows={3}
          className="mt-3 w-full rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-sm"
        />
        <button onClick={demander} className="mt-3 rounded-full bg-laterite px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider text-aubier">
          Estimer et envoyer
        </button>
        <p className="mt-2 font-mono-plan text-[11px] text-beton">Impact estimé automatiquement — démonstration, à confirmer par l&apos;équipe.</p>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        {avenants.map((a) => (
          <div key={a.id} className="rounded-2xl border border-ebene/10 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-lg">{a.description}</p>
              <Badge tone={a.statut === "acceptee" ? "bleu" : a.statut === "refusee" ? "laterite" : "neutre"}>{a.statut.replace("e", "e ")}</Badge>
            </div>
            <div className="mt-2 flex flex-wrap gap-4 font-mono-plan text-xs text-beton">
              <span>Effet sur le prix : +{formatFcfa(a.impactPrix)}</span>
              <span>Effet sur le délai : +{a.impactDelaiJours} jours</span>
            </div>
            {a.statut === "en-attente" && (
              <div className="mt-3 flex gap-3">
                <button onClick={() => decider(a.id, "acceptee")} className="rounded-full bg-laterite px-4 py-1.5 font-mono-plan text-[11px] uppercase tracking-wider text-aubier">
                  Valider
                </button>
                <button onClick={() => decider(a.id, "refusee")} className="rounded-full border border-ebene/20 px-4 py-1.5 font-mono-plan text-[11px] uppercase tracking-wider">
                  Refuser
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
