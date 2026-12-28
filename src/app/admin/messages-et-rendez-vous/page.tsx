"use client";

import { useState } from "react";

type Message = { auteur: string; texte: string; heure: string };

const FIL_INITIAL: Message[] = [
  { auteur: "Aïcha Koné", texte: "Bonjour, où en est mon devis ?", heure: "09:12" },
  { auteur: "L'équipe Ébène", texte: "Bonjour Aïcha, le devis V2 part aujourd'hui.", heure: "09:40" },
  { auteur: "Marc Dubois", texte: "Pouvez-vous confirmer la date de la prochaine visite ?", heure: "11:05" },
];

const REPONSES_TYPES = [
  "Merci pour votre message, nous revenons vers vous sous 24h.",
  "Votre devis est en cours de finalisation.",
  "La visite est confirmée, un rappel vous sera envoyé la veille.",
];

const CRENEAUX = ["Lun. 09:00", "Lun. 14:00", "Mar. 10:00", "Mer. 16:00", "Jeu. 09:00"];

export default function AdminMessagesRdvPage() {
  const [fil, setFil] = useState(FIL_INITIAL);
  const [reponse, setReponse] = useState("");
  const [creneauxOccupes, setCreneauxOccupes] = useState<string[]>(["Mar. 10:00"]);

  function envoyer() {
    if (!reponse.trim()) return;
    setFil((f) => [...f, { auteur: "L'équipe Ébène", texte: reponse, heure: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) }]);
    setReponse("");
  }

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Messages et rendez-vous</p>
      <h1 className="mt-2 font-display text-3xl">Boîte commune</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-2xl border border-ebene/10 p-6">
          <div className="flex max-h-80 flex-col gap-3 overflow-y-auto">
            {fil.map((m, i) => (
              <div key={i} className="text-sm">
                <span className="font-mono-plan text-[11px] uppercase tracking-wider text-beton">{m.auteur} · {m.heure}</span>
                <p>{m.texte}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {REPONSES_TYPES.map((r) => (
              <button key={r} onClick={() => setReponse(r)} className="rounded-full border border-ebene/20 px-3 py-1.5 font-mono-plan text-[11px]">
                {r.slice(0, 24)}…
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <input value={reponse} onChange={(e) => setReponse(e.target.value)} className="w-full rounded-full border border-ebene/20 bg-transparent px-4 py-2.5 text-sm" placeholder="Répondre..." />
            <button onClick={envoyer} className="rounded-full bg-laterite px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider text-aubier">Envoyer</button>
          </div>
        </div>

        <div className="rounded-2xl border border-ebene/10 p-6">
          <h2 className="font-display text-xl">Agenda — créneaux</h2>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {CRENEAUX.map((c) => {
              const occupe = creneauxOccupes.includes(c);
              return (
                <button
                  key={c}
                  onClick={() => setCreneauxOccupes((list) => (occupe ? list.filter((x) => x !== c) : [...list, c]))}
                  className={`rounded-lg border px-3 py-2 font-mono-plan text-xs ${occupe ? "border-laterite bg-laterite/10 text-laterite" : "border-ebene/20 text-beton"}`}
                >
                  {c} {occupe ? "· pris" : ""}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
