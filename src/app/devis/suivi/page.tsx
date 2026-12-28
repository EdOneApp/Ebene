import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/page-hero";
import { SuiviClient } from "@/components/devis/suivi-client";

export const metadata: Metadata = {
  title: "Suivi de ma demande",
  description: "Suivez l'état de votre demande de devis grâce à son numéro de dossier.",
};

export default function SuiviPage() {
  return (
    <>
      <PageHero kicker="Suivi" titre="Où en est ma demande ?" description="Entrez votre numéro de dossier, reçu après l'envoi." />
      <section className="mx-auto max-w-3xl px-6 py-16 sm:px-12">
        <Suspense>
          <SuiviClient />
        </Suspense>
      </section>
    </>
  );
}
