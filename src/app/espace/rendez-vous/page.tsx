"use client";

import { useState } from "react";
import { useProjetActif } from "@/lib/projet-actif";

const CRENEAUX = ["Lun 09:00", "Lun 14:00", "Mar 10:00", "Mer 09:00", "Jeu 16:00", "Ven 11:00"];
const FUSEAUX = ["Afrique/Abidjan (GMT)", "Europe/Paris (GMT+1)", "Amérique/Montréal (GMT-5)"];

export default function RendezVousPage() {
  const { projet } = useProjetActif();
  const [type, setType] = useState<"visite" | "video">("video");
  const [fuseau, setFuseau] = useState(FUSEAUX[0]);
  const [creneau, setCreneau] = useState<string | null>(null);
  const [confirme, setConfirme] = useState(false);

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Rendez-vous</p>
      <h1 className="mt-2 font-display text-3xl">{projet.nom}</h1>

      {confirme && creneau ? (
        <div className="mt-8 rounded-2xl border border-bleu-plan/30 bg-bleu-plan/5 p-6">
          <p className="font-display text-xl text-bleu-plan">Rendez-vous confirmé</p>
          <p className="mt-2 text-sm text-beton">
            {type === "video" ? "Visio" : "Visite sur place"} — {creneau} — fuseau {fuseau}
          </p>
          <button onClick={() => setConfirme(false)} className="mt-4 font-mono-plan text-xs uppercase tracking-wider text-laterite underline">
            Modifier
          </button>
        </div>
      ) : (
        <>
          <div className="mt-6 flex gap-2">
            {(["video", "visite"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setType(t === "visite" ? "visite" : "video")}
                className={`rounded-full border px-4 py-2 font-mono-plan text-xs uppercase tracking-wider ${
                  type === t ? "border-laterite bg-laterite text-aubier" : "border-ebene/20 text-beton"
                }`}
              >
                {t === "video" ? "En visio" : "Sur place"}
              </button>
            ))}
          </div>

          <label className="mt-6 flex max-w-xs flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
            Fuseau horaire
            <select value={fuseau} onChange={(e) => setFuseau(e.target.value)} className="rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-sm text-ebene">
              {FUSEAUX.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </label>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {CRENEAUX.map((c) => (
              <button
                key={c}
                onClick={() => setCreneau(c)}
                className={`rounded-xl border px-4 py-3 text-sm ${creneau === c ? "border-laterite bg-laterite/10" : "border-ebene/15"}`}
              >
                {c}
              </button>
            ))}
          </div>

          <button
            onClick={() => creneau && setConfirme(true)}
            disabled={!creneau}
            className="mt-6 rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier disabled:opacity-30"
          >
            Confirmer le rendez-vous
          </button>
        </>
      )}
    </div>
  );
}
