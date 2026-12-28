"use client";

import { useMemo, useState } from "react";
import { useDemandes } from "@/lib/demo-store";
import { PROJETS } from "@/lib/demo-data";
import { Badge } from "@/components/ui/badge";

export default function AdminClientsPage() {
  const demandes = useDemandes();
  const [recherche, setRecherche] = useState("");
  const [invites, setInvites] = useState<Record<string, boolean>>({});

  const clients = useMemo(() => {
    const noms = new Set<string>();
    demandes.forEach((d) => noms.add(d.nom));
    PROJETS.forEach((p) => noms.add(p.client));
    return Array.from(noms)
      .filter((n) => n.toLowerCase().includes(recherche.toLowerCase()))
      .map((nom) => ({
        nom,
        demandes: demandes.filter((d) => d.nom === nom),
        projets: PROJETS.filter((p) => p.client === nom),
      }));
  }, [demandes, recherche]);

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Clients</p>
      <h1 className="mt-2 font-display text-3xl">Fiches clients</h1>

      <input
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        placeholder="Rechercher un client..."
        className="mt-6 w-full max-w-sm rounded-full border border-ebene/20 bg-transparent px-5 py-2.5 text-sm"
      />

      {clients.length === 0 ? (
        <p className="mt-10 text-beton">Aucun client ne correspond à cette recherche.</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {clients.map((c) => (
            <div key={c.nom} className="rounded-2xl border border-ebene/10 p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl">{c.nom}</h2>
                {invites[c.nom] ? (
                  <Badge tone="bleu">Invité</Badge>
                ) : (
                  <button
                    onClick={() => setInvites((i) => ({ ...i, [c.nom]: true }))}
                    className="font-mono-plan text-[11px] uppercase tracking-wider text-laterite underline"
                  >
                    Inviter — démonstration
                  </button>
                )}
              </div>
              <p className="mt-2 text-sm text-beton">
                {c.demandes.length} demande(s) · {c.projets.length} projet(s)
              </p>
              {c.projets.map((p) => (
                <p key={p.id} className="mt-1 font-mono-plan text-xs text-bleu-plan">{p.nom} — {p.avancementPct}%</p>
              ))}
              <p className="mt-3 font-mono-plan text-[11px] text-beton">Documents et historique détaillés — démonstration.</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
