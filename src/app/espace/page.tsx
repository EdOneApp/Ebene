"use client";

import Link from "next/link";
import { useProjetActif } from "@/lib/projet-actif";
import { CONSTRUCTION_STAGES } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { HouseCanvas } from "@/components/3d/house-canvas";
import { Cote } from "@/components/ui/cote";

export default function EspaceAccueilPage() {
  const { projet } = useProjetActif();
  const etapeIndex = CONSTRUCTION_STAGES.findIndex((s) => s.id === projet.etapeActuelle);
  const etape = CONSTRUCTION_STAGES[etapeIndex];
  const actions = etape.postes.slice(0, 3).map((p) => `Valider l'avancement du poste « ${p} »`);

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Accueil</p>
      <h1 className="mt-2 font-display text-3xl">Bonjour, {projet.client}</h1>
      <p className="mt-2 text-beton">
        {projet.nom} · {projet.ville} — livraison prévue le {formatDate(projet.dateLivraisonPrevueISO)}.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-2xl border border-ebene/10 bg-ebene p-4">
          <HouseCanvas className="h-72 w-full" progress={projet.avancementPct / 100} autoRotate />
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap gap-6">
            <Cote label="Avancement global" value={`${projet.avancementPct} %`} />
            <Cote label="Étape en cours" value={etape.label} />
            <Cote label="Budget total" value={`${(projet.budgetTotalFcfa / 1_000_000).toFixed(1)} M FCFA`} />
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-ebene/10">
            <div className="h-full bg-laterite" style={{ width: `${projet.avancementPct}%` }} />
          </div>

          <div>
            <h2 className="font-display text-xl">Actions à faire</h2>
            <ul className="mt-3 space-y-2">
              {actions.map((a) => (
                <li key={a} className="flex items-center gap-2 text-sm text-beton">
                  <span className="h-1.5 w-1.5 rounded-full bg-laterite" /> {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/espace/journal-de-chantier" className="rounded-full bg-laterite px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider text-aubier">
              Voir les dernières photos
            </Link>
            <Link href={`/espace/projets/${projet.id}`} className="rounded-full border border-ebene/20 px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider">
              Fiche projet complète
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
