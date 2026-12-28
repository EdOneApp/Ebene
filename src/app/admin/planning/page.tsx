"use client";

import { PROJETS } from "@/lib/demo-data";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const DEBUT_GLOBAL = Math.min(...PROJETS.map((p) => new Date(p.dateDebutISO).getTime()));
const FIN_GLOBALE = Math.max(...PROJETS.map((p) => new Date(p.dateLivraisonPrevueISO).getTime()));
const ETENDUE = FIN_GLOBALE - DEBUT_GLOBAL;

export default function AdminPlanningPage() {
  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Planning</p>
      <h1 className="mt-2 font-display text-3xl">Calendrier des chantiers</h1>
      <p className="mt-2 max-w-xl text-beton">
        Vue simplifiée façon diagramme de Gantt, du début au jour de livraison prévu pour chaque projet.
      </p>

      <div className="mt-10 flex flex-col gap-5">
        {PROJETS.map((p) => {
          const debut = new Date(p.dateDebutISO).getTime();
          const fin = new Date(p.dateLivraisonPrevueISO).getTime();
          const left = ((debut - DEBUT_GLOBAL) / ETENDUE) * 100;
          const width = ((fin - debut) / ETENDUE) * 100;
          return (
            <div key={p.id}>
              <div className="flex items-center justify-between text-sm">
                <span>{p.nom}</span>
                <span className="font-mono-plan text-xs text-beton">
                  {formatDate(p.dateDebutISO)} → {formatDate(p.dateLivraisonPrevueISO)}
                </span>
              </div>
              <div className="relative mt-2 h-3 w-full rounded-full bg-ebene/5">
                <div
                  className="absolute h-3 rounded-full bg-bleu-plan"
                  style={{ left: `${left}%`, width: `${Math.max(2, width)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Badge tone="laterite">Conflit illustratif : chef de chantier partagé entre 2 projets en mars</Badge>
        <Badge tone="neutre">Aucune dépendance bloquante détectée sur les autres chantiers</Badge>
      </div>
    </div>
  );
}
