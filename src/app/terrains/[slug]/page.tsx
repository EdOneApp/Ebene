import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTerrainBySlug, TERRAINS } from "@/lib/demo-data";
import { formatEuroEquiv, formatFcfa } from "@/lib/utils";
import { Cote } from "@/components/ui/cote";
import { Badge } from "@/components/ui/badge";
import { CarteTerrain } from "@/components/terrains/carte-terrain";
import { FavoriBouton } from "@/components/terrains/favori-bouton";
import { CardImage } from "@/components/ui/card-image";
import { IMAGES } from "@/lib/images";

const IMAGE_PAR_TERRAIN: Record<string, string> = {
  "bingerville-1": IMAGES.terrain1,
  "anyama-1": IMAGES.pisteLateritique1,
  "bouake-1": IMAGES.terrain2,
  "yamoussoukro-1": IMAGES.terrain3,
  "grand-bassam-1": IMAGES.terrain4,
  "dabou-1": IMAGES.pisteLateritique2,
  "abidjan-songon-1": IMAGES.terrain5,
  "bonoua-1": IMAGES.terrain6,
  "daoukro-1": IMAGES.terrain7,
  "assinie-1": IMAGES.terrain8,
};

export function generateStaticParams() {
  return TERRAINS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const terrain = getTerrainBySlug(slug);
  if (!terrain) return {};
  return {
    title: `Terrain — ${terrain.ville}, ${terrain.quartier}`,
    description: `${terrain.surfaceM2} m² à ${terrain.ville}, ${terrain.quartier}. ${formatFcfa(terrain.prixFcfa)}.`,
  };
}

const STATUT_LABEL: Record<string, string> = {
  fourni: "Fourni",
  "en-verification": "En vérification",
  manquant: "Manquant",
};

const STATUT_TONE: Record<string, "neutre" | "laterite" | "bleu"> = {
  fourni: "neutre",
  "en-verification": "bleu",
  manquant: "laterite",
};

export default async function FicheTerrainPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const terrain = getTerrainBySlug(slug);
  if (!terrain) notFound();

  const proches = TERRAINS.filter(
    (t) => t.slug !== terrain.slug && (t.ville === terrain.ville || Math.abs(t.surfaceM2 - terrain.surfaceM2) <= 100)
  ).slice(0, 3);

  return (
    <section className="mx-auto max-w-6xl px-6 py-32 sm:px-12">
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Terrain</p>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <h1 className="font-display text-5xl">
          {terrain.ville} — {terrain.quartier}
        </h1>
        <div className="flex gap-6">
          <Cote label="Surface" value={`${terrain.surfaceM2} m²`} />
          <Cote label="Accès" value={terrain.acces} />
        </div>
      </div>

      <CardImage
        src={IMAGE_PAR_TERRAIN[terrain.slug] ?? IMAGES.terrain1}
        ratio="aspect-[21/9]"
        className="mt-10 rounded-2xl"
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <CarteTerrain ville={terrain.ville} quartier={terrain.quartier} />

        <div>
          <div className="rounded-2xl border border-bleu-plan/30 bg-bleu-plan/5 p-6">
            <p className="font-mono-plan text-xs uppercase tracking-wider text-bleu-plan">Prix</p>
            <p className="mt-2 font-display text-3xl text-bleu-plan">{formatFcfa(terrain.prixFcfa)}</p>
            <p className="mt-1 font-mono-plan text-xs text-beton">
              Soit environ {formatEuroEquiv(terrain.prixFcfa)} · estimation non contractuelle
            </p>
          </div>

          <h2 className="mt-10 font-display text-xl">Réseaux</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {terrain.reseaux.map((r) => (
              <Badge key={r}>{r}</Badge>
            ))}
          </div>

          <h2 className="mt-10 font-display text-xl">Documents</h2>
          <ul className="mt-3 divide-y divide-ebene/10">
            {terrain.documents.map((d) => (
              <li key={d.nom} className="flex items-center justify-between py-3">
                <span className="text-beton">{d.nom}</span>
                <Badge tone={STATUT_TONE[d.statut]}>{STATUT_LABEL[d.statut]}</Badge>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier"
            >
              Demander une visite
            </Link>
            <FavoriBouton slug={terrain.slug} />
          </div>

          <p className="mt-6 font-mono-plan text-[11px] text-beton">
            La position reste approximative. L&apos;adresse exacte est communiquée après la vérification des documents.
          </p>
        </div>
      </div>

      {proches.length > 0 && (
        <div className="mt-20 border-t border-ebene/10 pt-10">
          <h2 className="font-display text-2xl">Terrains proches</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {proches.map((t) => (
              <Link key={t.slug} href={`/terrains/${t.slug}`} className="card-elevated p-5">
                <h3 className="font-display text-lg">
                  {t.ville} — {t.quartier}
                </h3>
                <p className="mt-1 font-mono-plan text-xs text-beton">
                  {t.surfaceM2} m² · {formatFcfa(t.prixFcfa)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
