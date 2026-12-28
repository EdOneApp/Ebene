import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { SERVICES } from "@/lib/demo-data";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Services",
  description: "Sept offres, de la consultation à la construction complète, chacune avec son public, ses livrables et ses étapes.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        titre="Sept offres, une seule méthode"
        description="Chaque service répond à une situation précise. La liste est à confirmer par Florent avant mise en ligne publique."
        image={IMAGES.planMains}
      />
      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-12">
        <ol className="flex flex-col gap-4">
          {SERVICES.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex flex-col gap-3 rounded-2xl p-6 card-elevated sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-5">
                  <span className="font-mono-plan text-sm text-laterite">{String(service.numero).padStart(2, "0")}</span>
                  <div>
                    <h2 className="font-display text-2xl group-hover:text-laterite">{service.nom}</h2>
                    <p className="mt-1 max-w-xl text-beton">{service.accroche}</p>
                  </div>
                </div>
                <span className="font-mono-plan text-xs uppercase tracking-wider text-beton group-hover:text-laterite">
                  Découvrir →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
