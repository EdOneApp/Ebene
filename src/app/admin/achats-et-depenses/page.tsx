"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PROJETS } from "@/lib/demo-data";
import { CONSTRUCTION_STAGES } from "@/lib/types";
import { formatFcfa } from "@/lib/utils";

const FOURNISSEURS = ["Négoce Matériaux CI", "Électro Plus Abidjan", "Carrelages du Golfe", "Charpentes Ivoire"];

export default function AdminAchatsPage() {
  const [projetId, setProjetId] = useState(PROJETS[0].id);
  const projet = PROJETS.find((p) => p.id === projetId)!;

  const donnees = CONSTRUCTION_STAGES.map((s) => {
    const postes = projet.postes[s.id] ?? [];
    return {
      etape: s.label,
      Prévu: postes.reduce((a, p) => a + p.prevu, 0),
      Engagé: postes.reduce((a, p) => a + p.engage, 0),
      Payé: postes.reduce((a, p) => a + p.paye, 0),
    };
  });

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Achats et dépenses</p>
      <h1 className="mt-2 font-display text-3xl">Dépenses par poste</h1>

      <select
        value={projetId}
        onChange={(e) => setProjetId(e.target.value)}
        className="mt-6 rounded-full border border-ebene/20 bg-transparent px-4 py-2.5 text-sm"
      >
        {PROJETS.map((p) => (
          <option key={p.id} value={p.id}>{p.nom}</option>
        ))}
      </select>

      <div className="mt-8 h-80 w-full rounded-2xl border border-ebene/10 p-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={donnees} margin={{ top: 10, right: 10, left: 10, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#8e8f8b33" />
            <XAxis dataKey="etape" angle={-35} textAnchor="end" interval={0} height={80} tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip formatter={(value) => formatFcfa(Number(value))} />
            <Legend />
            <Bar dataKey="Prévu" fill="#8e8f8b" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Engagé" fill="#1f3c5b" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Payé" fill="#b4472b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h2 className="mt-10 font-display text-xl">Fournisseurs</h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {FOURNISSEURS.map((f) => (
          <li key={f} className="rounded-xl border border-ebene/10 px-4 py-3 text-sm">{f} · justificatifs en démonstration</li>
        ))}
      </ul>
    </div>
  );
}
