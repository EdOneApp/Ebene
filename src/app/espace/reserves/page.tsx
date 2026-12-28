"use client";

import { useState } from "react";
import { useProjetActif } from "@/lib/projet-actif";
import { Badge } from "@/components/ui/badge";

type Reserve = { id: string; titre: string; description: string; statut: "signalee" | "en-cours" | "levee" };

export default function ReservesPage() {
  const { projet } = useProjetActif();
  const [reserves, setReserves] = useState<Reserve[]>([
    { id: "r1", titre: "Fissure légère — enduit extérieur", description: "Fissure fine sur le mur nord, signalée après coulage.", statut: "en-cours" },
    { id: "r2", titre: "Porte de garage désalignée", description: "La porte ferme mal sur le côté droit.", statut: "levee" },
  ]);
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [fichier, setFichier] = useState<string | null>(null);

  function signaler() {
    if (!titre.trim()) return;
    setReserves((r) => [{ id: `r${r.length + 1}`, titre, description, statut: "signalee" }, ...r]);
    setTitre("");
    setDescription("");
    setFichier(null);
  }

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Réserves et garantie</p>
      <h1 className="mt-2 font-display text-3xl">{projet.nom}</h1>

      <div className="mt-8 rounded-2xl border border-ebene/10 p-6">
        <h2 className="font-display text-xl">Signaler une réserve</h2>
        <input value={titre} onChange={(e) => setTitre(e.target.value)} placeholder="Titre" className="mt-3 w-full rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-sm" />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" rows={2} className="mt-3 w-full rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-sm" />
        <input type="file" onChange={(e) => setFichier(e.target.files?.[0]?.name ?? null)} className="mt-3 w-full rounded-lg border border-ebene/20 px-3 py-2 text-sm" />
        {fichier && <p className="mt-1 font-mono-plan text-[11px] text-beton">{fichier} — non transmis, démonstration</p>}
        <button onClick={signaler} className="mt-4 rounded-full bg-laterite px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider text-aubier">
          Signaler
        </button>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        {reserves.map((r) => (
          <div key={r.id} className="rounded-2xl border border-ebene/10 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-lg">{r.titre}</p>
              <Badge tone={r.statut === "levee" ? "bleu" : r.statut === "en-cours" ? "neutre" : "laterite"}>
                {r.statut.replace("-", " ")}
              </Badge>
            </div>
            {r.description && <p className="mt-2 text-sm text-beton">{r.description}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
