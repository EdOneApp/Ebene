"use client";

import { useState } from "react";
import { useProjetActif } from "@/lib/projet-actif";
import { resetDemo } from "@/lib/demo-store";

type Proche = { id: string; nom: string; relation: string };

export default function ProfilPage() {
  const { projet } = useProjetActif();
  const [email, setEmail] = useState(`${projet.client.toLowerCase().replace(/\s+/g, ".")}@exemple.com`);
  const [telephone, setTelephone] = useState("+225 07 00 00 00");
  const [proches, setProches] = useState<Proche[]>([{ id: "p1", nom: "Un proche", relation: "Conjoint·e" }]);
  const [nomProche, setNomProche] = useState("");
  const [confirmerSuppression, setConfirmerSuppression] = useState(false);

  function exporter() {
    const blob = new Blob([JSON.stringify(projet, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ebene-${projet.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function ajouterProche() {
    if (!nomProche.trim()) return;
    setProches((p) => [...p, { id: `p${p.length + 1}`, nom: nomProche, relation: "À préciser" }]);
    setNomProche("");
  }

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Profil</p>
      <h1 className="mt-2 font-display text-3xl">{projet.client}</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-xl">Coordonnées</h2>
          <div className="mt-3 flex flex-col gap-3">
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-sm" />
            <input value={telephone} onChange={(e) => setTelephone(e.target.value)} className="w-full rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-sm" />
          </div>

          <h2 className="mt-8 font-display text-xl">Sécurité</h2>
          <button className="mt-3 rounded-full border border-ebene/20 px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider">
            Changer le mot de passe (démonstration)
          </button>
        </div>

        <div>
          <h2 className="font-display text-xl">Proches autorisés à consulter</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {proches.map((p) => (
              <li key={p.id} className="rounded-lg border border-ebene/10 px-3 py-2 text-sm">{p.nom} — {p.relation}</li>
            ))}
          </ul>
          <div className="mt-3 flex gap-2">
            <input value={nomProche} onChange={(e) => setNomProche(e.target.value)} placeholder="Nom du proche" className="w-full rounded-lg border border-ebene/20 bg-transparent px-3 py-2 text-sm" />
            <button onClick={ajouterProche} className="rounded-full bg-laterite px-4 py-2 font-mono-plan text-xs uppercase tracking-wider text-aubier">
              Ajouter
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-ebene/10 p-6">
        <h2 className="font-display text-xl">Export et suppression des données</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={exporter} className="rounded-full border border-ebene/20 px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider">
            Exporter mes données (JSON)
          </button>
          {!confirmerSuppression ? (
            <button onClick={() => setConfirmerSuppression(true)} className="rounded-full border border-laterite/50 px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider text-laterite">
              Supprimer mes données
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-sm">Confirmer la suppression de toutes les données de démonstration ?</span>
              <button onClick={resetDemo} className="rounded-full bg-laterite px-4 py-2 font-mono-plan text-xs uppercase tracking-wider text-aubier">
                Confirmer
              </button>
              <button onClick={() => setConfirmerSuppression(false)} className="font-mono-plan text-xs uppercase tracking-wider text-beton underline">
                Annuler
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
