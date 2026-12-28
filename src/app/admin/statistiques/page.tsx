"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useDemandes } from "@/lib/demo-store";
import { PROJETS } from "@/lib/demo-data";
import { formatFcfa } from "@/lib/utils";

export default function AdminStatistiquesPage() {
  const demandes = useDemandes();

  const parCanal = Object.entries(
    demandes.reduce<Record<string, number>>((acc, d) => {
      acc[d.canal] = (acc[d.canal] ?? 0) + 1;
      return acc;
    }, {})
  ).map(([canal, count]) => ({ canal, count }));

  const marges = PROJETS.map((p) => ({ nom: p.nom, marge: Math.round(p.budgetTotalFcfa * 0.18) }));

  function exporter() {
    const lignes = ["projet,marge_estimee", ...marges.map((m) => `${m.nom},${m.marge}`)];
    const blob = new Blob([lignes.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ebene-statistiques-demonstration.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Statistiques</p>
      <h1 className="mt-2 font-display text-3xl">Marges, écarts et origine des demandes</h1>

      <button onClick={exporter} className="mt-6 rounded-full border border-ebene/20 px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider">
        Exporter en CSV
      </button>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-ebene/10 p-6">
          <h2 className="font-display text-lg">Marge estimée par projet</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={marges}>
                <CartesianGrid strokeDasharray="3 3" stroke="#8e8f8b33" />
                <XAxis dataKey="nom" tick={{ fontSize: 10 }} interval={0} angle={-20} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => formatFcfa(Number(v))} />
                <Bar dataKey="marge" fill="#b4472b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 font-mono-plan text-[10px] text-beton">Marge illustrative (18% du budget) — démonstration.</p>
        </div>

        <div className="rounded-2xl border border-ebene/10 p-6">
          <h2 className="font-display text-lg">Origine des demandes</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={parCanal}>
                <CartesianGrid strokeDasharray="3 3" stroke="#8e8f8b33" />
                <XAxis dataKey="canal" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#1f3c5b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
