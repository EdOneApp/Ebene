"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { findDemande } from "@/lib/demo-store";
import type { DemandeStatut } from "@/lib/types";
import { formatDate, formatFcfa } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const PARCOURS: { id: DemandeStatut; label: string }[] = [
  { id: "recue", label: "Reçue" },
  { id: "en-etude", label: "En étude" },
  { id: "a-completer", label: "À compléter" },
  { id: "devis-envoye", label: "Devis envoyé" },
  { id: "acceptee", label: "Acceptée" },
];

function toneDuStatut(statut: DemandeStatut): "neutre" | "laterite" | "bleu" {
  if (statut === "refusee" || statut === "expiree" || statut === "a-completer") return "laterite";
  if (statut === "acceptee") return "bleu";
  return "neutre";
}

export function SuiviClient() {
  const searchParams = useSearchParams();
  const [valeur, setValeur] = useState(searchParams.get("dossier") ?? "");
  const [recherche, setRecherche] = useState(searchParams.get("dossier") ?? "");

  const demande = recherche ? findDemande(recherche.trim().toUpperCase()) : undefined;
  const indexParcours = demande ? PARCOURS.findIndex((p) => p.id === demande.statut) : -1;

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setRecherche(valeur);
        }}
        className="flex max-w-md gap-3"
      >
        <input
          value={valeur}
          onChange={(e) => setValeur(e.target.value)}
          placeholder="EB-2026-0000"
          className="w-full rounded-full border border-ebene/20 bg-transparent px-5 py-3 font-mono-plan text-sm"
        />
        <button type="submit" className="rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier">
          Suivre
        </button>
      </form>

      {recherche && !demande && (
        <p className="mt-8 text-beton">
          Aucun dossier ne correspond à « {recherche} ». Vérifiez le numéro reçu après l&apos;envoi de votre demande, ou{" "}
          <span className="text-laterite">le lien a peut-être expiré</span>.
        </p>
      )}

      {demande && (
        <div className="mt-10 rounded-2xl border border-ebene/10 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono-plan text-xs uppercase tracking-wider text-beton">Dossier</p>
              <p className="font-display text-3xl">{demande.dossier}</p>
            </div>
            <Badge tone={toneDuStatut(demande.statut)}>{demande.statut.replace(/-/g, " ")}</Badge>
          </div>

          {indexParcours >= 0 && (
            <ol className="mt-8 flex flex-wrap gap-2">
              {PARCOURS.map((p, i) => (
                <li
                  key={p.id}
                  className={`rounded-full border px-3 py-1.5 font-mono-plan text-[11px] uppercase tracking-wider ${
                    i <= indexParcours ? "border-laterite bg-laterite/10 text-laterite" : "border-ebene/15 text-beton"
                  }`}
                >
                  {p.label}
                </li>
              ))}
            </ol>
          )}

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="font-mono-plan text-[11px] uppercase tracking-wider text-beton">Projet</dt>
              <dd className="mt-1">{demande.projet} · {demande.ville}</dd>
            </div>
            <div>
              <dt className="font-mono-plan text-[11px] uppercase tracking-wider text-beton">Reçue le</dt>
              <dd className="mt-1">{formatDate(demande.dateISO)}</dd>
            </div>
            <div>
              <dt className="font-mono-plan text-[11px] uppercase tracking-wider text-beton">Budget indicatif</dt>
              <dd className="mt-1">{formatFcfa(demande.budgetFcfa[0])} — {formatFcfa(demande.budgetFcfa[1])}</dd>
            </div>
            <div>
              <dt className="font-mono-plan text-[11px] uppercase tracking-wider text-beton">Canal préféré</dt>
              <dd className="mt-1 capitalize">{demande.canal}</dd>
            </div>
          </dl>

          <button
            onClick={() => window.print()}
            className="mt-8 rounded-full border border-ebene/20 px-6 py-3 font-mono-plan text-xs uppercase tracking-wider"
          >
            Télécharger le récapitulatif (PDF)
          </button>
        </div>
      )}
    </div>
  );
}
