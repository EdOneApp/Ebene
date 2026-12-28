"use client";

import { useState } from "react";
import { BAREME } from "@/lib/estimation";

const EQUIPE = [
  { nom: "Florent Amany", role: "Super administrateur" },
  { nom: "Responsable projets — à nommer", role: "Responsable de projets" },
  { nom: "Chef de chantier — à nommer", role: "Chef de chantier" },
  { nom: "Commercial — à nommer", role: "Commercial" },
  { nom: "Comptable — à nommer", role: "Comptable" },
  { nom: "Éditeur — à nommer", role: "Éditeur" },
];

export default function AdminParametresPage() {
  const [bareme, setBareme] = useState(BAREME);
  const [taxePct, setTaxePct] = useState(18);

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Paramètres</p>
      <h1 className="mt-2 font-display text-3xl">Société, barème et utilisateurs</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-xl">Société</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div><dt className="font-mono-plan text-[11px] uppercase text-beton">Nom</dt><dd>Ébène — raison sociale à confirmer</dd></div>
            <div><dt className="font-mono-plan text-[11px] uppercase text-beton">Immatriculation</dt><dd>À compléter (section 16 du cahier des charges)</dd></div>
            <div><dt className="font-mono-plan text-[11px] uppercase text-beton">SEO par défaut</dt><dd>Démonstration — site non indexé</dd></div>
          </dl>
        </div>

        <div>
          <h2 className="font-display text-xl">Barème d&apos;estimation</h2>
          <p className="mt-1 font-mono-plan text-[11px] text-beton">Modifiable par l&apos;administrateur — démonstration, non persistant.</p>
          <div className="mt-4 flex flex-col gap-3">
            {(["essentiel", "confort", "prestige"] as const).map((niveau) => (
              <label key={niveau} className="flex items-center justify-between gap-4 font-mono-plan text-xs uppercase tracking-wider text-beton">
                {niveau} (FCFA / m²)
                <input
                  type="number"
                  value={bareme.prixM2ParFinition[niveau]}
                  onChange={(e) =>
                    setBareme((b) => ({ ...b, prixM2ParFinition: { ...b.prixM2ParFinition, [niveau]: Number(e.target.value) } }))
                  }
                  className="w-32 rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-ebene"
                />
              </label>
            ))}
            <label className="flex items-center justify-between gap-4 font-mono-plan text-xs uppercase tracking-wider text-beton">
              Frais si terrain non acquis (%)
              <input
                type="number"
                value={Math.round(bareme.fraisTerrainNonAcquisPct * 100)}
                onChange={(e) => setBareme((b) => ({ ...b, fraisTerrainNonAcquisPct: Number(e.target.value) / 100 }))}
                className="w-32 rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-ebene"
              />
            </label>
            <label className="flex items-center justify-between gap-4 font-mono-plan text-xs uppercase tracking-wider text-beton">
              Marge imprévus (%)
              <input
                type="number"
                value={Math.round(bareme.margeImprevusPct * 100)}
                onChange={(e) => setBareme((b) => ({ ...b, margeImprevusPct: Number(e.target.value) / 100 }))}
                className="w-32 rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-ebene"
              />
            </label>
            <label className="flex items-center justify-between gap-4 font-mono-plan text-xs uppercase tracking-wider text-beton">
              Taxe par défaut (%)
              <input type="number" value={taxePct} onChange={(e) => setTaxePct(Number(e.target.value))} className="w-32 rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-ebene" />
            </label>
          </div>
        </div>
      </div>

      <h2 className="mt-12 font-display text-xl">Utilisateurs</h2>
      <ul className="mt-4 divide-y divide-ebene/10">
        {EQUIPE.map((u) => (
          <li key={u.role} className="flex items-center justify-between py-3 text-sm">
            <span>{u.nom}</span>
            <span className="font-mono-plan text-xs text-beton">{u.role}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
