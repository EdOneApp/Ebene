"use client";

import { CONSTRUCTION_STAGES, type Projet } from "@/lib/types";
import { formatDate, formatFcfa } from "@/lib/utils";
import { HouseCanvas } from "@/components/3d/house-canvas";
import { Cote } from "@/components/ui/cote";
import { cn } from "@/lib/utils";

export function FicheProjetClient({ projet }: { projet: Projet }) {
  const etapeIndex = CONSTRUCTION_STAGES.findIndex((s) => s.id === projet.etapeActuelle);
  const accent = projet.avancementPct < 30 ? "#1f3c5b" : projet.avancementPct < 70 ? "#c8b183" : "#b4472b";

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Fiche projet</p>
      <h1 className="mt-2 font-display text-3xl">{projet.nom}</h1>
      <p className="mt-2 text-beton">{projet.adresse}, {projet.ville}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-ebene/10 bg-ebene p-4">
          <HouseCanvas className="h-80 w-full" progress={projet.avancementPct / 100} autoRotate accent={accent} />
          <p className="mt-3 px-2 font-mono-plan text-[11px] text-sable">
            Couleur d&apos;avancement : {projet.avancementPct < 30 ? "démarrage" : projet.avancementPct < 70 ? "en cours" : "finitions"}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap gap-6">
            <Cote label="Avancement" value={`${projet.avancementPct} %`} />
            <Cote label="Budget total" value={formatFcfa(projet.budgetTotalFcfa)} />
            <Cote label="Début" value={formatDate(projet.dateDebutISO)} />
            <Cote label="Livraison prévue" value={formatDate(projet.dateLivraisonPrevueISO)} />
          </div>

          <div>
            <h2 className="font-display text-xl">Équipe</h2>
            <p className="mt-2 text-sm text-beton">Chef de chantier assigné, architecte référent et commercial suivent ce projet (détail en démonstration).</p>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="font-display text-2xl">Frise des étapes</h2>
        <ol className="mt-6 flex flex-wrap gap-2">
          {CONSTRUCTION_STAGES.map((s, i) => (
            <li
              key={s.id}
              className={cn(
                "rounded-full border px-4 py-2 font-mono-plan text-xs",
                i < etapeIndex && "border-bleu-plan/40 bg-bleu-plan/10 text-bleu-plan",
                i === etapeIndex && "border-laterite bg-laterite text-aubier",
                i > etapeIndex && "border-ebene/15 text-beton"
              )}
            >
              {String(i + 1).padStart(2, "0")} {s.label}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
