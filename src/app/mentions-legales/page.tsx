import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeur, immatriculation, directeur de publication, hébergeur et contact.",
};

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero kicker="Pages légales" titre="Mentions légales">
        <div className="mt-6 rounded-xl border border-laterite/40 bg-laterite/10 px-5 py-4 font-mono-plan text-xs uppercase tracking-wider text-laterite">
          Texte de démonstration — projet de rédaction, à faire relire par un juriste avant toute mise en ligne publique.
        </div>
      </PageHero>

      <section className="mx-auto max-w-3xl space-y-10 px-6 py-16 sm:px-12">
        <div>
          <h2 className="font-display text-2xl">Éditeur du site</h2>
          <p className="mt-3 text-beton">
            Raison sociale : [à compléter — société, forme juridique].<br />
            Immatriculation : [à compléter — numéro RCCM ou équivalent].<br />
            Adresse : [à compléter].<br />
            Contact : contact@ebene.myoctogone.com
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">Directeur de publication</h2>
          <p className="mt-3 text-beton">
            [À confirmer avec Florent — voir le point « Accord sur l&apos;usage de son nom, de son image et du nom « Ébène » » de la section 16 du cahier des charges].
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">Hébergement</h2>
          <p className="mt-3 text-beton">
            Démonstration hébergée via GitHub Pages. Hébergeur de production : [à confirmer].
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">Propriété intellectuelle</h2>
          <p className="mt-3 text-beton">
            Les modèles 3D, plans et rendus créés pour Ébène restent la propriété du client une fois cédés, selon les
            conditions convenues. Les contenus de cette démonstration sont fictifs et ne constituent pas une offre
            commerciale réelle.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">Contact</h2>
          <p className="mt-3 text-beton">
            Pour toute question sur ces mentions : contact@ebene.myoctogone.com.
          </p>
        </div>
      </section>
    </>
  );
}
