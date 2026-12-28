"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BROUILLON_KEY, DEVIS_VIDE, ETAPES, type DevisState } from "@/lib/devis-types";
import { MODELES } from "@/lib/demo-data";
import { estimerBudget } from "@/lib/estimation";
import { formatEuroEquiv, formatFcfa } from "@/lib/utils";
import { submitDemande } from "@/lib/demo-store";
import { cn } from "@/lib/utils";

const DOCUMENTS_OPTIONS = ["Titre foncier", "Attestation villageoise", "Plan de bornage", "Étude de sol", "Aucun pour l'instant"];
const VILLES = ["Abidjan", "Bouaké", "Yamoussoukro", "Bingerville", "Anyama", "Grand-Bassam", "Dabou", "Daoukro", "Assinie", "Bonoua", "Autre"];

function champVide(v: string | number | null | boolean | undefined) {
  return v === "" || v === null || v === undefined;
}

export function DevisWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [etape, setEtape] = useState(0);
  const [etat, setEtat] = useState<DevisState>(DEVIS_VIDE);
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [envoye, setEnvoye] = useState<string | null>(null);

  useEffect(() => {
    const brouillon = window.localStorage.getItem(BROUILLON_KEY);
    if (brouillon) {
      try {
        // Hydratation volontaire après montage : le brouillon vit dans le navigateur
        // (localStorage), absent du rendu serveur — impossible à lire avant ce point
        // sans provoquer une incohérence d'hydratation.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setEtat({ ...DEVIS_VIDE, ...JSON.parse(brouillon) });
        return;
      } catch {
        /* brouillon illisible, on repart du formulaire préempli par l'URL */
      }
    }
    const modele = searchParams.get("modele");
    const pieces = searchParams.get("pieces");
    const niveaux = searchParams.get("niveaux");
    const surface = searchParams.get("surface");
    const finition = searchParams.get("finition");
    if (modele || pieces || surface) {
      setEtat((e) => ({
        ...e,
        modele: modele ?? e.modele,
        pieces: pieces ? Number(pieces) : e.pieces,
        niveaux: niveaux === "2" ? 2 : e.niveaux,
        surfaceM2: surface ?? e.surfaceM2,
        finition: (finition as DevisState["finition"]) ?? e.finition,
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    window.localStorage.setItem(BROUILLON_KEY, JSON.stringify(etat));
  }, [etat]);

  function majEtat(patch: Partial<DevisState>) {
    setEtat((e) => ({ ...e, ...patch }));
  }

  function effacerBrouillon() {
    window.localStorage.removeItem(BROUILLON_KEY);
    setEtat(DEVIS_VIDE);
    setEtape(0);
  }

  function validerEtape(index: number): Record<string, string> {
    const e: Record<string, string> = {};
    if (index === 0 && champVide(etat.projet)) e.projet = "Choisissez votre situation pour continuer.";
    if (index === 1) {
      if (etat.terrainAcquis === null) e.terrainAcquis = "Précisez si le terrain est déjà acquis.";
      if (champVide(etat.ville)) e.ville = "Indiquez la ville visée.";
    }
    if (index === 2 && champVide(etat.surfaceM2)) e.surfaceM2 = "Indiquez une surface approximative, même estimée.";
    if (index === 3 && champVide(etat.finition)) e.finition = "Choisissez un niveau de finition.";
    if (index === 4 && champVide(etat.financement)) e.financement = "Précisez le mode de financement envisagé.";
    if (index === 6) {
      if (champVide(etat.nom)) e.nom = "Votre nom est nécessaire pour vous recontacter.";
      if (champVide(etat.paysResidence)) e.paysResidence = "Indiquez votre pays de résidence.";
      if (champVide(etat.telephone)) e.telephone = "Un numéro international est nécessaire (ex. +225 07 00 00 00).";
      if (champVide(etat.canalPrefere)) e.canalPrefere = "Choisissez un canal de contact préféré.";
      if (!etat.consentement) e.consentement = "Le consentement est nécessaire pour traiter votre demande.";
    }
    return e;
  }

  function suivant() {
    const e = validerEtape(etape);
    setErreurs(e);
    if (Object.keys(e).length > 0) return;
    setEtape((i) => Math.min(ETAPES.length - 1, i + 1));
  }

  function precedent() {
    setErreurs({});
    setEtape((i) => Math.max(0, i - 1));
  }

  function envoyer() {
    const e = validerEtape(6);
    if (Object.keys(e).length > 0) {
      setErreurs(e);
      setEtape(6);
      return;
    }
    const demande = submitDemande({
      nom: etat.nom,
      pays: etat.paysResidence,
      telephone: etat.telephone,
      canal: etat.canalPrefere === "" ? "whatsapp" : etat.canalPrefere,
      projet: etat.projet === "" ? "Construire" : etat.projet,
      ville: etat.ville || "Non précisée",
      budgetFcfa: etat.budgetFourchette,
    });
    window.localStorage.removeItem(BROUILLON_KEY);
    setEnvoye(demande.dossier);
    router.push(`/devis/suivi?dossier=${demande.dossier}`);
  }

  const estimation = useMemo(() => {
    const surface = Number(etat.surfaceM2) || 0;
    if (!surface || !etat.finition) return null;
    return estimerBudget({ surfaceM2: surface, finition: etat.finition, terrainDejaAcquis: Boolean(etat.terrainAcquis) });
  }, [etat.surfaceM2, etat.finition, etat.terrainAcquis]);

  if (envoye) return null;

  return (
    <div>
      <div className="flex items-center justify-between">
        <ol className="flex flex-wrap gap-2">
          {ETAPES.map((nom, i) => (
            <li key={nom}>
              <button
                onClick={() => setEtape(i)}
                className={cn(
                  "rounded-full border px-3 py-1.5 font-mono-plan text-[11px] uppercase tracking-wider",
                  i === etape ? "border-laterite bg-laterite text-aubier" : "border-ebene/20 text-beton"
                )}
              >
                {String(i + 1).padStart(2, "0")} {nom}
              </button>
            </li>
          ))}
        </ol>
        <button onClick={effacerBrouillon} className="font-mono-plan text-[11px] uppercase tracking-wider text-beton underline">
          Effacer le brouillon
        </button>
      </div>

      <div className="mt-10 max-w-2xl">
        {etape === 0 && (
          <Etape titre="Votre projet">
            <Choix
              valeur={etat.projet}
              onChange={(v) => majEtat({ projet: v as DevisState["projet"] })}
              erreur={erreurs.projet}
              options={[
                { id: "construire", label: "Construire une maison" },
                { id: "acheter-terrain", label: "Acheter un terrain" },
                { id: "terminer-chantier", label: "Terminer un chantier" },
                { id: "investir", label: "Investir dans le locatif" },
              ]}
            />
          </Etape>
        )}

        {etape === 1 && (
          <Etape titre="Votre terrain">
            <Choix
              valeur={etat.terrainAcquis === null ? "" : etat.terrainAcquis ? "oui" : "non"}
              onChange={(v) => majEtat({ terrainAcquis: v === "oui" })}
              erreur={erreurs.terrainAcquis}
              options={[
                { id: "oui", label: "Déjà acquis" },
                { id: "non", label: "Pas encore" },
              ]}
            />
            <Champ label="Ville visée" erreur={erreurs.ville}>
              <select
                value={etat.ville}
                onChange={(e) => majEtat({ ville: e.target.value })}
                className="w-full rounded-lg border border-ebene/20 bg-transparent px-4 py-3"
              >
                <option value="">Choisir une ville</option>
                {VILLES.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </Champ>
            <Champ label="Surface du terrain (m², si connue)">
              <input
                value={etat.surfaceTerrainM2}
                onChange={(e) => majEtat({ surfaceTerrainM2: e.target.value })}
                className="w-full rounded-lg border border-ebene/20 bg-transparent px-4 py-3"
                inputMode="numeric"
              />
            </Champ>
            <Champ label="Documents disponibles">
              <div className="flex flex-wrap gap-2">
                {DOCUMENTS_OPTIONS.map((d) => {
                  const actif = etat.documentsDisponibles.includes(d);
                  return (
                    <button
                      type="button"
                      key={d}
                      onClick={() =>
                        majEtat({
                          documentsDisponibles: actif
                            ? etat.documentsDisponibles.filter((x) => x !== d)
                            : [...etat.documentsDisponibles, d],
                        })
                      }
                      className={cn(
                        "rounded-full border px-3 py-1.5 font-mono-plan text-xs",
                        actif ? "border-laterite bg-laterite/10 text-laterite" : "border-ebene/20 text-beton"
                      )}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            </Champ>
          </Etape>
        )}

        {etape === 2 && (
          <Etape titre="Votre maison">
            <Champ label="Partir d'un modèle (optionnel)">
              <select
                value={etat.modele}
                onChange={(e) => majEtat({ modele: e.target.value })}
                className="w-full rounded-lg border border-ebene/20 bg-transparent px-4 py-3"
              >
                <option value="">Création libre</option>
                {MODELES.map((m) => (
                  <option key={m.slug} value={m.slug}>{m.nom}</option>
                ))}
              </select>
            </Champ>
            <div className="grid grid-cols-2 gap-4">
              <Champ label="Pièces">
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={etat.pieces}
                  onChange={(e) => majEtat({ pieces: Number(e.target.value) })}
                  className="w-full rounded-lg border border-ebene/20 bg-transparent px-4 py-3"
                />
              </Champ>
              <Champ label="Niveaux">
                <select
                  value={etat.niveaux}
                  onChange={(e) => majEtat({ niveaux: Number(e.target.value) as 1 | 2 })}
                  className="w-full rounded-lg border border-ebene/20 bg-transparent px-4 py-3"
                >
                  <option value={1}>1</option>
                  <option value={2}>2</option>
                </select>
              </Champ>
            </div>
            <Champ label="Surface habitable (m²)" erreur={erreurs.surfaceM2}>
              <input
                value={etat.surfaceM2}
                onChange={(e) => majEtat({ surfaceM2: e.target.value })}
                inputMode="numeric"
                className="w-full rounded-lg border border-ebene/20 bg-transparent px-4 py-3"
              />
            </Champ>
          </Etape>
        )}

        {etape === 3 && (
          <Etape titre="Niveau de finition">
            <Choix
              valeur={etat.finition}
              onChange={(v) => majEtat({ finition: v as DevisState["finition"] })}
              erreur={erreurs.finition}
              options={[
                { id: "essentiel", label: "Essentiel — sobre et fonctionnel" },
                { id: "confort", label: "Confort — standard de qualité" },
                { id: "prestige", label: "Prestige — matériaux haut de gamme" },
              ]}
            />
          </Etape>
        )}

        {etape === 4 && (
          <Etape titre="Budget et calendrier">
            <Champ label={`Fourchette indicative : ${formatFcfa(etat.budgetFourchette[0])} — ${formatFcfa(etat.budgetFourchette[1])}`}>
              <div className="flex gap-4">
                <input
                  type="range"
                  min={3_000_000}
                  max={60_000_000}
                  step={500_000}
                  value={etat.budgetFourchette[0]}
                  onChange={(e) => majEtat({ budgetFourchette: [Number(e.target.value), etat.budgetFourchette[1]] })}
                  className="w-full accent-laterite"
                />
                <input
                  type="range"
                  min={3_000_000}
                  max={60_000_000}
                  step={500_000}
                  value={etat.budgetFourchette[1]}
                  onChange={(e) => majEtat({ budgetFourchette: [etat.budgetFourchette[0], Number(e.target.value)] })}
                  className="w-full accent-laterite"
                />
              </div>
            </Champ>
            <Champ label="Date souhaitée de démarrage">
              <input
                type="date"
                value={etat.dateSouhaitee}
                onChange={(e) => majEtat({ dateSouhaitee: e.target.value })}
                className="w-full rounded-lg border border-ebene/20 bg-transparent px-4 py-3"
              />
            </Champ>
            <Champ label="Financement" erreur={erreurs.financement}>
              <Choix
                valeur={etat.financement}
                onChange={(v) => majEtat({ financement: v as DevisState["financement"] })}
                options={[
                  { id: "comptant", label: "Comptant, par tranches" },
                  { id: "pret", label: "Prêt bancaire" },
                  { id: "mixte", label: "Mixte" },
                ]}
              />
            </Champ>
          </Etape>
        )}

        {etape === 5 && (
          <Etape titre="Fichiers">
            <p className="text-sm text-beton">
              Plans, photos, titre ou attestation. Dans cette démonstration, les fichiers ne sont ni transmis ni stockés : seuls leurs noms sont listés.
            </p>
            <input
              type="file"
              multiple
              onChange={(e) => majEtat({ fichiers: Array.from(e.target.files ?? []).map((f) => f.name) })}
              className="mt-4 w-full rounded-lg border border-dashed border-ebene/30 px-4 py-6 text-sm"
            />
            {etat.fichiers.length > 0 && (
              <ul className="mt-3 space-y-1 font-mono-plan text-xs text-beton">
                {etat.fichiers.map((f) => (
                  <li key={f}>· {f}</li>
                ))}
              </ul>
            )}
          </Etape>
        )}

        {etape === 6 && (
          <Etape titre="Coordonnées">
            <Champ label="Nom complet" erreur={erreurs.nom}>
              <input value={etat.nom} onChange={(e) => majEtat({ nom: e.target.value })} className="w-full rounded-lg border border-ebene/20 bg-transparent px-4 py-3" />
            </Champ>
            <Champ label="Pays de résidence" erreur={erreurs.paysResidence}>
              <input value={etat.paysResidence} onChange={(e) => majEtat({ paysResidence: e.target.value })} className="w-full rounded-lg border border-ebene/20 bg-transparent px-4 py-3" />
            </Champ>
            <div className="grid grid-cols-2 gap-4">
              <Champ label="Téléphone international" erreur={erreurs.telephone}>
                <input value={etat.telephone} onChange={(e) => majEtat({ telephone: e.target.value })} placeholder="+225 07 00 00 00" className="w-full rounded-lg border border-ebene/20 bg-transparent px-4 py-3" />
              </Champ>
              <Champ label="WhatsApp (optionnel)">
                <input value={etat.whatsapp} onChange={(e) => majEtat({ whatsapp: e.target.value })} className="w-full rounded-lg border border-ebene/20 bg-transparent px-4 py-3" />
              </Champ>
            </div>
            <Champ label="E-mail (optionnel)">
              <input value={etat.email} onChange={(e) => majEtat({ email: e.target.value })} type="email" className="w-full rounded-lg border border-ebene/20 bg-transparent px-4 py-3" />
            </Champ>
            <Champ label="Canal préféré" erreur={erreurs.canalPrefere}>
              <Choix
                valeur={etat.canalPrefere}
                onChange={(v) => majEtat({ canalPrefere: v as DevisState["canalPrefere"] })}
                options={[
                  { id: "whatsapp", label: "WhatsApp" },
                  { id: "email", label: "E-mail" },
                  { id: "telephone", label: "Téléphone" },
                ]}
              />
            </Champ>
            <label className="mt-2 flex items-start gap-2 text-sm">
              <input type="checkbox" checked={etat.consentement} onChange={(e) => majEtat({ consentement: e.target.checked })} className="mt-1 accent-laterite" />
              <span>
                J&apos;accepte d&apos;être contacté au sujet de ma demande. Aucune donnée réelle n&apos;est transmise dans cette démonstration.
              </span>
            </label>
            {erreurs.consentement && <p className="mt-1 text-sm text-laterite">{erreurs.consentement}</p>}
          </Etape>
        )}

        {etape === 7 && (
          <Etape titre="Récapitulatif">
            <dl className="divide-y divide-ebene/10 text-sm">
              <Recap label="Projet" valeur={etat.projet || "—"} onModifier={() => setEtape(0)} />
              <Recap label="Terrain" valeur={`${etat.terrainAcquis ? "Déjà acquis" : "À trouver"} · ${etat.ville || "—"}`} onModifier={() => setEtape(1)} />
              <Recap label="Maison" valeur={`${etat.pieces} pièces · ${etat.niveaux} niveau(x) · ${etat.surfaceM2 || "—"} m²`} onModifier={() => setEtape(2)} />
              <Recap label="Finition" valeur={etat.finition || "—"} onModifier={() => setEtape(3)} />
              <Recap label="Budget" valeur={`${formatFcfa(etat.budgetFourchette[0])} — ${formatFcfa(etat.budgetFourchette[1])}`} onModifier={() => setEtape(4)} />
              <Recap label="Fichiers" valeur={etat.fichiers.length ? `${etat.fichiers.length} fichier(s)` : "Aucun"} onModifier={() => setEtape(5)} />
              <Recap label="Coordonnées" valeur={`${etat.nom || "—"} · ${etat.telephone || "—"}`} onModifier={() => setEtape(6)} />
            </dl>

            {estimation && (
              <div className="mt-6 rounded-2xl border border-bleu-plan/30 bg-bleu-plan/5 p-6">
                <p className="font-mono-plan text-xs uppercase tracking-wider text-bleu-plan">Estimation non contractuelle</p>
                <p className="mt-2 font-display text-2xl text-bleu-plan">
                  {formatFcfa(estimation.min)} — {formatFcfa(estimation.max)}
                </p>
                <p className="mt-1 font-mono-plan text-xs text-beton">
                  Soit environ {formatEuroEquiv(estimation.min)} à {formatEuroEquiv(estimation.max)}
                </p>
              </div>
            )}

            <button
              onClick={envoyer}
              className="mt-8 w-full rounded-full bg-laterite px-6 py-4 font-mono-plan text-xs uppercase tracking-wider text-aubier"
            >
              Envoyer ma demande
            </button>
          </Etape>
        )}
      </div>

      {etape < ETAPES.length - 1 && (
        <div className="mt-10 flex max-w-2xl justify-between">
          <button
            onClick={precedent}
            disabled={etape === 0}
            className="rounded-full border border-ebene/20 px-6 py-3 font-mono-plan text-xs uppercase tracking-wider disabled:opacity-30"
          >
            Précédent
          </button>
          <button onClick={suivant} className="rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier">
            Suivant
          </button>
        </div>
      )}
    </div>
  );
}

function Etape({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-display text-2xl">{titre}</h2>
      {children}
    </div>
  );
}

function Champ({ label, erreur, children }: { label: string; erreur?: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-mono-plan text-xs uppercase tracking-wider text-beton">{label}</span>
      {children}
      {erreur && <span className="text-sm text-laterite">{erreur}</span>}
    </label>
  );
}

function Choix({
  valeur,
  onChange,
  options,
  erreur,
}: {
  valeur: string;
  onChange: (v: string) => void;
  options: { id: string; label: string }[];
  erreur?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            type="button"
            key={o.id}
            onClick={() => onChange(o.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm",
              valeur === o.id ? "border-laterite bg-laterite text-aubier" : "border-ebene/20 text-ebene"
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
      {erreur && <span className="text-sm text-laterite">{erreur}</span>}
    </div>
  );
}

function Recap({ label, valeur, onModifier }: { label: string; valeur: string; onModifier: () => void }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <dt className="font-mono-plan text-[11px] uppercase tracking-wider text-beton">{label}</dt>
        <dd className="mt-1">{valeur}</dd>
      </div>
      <button onClick={onModifier} className="font-mono-plan text-[11px] uppercase tracking-wider text-laterite underline">
        Modifier
      </button>
    </div>
  );
}
