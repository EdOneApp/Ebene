import type { Metadata } from "next";
import Link from "next/link";
import { Cote } from "@/components/ui/cote";
import { CardImage } from "@/components/ui/card-image";
import { Frise } from "@/components/content/frise";
import { formatFcfa } from "@/lib/utils";
import { IMAGES, img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Florent",
  description: "Le parcours de Florent Amany, d'Observateur Ébène au constructeur, et pourquoi il construit.",
};

const PARCOURS = [
  { numero: "01", titre: "Bouaké", description: "Naissance et enfance à Bouaké." },
  { numero: "02", titre: "Yamoussoukro", description: "Lycée scientifique de Yamoussoukro, puis BTS en électronique." },
  { numero: "03", titre: "2011", description: "Premières vidéos en ligne, sous le nom Observateur Ébène." },
  { numero: "04", titre: "Télévision", description: "Chroniqueur aux côtés de Cyril Hanouna." },
  { numero: "05", titre: "Cinéma", description: "Plusieurs films, dont un de Jean-Pascal Zadi en 2025 (titres à vérifier avant publication)." },
  { numero: "06", titre: "Construction", description: "Budget détaillé de sa maison de deux pièces publié en juillet 2024." },
];

export default function FlorentPage() {
  return (
    <>
      <section className="relative flex min-h-[72vh] flex-col items-start justify-end overflow-hidden px-6 pb-16 pt-32 sm:px-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img(IMAGES.planImmeuble, 1800)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ebene/85" />

        <div className="relative flex h-56 w-full max-w-md items-center justify-center rounded-2xl border border-aubier/20 bg-ebene/60 backdrop-blur-sm sm:h-72">
          <p className="px-6 text-center font-mono-plan text-xs uppercase tracking-wider text-sable">
            Portrait — en attente des photos de Florent
          </p>
        </div>
        <p className="relative mt-8 font-mono-plan text-xs uppercase tracking-widest text-laterite">Florent</p>
        <h1 className="relative mt-3 max-w-2xl font-display text-4xl text-aubier sm:text-6xl">
          D&apos;Observateur Ébène au constructeur
        </h1>
        <p className="relative mt-4 max-w-xl text-aubier/80">
          Les sources se contredisent sur son année de naissance et sur l&apos;orthographe de son nom
          (Amany ou Amani). Rien de cela n&apos;est publié avant sa confirmation.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-12">
        <h2 className="font-display text-2xl">Son parcours</h2>
        <div className="mt-8">
          <Frise items={PARCOURS} />
        </div>
      </section>

      <section className="border-y border-ebene/10 bg-ebene/[0.03] px-6 py-16 sm:px-12">
        <div className="mx-auto max-w-3xl">
          <p className="font-mono-plan text-xs uppercase tracking-wider text-beton">
            Texte à écrire à partir d&apos;un entretien avec Florent — version de démonstration
          </p>
          <h2 className="mt-4 font-display text-3xl">Pourquoi je construis</h2>
          <p className="mt-6 text-lg leading-relaxed text-beton">
            « J&apos;ai vu trop de familles perdre de l&apos;argent sur un terrain mal vérifié, ou sur un
            chantier qu&apos;elles ne pouvaient pas surveiller depuis l&apos;étranger. Construire ma propre
            maison m&apos;a appris ce qu&apos;un budget honnête doit contenir, poste par poste. Ébène,
            c&apos;est cette méthode mise à la disposition de chacun. »
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-12">
        <h2 className="font-display text-2xl">La maison à 5 000 €</h2>
        <p className="mt-3 max-w-2xl text-beton">
          En juillet 2024, Florent a publié le budget détaillé de sa maison de deux pièces. C&apos;est
          devenu notre étude de cas la plus demandée.
        </p>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <CardImage src={IMAGES.maisonBlancBrun} ratio="aspect-[4/3]" className="rounded-2xl" />
          <div className="flex flex-col justify-center gap-6">
            <div className="flex flex-wrap gap-8">
              <Cote label="Budget publié" value={formatFcfa(3_273_950)} />
              <Cote label="Date de publication" value="Juillet 2024" />
              <Cote label="Pièces" value="2" />
            </div>
            <Link
              href="/realisations/maison-florent-bouake"
              className="inline-block w-fit rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier"
            >
              Voir l&apos;étude de cas complète
            </Link>
          </div>
        </div>
        <p className="mt-3 font-mono-plan text-[11px] text-beton">Photo d&apos;illustration — pas la maison réelle de Florent.</p>
      </section>

      <section className="border-t border-ebene/10 px-6 py-16 sm:px-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-2xl">Vidéos, réseaux et équipe</h2>
          <p className="mt-3 max-w-2xl text-beton">
            Emplacements réservés, en attente des liens et accords officiels de Florent.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="card-elevated flex aspect-video items-center justify-center p-4 text-center">
              <span className="font-mono-plan text-xs uppercase tracking-wider text-beton">Vidéo officielle — à intégrer</span>
            </div>
            <div className="card-elevated flex aspect-video items-center justify-center p-4 text-center">
              <span className="font-mono-plan text-xs uppercase tracking-wider text-beton">Réseaux sociaux — à intégrer</span>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-xl card-elevated">
              <CardImage src={IMAGES.equipe1} ratio="aspect-video" className="rounded-none" />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ebene/80 via-ebene/10 to-transparent p-4">
                <span className="font-mono-plan text-xs uppercase tracking-wider text-aubier">
                  Équipe technique — photo d&apos;illustration, à présenter
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
