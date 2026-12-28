import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRealisationBySlug, REALISATIONS } from "@/lib/demo-data";
import { CONSTRUCTION_STAGES } from "@/lib/types";
import { Cote } from "@/components/ui/cote";
import { Badge } from "@/components/ui/badge";
import { HouseCanvas } from "@/components/3d/house-canvas";
import { AvantApres } from "@/components/realisations/avant-apres";
import { cn } from "@/lib/utils";
import { IMAGES } from "@/lib/images";

const AVANT_PAR_SLUG: Record<string, string> = {
  "maison-florent-bouake": IMAGES.chantier3,
  "villa-adjame": IMAGES.chantier6,
  "duplex-locatif-anyama": IMAGES.chantier4,
  "residence-yamoussoukro": IMAGES.chantier6,
  "maison-bingerville": IMAGES.chantier2,
  "maison-grand-bassam": IMAGES.chantier7,
};
const APRES_PAR_SLUG: Record<string, string> = {
  "maison-florent-bouake": IMAGES.maisonBlancBrun,
  "villa-adjame": IMAGES.maisonDeuxEtages,
  "duplex-locatif-anyama": IMAGES.maisonBlancheModerne,
  "residence-yamoussoukro": IMAGES.maisonBlancheCiel,
  "maison-bingerville": IMAGES.maisonLumiere,
  "maison-grand-bassam": IMAGES.maisonPiscineJardin,
};

export function generateStaticParams() {
  return REALISATIONS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const realisation = getRealisationBySlug(slug);
  if (!realisation) return {};
  return { title: realisation.titre, description: realisation.resume };
}

export default async function EtudeDeCasPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const realisation = getRealisationBySlug(slug);
  if (!realisation) notFound();

  const livree = realisation.statut === "livree";
  const houseProgress = livree ? 1 : 0.62;
  const stagesFaits = livree ? CONSTRUCTION_STAGES.length : Math.ceil(CONSTRUCTION_STAGES.length * 0.6);

  const proches = REALISATIONS.filter(
    (r) => r.slug !== realisation.slug && (r.ville === realisation.ville || r.statut === realisation.statut)
  ).slice(0, 3);

  return (
    <section className="mx-auto max-w-6xl px-6 py-32 sm:px-12">
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Étude de cas</p>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <h1 className="font-display text-5xl">{realisation.titre}</h1>
        <Badge tone={livree ? "bleu" : "laterite"}>{livree ? "Livrée" : "En cours"}</Badge>
      </div>
      <p className="mt-5 max-w-2xl text-lg text-beton">{realisation.resume}</p>

      <div className="mt-8 flex flex-wrap gap-6">
        <Cote label="Ville" value={realisation.ville} />
        <Cote label="Durée prévue" value={`${realisation.dureeMoisPrevue} mois`} />
        {realisation.dureeMoisReelle && <Cote label="Durée réelle" value={`${realisation.dureeMoisReelle} mois`} />}
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-ebene/10 bg-ebene p-4">
          <HouseCanvas className="h-[360px] w-full" progress={houseProgress} autoRotate />
          <p className="mt-3 font-mono-plan text-[11px] text-sable">
            Maquette 3D — avancement représentatif ({Math.round(houseProgress * 100)} %)
          </p>
        </div>

        <AvantApres
          ville={realisation.ville}
          avantImage={AVANT_PAR_SLUG[realisation.slug] ?? IMAGES.chantier1}
          apresImage={APRES_PAR_SLUG[realisation.slug] ?? IMAGES.maisonDusk}
        />
      </div>

      <div className="mt-16 border-t border-ebene/10 pt-10">
        <h2 className="font-display text-2xl">Frise du chantier</h2>
        <ol className="mt-6 flex flex-col gap-2">
          {CONSTRUCTION_STAGES.map((stage, i) => {
            const fait = i < stagesFaits;
            return (
              <li key={stage.id} className="flex items-center gap-4">
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono-plan text-[10px]",
                    fait ? "bg-laterite text-aubier" : "border border-beton/40 text-beton"
                  )}
                >
                  {i + 1}
                </span>
                <span className={cn("font-display text-lg", fait ? "text-ebene" : "text-beton")}>{stage.label}</span>
                <span className="hidden font-mono-plan text-xs text-beton sm:inline">
                  {stage.postes.join(" · ")}
                </span>
              </li>
            );
          })}
        </ol>
        {!livree && (
          <p className="mt-6 font-mono-plan text-xs text-beton">
            Étape en cours : {CONSTRUCTION_STAGES[Math.min(stagesFaits, CONSTRUCTION_STAGES.length - 1)].label}
          </p>
        )}
      </div>

      <div className="mt-12 rounded-2xl border border-bleu-plan/30 bg-bleu-plan/5 p-6">
        <p className="font-mono-plan text-xs uppercase tracking-wider text-bleu-plan">Budget</p>
        <p className="mt-2 text-beton">
          Coûts par poste communiqués uniquement avec l&apos;accord du client — non affichés dans cette démonstration.
        </p>
      </div>

      <div className="mt-14 flex flex-wrap gap-3">
        <Link href="/devis" className="rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier">
          Démarrer un projet similaire
        </Link>
        <Link href="/realisations" className="rounded-full border border-ebene/20 px-6 py-3 font-mono-plan text-xs uppercase tracking-wider">
          Toutes les réalisations
        </Link>
      </div>

      {proches.length > 0 && (
        <div className="mt-20 border-t border-ebene/10 pt-10">
          <h2 className="font-display text-2xl">Réalisations proches</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {proches.map((r) => (
              <Link key={r.slug} href={`/realisations/${r.slug}`} className="card-elevated p-5">
                <h3 className="font-display text-lg">{r.titre}</h3>
                <p className="mt-1 font-mono-plan text-xs text-beton">{r.ville}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
