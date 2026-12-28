"use client";

import { useState } from "react";
import { PROJETS } from "@/lib/demo-data";
import { CONSTRUCTION_STAGES } from "@/lib/types";

export default function AdminSuiviChantierPage() {
  const [projetId, setProjetId] = useState(PROJETS[0].id);
  const [stage, setStage] = useState(CONSTRUCTION_STAGES[0].id);
  const [avancement, setAvancement] = useState(50);
  const [note, setNote] = useState("");
  const [incident, setIncident] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [publie, setPublie] = useState(false);

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Suivi de chantier</p>
      <h1 className="mt-2 font-display text-3xl">Saisie rapide</h1>
      <p className="mt-2 max-w-md text-beton">Pensée pour une saisie au téléphone, depuis le chantier.</p>

      <div className="mt-8 flex max-w-md flex-col gap-5">
        <label className="flex flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
          Projet
          <select value={projetId} onChange={(e) => setProjetId(e.target.value)} className="rounded-lg border border-ebene/20 bg-transparent px-3 py-3 text-sm text-ebene">
            {PROJETS.map((p) => (
              <option key={p.id} value={p.id}>{p.nom}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
          Étape
          <select value={stage} onChange={(e) => setStage(e.target.value as typeof stage)} className="rounded-lg border border-ebene/20 bg-transparent px-3 py-3 text-sm text-ebene">
            {CONSTRUCTION_STAGES.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
          Avancement de l&apos;étape : {avancement}%
          <input type="range" min={0} max={100} value={avancement} onChange={(e) => setAvancement(Number(e.target.value))} className="accent-laterite" />
        </label>

        <label className="flex flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
          Photo
          <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0]?.name ?? null)} className="rounded-lg border border-dashed border-ebene/30 px-3 py-4 text-sm" />
          {photo && <span className="font-mono-plan text-[11px] text-beton">{photo} — non transmise, démonstration</span>}
        </label>

        <label className="flex flex-col gap-2 font-mono-plan text-xs uppercase tracking-wider text-beton">
          Compte rendu
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="rounded-lg border border-ebene/20 bg-transparent px-3 py-3 text-sm text-ebene" />
        </label>

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={incident} onChange={(e) => setIncident(e.target.checked)} className="accent-laterite" />
          Signaler un incident
        </label>

        <button
          onClick={() => setPublie(true)}
          className="rounded-full bg-laterite px-5 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier"
        >
          Publier au client
        </button>
        {publie && <p className="text-sm text-bleu-plan">Compte rendu publié dans l&apos;espace client — démonstration.{incident && " Incident signalé."}</p>}
      </div>
    </div>
  );
}
