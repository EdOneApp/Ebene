import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Accessibilité",
  description: "Niveau atteint, limites, contact.",
};

export default function AccessibilitePage() {
  return (
    <>
      <PageHero kicker="Pages légales" titre="Accessibilité">
        <div className="mt-6 rounded-xl border border-laterite/40 bg-laterite/10 px-5 py-4 font-mono-plan text-xs uppercase tracking-wider text-laterite">
          Texte de démonstration — projet de rédaction, à faire relire par un juriste avant toute mise en ligne publique.
        </div>
      </PageHero>

      <section className="mx-auto max-w-3xl space-y-10 px-6 py-16 sm:px-12">
        <div>
          <h2 className="font-display text-2xl">Niveau visé</h2>
          <p className="mt-3 text-beton">
            Le site vise le niveau WCAG 2.2 AA : contraste suffisant des couleurs, focus clavier visible,
            navigation complète au clavier, compatibilité avec les lecteurs d&apos;écran, sous-titres sur les
            vidéos, zones tactiles d&apos;au moins 44 pixels, et un équivalent texte pour chaque scène 3D.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">État actuel</h2>
          <p className="mt-3 text-beton">
            Cette conformité est auto-évaluée dans le cadre de la démonstration : elle n&apos;a pas encore fait
            l&apos;objet d&apos;un audit externe. Un lien « Aller au contenu principal » est disponible en haut de
            chaque page, et un réglage « réduire les animations » permet de remplacer l&apos;accueil immersif par
            une version en défilement classique, décrite sur la page{" "}
            <Link href="/etats-demo" className="text-laterite underline">
              catalogue des états
            </Link>
            .
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">Limites connues</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-beton">
            <li>Les scènes 3D de l&apos;accueil n&apos;ont pas encore reçu un audit de contraste indépendant.</li>
            <li>Les sous-titres des vidéos ne sont pas encore produits, les vidéos étant elles-mêmes en attente de tournage (voir la page Vidéos).</li>
            <li>Les tableaux du dashboard administrateur n&apos;ont pas encore été testés avec l&apos;ensemble des lecteurs d&apos;écran courants.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl">Contact</h2>
          <p className="mt-3 text-beton">
            Pour signaler une difficulté d&apos;accès à ce site, écrivez à contact@ebene.myoctogone.com.
          </p>
        </div>
      </section>
    </>
  );
}
