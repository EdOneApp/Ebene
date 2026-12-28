import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, FileCheck2, Globe2, HardHat, KeyRound, Video } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { WorldClock } from "@/components/ui/world-clock";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Diaspora : acheter et construire à distance",
  description:
    "Vous vivez hors de Côte d'Ivoire ? Achetez votre terrain et faites construire votre maison à distance avec Ébène : visites en vidéo, suivi de chantier, un seul interlocuteur.",
};

const STEPS = [
  { i: Video, t: "Premier appel vidéo", d: "On échange sur votre projet, votre budget et votre calendrier, à l'heure qui vous arrange." },
  { i: Globe2, t: "Visite du terrain en direct", d: "Un membre de l'équipe vous montre la parcelle, ses limites et son environnement en vidéo." },
  { i: FileCheck2, t: "Dossier vérifié", d: "Documents du terrain, plans et devis vous sont envoyés et expliqués avant tout engagement." },
  { i: HardHat, t: "Chantier suivi à distance", d: "Photos et vidéos à chaque étape importante, et un interlocuteur joignable." },
  { i: CalendarCheck, t: "Réception", d: "Visite de fin de chantier en vidéo ou sur place lors de votre prochain séjour." },
  { i: KeyRound, t: "Les clés", d: "Remises en main propre, ou à la personne de confiance que vous désignez." },
];

export default function DiasporaPage() {
  return (
    <>
      <PageHero
        kicker="Diaspora"
        titre="Construire au pays, depuis chez vous."
        description="Vous êtes à Paris, Montréal, Bruxelles ou New York ? Ébène est vos yeux et vos mains en Côte d'Ivoire."
        image={IMAGES.aerienQuartier}
      />

      <section className="bg-aubier py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <Eyebrow>Achat à distance</Eyebrow>
              <h2 className="font-display text-[clamp(40px,5.6vw,88px)] font-bold uppercase leading-[0.92] text-ebene">
                Six étapes,
                <br />
                <span className="text-laterite">zéro voyage obligatoire.</span>
              </h2>
            </div>
            <WorldClock />
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.t} delay={(i % 3) * 0.08} className="group relative overflow-hidden rounded-[28px] bg-white p-7 ring-1 ring-ebene/8">
                <span className="absolute -right-3 -top-6 font-display text-[120px] font-bold leading-none text-ebene/[.05] transition-colors duration-500 group-hover:text-laterite/25">{i + 1}</span>
                <s.i className="relative text-laterite" size={28} />
                <h3 className="relative mt-6 font-display text-2xl font-semibold uppercase text-ebene">{s.t}</h3>
                <p className="relative mt-2 text-sm text-ebene/65">{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-nuit text-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[420px]">
            <video src="/media/video/villa-hill.mp4" poster="/media/video/villa-hill.jpg" className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-nuit/80" />
          </div>
          <div className="px-5 py-20 md:px-14 md:py-28">
            <Eyebrow light>Visites en vidéo</Eyebrow>
            <h2 className="font-display text-[clamp(36px,4.4vw,68px)] font-bold uppercase leading-[0.92]">
              Voir avant
              <br />
              <span className="eb-gold-text">d&apos;acheter.</span>
            </h2>
            <p className="mt-6 max-w-md text-aubier/70">
              Un appel vidéo depuis le terrain : vous voyez la parcelle, les voisins, l&apos;accès et les bornes comme
              si vous y étiez. Posez toutes vos questions en direct.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-aubier/80">
              {["Visite en direct ou enregistrée", "Photos du bornage", "Explication des documents", "Rappel à l'heure de votre pays"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-laterite" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="eb-noise relative overflow-hidden bg-ebene py-24 text-white md:py-32">
        <div className="eb-blueprint absolute inset-0 opacity-50" />
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <Eyebrow light>Planifier un appel</Eyebrow>
            <h2 className="font-display text-[clamp(40px,5vw,80px)] font-bold uppercase leading-[0.92]">
              Parlons de
              <br />
              <span className="eb-gold-text">votre retour.</span>
            </h2>
            <p className="mt-6 max-w-md text-aubier/70">
              Indiquez votre pays et le meilleur moment pour vous joindre dans la demande de devis : canal préféré,
              fuseau horaire — on organise l&apos;appel.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 rounded-[28px] bg-nuit/70 p-8 ring-1 ring-white/10">
            <MagneticButton href="/devis">Démarrer ma demande de devis</MagneticButton>
            <Link href="/consultation" className="font-mono-plan text-xs uppercase tracking-wider text-aubier/70 underline">
              Ou réserver une consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
