import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { getServiceBySlug, SERVICES } from "@/lib/demo-data";
import { IMAGES } from "@/lib/images";

const HERO_PAR_NUMERO: Record<number, string> = {
  1: IMAGES.planMains,
  2: IMAGES.terrain3,
  3: IMAGES.planFenetres,
  4: IMAGES.chantier1,
  5: IMAGES.chantier6,
  6: IMAGES.maisonPiscineJardin,
  7: IMAGES.interieur1,
};

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return { title: service.nom, description: service.accroche };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero
        kicker={`Service ${String(service.numero).padStart(2, "0")} / 07`}
        titre={service.nom}
        description={service.accroche}
        image={HERO_PAR_NUMERO[service.numero] ?? IMAGES.planMains}
      >
        <p className="mt-6 max-w-xl font-mono-plan text-xs uppercase tracking-wider text-aubier/80">
          Pour : {service.public}
        </p>
      </PageHero>

      <section className="mx-auto grid max-w-5xl gap-8 px-6 py-16 sm:px-12 lg:grid-cols-2">
        <div className="card-elevated p-7">
          <h2 className="font-display text-2xl">Ce qui est inclus</h2>
          <ul className="mt-4 space-y-2">
            {service.inclus.map((item) => (
              <li key={item} className="flex gap-2 text-beton">
                <span className="text-laterite">+</span> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="card-elevated p-7">
          <h2 className="font-display text-2xl">Ce qui ne l&apos;est pas</h2>
          <ul className="mt-4 space-y-2">
            {service.exclus.map((item) => (
              <li key={item} className="flex gap-2 text-beton">
                <span className="text-beton">−</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-ebene/10 bg-ebene/[0.03] px-6 py-16 sm:px-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-2xl">Les étapes</h2>
          <ol className="mt-6 flex flex-wrap gap-3">
            {service.etapes.map((etape, i) => (
              <li key={etape} className="flex items-center gap-3 rounded-full border border-bleu-plan/30 px-4 py-2 font-mono-plan text-xs text-bleu-plan">
                <span>{String(i + 1).padStart(2, "0")}</span>
                {etape}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-12">
        <h2 className="font-display text-2xl">Livrables</h2>
        <ul className="mt-4 space-y-2">
          {service.livrables.map((item) => (
            <li key={item} className="text-beton">· {item}</li>
          ))}
        </ul>

        <h2 className="mt-14 font-display text-2xl">Questions fréquentes</h2>
        <div className="mt-6 flex flex-col gap-3">
          {service.faq.map((f) => (
            <div key={f.q} className="card-elevated p-5">
              <p className="font-display text-lg">{f.q}</p>
              <p className="mt-2 text-beton">{f.r}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap gap-3">
          <Link href="/devis" className="rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier">
            Demander un devis
          </Link>
          <Link href="/services" className="rounded-full border border-ebene/20 px-6 py-3 font-mono-plan text-xs uppercase tracking-wider">
            Tous les services
          </Link>
        </div>
      </section>
    </>
  );
}
