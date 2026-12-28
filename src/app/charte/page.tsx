import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { LogoMark } from "@/components/layout/logo-mark";

export const metadata: Metadata = {
  title: "Charte graphique",
  description: "Charte graphique d'Ébène : logo, couleurs, typographies, motifs et applications.",
};

const COLORS = [
  { name: "Ébène", hex: "#19120D", rgb: "25 · 18 · 13", role: "Couleur principale, fonds, textes", dark: true },
  { name: "Or", hex: "#CC9E4F", rgb: "204 · 158 · 79", role: "Accent unique — boutons, liens, chiffres clés", dark: false },
  { name: "Béton", hex: "#8C7A6D", rgb: "140 · 122 · 109", role: "Textes secondaires, éléments de soutien", dark: true },
  { name: "Aubier", hex: "#F2E8D6", rgb: "242 · 232 · 214", role: "Fonds clairs, sections douces", dark: false },
  { name: "Bleu plan", hex: "#1F3C5B", rgb: "31 · 60 · 91", role: "Schémas et annotations techniques, jamais une couleur d'ambiance", dark: true },
];

export default function Charte() {
  return (
    <>
      <section className="eb-noise relative overflow-hidden bg-nuit pb-24 pt-40 text-white md:pt-48">
        <div className="eb-blueprint absolute inset-0 opacity-70" />
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <Eyebrow light>Charte graphique · v1</Eyebrow>
            <h1 className="font-display text-[clamp(52px,8vw,128px)] font-bold uppercase leading-[0.9]">
              L&apos;identité
              <br />
              <span className="eb-gold-text">Ébène.</span>
            </h1>
            <p className="mt-6 max-w-md text-aubier/70">
              Le bois d&apos;ébène, la terre latéritique et le plan technique : le symbole raconte le métier d&apos;Ébène, bâtir
              sur un terrain sûr. L&apos;accent du É évoque une pente de toit. Ce guide fixe les règles pour que la marque
              reste reconnaissable partout.
            </p>
          </div>
          <Reveal y={60} className="mx-auto">
            <LogoMark className="h-[min(50vw,320px)] w-[min(50vw,320px)] text-laterite drop-shadow-[0_40px_80px_rgba(204,158,79,.25)]" />
          </Reveal>
        </div>
      </section>

      <section className="bg-aubier py-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <Eyebrow>01 · Le logo</Eyebrow>
          <h2 className="mb-10 font-display text-5xl font-bold uppercase text-ebene md:text-7xl">Versions</h2>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="grid h-72 place-items-center rounded-[28px] bg-ebene text-aubier">
              <LogoMark className="h-28 w-28" />
            </div>
            <div className="grid h-72 place-items-center rounded-[28px] bg-white text-ebene ring-1 ring-ebene/10">
              <LogoMark className="h-28 w-28" />
            </div>
            <div className="grid h-72 place-items-center rounded-[28px] bg-laterite text-ebene">
              <LogoMark className="h-28 w-28" />
            </div>
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="relative grid h-80 place-items-center overflow-hidden rounded-[28px] bg-white ring-1 ring-ebene/10">
              <div className="relative">
                <div className="absolute -inset-10 rounded-2xl border-2 border-dashed border-laterite/60" />
                <LogoMark className="relative h-28 w-28 text-ebene" />
              </div>
              <p className="absolute bottom-4 left-5 font-mono-plan text-xs text-beton">
                Zone de protection : la hauteur de la pente de toit autour du symbole.
              </p>
            </div>
            <div className="grid h-80 grid-cols-3 items-center justify-items-center rounded-[28px] bg-white p-6 ring-1 ring-ebene/10">
              {[120, 64, 32].map((s) => (
                <div key={s} className="text-center">
                  <div className="mx-auto" style={{ width: s, height: s }}>
                    <LogoMark className="h-full w-full text-ebene" />
                  </div>
                  <p className="mt-3 font-mono-plan text-xs text-beton">{s} px</p>
                </div>
              ))}
              <p className="col-span-3 font-mono-plan text-xs text-beton">Taille minimale à l&apos;écran : 32 px. En dessous, utiliser le monogramme seul.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-aubier pb-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <Eyebrow>02 · Couleurs</Eyebrow>
          <h2 className="mb-10 font-display text-5xl font-bold uppercase text-ebene md:text-7xl">Palette</h2>
          <div className="grid gap-4 md:grid-cols-5">
            {COLORS.map((c, i) => (
              <Reveal key={c.hex} delay={i * 0.06}>
                <div className={`flex h-72 flex-col justify-between rounded-[28px] p-6 ring-1 ring-ebene/10 ${c.dark ? "text-white" : "text-ebene"}`} style={{ background: c.hex }}>
                  <p className="font-display text-3xl font-semibold uppercase">{c.name}</p>
                  <div className="font-mono-plan text-sm">
                    <p className="font-semibold">{c.hex}</p>
                    <p className="opacity-70">RVB {c.rgb}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-ebene/70">{c.role}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 flex h-16 overflow-hidden rounded-2xl">
            <div className="flex-[6] bg-ebene" />
            <div className="flex-[2] bg-laterite" />
            <div className="flex-[1] bg-beton" />
            <div className="flex-[3] bg-aubier" />
          </div>
          <p className="mt-2 font-mono-plan text-xs text-beton">Proportions d&apos;usage conseillées : ébène 50 %, aubier 25 %, or 15 %, béton 10 %. Une seule couleur d&apos;accent par écran.</p>
        </div>
      </section>

      <section className="bg-aubier py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <Eyebrow>03 · Typographies</Eyebrow>
            <p className="font-display text-[120px] font-bold uppercase leading-none text-ebene">Aa</p>
            <p className="mt-4 font-display text-3xl font-semibold uppercase text-ebene">Oswald</p>
            <p className="mt-2 text-sm text-ebene/70">Titres, chiffres, accroches. Toujours en capitales, graisse 600 à 700, interlignage serré (0,9).</p>
            <p className="mt-6 font-display text-2xl uppercase tracking-wide text-ebene/80">ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789</p>
          </div>
          <div>
            <Eyebrow>Texte courant</Eyebrow>
            <p className="font-sans text-[120px] font-bold leading-none text-ebene">Aa</p>
            <p className="mt-4 font-sans text-3xl font-semibold text-ebene">Montserrat</p>
            <p className="mt-2 text-sm text-ebene/70">Paragraphes, boutons, formulaires. Graisse 400 à 600.</p>
            <p className="mt-6 font-mono-plan text-xs uppercase tracking-wider text-beton">Martian Mono — cotes, montants, références de plan</p>
            <p className="mt-2 text-lg leading-relaxed text-ebene/80">De la terre au toit, une seule équipe vous accompagne.</p>
          </div>
        </div>
      </section>

      <section className="bg-aubier py-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <Eyebrow>04 · Motifs et ton</Eyebrow>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="relative h-64 overflow-hidden rounded-[28px] bg-nuit">
              <div className="eb-blueprint absolute inset-0" />
              <p className="absolute bottom-5 left-5 text-sm font-semibold text-aubier">Trame « plan d&apos;architecte »</p>
            </div>
            <div className="relative h-64 overflow-hidden rounded-[28px]">
              <div className="eb-stripes absolute inset-0" />
              <p className="absolute bottom-5 left-5 rounded-full bg-nuit px-3 py-1 text-sm font-semibold text-aubier">Bande de chantier</p>
            </div>
            <div className="flex h-64 flex-col justify-between rounded-[28px] bg-ebene p-7 text-white">
              <p className="font-display text-3xl font-semibold uppercase leading-tight">
                Direct. Rassurant. <span className="text-laterite">Précis.</span>
              </p>
              <p className="text-sm text-aubier/70">On parle comme sur le chantier : simplement, avec des faits, et avec des preuves datées.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="eb-noise relative overflow-hidden bg-nuit py-24 text-white">
        <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
          <Eyebrow light>05 · Applications</Eyebrow>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="grid h-[360px] place-items-center rounded-[28px] bg-ebene/60">
              <div className="relative flex gap-5">
                <div className="flex h-[180px] w-[310px] -rotate-6 flex-col justify-between rounded-xl bg-ebene p-5 shadow-2xl">
                  <span className="flex items-center gap-2 font-display text-lg">
                    <LogoMark className="h-6 w-6" /> Ébène
                  </span>
                  <p className="font-mono-plan text-[10px] uppercase tracking-[0.25em] text-laterite">De la terre au toit</p>
                </div>
                <div className="absolute left-24 top-16 flex h-[180px] w-[310px] rotate-3 flex-col justify-between rounded-xl bg-aubier p-5 text-ebene shadow-2xl">
                  <div>
                    <p className="font-display text-xl font-bold uppercase">Observateur Ébène</p>
                    <p className="font-mono-plan text-[11px] text-beton">Fondateur — à confirmer</p>
                  </div>
                  <div className="font-mono-plan text-[11px] leading-relaxed">
                    <p>Contact à confirmer</p>
                    <p>Abidjan, Côte d&apos;Ivoire</p>
                  </div>
                  <LogoMark className="absolute bottom-4 right-4 h-10 w-10" />
                </div>
              </div>
            </div>
            <div className="relative h-[360px] overflow-hidden rounded-[28px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/photos/rebar.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-nuit/40" />
              <div className="absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg shadow-2xl">
                <div className="bg-ebene p-5">
                  <span className="flex items-center gap-2 font-display text-lg">
                    <LogoMark className="h-6 w-6" /> Ébène
                  </span>
                  <p className="mt-4 font-display text-2xl font-bold uppercase">Construction d&apos;une villa</p>
                  <p className="font-mono-plan text-xs text-aubier/70">Permis et maître d&apos;ouvrage : informations du chantier</p>
                </div>
                <div className="eb-stripes h-4" />
              </div>
              <p className="absolute bottom-4 left-5 font-mono-plan text-xs text-aubier/70">Panneau de chantier</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
