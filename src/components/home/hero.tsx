"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CanvasErrorBoundary } from "@/components/3d/canvas-error-boundary";
import { useDemo } from "@/components/providers/demo-provider";

const HeroScene = dynamic(() => import("@/components/three/hero-scene"), { ssr: false });

const CHAPTERS = [
  { at: 0, n: "01", t: "Le terrain", d: "Des parcelles bornées, des documents vérifiés." },
  { at: 0.2, n: "02", t: "Le plan", d: "Votre maison dessinée pour votre parcelle." },
  { at: 0.42, n: "03", t: "La construction", d: "Fondations, élévation, toiture : on suit tout." },
  { at: 0.78, n: "04", t: "La livraison", d: "Le soir tombe, les lumières s'allument. Bienvenue chez vous." },
];

const LINE1 = ["De", "la"];
const LINE2 = ["terre", "au", "toit."];

export function Hero() {
  const { reduireAnimations } = useDemo();
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [chapter, setChapter] = useState(0);
  const [p, setP] = useState(0);
  const [ready, setReady] = useState(false);
  const [lite, setLite] = useState(false);

  useEffect(() => {
    // Lecture ponctuelle de la largeur d'écran au montage, pour alléger la scène 3D sur mobile.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLite(window.innerWidth < 768);
    const on = () => setReady(true);
    if (window.sessionStorage.getItem("ebene-loader-vu")) setReady(true);
    window.addEventListener("ebene:charge", on);
    if (reduireAnimations) {
      setReady(true);
      return () => window.removeEventListener("ebene:charge", on);
    }
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: section.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress.current = self.progress;
        setP(self.progress);
        let c = 0;
        CHAPTERS.forEach((ch, i) => {
          if (self.progress >= ch.at) c = i;
        });
        setChapter(c);
      },
    });
    return () => {
      st.kill();
      window.removeEventListener("ebene:charge", on);
    };
  }, [reduireAnimations]);

  const scene = useMemo(() => <HeroScene progress={progress} lite={lite} />, [lite]);
  const intro = Math.max(0, 1 - p / 0.12);

  const word = (w: string, i: number, base: number, gold = false) => (
    <span key={w + i} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
      <motion.span
        className={`inline-block ${gold ? "eb-gold-text" : ""}`}
        initial={{ y: "110%", rotate: 6 }}
        animate={ready ? { y: 0, rotate: 0 } : {}}
        transition={{ duration: 1.1, delay: base + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
      >
        {w}&nbsp;
      </motion.span>
    </span>
  );

  if (reduireAnimations) {
    return (
      <section className="eb-noise bg-nuit px-6 py-28 text-aubier sm:px-12">
        <p className="font-mono-plan text-xs uppercase tracking-widest text-sable">
          Terrain · Construction · Suivi de chantier
        </p>
        <h1 className="mt-4 font-display text-5xl uppercase leading-[0.95] sm:text-7xl">
          De la <span className="eb-gold-text">terre au toit.</span>
        </h1>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/devis" className="rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-ebene">
            Demander un devis
          </Link>
          <Link href="/modeles" className="rounded-full border border-aubier/30 px-6 py-3 font-mono-plan text-xs uppercase tracking-wider">
            Voir les modèles
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section ref={section} className="relative h-[420vh] bg-nuit" aria-label="De la terre au toit">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <CanvasErrorBoundary className="absolute inset-0">{scene}</CanvasErrorBoundary>

        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,rgba(18,13,10,.55),transparent_60%)]"
          style={{ opacity: 0.4 + intro * 0.6 }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-nuit/80 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-nuit/70 to-transparent" />

        <div
          className="pointer-events-none absolute inset-0 flex items-center"
          style={{ opacity: intro, transform: `translateY(${(1 - intro) * -60}px)` }}
        >
          <div className="mx-auto w-full max-w-[1400px] px-5 md:px-8">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="mb-6 inline-flex items-center gap-3 rounded-full bg-nuit/50 px-4 py-2 font-mono-plan text-[11px] font-medium uppercase tracking-[0.3em] text-laterite backdrop-blur"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-laterite" /> Terrain · Construction · Suivi de chantier
            </motion.p>
            <h1 className="max-w-[15ch] font-display text-[clamp(48px,8.4vw,138px)] font-bold uppercase leading-[0.9] text-aubier drop-shadow-[0_6px_40px_rgba(18,13,10,.55)]">
              <span className="block">{LINE1.map((w, i) => word(w, i, 0.1))}</span>
              <span className="block">{LINE2.map((w, i) => word(w, i, 0.4, i >= 1))}</span>
            </h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.9 }}
              className="pointer-events-auto mt-8 flex flex-wrap items-center gap-3"
            >
              <Link href="/devis" className="rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-ebene transition-transform hover:scale-105">
                Demander un devis
              </Link>
              <Link href="/modeles" className="rounded-full border border-aubier/30 px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier backdrop-blur transition-colors hover:bg-aubier/10">
                Voir les modèles →
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-24 left-0 right-0 md:bottom-16" style={{ opacity: Math.min(1, p / 0.08) }}>
          <div className="mx-auto flex max-w-[1400px] items-end justify-between gap-6 px-5 md:px-8">
            <div className="max-w-md">
              <motion.div key={chapter} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
                <p className="font-display text-[clamp(64px,9vw,140px)] font-bold leading-none text-laterite/90">{CHAPTERS[chapter].n}</p>
                <p className="mt-2 font-display text-[clamp(32px,4vw,56px)] font-semibold uppercase leading-none text-aubier">{CHAPTERS[chapter].t}</p>
                <p className="mt-3 max-w-sm text-sm text-aubier/80 md:text-base">{CHAPTERS[chapter].d}</p>
              </motion.div>
            </div>
            <div className="hidden w-64 md:block">
              <div className="flex justify-between font-mono-plan text-[10px] uppercase tracking-[0.25em] text-aubier/60">
                {CHAPTERS.map((c, i) => (
                  <span key={c.n} className={i <= chapter ? "text-laterite" : ""}>
                    {c.n}
                  </span>
                ))}
              </div>
              <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-aubier/15">
                <div className="eb-gold-fill h-full" style={{ width: `${p * 100}%` }} />
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: intro } : {}}
          className="pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono-plan text-[10px] font-medium uppercase tracking-[0.3em] text-aubier/70"
        >
          Faites défiler pour construire
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="animate-bounce text-laterite" aria-hidden="true">
            <path d="M8 2v11M3 9l5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
