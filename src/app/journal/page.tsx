import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Badge } from "@/components/ui/badge";
import { ARTICLES } from "@/lib/demo-data";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Journal",
  description: "Articles et guides : vérifier un terrain, lire un devis, construire depuis l'étranger, et plus.",
};

export default function JournalPage() {
  const categories = Array.from(new Set(ARTICLES.map((a) => a.categorie)));

  return (
    <>
      <PageHero
        kicker="Journal"
        titre="Guides pour construire sereinement"
        description="Base du référencement du site : des réponses concrètes aux questions que vous nous posez le plus."
      />
      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-12">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Badge key={c} tone="bleu">{c}</Badge>
          ))}
        </div>

        <ol className="mt-10 flex flex-col divide-y divide-ebene/10">
          {ARTICLES.slice()
            .sort((a, b) => (a.dateISO < b.dateISO ? 1 : -1))
            .map((article) => (
              <li key={article.slug}>
                <Link href={`/journal/${article.slug}`} className="group flex flex-col gap-2 py-8">
                  <div className="flex items-center gap-3 font-mono-plan text-xs uppercase tracking-wider text-beton">
                    <span className="text-laterite">{article.categorie}</span>
                    <span>·</span>
                    <time dateTime={article.dateISO}>{formatDate(article.dateISO)}</time>
                  </div>
                  <h2 className="font-display text-2xl group-hover:text-laterite">{article.titre}</h2>
                  <p className="max-w-2xl text-beton">{article.resume}</p>
                </Link>
              </li>
            ))}
        </ol>
      </section>
    </>
  );
}
