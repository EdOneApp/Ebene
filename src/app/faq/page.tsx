import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description: "Réponses par thème : construire à distance, terrain, budget, devis et consultation, démonstration.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        kicker="FAQ"
        titre="Questions fréquentes"
        description="Les réponses les plus utiles, classées par thème. Cliquez sur une question pour la déplier."
        image={IMAGES.interieur2}
      />
      <section className="mx-auto max-w-3xl px-6 py-16 sm:px-12">
        <FaqAccordion />

        <p className="mt-16 border-t border-ebene/10 pt-8 text-beton">
          Une autre question ?{" "}
          <Link href="/contact" className="text-laterite underline underline-offset-4">
            Contactez-nous
          </Link>
          .
        </p>
      </section>
    </>
  );
}
