"use client";

import { useState } from "react";
import { useProjetActif } from "@/lib/projet-actif";
import { CONSTRUCTION_STAGES } from "@/lib/types";

const METEOS = ["Ensoleillé", "Nuageux", "Pluie"];

function entreesPour(dateDebutISO: string) {
  const debut = new Date(dateDebutISO).getTime();
  return CONSTRUCTION_STAGES.slice(0, 7).map((s, i) => ({
    id: s.id,
    etape: s.label,
    date: new Date(debut + i * 12 * 24 * 60 * 60 * 1000).toISOString(),
    meteo: METEOS[i % METEOS.length],
  }));
}

export default function JournalDeChantierPage() {
  const { projet } = useProjetActif();
  const entrees = entreesPour(projet.dateDebutISO);
  const [gauche, setGauche] = useState<string>(entrees[0]?.id ?? "");
  const [droite, setDroite] = useState<string>(entrees[Math.min(3, entrees.length - 1)]?.id ?? "");
  const [commentaires, setCommentaires] = useState<Record<string, string>>({});

  const entreeGauche = entrees.find((e) => e.id === gauche);
  const entreeDroite = entrees.find((e) => e.id === droite);

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Journal de chantier</p>
      <h1 className="mt-2 font-display text-3xl">{projet.nom} — {projet.ville}</h1>
      <p className="mt-2 max-w-xl text-beton">
        Photos et vidéos datées, étape par étape. Aucune image réelle dans cette démonstration — chaque vignette est un emplacement à remplacer.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {entrees.map((e) => (
          <div key={e.id} className="flex flex-col gap-3 rounded-2xl border border-ebene/10 bg-ebene p-4 text-aubier">
            <div className="flex aspect-video items-center justify-center rounded-lg border border-aubier/15 bg-ebene/60 font-mono-plan text-[11px] text-sable">
              Photo — {e.etape} — {new Date(e.date).toLocaleDateString("fr-FR")} — démonstration
            </div>
            <div className="flex items-center justify-between font-mono-plan text-[11px] text-beton">
              <span>{e.meteo}</span>
              <span>{new Date(e.date).toLocaleDateString("fr-FR")}</span>
            </div>
            <textarea
              value={commentaires[e.id] ?? ""}
              onChange={(ev) => setCommentaires((c) => ({ ...c, [e.id]: ev.target.value }))}
              placeholder="Commentaire..."
              rows={2}
              className="w-full rounded-lg border border-aubier/20 bg-transparent px-2 py-1.5 text-xs text-aubier placeholder:text-beton"
            />
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-ebene/10 p-6">
        <h2 className="font-display text-xl">Comparer deux dates</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <select value={gauche} onChange={(e) => setGauche(e.target.value)} className="rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-sm">
            {entrees.map((e) => (
              <option key={e.id} value={e.id}>{e.etape} — {new Date(e.date).toLocaleDateString("fr-FR")}</option>
            ))}
          </select>
          <select value={droite} onChange={(e) => setDroite(e.target.value)} className="rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-sm">
            {entrees.map((e) => (
              <option key={e.id} value={e.id}>{e.etape} — {new Date(e.date).toLocaleDateString("fr-FR")}</option>
            ))}
          </select>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {[entreeGauche, entreeDroite].map((e, i) => (
            <div key={i} className="flex aspect-video items-center justify-center rounded-lg border border-ebene/15 bg-ebene/5 font-mono-plan text-[11px] text-beton">
              {e ? `${e.etape} — ${new Date(e.date).toLocaleDateString("fr-FR")}` : "—"}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
