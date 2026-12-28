"use client";

import { useState } from "react";
import { useProjetActif } from "@/lib/projet-actif";
import { formatFcfa } from "@/lib/utils";

const CATEGORIES = [
  {
    nom: "Carrelage",
    dateLimite: "2027-01-15",
    options: [
      { id: "standard", label: "Grès cérame standard", delta: 0 },
      { id: "premium", label: "Grès cérame grand format", delta: 420_000 },
      { id: "marbre", label: "Effet marbre", delta: 980_000 },
    ],
  },
  {
    nom: "Peinture",
    dateLimite: "2027-02-01",
    options: [
      { id: "standard", label: "Peinture mate blanche", delta: 0 },
      { id: "satinee", label: "Peinture satinée teintée", delta: 180_000 },
    ],
  },
  {
    nom: "Sanitaires",
    dateLimite: "2027-01-20",
    options: [
      { id: "standard", label: "Gamme essentielle", delta: 0 },
      { id: "confort", label: "Gamme confort", delta: 310_000 },
      { id: "prestige", label: "Gamme prestige", delta: 760_000 },
    ],
  },
  {
    nom: "Menuiseries",
    dateLimite: "2026-12-30",
    options: [
      { id: "standard", label: "Bois traité", delta: 0 },
      { id: "alu", label: "Aluminium", delta: 540_000 },
    ],
  },
];

export default function MateriauxPage() {
  const { projet } = useProjetActif();
  const [choix, setChoix] = useState<Record<string, string>>({});

  const total = CATEGORIES.reduce((acc, cat) => {
    const id = choix[cat.nom] ?? "standard";
    const option = cat.options.find((o) => o.id === id);
    return acc + (option?.delta ?? 0);
  }, 0);

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Choix des matériaux</p>
      <h1 className="mt-2 font-display text-3xl">{projet.nom}</h1>

      <div className="mt-8 flex flex-col gap-8">
        {CATEGORIES.map((cat) => (
          <div key={cat.nom} className="rounded-2xl border border-ebene/10 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl">{cat.nom}</h2>
              <span className="font-mono-plan text-[11px] text-beton">Date limite : {new Date(cat.dateLimite).toLocaleDateString("fr-FR")}</span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {cat.options.map((o) => {
                const actif = (choix[cat.nom] ?? "standard") === o.id;
                return (
                  <button
                    key={o.id}
                    onClick={() => setChoix((c) => ({ ...c, [cat.nom]: o.id }))}
                    className={`rounded-xl border p-4 text-left ${actif ? "border-laterite bg-laterite/5" : "border-ebene/15"}`}
                  >
                    <p className="font-display text-base">{o.label}</p>
                    <p className="mt-1 font-mono-plan text-xs text-beton">{o.delta === 0 ? "Inclus" : `+${formatFcfa(o.delta)}`}</p>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-bleu-plan/30 bg-bleu-plan/5 p-6">
        <p className="font-mono-plan text-xs uppercase tracking-wider text-bleu-plan">Écart de prix total sur vos choix</p>
        <p className="mt-2 font-display text-2xl text-bleu-plan">+{formatFcfa(total)}</p>
      </div>
    </div>
  );
}
