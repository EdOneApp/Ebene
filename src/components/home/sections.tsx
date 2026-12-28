import Link from "next/link";
import { SERVICES, MODELES, REALISATIONS } from "@/lib/demo-data";
import { CONSTRUCTION_STAGES } from "@/lib/types";
import { CardImage } from "@/components/ui/card-image";
import { Badge } from "@/components/ui/badge";
import { IMAGES } from "@/lib/images";
import { formatFcfa } from "@/lib/utils";

export function ServicesMarquee() {
  const items = [...SERVICES, ...SERVICES];
  return (
    <section className="overflow-hidden border-y border-ebene/10 bg-ebene py-6" aria-label="Nos services">
      <div className="eb-marquee flex w-max gap-10">
        {items.map((s, i) => (
          <Link
            key={s.slug + i}
            href={`/services/${s.slug}`}
            className="flex shrink-0 items-center gap-3 font-display text-2xl uppercase text-aubier/80 transition-colors hover:text-laterite"
          >
            <span className="font-mono-plan text-xs text-laterite">{String(s.numero).padStart(2, "0")}</span>
            {s.nom}
            <span className="text-laterite/50">·</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Statement() {
  return (
    <section className="bg-aubier px-6 py-24 sm:px-12">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Notre méthode</p>
        <p className="mt-6 font-display text-3xl leading-tight sm:text-5xl">
          Le visiteur construit une maison en parcourant le site : il part d&apos;un terrain nu et arrive devant une
          maison livrée. <span className="eb-gold-text">De la terre au toit</span>, ce fil conducteur relie toutes
          les étapes — et toutes les pages.
        </p>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="bg-ebene px-6 py-24 text-aubier sm:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Méthode</p>
            <h2 className="mt-3 font-display text-4xl uppercase sm:text-5xl">Onze étapes, un seul fil</h2>
          </div>
          <Link href="/methode" className="font-mono-plan text-xs uppercase tracking-wider text-laterite underline">
            Voir le détail →
          </Link>
        </div>
        <ol className="no-scrollbar mt-12 flex gap-4 overflow-x-auto pb-4">
          {CONSTRUCTION_STAGES.map((s, i) => (
            <li
              key={s.id}
              className="min-w-[180px] shrink-0 rounded-2xl border border-aubier/10 bg-aubier/[0.03] p-5"
            >
              <span className="font-display text-3xl text-laterite/80">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 font-display text-lg uppercase">{s.label}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const MODELE_IMAGES: Record<string, string> = {
  latanier: IMAGES.maisonBlancBrun,
  acajou: IMAGES.maisonBlancheCiel,
  samba: IMAGES.maisonDeuxEtages,
  fraké: IMAGES.maisonPiscineJardin,
};

export function ModelesTeaser() {
  const modeles = MODELES.filter((m) => MODELE_IMAGES[m.slug]).slice(0, 4);
  return (
    <section className="bg-aubier px-6 py-24 sm:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Modèles</p>
            <h2 className="mt-3 font-display text-4xl uppercase sm:text-5xl">Huit modèles, un point de départ</h2>
          </div>
          <Link href="/modeles" className="font-mono-plan text-xs uppercase tracking-wider text-laterite underline">
            Tout le catalogue →
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {modeles.map((m) => (
            <Link key={m.slug} href={`/modeles/${m.slug}`} className="group overflow-hidden rounded-2xl p-2 card-elevated">
              <CardImage src={MODELE_IMAGES[m.slug]} ratio="aspect-[4/3]" className="rounded-lg" />
              <div className="px-2 py-3">
                <h3 className="font-display text-lg group-hover:text-laterite">{m.nom}</h3>
                <p className="mt-1 font-mono-plan text-xs text-beton">{m.pieces} pièces · {m.surfaceM2} m²</p>
                <p className="mt-1 font-mono-plan text-xs text-laterite">{formatFcfa(m.budgetMinFcfa)}+</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const FIGURES = [
  { n: "11", l: "étapes suivies pas à pas" },
  { n: "3,27 M", l: "FCFA, le budget publié par Florent pour sa maison de 2 pièces" },
  { n: "6", l: "réalisations livrées ou en cours" },
  { n: "100 %", l: "suivi possible à distance, depuis l'étranger" },
];

export function Figures() {
  return (
    <section className="bg-ebene px-6 py-24 text-aubier sm:px-12">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {FIGURES.map((f) => (
          <div key={f.l}>
            <p className="eb-gold-text font-display text-5xl">{f.n}</p>
            <p className="mt-3 text-sm text-aubier/70">{f.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FlorentTeaser() {
  return (
    <section className="eb-blueprint bg-aubier px-6 py-24 sm:px-12">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="eb-noise flex aspect-[4/5] items-center justify-center rounded-2xl border border-ebene/15 bg-ebene text-aubier">
          <p className="px-8 text-center font-mono-plan text-xs uppercase tracking-widest text-sable">
            Portrait — en attente des photos de Florent
          </p>
        </div>
        <div>
          <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Florent</p>
          <h2 className="mt-3 font-display text-4xl uppercase sm:text-5xl">D&apos;Observateur Ébène au constructeur</h2>
          <p className="mt-5 max-w-lg text-beton">
            De Bouaké aux plateaux télé, puis à la construction. Sa propre maison de deux pièces a coûté 3 273 950
            FCFA — publié en juillet 2024, devenu notre étude de cas la plus demandée.
          </p>
          <Link href="/florent" className="mt-8 inline-block rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-ebene">
            Découvrir Florent
          </Link>
        </div>
      </div>
    </section>
  );
}

const REALISATION_IMAGES: Record<string, string> = {
  "maison-florent-bouake": IMAGES.maisonBlancBrun,
  "villa-adjame": IMAGES.maisonDeuxEtages,
  "maison-grand-bassam": IMAGES.maisonPiscineJardin,
};

export function RealisationsTeaser() {
  const items = REALISATIONS.filter((r) => REALISATION_IMAGES[r.slug]);
  return (
    <section className="bg-ebene px-6 py-24 text-aubier sm:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Réalisations</p>
            <h2 className="mt-3 font-display text-4xl uppercase sm:text-5xl">Des chantiers livrés, en images</h2>
          </div>
          <Link href="/realisations" className="font-mono-plan text-xs uppercase tracking-wider text-laterite underline">
            Toutes les réalisations →
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {items.map((r) => (
            <Link key={r.slug} href={`/realisations/${r.slug}`} className="group overflow-hidden rounded-2xl border border-aubier/10 p-2 transition-colors hover:border-laterite/50">
              <CardImage src={REALISATION_IMAGES[r.slug]} ratio="aspect-[4/3]" className="rounded-lg" />
              <div className="px-2 py-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg group-hover:text-laterite">{r.titre}</h3>
                  <Badge tone={r.statut === "en-cours" ? "laterite" : "neutre"}>{r.statut === "en-cours" ? "En cours" : "Livrée"}</Badge>
                </div>
                <p className="mt-1 font-mono-plan text-xs text-aubier/60">{r.ville}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Diaspora() {
  return (
    <section className="bg-aubier px-6 py-24 sm:px-12">
      <div className="mx-auto max-w-4xl text-center">
        <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Diaspora</p>
        <h2 className="mt-3 font-display text-3xl uppercase sm:text-5xl">Construire sans être sur place</h2>
        <p className="mx-auto mt-5 max-w-xl text-beton">
          Photos et vidéos datées à chaque étape, dépenses justifiées poste par poste, contact direct avec l&apos;équipe
          — tout ce qu&apos;il faut pour suivre un chantier depuis la France ou ailleurs.
        </p>
        <Link href="/journal/construire-depuis-letranger" className="mt-8 inline-block font-mono-plan text-xs uppercase tracking-wider text-laterite underline">
          Lire le guide « Construire depuis l&apos;étranger »
        </Link>
      </div>
    </section>
  );
}

export function CallToAction() {
  return (
    <section className="eb-noise bg-nuit px-6 py-28 text-aubier sm:px-12">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-4xl uppercase sm:text-6xl">
          Votre <span className="eb-gold-text">tour</span> de construire
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-aubier/70">
          Huit écrans courts suffisent pour cadrer votre projet et recevoir une première estimation.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/devis" className="rounded-full bg-laterite px-7 py-3.5 font-mono-plan text-xs uppercase tracking-wider text-ebene">
            Démarrer ma demande de devis
          </Link>
          <Link href="/consultation" className="rounded-full border border-aubier/30 px-7 py-3.5 font-mono-plan text-xs uppercase tracking-wider">
            Réserver une consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
