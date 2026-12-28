import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getModeleBySlug, MODELES } from "@/lib/demo-data";
import { formatEuroEquiv, formatFcfa } from "@/lib/utils";
import { Cote } from "@/components/ui/cote";
import { FicheModele3D } from "@/components/modeles/fiche-modele-3d";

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
    <section className="mx-auto max-w-6xl px-6 py-32 sm:px-12">
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Modèle de maison</p>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <h1 className="font-display text-5xl">{modele.nom}</h1>
        <div className="flex gap-6">
          <Cote label="Surface" value={`${modele.surfaceM2} m²`} />
          <Cote label="Pièces" value={`${modele.pieces}`} />
          <Cote label="Niveaux" value={`${modele.niveaux}`} />
        </div>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <FicheModele3D />

        <div>
          <p className="text-lg text-beton">{modele.description}</p>

          <div className="mt-8 rounded-2xl border border-bleu-plan/30 bg-bleu-plan/5 p-6">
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
              <Link key={m.slug} href={`/modeles/${m.slug}`} className="rounded-2xl border border-ebene/10 p-5 hover:border-laterite/50">
                <h3 className="font-display text-lg">{m.nom}</h3>
                <p className="mt-1 font-mono-plan text-xs text-beton">{m.pieces} pièces · {m.surfaceM2} m²</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
