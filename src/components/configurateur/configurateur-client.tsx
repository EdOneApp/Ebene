"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { HouseCanvas } from "@/components/3d/house-canvas";
import { Cote } from "@/components/ui/cote";
import { estimerBudget, type NiveauFinition } from "@/lib/estimation";
import { formatEuroEquiv, formatFcfa } from "@/lib/utils";

const FACADES = [
  { id: "enduit-clair", label: "Enduit clair", couleur: "#efe8da" },
  { id: "enduit-sable", label: "Enduit sable", couleur: "#c8b183" },
  { id: "beton-brut", label: "Béton brut", couleur: "#8e8f8b" },
  { id: "ebene", label: "Ébène foncé", couleur: "#2a2521" },
];

const SOLS = [
  { id: "sable", label: "Terrasse sable", couleur: "#c8b183" },
  { id: "gris", label: "Terrasse grise", couleur: "#8e8f8b" },
  { id: "terre-cuite", label: "Terre cuite", couleur: "#b4472b" },
];

const TOITURES = [
  { id: "quatre-pans", label: "Quatre pans" },
  { id: "deux-pans", label: "Deux pans" },
  { id: "plat", label: "Toit plat" },
] as const;

const FINITIONS: { id: NiveauFinition; label: string }[] = [
  { id: "essentiel", label: "Essentiel" },
  { id: "confort", label: "Confort" },
  { id: "prestige", label: "Prestige" },
];

export function ConfigurateurClient() {
  const [pieces, setPieces] = useState(3);
  const [niveaux, setNiveaux] = useState<1 | 2>(1);
  const [toiture, setToiture] = useState<(typeof TOITURES)[number]["id"]>("quatre-pans");
  const [facade, setFacade] = useState(FACADES[0]);
  const [sol, setSol] = useState(SOLS[0]);
  const [finition, setFinition] = useState<NiveauFinition>("confort");
  const [terrainAcquis, setTerrainAcquis] = useState(false);

  const surfaceM2 = useMemo(() => Math.round(pieces * 18 * (niveaux === 2 ? 1.15 : 1)), [pieces, niveaux]);
  const estimation = useMemo(
    () => estimerBudget({ surfaceM2, finition, terrainDejaAcquis: terrainAcquis }),
    [surfaceM2, finition, terrainAcquis]
  );

  const devisHref = `/devis?pieces=${pieces}&niveaux=${niveaux}&surface=${surfaceM2}&finition=${finition}`;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-2xl border border-ebene/10 bg-ebene p-4">
        <HouseCanvas
          className="h-[420px] w-full"
          progress={0.95}
          autoRotate
          niveaux={niveaux}
          toiture={toiture}
          facadeColor={facade.couleur}
          solColor={sol.couleur}
        />
        <div className="mt-4 flex flex-wrap gap-6 px-2 font-mono-plan text-xs text-sable">
          <span>surface estimée · {surfaceM2} m²</span>
          <span>{pieces} pièces · {niveaux} niveau{niveaux > 1 ? "x" : ""}</span>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        <div>
          <h2 className="font-display text-xl">Pièces</h2>
          <input
            type="range"
            min={2}
            max={6}
            value={pieces}
            onChange={(e) => setPieces(Number(e.target.value))}
            className="mt-3 w-full accent-laterite"
          />
          <p className="mt-1 font-mono-plan text-xs text-beton">{pieces} pièces</p>
        </div>

        <div>
          <h2 className="font-display text-xl">Niveaux</h2>
          <div className="mt-3 flex gap-2">
            {([1, 2] as const).map((n) => (
              <button
                key={n}
                onClick={() => setNiveaux(n)}
                className={`rounded-full border px-4 py-2 font-mono-plan text-xs uppercase tracking-wider ${
                  niveaux === n ? "border-laterite bg-laterite text-aubier" : "border-ebene/20 text-ebene"
                }`}
              >
                {n} niveau{n > 1 ? "x" : ""}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-xl">Toiture</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {TOITURES.map((t) => (
              <button
                key={t.id}
                onClick={() => setToiture(t.id)}
                className={`rounded-full border px-4 py-2 font-mono-plan text-xs uppercase tracking-wider ${
                  toiture === t.id ? "border-laterite bg-laterite text-aubier" : "border-ebene/20 text-ebene"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-xl">Façade</h2>
          <div className="mt-3 flex gap-2">
            {FACADES.map((f) => (
              <button
                key={f.id}
                onClick={() => setFacade(f)}
                aria-label={f.label}
                className={`h-9 w-9 rounded-full border-2 ${facade.id === f.id ? "border-laterite" : "border-transparent"}`}
                style={{ backgroundColor: f.couleur }}
              />
            ))}
          </div>
          <p className="mt-1 font-mono-plan text-xs text-beton">{facade.label}</p>
        </div>

        <div>
          <h2 className="font-display text-xl">Sols extérieurs</h2>
          <div className="mt-3 flex gap-2">
            {SOLS.map((s) => (
              <button
                key={s.id}
                onClick={() => setSol(s)}
                aria-label={s.label}
                className={`h-9 w-9 rounded-full border-2 ${sol.id === s.id ? "border-laterite" : "border-transparent"}`}
                style={{ backgroundColor: s.couleur }}
              />
            ))}
          </div>
          <p className="mt-1 font-mono-plan text-xs text-beton">{sol.label}</p>
        </div>

        <div>
          <h2 className="font-display text-xl">Niveau de finition</h2>
          <div className="mt-3 flex gap-2">
            {FINITIONS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFinition(f.id)}
                className={`rounded-full border px-4 py-2 font-mono-plan text-xs uppercase tracking-wider ${
                  finition === f.id ? "border-laterite bg-laterite text-aubier" : "border-ebene/20 text-ebene"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center gap-2 font-mono-plan text-xs text-beton">
          <input type="checkbox" checked={terrainAcquis} onChange={(e) => setTerrainAcquis(e.target.checked)} className="accent-laterite" />
          Le terrain est déjà acquis
        </label>

        <div className="rounded-2xl border border-bleu-plan/30 bg-bleu-plan/5 p-6">
          <div className="flex flex-wrap gap-6">
            <Cote label="Surface" value={`${surfaceM2} m²`} />
            <Cote label="Budget estimé" value={`${formatFcfa(estimation.min)} — ${formatFcfa(estimation.max)}`} />
          </div>
          <p className="mt-3 font-mono-plan text-xs text-beton">
            Soit environ {formatEuroEquiv(estimation.min)} à {formatEuroEquiv(estimation.max)} · estimation non contractuelle
          </p>
        </div>

        <Link
          href={devisHref}
          className="rounded-full bg-laterite px-6 py-3 text-center font-mono-plan text-xs uppercase tracking-wider text-aubier"
        >
          Demander un devis avec cette configuration
        </Link>
      </div>
    </div>
  );
}
