import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Badge } from "@/components/ui/badge";
import { CardImage } from "@/components/ui/card-image";
import { ARTICLES } from "@/lib/demo-data";
import { formatDate } from "@/lib/utils";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Journal",
  description: "Articles et guides : vérifier un terrain, lire un devis, construire depuis l'étranger, et plus.",
};

export const IMAGE_PAR_ARTICLE: Record<string, string> = {
  "verifier-un-terrain-avant-dacheter": IMAGES.terrain2,
  "budget-dune-maison-poste-par-poste": IMAGES.planOutils,
  "construire-depuis-letranger": IMAGES.aerien2,
  "lire-un-devis": IMAGES.planEtale,
  "choisir-son-carrelage": IMAGES.carrelage2,
  "les-etapes-du-permis-de-construire": IMAGES.planImmeuble,
  "pourquoi-un-architecte": IMAGES.planMains,
  "investir-dans-le-locatif-en-cote-divoire": IMAGES.maisonPiscineJardin,
};

export default function JournalPage() {
  const categories = Array.from(new Set(ARTICLES.map((a) => a.categorie)));

  return (
    <>
      <PageHero
        kicker="Journal"
        titre="Guides pour construire sereinement"
        description="Base du référencement du site : des réponses concrètes aux questions que vous nous posez le plus."
        image={IMAGES.planEtale}
      />
      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-12">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Badge key={c} tone="bleu">{c}</Badge>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {ARTICLES.slice()
            .sort((a, b) => (a.dateISO < b.dateISO ? 1 : -1))
            .map((article) => (
              <Link
                key={article.slug}
                href={`/journal/${article.slug}`}
                className="group flex flex-col gap-4 overflow-hidden rounded-2xl p-2 card-elevated"
              >
                <CardImage
                  src={IMAGE_PAR_ARTICLE[article.slug] ?? IMAGES.planMains}
                  ratio="aspect-[16/9]"
                  className="rounded-lg"
                />
                <div className="flex flex-col gap-2 px-2 pb-4">
                  <div className="flex items-center gap-3 font-mono-plan text-xs uppercase tracking-wider text-beton">
                    <span className="text-laterite">{article.categorie}</span>
                    <span>·</span>
                    <time dateTime={article.dateISO}>{formatDate(article.dateISO)}</time>
                  </div>
                  <h2 className="font-display text-xl group-hover:text-laterite">{article.titre}</h2>
                  <p className="text-sm text-beton">{article.resume}</p>
                </div>
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}
