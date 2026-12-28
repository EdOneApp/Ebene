"use client";

import { useState } from "react";
import { useProjetActif } from "@/lib/projet-actif";
import { CONSTRUCTION_STAGES } from "@/lib/types";

export default function NotificationsPage() {
  const { projet } = useProjetActif();
  const etape = CONSTRUCTION_STAGES.find((s) => s.id === projet.etapeActuelle)!;

  const notifications = [
    { id: "n1", texte: `Étape « ${etape.label} » mise à jour — avancement à ${projet.avancementPct} %.` },
    { id: "n2", texte: "Un nouveau document a été ajouté dans Documents." },
    { id: "n3", texte: "Une échéance de facture approche." },
  ];

  const [canaux, setCanaux] = useState({ email: true, whatsapp: true, sms: false });

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Notifications</p>
      <h1 className="mt-2 font-display text-3xl">{projet.nom}</h1>

      <div className="mt-8 flex flex-col gap-3">
        {notifications.map((n) => (
          <div key={n.id} className="rounded-xl border border-ebene/10 p-4 text-sm">
            {n.texte}
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-ebene/10 p-6">
        <h2 className="font-display text-xl">Réglage par canal</h2>
        <p className="mt-1 font-mono-plan text-[11px] text-beton">Préférence de démonstration, non transmise à un service réel.</p>
        <div className="mt-4 flex flex-col gap-3">
          {(Object.keys(canaux) as (keyof typeof canaux)[]).map((c) => (
            <label key={c} className="flex items-center gap-3 text-sm capitalize">
              <input
                type="checkbox"
                checked={canaux[c]}
                onChange={(e) => setCanaux((v) => ({ ...v, [c]: e.target.checked }))}
                className="accent-laterite"
              />
              {c}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
