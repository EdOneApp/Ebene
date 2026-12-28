"use client";

import { useState } from "react";

type Entree = { acteur: string; action: string; quand: string; type: "devis" | "projet" | "contenu" | "compte" };

const JOURNAL: Entree[] = [
  { acteur: "Ama Brou", action: "a validé le devis V2 de Villa Acajou", quand: "il y a 2 jours", type: "devis" },
  { acteur: "Chef de chantier", action: "a publié un compte rendu pour Résidence Doussié", quand: "il y a 3 jours", type: "projet" },
  { acteur: "Éditeur", action: "a publié l'article « Choisir son carrelage »", quand: "il y a 4 jours", type: "contenu" },
  { acteur: "Commercial", action: "a relancé la demande EB-2026-4826", quand: "il y a 5 jours", type: "devis" },
  { acteur: "Comptable", action: "a enregistré un règlement pour Maison Iroko", quand: "il y a 6 jours", type: "projet" },
  { acteur: "Super administrateur", action: "a modifié le barème d'estimation", quand: "il y a 8 jours", type: "compte" },
];

export default function AdminJournalActivitePage() {
  const [filtre, setFiltre] = useState<"tous" | Entree["type"]>("tous");

  const filtrees = JOURNAL.filter((e) => filtre === "tous" || e.type === filtre);

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Journal d&apos;activité</p>
      <h1 className="mt-2 font-display text-3xl">Qui a fait quoi, et quand</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        {(["tous", "devis", "projet", "contenu", "compte"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setFiltre(t)}
            className={`rounded-full border px-4 py-2 font-mono-plan text-xs uppercase tracking-wider ${
              filtre === t ? "border-laterite bg-laterite text-aubier" : "border-ebene/20 text-beton"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <ol className="mt-8 divide-y divide-ebene/10">
        {filtrees.map((e, i) => (
          <li key={i} className="py-4 text-sm">
            <span className="font-display">{e.acteur}</span> {e.action}
            <span className="ml-2 font-mono-plan text-[11px] text-beton">· {e.quand}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
