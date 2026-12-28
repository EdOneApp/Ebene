"use client";

import { useState } from "react";
import { useProjetActif } from "@/lib/projet-actif";

const DOSSIERS = [
  { nom: "Foncier", fichiers: [{ nom: "Titre_foncier.pdf", version: "v1" }, { nom: "Plan_de_bornage.pdf", version: "v2" }] },
  { nom: "Permis", fichiers: [{ nom: "Permis_de_construire.pdf", version: "v1" }] },
  { nom: "Devis et factures", fichiers: [{ nom: "Devis_v2.pdf", version: "v2" }, { nom: "Facture_echeance_1.pdf", version: "v1" }] },
  { nom: "Garanties", fichiers: [{ nom: "Garantie_decennale.pdf", version: "v1" }] },
];

export default function DocumentsPage() {
  const { projet } = useProjetActif();
  const [deposes, setDeposes] = useState<string[]>([]);

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Documents</p>
      <h1 className="mt-2 font-display text-3xl">{projet.nom}</h1>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {DOSSIERS.map((d) => (
          <div key={d.nom} className="rounded-2xl border border-ebene/10 p-5">
            <h2 className="font-display text-lg">{d.nom}</h2>
            <ul className="mt-3 divide-y divide-ebene/10">
              {d.fichiers.map((f) => (
                <li key={f.nom} className="flex items-center justify-between py-2 text-sm">
                  <span>{f.nom} <span className="font-mono-plan text-[11px] text-beton">{f.version}</span></span>
                  <button className="font-mono-plan text-[11px] uppercase tracking-wider text-laterite underline">
                    Télécharger (démo)
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-dashed border-ebene/30 p-6">
        <h2 className="font-display text-lg">Déposer un fichier</h2>
        <input
          type="file"
          multiple
          onChange={(e) => setDeposes(Array.from(e.target.files ?? []).map((f) => f.name))}
          className="mt-3 w-full rounded-lg border border-ebene/20 px-4 py-3 text-sm"
        />
        {deposes.length > 0 && (
          <ul className="mt-2 font-mono-plan text-xs text-beton">
            {deposes.map((f) => (
              <li key={f}>· {f} — non transmis, démonstration</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
