"use client";

import { useSyncExternalStore } from "react";
import { PROJETS } from "./demo-data";

const KEY = "ebene:projet-actif";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getSnapshot() {
  const stored = window.localStorage.getItem(KEY);
  return stored && PROJETS.some((p) => p.id === stored) ? stored : PROJETS[0].id;
}

export function useProjetActif() {
  const projetId = useSyncExternalStore(subscribe, getSnapshot, () => PROJETS[0].id);

  function setProjetId(id: string) {
    window.localStorage.setItem(KEY, id);
    window.dispatchEvent(new StorageEvent("storage", { key: KEY }));
  }

  const projet = PROJETS.find((p) => p.id === projetId) ?? PROJETS[0];
  return { projet, projetId, setProjetId };
}
