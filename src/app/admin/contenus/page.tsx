"use client";

import { useState } from "react";
import Link from "next/link";
import { SERVICES, REALISATIONS, ARTICLES } from "@/lib/demo-data";
import { FAQ_THEMES } from "@/lib/faq";
import { Badge } from "@/components/ui/badge";

const ONGLETS = ["Services", "Réalisations", "Articles", "Vidéos", "FAQ", "Médiathèque"] as const;

export default function AdminContenusPage() {
  const [onglet, setOnglet] = useState<(typeof ONGLETS)[number]>("Services");
  const [publies, setPublies] = useState<Record<string, boolean>>({});

  function toggle(id: string) {
    setPublies((p) => ({ ...p, [id]: !(p[id] ?? true) }));
  }
  function estPublie(id: string) {
    return publies[id] ?? true;
  }

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Contenus</p>
      <h1 className="mt-2 font-display text-3xl">Gestion des contenus publics</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        {ONGLETS.map((o) => (
          <button
            key={o}
            onClick={() => setOnglet(o)}
            className={`rounded-full border px-4 py-2 font-mono-plan text-xs uppercase tracking-wider ${
              onglet === o ? "border-laterite bg-laterite text-aubier" : "border-ebene/20 text-beton"
            }`}
          >
            {o}
          </button>
        ))}
      </div>

      {onglet === "Services" && (
        <ListeContenu items={SERVICES.map((s) => ({ id: s.slug, titre: s.nom, lien: `/services/${s.slug}` }))} estPublie={estPublie} toggle={toggle} />
      )}
      {onglet === "Réalisations" && (
        <ListeContenu items={REALISATIONS.map((r) => ({ id: r.slug, titre: r.titre, lien: `/realisations/${r.slug}` }))} estPublie={estPublie} toggle={toggle} />
      )}
      {onglet === "Articles" && (
        <ListeContenu items={ARTICLES.map((a) => ({ id: a.slug, titre: a.titre, lien: `/journal/${a.slug}` }))} estPublie={estPublie} toggle={toggle} />
      )}
      {onglet === "Vidéos" && (
        <ListeContenu items={[{ id: "videos", titre: "Grille de vidéos de chantier", lien: "/videos" }]} estPublie={estPublie} toggle={toggle} />
      )}
      {onglet === "FAQ" && (
        <ListeContenu items={FAQ_THEMES.map((t) => ({ id: t.theme, titre: t.theme, lien: "/faq" }))} estPublie={estPublie} toggle={toggle} />
      )}
      {onglet === "Médiathèque" && (
        <p className="mt-8 text-beton">Médiathèque vide — aucun média réel n&apos;est encore fourni (registre des droits, section 14 du cahier des charges).</p>
      )}
    </div>
  );
}

function ListeContenu({
  items,
  estPublie,
  toggle,
}: {
  items: { id: string; titre: string; lien: string }[];
  estPublie: (id: string) => boolean;
  toggle: (id: string) => void;
}) {
  return (
    <div className="mt-8 divide-y divide-ebene/10">
      {items.map((it) => (
        <div key={it.id} className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <span>{it.titre}</span>
            <Badge tone={estPublie(it.id) ? "bleu" : "neutre"}>{estPublie(it.id) ? "publié" : "brouillon"}</Badge>
          </div>
          <div className="flex items-center gap-4">
            <Link href={it.lien} className="font-mono-plan text-[11px] uppercase tracking-wider text-laterite underline">Aperçu</Link>
            <button onClick={() => toggle(it.id)} className="font-mono-plan text-[11px] uppercase tracking-wider text-beton underline">
              {estPublie(it.id) ? "Dépublier" : "Publier"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
