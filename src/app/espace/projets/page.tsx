"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJETS } from "@/lib/demo-data";
import { useProjetActif } from "@/lib/projet-actif";
import { CONSTRUCTION_STAGES } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function MesProjetsPage() {
  const [recherche, setRecherche] = useState("");
  const { projetId, setProjetId } = useProjetActif();

  const filtres = PROJETS.filter((p) => p.nom.toLowerCase().includes(recherche.toLowerCase()) || p.ville.toLowerCase().includes(recherche.toLowerCase()));

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Mes projets</p>
      <h1 className="mt-2 font-display text-3xl">Tous vos projets</h1>

      <input
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        placeholder="Rechercher par nom ou ville..."
        className="mt-6 w-full max-w-sm rounded-full border border-ebene/20 bg-transparent px-5 py-3 text-sm"
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {filtres.map((p) => {
          const etape = CONSTRUCTION_STAGES.find((s) => s.id === p.etapeActuelle)!;
          return (
            <button
              key={p.id}
              onClick={() => setProjetId(p.id)}
              className={cn(
                "flex flex-col gap-3 rounded-2xl border p-6 text-left transition-colors",
                projetId === p.id ? "border-laterite" : "border-ebene/10 hover:border-ebene/30"
              )}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl">{p.nom}</h2>
                <span className="font-mono-plan text-xs text-beton">{p.avancementPct}%</span>
              </div>
              <p className="text-sm text-beton">{p.ville} · étape : {etape.label}</p>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-ebene/10">
                <div className="h-full bg-laterite" style={{ width: `${p.avancementPct}%` }} />
              </div>
              <Link href={`/espace/projets/${p.id}`} className="mt-1 font-mono-plan text-xs uppercase tracking-wider text-laterite">
                Ouvrir la fiche →
              </Link>
            </button>
          );
        })}
      </div>
    </div>
  );
}
