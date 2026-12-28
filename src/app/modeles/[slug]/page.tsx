import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getModeleBySlug, MODELES } from "@/lib/demo-data";
import { formatEuroEquiv, formatFcfa } from "@/lib/utils";
import { Cote } from "@/components/ui/cote";
import { PageHero } from "@/components/ui/page-hero";
import { FicheModele3D } from "@/components/modeles/fiche-modele-3d";
import { IMAGES } from "@/lib/images";

const IMAGE_PAR_MODELE: Record<string, string> = {
  latanier: IMAGES.maisonBlancBrun,
  acajou: IMAGES.maisonBlancheCiel,
  iroko: IMAGES.maisonPatio,
  samba: IMAGES.maisonDeuxEtages,
  fraké: IMAGES.maisonPiscineJardin,
  tiama: IMAGES.maisonBlancheModerne,
  doussié: IMAGES.maisonBlancheCiel2,
  bété: IMAGES.maisonPiscineTransats,
};

export function generateStaticParams() {
  return MODELES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const modele = getModeleBySlug(slug);
  if (!modele) return {};
  return { title: modele.nom, description: modele.description };
}

export default async function FicheModelePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const modele = getModeleBySlug(slug);
  if (!modele) notFound();

  const proches = MODELES.filter((m) => m.slug !== modele.slug && Math.abs(m.pieces - modele.pieces) <= 1).slice(0, 3);

  return (
    <>
      <PageHero
        kicker="Modèle de maison"
        titre={modele.nom}
        description={modele.description}
        image={IMAGE_PAR_MODELE[modele.slug] ?? IMAGES.maisonBlancheCiel}
      >
        <div className="mt-6 flex flex-wrap gap-6">
          <Cote label="Surface" value={`${modele.surfaceM2} m²`} />
          <Cote label="Pièces" value={`${modele.pieces}`} />
          <Cote label="Niveaux" value={`${modele.niveaux}`} />
        </div>
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <FicheModele3D />

          <div>
            <div className="rounded-2xl border border-bleu-plan/30 bg-bleu-plan/5 p-6">
              <p className="font-mono-plan text-xs uppercase tracking-wider text-bleu-plan">Budget indicatif</p>
              <p className="mt-2 font-display text-3xl text-bleu-plan">
                {formatFcfa(modele.budgetMinFcfa)} — {formatFcfa(modele.budgetMaxFcfa)}
              </p>
              <p className="mt-1 font-mono-plan text-xs text-beton">
                Soit environ {formatEuroEquiv(modele.budgetMinFcfa)} à {formatEuroEquiv(modele.budgetMaxFcfa)} · estimation non contractuelle
              </p>
            </div>

            <h2 className="mt-10 font-display text-xl">Options</h2>
            <ul className="mt-3 space-y-2">
              {modele.options.map((o) => (
                <li key={o} className="text-beton">· {o}</li>
              ))}
            </ul>

            <Link
              href={`/devis?modele=${modele.slug}`}
              className="mt-10 inline-block rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier"
            >
              Partir de ce modèle
            </Link>
          </div>
        </div>

        {proches.length > 0 && (
          <div className="mt-20 border-t border-ebene/10 pt-10">
            <h2 className="font-display text-2xl">Modèles proches</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {proches.map((m) => (
                <Link key={m.slug} href={`/modeles/${m.slug}`} className="card-elevated p-5">
                  <h3 className="font-display text-lg">{m.nom}</h3>
                  <p className="mt-1 font-mono-plan text-xs text-beton">{m.pieces} pièces · {m.surfaceM2} m²</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
