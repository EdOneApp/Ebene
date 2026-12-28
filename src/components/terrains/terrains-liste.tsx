"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TERRAINS } from "@/lib/demo-data";
import { formatFcfa } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { CardImage } from "@/components/ui/card-image";
import { IMAGES } from "@/lib/images";

const IMAGE_PAR_TERRAIN: Record<string, string> = {
  "bingerville-1": IMAGES.terrain1,
  "anyama-1": IMAGES.pisteLateritique1,
  "bouake-1": IMAGES.terrain2,
  "yamoussoukro-1": IMAGES.terrain3,
  "grand-bassam-1": IMAGES.terrain4,
  "dabou-1": IMAGES.pisteLateritique2,
  "abidjan-songon-1": IMAGES.terrain5,
  "bonoua-1": IMAGES.terrain6,
  "daoukro-1": IMAGES.terrain7,
  "assinie-1": IMAGES.terrain8,
};

const VILLES = ["toutes", ...Array.from(new Set(TERRAINS.map((t) => t.ville)))] as const;

const SURFACE_MIN = Math.min(...TERRAINS.map((t) => t.surfaceM2));
const SURFACE_MAX = Math.max(...TERRAINS.map((t) => t.surfaceM2));
const PRIX_MIN = Math.min(...TERRAINS.map((t) => t.prixFcfa));
const PRIX_MAX = Math.max(...TERRAINS.map((t) => t.prixFcfa));

export function TerrainsListe() {
  const [ville, setVille] = useState<string>("toutes");
  const [surfaceMax, setSurfaceMax] = useState(SURFACE_MAX);
  const [prixMax, setPrixMax] = useState(PRIX_MAX);
  const [documentsComplets, setDocumentsComplets] = useState(false);

  const filtres = useMemo(
    () =>
      TERRAINS.filter(
        (t) =>
          (ville === "toutes" || t.ville === ville) &&
          t.surfaceM2 <= surfaceMax &&
          t.prixFcfa <= prixMax &&
          (!documentsComplets || t.documents.every((d) => d.statut === "fourni"))
      ),
    [ville, surfaceMax, prixMax, documentsComplets]
  );

  function effacerFiltres() {
    setVille("toutes");
    setSurfaceMax(SURFACE_MAX);
    setPrixMax(PRIX_MAX);
    setDocumentsComplets(false);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-6 border-b border-ebene/10 pb-8">
        <label className="flex flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
          Ville
          <select
            value={ville}
            onChange={(e) => setVille(e.target.value)}
            className="rounded-full border border-ebene/20 bg-transparent px-4 py-2 text-ebene"
          >
            {VILLES.map((v) => (
              <option key={v} value={v}>
                {v === "toutes" ? "Toutes" : v}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
          Surface max : {surfaceMax} m²
          <input
            type="range"
            min={SURFACE_MIN}
            max={SURFACE_MAX}
            step={10}
            value={surfaceMax}
            onChange={(e) => setSurfaceMax(Number(e.target.value))}
            className="accent-laterite"
          />
        </label>
        <label className="flex flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
          Prix max : {formatFcfa(prixMax)}
          <input
            type="range"
            min={PRIX_MIN}
            max={PRIX_MAX}
            step={500_000}
            value={prixMax}
            onChange={(e) => setPrixMax(Number(e.target.value))}
            className="accent-laterite"
          />
        </label>
        <label className="flex items-center gap-2 self-end pb-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
          <input
            type="checkbox"
            checked={documentsComplets}
            onChange={(e) => setDocumentsComplets(e.target.checked)}
            className="accent-laterite"
          />
          Documents complets uniquement
        </label>
      </div>

      {filtres.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-4 text-center">
          <p className="font-display text-2xl text-beton">Terrain vide</p>
          <p className="text-beton">Aucun terrain ne correspond à ces filtres.</p>
          <button
            onClick={effacerFiltres}
            className="rounded-full border border-ebene/20 px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider hover:border-laterite/50"
          >
            Effacer les filtres
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtres.map((t) => {
            const complets = t.documents.every((d) => d.statut === "fourni");
            return (
              <Link
                key={t.slug}
                href={`/terrains/${t.slug}`}
                className="group flex flex-col gap-4 overflow-hidden rounded-2xl p-2 card-elevated"
              >
                <div className="relative">
                  <CardImage src={IMAGE_PAR_TERRAIN[t.slug] ?? IMAGES.terrain1} className="rounded-lg" />
                  <span className="absolute right-2 top-2">
                    <Badge tone={complets ? "neutre" : "laterite"}>
                      {complets ? "documents complets" : "à vérifier"}
                    </Badge>
                  </span>
                </div>
                <h3 className="px-2 font-display text-xl group-hover:text-laterite">
                  {t.ville} — {t.quartier}
                </h3>
                <div className="flex flex-wrap gap-4 px-2 font-mono-plan text-xs text-bleu-plan">
                  <span>{t.surfaceM2} m²</span>
                  <span>{t.acces}</span>
                  <span>{t.reseaux.join(", ")}</span>
                </div>
                <p className="px-2 pb-2 font-mono-plan text-sm text-laterite">{formatFcfa(t.prixFcfa)}</p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
