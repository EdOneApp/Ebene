"use client";

import { useState } from "react";
import { useDemandes } from "@/lib/demo-store";
import type { DemandeStatut } from "@/lib/types";
import { formatDate, formatFcfa } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const STATUTS: DemandeStatut[] = ["recue", "en-etude", "a-completer", "devis-envoye", "acceptee", "refusee", "expiree"];

function tone(s: DemandeStatut) {
  if (s === "acceptee") return "bleu" as const;
  if (s === "refusee" || s === "expiree" || s === "a-completer") return "laterite" as const;
  return "neutre" as const;
}

export default function AdminDemandesPage() {
  const demandes = useDemandes();
  const [recherche, setRecherche] = useState("");
  const [statutFiltre, setStatutFiltre] = useState<DemandeStatut | "tous">("tous");

  const filtrees = demandes.filter(
    (d) =>
      (statutFiltre === "tous" || d.statut === statutFiltre) &&
      (d.nom.toLowerCase().includes(recherche.toLowerCase()) || d.ville.toLowerCase().includes(recherche.toLowerCase()) || d.dossier.toLowerCase().includes(recherche.toLowerCase()))
  );

  return (
    <div>
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Demandes</p>
      <h1 className="mt-2 font-display text-3xl">Toutes les demandes</h1>

      <div className="mt-6 flex flex-wrap gap-3">
        <input
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="Rechercher nom, ville, dossier..."
          className="rounded-full border border-ebene/20 bg-transparent px-5 py-2.5 text-sm"
        />
        <select
          value={statutFiltre}
          onChange={(e) => setStatutFiltre(e.target.value as typeof statutFiltre)}
          className="rounded-full border border-ebene/20 bg-transparent px-4 py-2.5 text-sm"
        >
          <option value="tous">Tous les statuts</option>
          {STATUTS.map((s) => (
            <option key={s} value={s}>{s.replace(/-/g, " ")}</option>
          ))}
        </select>
      </div>

      <div className="mt-8 overflow-x-auto">
        {filtrees.length === 0 ? (
          <p className="text-beton">Aucune demande ne correspond à ces filtres.</p>
        ) : (
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-ebene/10 text-left font-mono-plan text-[11px] uppercase tracking-wider text-beton">
                <th className="py-3 pr-4">Dossier</th>
                <th className="py-3 pr-4">Nom</th>
                <th className="py-3 pr-4">Projet / Ville</th>
                <th className="py-3 pr-4">Budget</th>
                <th className="py-3 pr-4">Reçue le</th>
                <th className="py-3 pr-4">Statut</th>
              </tr>
            </thead>
            <tbody>
              {filtrees.map((d) => (
                <tr key={d.dossier} className="border-b border-ebene/5">
                  <td className="py-3 pr-4 font-mono-plan">{d.dossier}</td>
                  <td className="py-3 pr-4">{d.nom}</td>
                  <td className="py-3 pr-4">{d.projet} · {d.ville}</td>
                  <td className="py-3 pr-4">{formatFcfa(d.budgetFcfa[0])}–{formatFcfa(d.budgetFcfa[1])}</td>
                  <td className="py-3 pr-4">{formatDate(d.dateISO)}</td>
                  <td className="py-3 pr-4"><Badge tone={tone(d.statut)}>{d.statut.replace(/-/g, " ")}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
