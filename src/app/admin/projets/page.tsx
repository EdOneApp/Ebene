"use client";

import { useState } from "react";
import { PROJETS, MODELES } from "@/lib/demo-data";
import { CONSTRUCTION_STAGES } from "@/lib/types";
import { formatFcfa } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export default function AdminProjetsPage() {
  const [archives, setArchives] = useState<Record<string, boolean>>({});
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [creation, setCreation] = useState(false);
  const [modele, setModele] = useState(MODELES[0].slug);
  const [client, setClient] = useState("");
  const [cree, setCree] = useState(false);

  function demanderArchivage(id: string) {
    setConfirmation(id);
  }
  function confirmerArchivage(id: string) {
    setArchives((a) => ({ ...a, [id]: true }));
    setConfirmation(null);
  }

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Projets</p>
      <h1 className="mt-2 font-display text-3xl">Tous les chantiers</h1>

      <button
        onClick={() => setCreation((v) => !v)}
        className="mt-6 rounded-full bg-laterite px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider text-aubier"
      >
        Créer un projet depuis un modèle
      </button>

      {creation && (
        <div className="mt-4 max-w-md rounded-2xl border border-ebene/10 p-6">
          <label className="flex flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
            Modèle
            <select value={modele} onChange={(e) => setModele(e.target.value)} className="rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-sm text-ebene">
              {MODELES.map((m) => (
                <option key={m.slug} value={m.slug}>{m.nom}</option>
              ))}
            </select>
          </label>
          <label className="mt-4 flex flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
            Nom du client
            <input value={client} onChange={(e) => setClient(e.target.value)} className="rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-sm text-ebene" />
          </label>
          <button
            onClick={() => setCree(true)}
            className="mt-4 rounded-full border border-ebene/20 px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider"
          >
            Générer le planning type — démonstration
          </button>
          {cree && <p className="mt-3 text-sm text-beton">Projet « {MODELES.find((m) => m.slug === modele)?.nom} » pour {client || "ce client"} créé en démonstration, non persistant.</p>}
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROJETS.map((p) => {
          const etape = CONSTRUCTION_STAGES.find((s) => s.id === p.etapeActuelle)!;
          return (
            <div key={p.id} className={`rounded-2xl border p-6 ${archives[p.id] ? "border-ebene/10 opacity-50" : "border-ebene/10"}`}>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg">{p.nom}</h2>
                {archives[p.id] && <Badge tone="neutre">Archivé</Badge>}
              </div>
              <p className="mt-1 text-sm text-beton">{p.ville} · {etape.label}</p>
              <p className="mt-2 font-mono-plan text-xs">{formatFcfa(p.budgetTotalFcfa)} · {p.avancementPct}%</p>
              {!archives[p.id] &&
                (confirmation === p.id ? (
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => confirmerArchivage(p.id)} className="font-mono-plan text-[11px] uppercase tracking-wider text-laterite underline">Confirmer</button>
                    <button onClick={() => setConfirmation(null)} className="font-mono-plan text-[11px] uppercase tracking-wider text-beton underline">Annuler</button>
                  </div>
                ) : (
                  <button onClick={() => demanderArchivage(p.id)} className="mt-3 font-mono-plan text-[11px] uppercase tracking-wider text-beton underline">
                    Archiver
                  </button>
                ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
