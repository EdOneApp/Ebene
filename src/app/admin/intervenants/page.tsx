"use client";

import { useState } from "react";

type Intervenant = { nom: string; role: string; note: number };

const INTERVENANTS: Intervenant[] = [
  { nom: "Atelier Koné Architecture", role: "Architecte", note: 5 },
  { nom: "Entreprise Yao BTP", role: "Gros œuvre", note: 4 },
  { nom: "Électro Plus Abidjan", role: "Électricité", note: 4 },
  { nom: "Charpentes Ivoire", role: "Toiture", note: 5 },
  { nom: "Carrelages du Golfe", role: "Revêtements", note: 3 },
  { nom: "Notaire Diabaté & Associés", role: "Foncier", note: 5 },
];

function Etoiles({ note }: { note: number }) {
  return (
    <span className="font-mono-plan text-xs text-laterite">
      {"★".repeat(note)}
      <span className="text-beton">{"★".repeat(5 - note)}</span>
    </span>
  );
}

export default function AdminIntervenantsPage() {
  const [notes, setNotes] = useState<Record<string, number>>({});

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Intervenants</p>
      <h1 className="mt-2 font-display text-3xl">Artisans, architectes et fournisseurs</h1>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {INTERVENANTS.map((it) => (
          <div key={it.nom} className="rounded-2xl border border-ebene/10 p-6">
            <h2 className="font-display text-lg">{it.nom}</h2>
            <p className="mt-1 text-sm text-beton">{it.role} · contrat en démonstration</p>
            <div className="mt-3 flex items-center gap-3">
              <Etoiles note={notes[it.nom] ?? it.note} />
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} onClick={() => setNotes((s) => ({ ...s, [it.nom]: n }))} className="font-mono-plan text-[10px] text-beton underline">
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 font-mono-plan text-[11px] text-beton">Évaluations internes, visibles uniquement côté administration.</p>
    </div>
  );
}
