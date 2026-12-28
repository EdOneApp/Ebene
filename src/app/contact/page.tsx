import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Formulaire, WhatsApp et e-mail pour joindre l'équipe Ébène.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        titre="Parlons de votre projet"
        description="Par formulaire, WhatsApp ou e-mail — choisissez ce qui vous convient."
      />
      <section className="mx-auto grid max-w-5xl gap-12 px-6 py-16 sm:px-12 lg:grid-cols-[1.1fr_0.9fr]">
        <ContactForm />

        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-ebene/10 p-6">
            <p className="font-mono-plan text-xs uppercase tracking-wider text-beton">WhatsApp</p>
            <p className="mt-2 text-beton">Numéro à confirmer avec Florent — voir section 16 du cahier des charges. Canal privilégié par la diaspora.</p>
          </div>
          <div className="rounded-2xl border border-ebene/10 p-6">
            <p className="font-mono-plan text-xs uppercase tracking-wider text-beton">E-mail</p>
            <p className="mt-2 font-mono-plan text-sm text-bleu-plan">contact@ebene.myoctogone.com</p>
            <p className="mt-1 text-sm text-beton">Adresse de démonstration, à confirmer avant mise en ligne publique.</p>
          </div>
          <div className="rounded-2xl border border-bleu-plan/30 bg-bleu-plan/5 p-6">
            <p className="font-mono-plan text-xs uppercase tracking-wider text-bleu-plan">En production</p>
            <p className="mt-2 text-beton">
              Ce formulaire routerait les messages vers la boîte commune de l&apos;équipe (module « Messages et rendez-vous » du dashboard administrateur).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
