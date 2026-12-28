import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { ConfigurateurClient } from "@/components/configurateur/configurateur-client";

export const metadata: Metadata = {
  title: "Configurateur 3D",
  description: "Composez votre maison en 3D : pièces, niveaux, toiture, façade, sols, et surface mise à jour en direct.",
};

export default function ConfigurateurPage() {
  return (
    <>
      <PageHero
        kicker="Configurateur"
        titre="Composez votre maison"
        description="Chaque choix met à jour la maquette 3D et l'estimation. L'estimation reste indicative et non contractuelle."
      />
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-12">
        <ConfigurateurClient />
      </section>
    </>
  );
}
