import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { CardImage } from "@/components/ui/card-image";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Vidéos",
  description: "Vidéos de chantier et conseils — emplacements de démonstration, en attente des tournages réels.",
};

const VIDEOS = [
  { titre: "Visite du terrain", lieu: "Bingerville", image: IMAGES.terrain1 },
  { titre: "Coulage des fondations", lieu: "Yamoussoukro", image: IMAGES.chantier3 },
  { titre: "Montée des murs", lieu: "Bouaké", image: IMAGES.chantier4 },
  { titre: "Charpente et couverture", lieu: "Grand-Bassam", image: IMAGES.chantier8 },
  { titre: "Conseil : lire un devis", lieu: "Studio", image: IMAGES.planEtale },
  { titre: "Conseil : vérifier un terrain", lieu: "Studio", image: IMAGES.terrain6 },
  { titre: "Visite guidée, maison livrée", lieu: "Anyama", image: IMAGES.maisonBlancheModerne },
  { titre: "Entretien avec Florent", lieu: "Abidjan", image: IMAGES.interieur3 },
];

function IconePlay() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="1.2" />
      <path d="M9 7.5 L15 11 L9 14.5 Z" fill="currentColor" />
    </svg>
  );
}

export default function VideosPage() {
  return (
    <>
      <PageHero
        kicker="Vidéos"
        titre="Chantiers et conseils en images"
        description="Emplacements de démonstration : les tournages réels (drone, portraits, chantier, entretien) restent à planifier avec Florent."
        image={IMAGES.chantier9}
      />
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEOS.map((v) => (
            <div key={v.titre} className="group overflow-hidden rounded-xl card-elevated">
              <div className="relative">
                <CardImage src={v.image} ratio="aspect-video" className="rounded-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-ebene/85 via-ebene/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-ebene/60 px-3 py-1 font-mono-plan text-[11px] uppercase tracking-wider text-aubier backdrop-blur-sm">
                  Démonstration
                </span>
                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-aubier/90 text-ebene shadow">
                  <IconePlay />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h2 className="font-display text-lg text-aubier">{v.titre}</h2>
                  <p className="font-mono-plan text-xs text-aubier/70">{v.lieu}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-xl font-mono-plan text-xs text-beton">
          Aucune vidéo réelle n&apos;est intégrée dans cette démonstration. Les photos ci-dessus sont des images d&apos;illustration libres de droit, pas des captures de chantiers Ébène.
        </p>
      </section>
    </>
  );
}
