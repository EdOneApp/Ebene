"use client";

import { useProjetActif } from "@/lib/projet-actif";
import { CONSTRUCTION_STAGES } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { cn, formatDate } from "@/lib/utils";

function dateEtape(debutISO: string, finISO: string, index: number, total: number) {
  const debut = new Date(debutISO).getTime();
  const fin = new Date(finISO).getTime();
  const t = (index + 1) / total;
  return new Date(debut + (fin - debut) * t).toISOString();
}

export default function EtapesPage() {
  const { projet } = useProjetActif();
  const etapeIndex = CONSTRUCTION_STAGES.findIndex((s) => s.id === projet.etapeActuelle);

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Étapes</p>
      <h1 className="mt-2 font-display text-3xl">Frise et calendrier — {projet.nom}</h1>
      <p className="mt-2 max-w-xl text-beton">
        Les dates réelles peuvent s&apos;écarter des dates prévues. Un retard est toujours expliqué au client, jamais seulement signalé.
      </p>

      <ol className="mt-10 flex flex-col gap-4">
        {CONSTRUCTION_STAGES.map((stage, i) => {
          const datePrevue = dateEtape(projet.dateDebutISO, projet.dateLivraisonPrevueISO, i, CONSTRUCTION_STAGES.length);
          const estTerminee = i < etapeIndex;
          const estEnCours = i === etapeIndex;
          const enRetard = estEnCours && new Date(datePrevue) < new Date("2026-12-28");

          return (
            <li key={stage.id} className={cn("rounded-2xl border p-5", estEnCours ? "border-laterite" : "border-ebene/10")}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono-plan text-xs text-beton">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="font-display text-xl">{stage.label}</h2>
                </div>
                <Badge tone={estTerminee ? "bleu" : estEnCours ? "laterite" : "neutre"}>
                  {estTerminee ? "terminée" : estEnCours ? "en cours" : "à venir"}
                </Badge>
              </div>

              <div className="mt-3 flex flex-wrap gap-4 font-mono-plan text-xs text-beton">
                <span>Date prévue : {formatDate(datePrevue)}</span>
                {estTerminee && <span>Date réelle : {formatDate(datePrevue)}</span>}
              </div>

              {enRetard && (
                <p className="mt-2 text-sm text-laterite">
                  Retard illustratif : approvisionnement en matériaux plus lent que prévu pour cette étape — équipe renforcée la semaine suivante.
                </p>
              )}

              <ul className="mt-3 flex flex-wrap gap-2">
                {stage.postes.map((t) => (
                  <li key={t} className="rounded-full border border-ebene/15 px-3 py-1 text-xs text-beton">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
