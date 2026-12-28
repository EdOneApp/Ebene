import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { TerrainsListe } from "@/components/terrains/terrains-liste";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Terrains",
  description: "Terrains proposés, avec carte approximative et filtres par ville, surface, prix et statut des documents.",
};

export default function TerrainsPage() {
  return (
    <>
      <PageHero
        kicker="Terrains"
        titre="Dix terrains, des documents vérifiés"
        description="Chaque fiche indique le statut de chaque document : fourni, en vérification ou manquant. La position reste approximative tant que l'achat n'est pas engagé."
        image={IMAGES.terrain1}
      />
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-12">
        <TerrainsListe />
      </section>
    </>
  );
}
