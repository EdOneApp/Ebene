"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Check, ArrowRight, ArrowUpRight, MoveHorizontal, Video, ShieldCheck, MonitorPlay, Clapperboard } from "lucide-react";
import { Reveal, SplitWords } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Marquee } from "@/components/ui/marquee";
import { Counter } from "@/components/ui/counter";
import { BeforeAfter } from "@/components/ui/before-after";
import { CIMap } from "@/components/ui/ci-map";
import { IllustrationNote } from "@/components/ui/illustration-note";
import { CardImage } from "@/components/ui/card-image";
import { Badge } from "@/components/ui/badge";
import { POLES, STEPS, ZONES, RENOVATIONS, SERVICES_MARQUEE_ITEMS, TERRAINS_COUNT } from "@/lib/home-data";
import { REALISATIONS } from "@/lib/demo-data";
import { IMAGES } from "@/lib/images";

export function ServicesMarquee() {
  return (
    <div className="border-y border-ebene/10 bg-laterite py-6 text-ebene">
      <Marquee items={SERVICES_MARQUEE_ITEMS} />
    </div>
  );
}

export function Statement() {
  return (
    <section className="relative overflow-hidden bg-aubier py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <Eyebrow>Ébène</Eyebrow>
        <h2 className="max-w-6xl font-display text-[clamp(34px,5.4vw,84px)] font-semibold uppercase leading-[1] text-ebene">
          <SplitWords text="Un seul interlocuteur pour acheter votre terrain, bâtir votre maison" />
          <SplitWords text="et vous remettre les clés." className="text-laterite" delay={0.5} />
        </h2>
        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5 md:col-start-6">
            <p className="text-lg leading-relaxed text-ebene/80">
              De la terre au toit, un fil conducteur relie toutes les pages : le visiteur part d&apos;un terrain nu et
              arrive devant une maison livrée, aux côtés d&apos;<strong className="text-ebene">Observateur Ébène</strong>.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-3">
            <ul className="space-y-3 text-sm font-medium text-ebene">
              {["Terrains dans dix villes", "Construction clé en main", "Suivi de chantier à distance", "Finitions et décoration"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-laterite/20 text-laterite">
                    <Check size={14} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Poles() {
  return (
    <section className="relative bg-aubier pb-28 md:pb-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Nos trois pôles</Eyebrow>
            <h2 className="font-display text-[clamp(40px,6vw,92px)] font-bold uppercase leading-[0.92] text-ebene">
              Terrain. Construction.
              <br />
              <span className="text-laterite/40 [-webkit-text-stroke:1.5px_var(--color-laterite)]">Finitions.</span>
            </h2>
          </div>
          <p className="max-w-sm text-ebene/70">Trois métiers, une même exigence : que votre investissement soit sûr, solide et beau.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {POLES.map((p, i) => (
            <PoleCard key={p.id} pole={p} i={i} />
          ))}
        </div>
        <IllustrationNote />
      </div>
    </section>
  );
}

function PoleCard({ pole, i }: { pole: (typeof POLES)[number]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 90, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.2, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={pole.href} className="group relative flex h-[560px] flex-col justify-end overflow-hidden rounded-[32px] bg-nuit p-7 text-white md:h-[640px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={pole.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-nuit via-nuit/40 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
        <span className="absolute left-7 top-6 font-display text-[110px] font-bold leading-none text-white/15 transition-colors duration-500 group-hover:text-laterite/60">{pole.index}</span>
        <span className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-white/10 backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:bg-laterite group-hover:text-ebene">
          <ArrowUpRight size={20} />
        </span>
        <div className="relative">
          <h3 className="font-display text-5xl font-bold uppercase">{pole.title}</h3>
          <p className="mt-2 text-laterite">{pole.line}</p>
          <div className="grid grid-rows-[0fr] transition-all duration-700 ease-out group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <p className="mt-4 text-sm leading-relaxed text-aubier/80">{pole.pitch}</p>
            </div>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {pole.items.map((t) => (
              <li key={t} className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium backdrop-blur">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </motion.div>
  );
}

export function Process() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    function measure() {
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    }
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Le défilement horizontal est obtenu avec `position: sticky` (CSS) + une valeur
  // liée au scroll (motion), jamais avec le pin DOM de GSAP ScrollTrigger : ce dernier
  // déplace lui-même des nœuds hors du contrôle de React, ce qui provoque un conflit
  // (`removeChild`) quand on change de page pendant que la section est montée.
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section ref={wrap} className="eb-noise relative overflow-hidden bg-ebene text-white md:h-[400vh]">
      <div className="eb-blueprint absolute inset-0 opacity-60" />
      <div className="md:sticky md:top-0 md:flex md:h-screen md:items-center md:overflow-hidden">
      <motion.div
        ref={track}
        style={{ x }}
        className="relative flex flex-col gap-6 px-5 py-24 md:h-auto md:w-max md:flex-row md:items-center md:gap-8 md:px-[8vw] md:py-0"
      >
        <div className="md:w-[34vw] md:shrink-0 md:pr-10">
          <Eyebrow light>La méthode Ébène</Eyebrow>
          <h2 className="font-display text-[clamp(44px,6vw,96px)] font-bold uppercase leading-[0.9]">
            Du terrain
            <br />
            <span className="eb-gold-text">aux clés</span>
            <br />
            en 5 étapes
          </h2>
          <p className="mt-6 max-w-sm text-aubier/70">Chaque étape est validée avec vous avant de passer à la suivante. Vous savez toujours où en est votre projet.</p>
        </div>
        {STEPS.map((s, i) => (
          <article key={s.n} className="group relative overflow-hidden rounded-[30px] bg-nuit/60 ring-1 ring-white/10 md:h-[68vh] md:w-[30vw] md:min-w-[360px] md:shrink-0">
            <div className="relative h-60 overflow-hidden md:h-[58%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image} alt="" className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-nuit/90 to-transparent" />
              <span className="absolute bottom-3 left-6 font-display text-8xl font-bold leading-none text-laterite">{s.n}</span>
            </div>
            <div className="p-6 md:p-8">
              <h3 className="font-display text-3xl font-semibold uppercase">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-aubier/70">{s.text}</p>
            </div>
            {i < STEPS.length - 1 && <ArrowRight className="absolute right-6 top-6 hidden text-laterite md:block" />}
          </article>
        ))}
        <div className="flex items-center md:w-[26vw] md:shrink-0 md:justify-center">
          <MagneticButton href="/devis">
            Lancer mon projet <ArrowRight size={16} />
          </MagneticButton>
        </div>
      </motion.div>
      </div>
    </section>
  );
}

export function Lotissements() {
  return (
    <section className="relative bg-aubier py-28 md:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Terrains disponibles</Eyebrow>
          <h2 className="font-display text-[clamp(40px,5.6vw,84px)] font-bold uppercase leading-[0.92] text-ebene">
            Dix villes,
            <br />
            <span className="text-laterite">un terrain pour vous.</span>
          </h2>
          <p className="mt-6 max-w-md text-ebene/70">
            Yamoussoukro, Bouaké, Anyama et sept autres villes : des parcelles pour une résidence, un investissement ou
            une maison de vacances. Documents, prix et surfaces détaillés par fiche.
          </p>
          <div className="mt-10 space-y-3">
            {ZONES.map((z, i) => (
              <Reveal key={z.slug} delay={i * 0.08}>
                <Link href={`/terrains/${z.slug}`} className="group flex items-center gap-5 rounded-3xl bg-white/60 p-3 pr-6 ring-1 ring-ebene/8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(25,18,13,.6)]">
                  <span className="h-20 w-24 shrink-0 overflow-hidden rounded-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={z.cover} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-mono-plan text-[10px] font-semibold uppercase tracking-[0.25em] text-beton">{z.region}</span>
                    <span className="block font-display text-3xl font-semibold uppercase text-ebene">{z.city}</span>
                  </span>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-aubier text-ebene transition-all duration-500 group-hover:bg-laterite">
                    <ArrowRight size={18} />
                  </span>
                </Link>
              </Reveal>
            ))}
            <Link href="/terrains" className="inline-block font-mono-plan text-xs uppercase tracking-wider text-laterite underline">
              Les {TERRAINS_COUNT} terrains →
            </Link>
          </div>
        </div>
        <Reveal className="lg:col-span-7" y={60}>
          <CIMap className="aspect-square w-full" />
        </Reveal>
      </div>
    </section>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const inset = useTransform(scrollYProgress, [0, 0.4], [12, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.4], [40, 0]);
  const clip = useTransform([inset, radius] as never, ([i, r]: number[]) => `inset(${i}% ${i}% ${i}% ${i}% round ${r}px)`);
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <section ref={ref} className="relative h-[140svh] bg-aubier">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0 bg-nuit">
          <motion.video style={{ y }} className="h-[120%] w-full object-cover" src="/media/video/crane-sunset.mp4" poster="/media/video/crane-sunset.jpg" autoPlay muted loop playsInline />
          <div className="absolute inset-0 bg-gradient-to-t from-nuit via-nuit/20 to-nuit/40" />
          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto w-full max-w-[1400px] px-5 pb-16 md:px-8 md:pb-24">
              <p className="mb-6 font-mono-plan text-[11px] font-semibold uppercase tracking-[0.32em] text-laterite">Notre promesse</p>
              <h2 className="max-w-5xl font-display text-[clamp(40px,7vw,118px)] font-bold uppercase leading-[0.9] text-white">
                <SplitWords text="Bâtir, c'est notre façon" />
                <SplitWords text="de tenir parole." className="eb-gold-text" delay={0.3} />
              </h2>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Figures() {
  const items = [
    { v: 10, s: "", l: "villes où trouver un terrain vérifié" },
    { v: 7, s: "", l: "services, du foncier aux finitions" },
    { v: 3.27, s: " M", d: 2, l: "FCFA, le budget publié par Florent pour sa maison de 2 pièces" },
    { v: 1, s: "", l: "seul interlocuteur, du terrain aux clés" },
  ];
  return (
    <section className="bg-aubier pb-10">
      <div className="mx-auto grid max-w-[1400px] gap-px overflow-hidden rounded-[32px] bg-ebene/10 px-0 sm:grid-cols-2 lg:grid-cols-4 md:mx-8">
        {items.map((it) => (
          <div key={it.l} className="bg-aubier p-8 md:p-10">
            <p className="font-display text-[clamp(56px,6vw,96px)] font-bold leading-none text-ebene">
              <Counter to={it.v} decimals={it.d ?? 0} suffix={it.s} />
            </p>
            <p className="mt-3 max-w-[22ch] text-sm text-ebene/70">{it.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Renovation() {
  const r = RENOVATIONS[1];
  return (
    <section className="relative bg-aubier py-28 md:py-40">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 md:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7" y={60}>
          <BeforeAfter before={r.before} after={r.after} label={r.title} />
        </Reveal>
        <div className="lg:col-span-5">
          <Eyebrow>Finitions et rénovation</Eyebrow>
          <h2 className="font-display text-[clamp(40px,5vw,78px)] font-bold uppercase leading-[0.92] text-ebene">
            Glissez.
            <br />
            <span className="text-laterite">Constatez.</span>
          </h2>
          <p className="mt-6 max-w-md text-ebene/70">Réhabilitation, modernisation, choix des matériaux : faites glisser le curseur pour voir ce qu&apos;une finition peut changer.</p>
          <div className="mt-8">
            <MagneticButton href="/services/finitions-et-decoration" variant="dark">
              Voir le service <ArrowRight size={16} />
            </MagneticButton>
          </div>
          <IllustrationNote />
        </div>
      </div>
    </section>
  );
}

export function Diaspora() {
  const points = [
    { icon: Video, t: "Visites en vidéo", d: "Le terrain montré en direct, à distance." },
    { icon: ShieldCheck, t: "Achat sécurisé", d: "Papiers vérifiés avant tout engagement." },
    { icon: MonitorPlay, t: "Suivi de chantier", d: "Photos et vidéos datées à chaque étape." },
  ];
  return (
    <section className="eb-noise relative overflow-hidden bg-nuit py-28 text-white md:py-40">
      <div className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-laterite/15 blur-[160px]" />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <Eyebrow light>Diaspora</Eyebrow>
          <h2 className="font-display text-[clamp(40px,5.6vw,88px)] font-bold uppercase leading-[0.92]">
            Vous êtes loin.
            <br />
            <span className="eb-gold-text">Votre maison avance.</span>
          </h2>
          <p className="mt-6 max-w-md text-aubier/70">
            Paris, Montréal, New York ou Dakar : achetez votre terrain et suivez la construction de votre maison sans
            prendre l&apos;avion à chaque étape.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {points.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.08} className="rounded-3xl bg-white/[.05] p-5 ring-1 ring-white/10">
                <p.icon className="text-laterite" />
                <p className="mt-4 font-semibold">{p.t}</p>
                <p className="mt-1 text-sm text-aubier/60">{p.d}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <MagneticButton href="/diaspora">
              Construire depuis l&apos;étranger <ArrowRight size={16} />
            </MagneticButton>
          </div>
        </div>
        <div className="relative h-[560px]">
          <motion.div initial={{ opacity: 0, rotate: -6, y: 60 }} whileInView={{ opacity: 1, rotate: -4, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }} className="absolute left-0 top-0 h-[70%] w-[72%] overflow-hidden rounded-[30px] shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/photos/video-call.jpg" alt="" className="h-full w-full object-cover" loading="lazy" />
          </motion.div>
          <motion.div initial={{ opacity: 0, rotate: 8, y: 80 }} whileInView={{ opacity: 1, rotate: 5, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }} className="absolute bottom-0 right-0 h-[66%] w-[52%] overflow-hidden rounded-[30px] ring-8 ring-nuit">
            <video src="/media/video/villa-top.mp4" poster="/media/video/villa-top.jpg" className="h-full w-full object-cover" autoPlay muted loop playsInline />
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-nuit/70 px-3 py-1.5 text-[11px] font-semibold backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" /> En direct du chantier
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function FlorentSection() {
  return (
    <section className="relative overflow-hidden bg-aubier py-28 md:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-10">
        <Marquee items={["Observateur Ébène", "Florent Amany", "Bouaké", "Yamoussoukro", "Construction"]} className="text-ebene/[.07]" />
      </div>
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 md:px-8 lg:grid-cols-12">
        <div className="relative mx-auto lg:col-span-5">
          <motion.div initial={{ y: 80, rotate: -8, opacity: 0 }} whileInView={{ y: 0, rotate: -3, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} className="relative h-[600px] w-[300px] rounded-[48px] bg-nuit p-3 shadow-[0_50px_80px_-40px_rgba(25,18,13,.8)]">
            <div className="relative h-full w-full overflow-hidden rounded-[38px]">
              <video src="/media/video/bricklayer.mp4" poster="/media/video/bricklayer.jpg" className="h-full w-full object-cover" autoPlay muted loop playsInline />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 text-white">
                <p className="text-sm font-semibold">Illustration — chantier Ébène</p>
                <p className="mt-1 text-xs text-white/80">Vidéo d&apos;illustration, en attendant les images réelles</p>
              </div>
            </div>
            <span className="absolute left-1/2 top-5 h-5 w-24 -translate-x-1/2 rounded-full bg-nuit" />
          </motion.div>
          <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.6, type: "spring" }} className="absolute -right-10 top-16 rounded-3xl bg-laterite px-5 py-4 text-ebene shadow-xl">
            <p className="font-display text-3xl font-bold leading-none">3,27 M</p>
            <p className="text-xs font-semibold">FCFA · sa maison de 2 pièces</p>
          </motion.div>
        </div>
        <div className="lg:col-span-7">
          <Eyebrow>Florent</Eyebrow>
          <h2 className="font-display text-[clamp(40px,5.6vw,88px)] font-bold uppercase leading-[0.92] text-ebene">
            Observateur Ébène,
            <br />
            <span className="text-laterite">le chantier en exemple.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg text-ebene/75">
            De Bouaké aux plateaux télé, puis à la construction. En juillet 2024, il a publié le budget détaillé de sa
            maison de deux pièces — devenue notre étude de cas la plus demandée.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <MagneticButton href="/florent" variant="dark">
              Découvrir Florent <ArrowRight size={16} />
            </MagneticButton>
          </div>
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
            <Eyebrow light>Réalisations</Eyebrow>
            <h2 className="font-display text-4xl uppercase sm:text-5xl">Des chantiers livrés, en images</h2>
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

export function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-aubier py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="eb-noise relative grid gap-12 overflow-hidden rounded-[40px] bg-ebene p-7 text-white md:p-14 lg:grid-cols-2">
          <div className="eb-blueprint absolute inset-0 opacity-50" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/photos/villa-night.jpg" alt="" className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover opacity-20 lg:block" loading="lazy" />
          <div className="relative">
            <Clapperboard className="text-laterite" />
            <h2 className="mt-6 font-display text-[clamp(40px,5vw,80px)] font-bold uppercase leading-[0.92]">
              Votre projet
              <br />
              <span className="eb-gold-text">commence ici.</span>
            </h2>
            <p className="mt-6 max-w-md text-aubier/70">
              Huit écrans courts suffisent pour cadrer votre projet et recevoir une première estimation — ou réservez
              directement une consultation avec Florent.
            </p>
          </div>
          <div className="relative flex flex-col items-start justify-center gap-4 rounded-[28px] bg-nuit/70 p-6 ring-1 ring-white/10 backdrop-blur md:p-8">
            <p className="font-mono-plan text-xs uppercase tracking-wider text-laterite">Deux chemins, une équipe</p>
            <MagneticButton href="/devis" className="w-full justify-center">
              Démarrer ma demande de devis <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="/consultation" variant="ghost" className="w-full justify-center text-white">
              Réserver une consultation <MoveHorizontal size={16} />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
