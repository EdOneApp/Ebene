"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useDemandes } from "@/lib/demo-store";
import { PROJETS } from "@/lib/demo-data";
import { Cote } from "@/components/ui/cote";
import { formatFcfa } from "@/lib/utils";

const COULEURS: Record<string, string> = {
  recue: "#8e8f8b",
  "en-etude": "#1f3c5b",
  "a-completer": "#c8b183",
  "devis-envoye": "#1f3c5b",
  acceptee: "#b4472b",
  refusee: "#171412",
  expiree: "#8e8f8b",
};

export default function AdminVueEnsemblePage() {
  const demandes = useDemandes();

  const parStatut = Object.entries(
    demandes.reduce<Record<string, number>>((acc, d) => {
      acc[d.statut] = (acc[d.statut] ?? 0) + 1;
      return acc;
    }, {})
  ).map(([statut, count]) => ({ statut, count }));

  const acceptees = demandes.filter((d) => d.statut === "acceptee").length;
  const tauxConversion = demandes.length ? Math.round((acceptees / demandes.length) * 100) : 0;
  const chiffreAffaires = PROJETS.reduce((a, p) => a + p.budgetTotalFcfa, 0);
  const sansReponse = demandes.filter((d) => d.statut === "recue" || d.statut === "en-etude").length;
  const retard = PROJETS.filter((p) => p.avancementPct < 40 && new Date(p.dateLivraisonPrevueISO) < new Date("2027-01-01")).length;

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Vue d&apos;ensemble</p>
      <h1 className="mt-2 font-display text-3xl">Ce qui demande une décision aujourd&apos;hui</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-laterite/30 bg-laterite/5 p-5">
          <p className="font-mono-plan text-xs uppercase tracking-wider text-laterite">Alertes</p>
          <p className="mt-2 font-display text-2xl">{sansReponse} demandes sans réponse</p>
        </div>
        <div className="rounded-2xl border border-ebene/10 p-5">
          <p className="font-mono-plan text-xs uppercase tracking-wider text-beton">Chiffre d&apos;affaires (projets actifs)</p>
          <p className="mt-2 font-display text-2xl">{formatFcfa(chiffreAffaires)}</p>
        </div>
        <div className="rounded-2xl border border-ebene/10 p-5">
          <p className="font-mono-plan text-xs uppercase tracking-wider text-beton">Taux de conversion</p>
          <p className="mt-2 font-display text-2xl">{tauxConversion}%</p>
        </div>
        <div className="rounded-2xl border border-ebene/10 p-5">
          <p className="font-mono-plan text-xs uppercase tracking-wider text-beton">Chantiers actifs</p>
          <p className="mt-2 font-display text-2xl">{PROJETS.length}</p>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-2xl border border-ebene/10 p-6">
          <h2 className="font-display text-xl">Demandes par statut</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={parStatut} dataKey="count" nameKey="statut" innerRadius={50} outerRadius={90}>
                  {parStatut.map((d) => (
                    <Cell key={d.statut} fill={COULEURS[d.statut] ?? "#8e8f8b"} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-ebene/10 p-6">
          <h2 className="font-display text-xl">Chantiers à surveiller</h2>
          <ul className="mt-4 space-y-3">
            {PROJETS.map((p) => (
              <li key={p.id} className="flex items-center justify-between text-sm">
                <span>{p.nom}</span>
                <Cote label="Avancement" value={`${p.avancementPct}%`} />
              </li>
            ))}
          </ul>
          {retard > 0 && <p className="mt-4 text-sm text-laterite">{retard} chantier(s) à surveiller de près.</p>}
        </div>
      </div>
    </div>
  );
}
