import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { ModelesCatalogue } from "@/components/modeles/modeles-catalogue";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Modèles de maisons",
  description: "Catalogue filtrable par pièces, surface, niveaux, budget et usage — habiter ou louer.",
};

export default function ModelesPage() {
  return (
    <>
      <PageHero
        kicker="Modèles"
        titre="Huit modèles, un point de départ"
        description="Chaque modèle peut être adapté lors de la conception. Le bouton « Partir de ce modèle » préremplit votre devis."
        image={IMAGES.maisonDeuxEtages}
      />
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-12">
        <ModelesCatalogue />
      </section>
    </>
  );
}
