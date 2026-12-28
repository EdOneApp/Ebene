import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, getArticleBySlug } from "@/lib/demo-data";
import { formatDate } from "@/lib/utils";
import { PageHero } from "@/components/ui/page-hero";
import { IMAGES } from "@/lib/images";
import { IMAGE_PAR_ARTICLE } from "../page";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return { title: article.titre, description: article.resume };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const proches = ARTICLES.filter((a) => a.slug !== article.slug && a.categorie === article.categorie).slice(0, 3);

  return (
    <>
      <PageHero
        kicker={article.categorie}
        titre={article.titre}
        description={article.resume}
        image={IMAGE_PAR_ARTICLE[article.slug] ?? IMAGES.planMains}
      >
        <time dateTime={article.dateISO} className="mt-4 block font-mono-plan text-xs text-aubier/70">
          {formatDate(article.dateISO)}
        </time>
      </PageHero>

      <article className="mx-auto max-w-3xl px-6 py-16 sm:px-12">
        <div className="flex flex-col gap-5">
          {article.contenu.map((paragraphe, i) => (
            <p key={i} className="text-base leading-relaxed text-ebene/90">
              {paragraphe}
            </p>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap gap-3 border-t border-ebene/10 pt-10">
          <Link href="/devis" className="rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier">
            Demander un devis
          </Link>
          <Link href="/consultation" className="rounded-full border border-ebene/20 px-6 py-3 font-mono-plan text-xs uppercase tracking-wider">
            Prendre une consultation
          </Link>
        </div>

        {proches.length > 0 && (
          <div className="mt-16 border-t border-ebene/10 pt-10">
            <h2 className="font-display text-xl">Articles proches</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {proches.map((a) => (
                <Link key={a.slug} href={`/journal/${a.slug}`} className="card-elevated p-4">
                  <p className="font-display text-lg group-hover:text-laterite">{a.titre}</p>
                  <p className="mt-1 font-mono-plan text-xs text-beton">{formatDate(a.dateISO)}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}
