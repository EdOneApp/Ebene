import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/page-hero";
import { DevisWizard } from "@/components/devis/devis-wizard";

export const metadata: Metadata = {
  title: "Demande de devis",
  description: "Huit écrans courts pour cadrer votre projet. Brouillon enregistré automatiquement, numéro de dossier à la fin.",
};

export default function DevisPage() {
  return (
    <>
      <PageHero
        kicker="Devis"
        titre="Votre demande, en huit écrans"
        description="Chaque réponse affine l'estimation. Vous pouvez revenir en arrière à tout moment avant l'envoi."
      />
      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-12">
        <Suspense>
          <DevisWizard />
        </Suspense>
      </section>
    </>
  );
}
