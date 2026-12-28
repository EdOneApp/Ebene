"use client";

import { useState } from "react";
import { useProjetActif } from "@/lib/projet-actif";

type Message = { id: string; auteur: "equipe" | "client"; texte: string; dateISO: string; lu: boolean; piece?: string };

export default function MessagesPage() {
  const { projet } = useProjetActif();
  const [messages, setMessages] = useState<Message[]>([
    { id: "m1", auteur: "equipe", texte: `Bonjour ${projet.client}, le gros œuvre avance bien, photos à venir cette semaine.`, dateISO: "2026-12-20T10:00:00Z", lu: true, piece: "photo_fondations.jpg" },
    { id: "m2", auteur: "client", texte: "Merci, pouvez-vous confirmer la date de la prochaine visite ?", dateISO: "2026-12-21T08:30:00Z", lu: true },
  ]);
  const [texte, setTexte] = useState("");

  function envoyer() {
    if (!texte.trim()) return;
    setMessages((m) => [...m, { id: `m${m.length + 1}`, auteur: "client", texte, dateISO: new Date().toISOString(), lu: false }]);
    setTexte("");
  }

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Messages</p>
      <h1 className="mt-2 font-display text-3xl">{projet.nom}</h1>

      <div className="mt-8 flex flex-col gap-4">
        {messages.length === 0 && <p className="text-beton">Aucun message pour le moment.</p>}
        {messages.map((m) => (
          <div key={m.id} className={`max-w-md rounded-2xl p-4 ${m.auteur === "equipe" ? "bg-bleu-plan/10" : "ml-auto bg-laterite/10"}`}>
            <p className="font-mono-plan text-[11px] uppercase tracking-wider text-beton">
              {m.auteur === "equipe" ? "L'équipe Ébène" : projet.client}
            </p>
            <p className="mt-1 text-sm">{m.texte}</p>
            {m.piece && <p className="mt-1 inline-block rounded-full border border-ebene/20 px-2 py-0.5 font-mono-plan text-[10px] text-beton">📎 {m.piece}</p>}
            <p className="mt-1 font-mono-plan text-[10px] text-beton">
              {new Date(m.dateISO).toLocaleString("fr-FR")} {m.lu ? "· Lu" : ""}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex gap-3">
        <input
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && envoyer()}
          placeholder="Écrire un message..."
          className="w-full rounded-full border border-ebene/20 bg-transparent px-5 py-3 text-sm"
        />
        <button onClick={envoyer} className="rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier">
          Envoyer
        </button>
      </div>
    </div>
  );
}
