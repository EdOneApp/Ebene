import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Cote } from "@/components/ui/cote";
import { getServiceBySlug } from "@/lib/demo-data";
import { formatFcfa } from "@/lib/utils";
import { ConsultationBooking } from "@/components/consultation/consultation-booking";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Consultation",
  description: "Une heure pour cadrer votre projet de maison individuelle ou d'investissement locatif, sur rendez-vous.",
};

export default function ConsultationPage() {
  const service = getServiceBySlug("consultation");

  return (
    <>
      <PageHero
        kicker="Offre payante"
        titre="La consultation"
        description="Un entretien d'une heure pour cadrer le besoin, le budget et la marche à suivre — avant tout engagement."
        image={IMAGES.planOutils}
        enfants={
          <div className="mt-6 flex flex-wrap gap-6">
            <Cote label="Tarif" value={formatFcfa(200_000)} />
            <Cote label="Durée" value="≈ 1 heure" />
            <Cote label="Public" value="Maison individuelle · Investissement locatif" />
          </div>
        }
      />

      <section className="mx-auto grid max-w-5xl gap-12 px-6 py-16 sm:px-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="font-display text-2xl">Ce que vous obtenez</h2>
          <ul className="mt-4 space-y-2">
            {service?.livrables.map((item) => (
              <li key={item} className="text-beton">· {item}</li>
            ))}
          </ul>

          <p className="mt-8 font-mono-plan text-xs uppercase tracking-wider text-beton">
            Détails à confirmer avec Florent (durée exacte, contenu précis, déduction éventuelle — voir section 16 du cahier des charges).
          </p>

          {service && service.faq.length > 0 && (
            <>
              <h2 className="mt-12 font-display text-2xl">Questions fréquentes</h2>
              <div className="mt-4 divide-y divide-ebene/10">
                {service.faq.map((f) => (
                  <div key={f.q} className="py-4">
                    <p className="font-display text-lg">{f.q}</p>
                    <p className="mt-1 text-beton">{f.r}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          <p className="mt-10 text-beton">
            Vous préférez décrire votre projet par écrit ?{" "}
            <Link href="/devis" className="text-laterite underline underline-offset-4">
              Démarrez une demande de devis
            </Link>
            .
          </p>
        </div>

        <ConsultationBooking />
      </section>
    </>
  );
}
