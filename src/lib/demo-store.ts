"use client";

import { useSyncExternalStore } from "react";
import { DEMANDES } from "./demo-data";
import type { Demande } from "./types";
import { generateDossierNumber } from "./utils";

const KEYS = {
  profile: "ebene:profil",
  demandes: "ebene:demandes",
  reduceMotion: "ebene:reduire-animations",
} as const;

function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new StorageEvent("storage", { key }));
}

export function getDemandes(): Demande[] {
  return readJSON(KEYS.demandes, DEMANDES);
}

export function submitDemande(partial: Omit<Demande, "dossier" | "dateISO" | "statut">) {
  const demande: Demande = {
    ...partial,
    dossier: generateDossierNumber(),
    dateISO: new Date().toISOString(),
    statut: "recue",
  };
  const all = [demande, ...getDemandes()];
  writeJSON(KEYS.demandes, all);
  return demande;
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

/** Demandes réactives (seed + ce qui a été envoyé via /devis), sûres à lire pendant le rendu. */
export function useDemandes(): Demande[] {
  return useSyncExternalStore(subscribe, getDemandes, () => DEMANDES);
}

export function findDemande(dossier: string) {
  return getDemandes().find((d) => d.dossier === dossier);
}

export function resetDemo() {
  if (typeof window === "undefined") return;
  Object.values(KEYS).forEach((k) => window.localStorage.removeItem(k));
  window.location.reload();
}

export const STORE_KEYS = KEYS;
