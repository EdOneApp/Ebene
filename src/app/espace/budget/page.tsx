"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useProjetActif } from "@/lib/projet-actif";
import { CONSTRUCTION_STAGES } from "@/lib/types";
import { Cote } from "@/components/ui/cote";
import { formatFcfa } from "@/lib/utils";

export default function BudgetPage() {
  const { projet } = useProjetActif();

  const donnees = CONSTRUCTION_STAGES.map((s) => {
    const postes = projet.postes[s.id] ?? [];
    const prevu = postes.reduce((a, p) => a + p.prevu, 0);
    const engage = postes.reduce((a, p) => a + p.engage, 0);
    const paye = postes.reduce((a, p) => a + p.paye, 0);
    return { etape: s.label, Prévu: prevu, Engagé: engage, Payé: paye };
  });

  const totalPrevu = donnees.reduce((a, d) => a + d.Prévu, 0);
  const totalPaye = donnees.reduce((a, d) => a + d.Payé, 0);
  const restant = totalPrevu - totalPaye;

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Budget</p>
      <h1 className="mt-2 font-display text-3xl">{projet.nom}</h1>

      <div className="mt-6 flex flex-wrap gap-6">
        <Cote label="Budget prévu" value={formatFcfa(totalPrevu)} />
        <Cote label="Payé à ce jour" value={formatFcfa(totalPaye)} />
        <Cote label="Restant" value={formatFcfa(restant)} />
      </div>

      <div className="mt-10 h-96 w-full rounded-2xl border border-ebene/10 p-4">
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

      <p className="mt-6 max-w-xl font-mono-plan text-xs text-beton">
        Les justificatifs par poste sont disponibles dans Documents. Tout dépassement au-delà du seuil fixé par l&apos;administrateur est signalé ici avec son explication.
      </p>
    </div>
  );
}
