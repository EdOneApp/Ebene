"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import type { Profil } from "@/lib/types";
import { STORE_KEYS, resetDemo } from "@/lib/demo-store";

type DemoContextValue = {
  profil: Profil;
  setProfil: (p: Profil) => void;
  reduireAnimations: boolean;
  setReduireAnimations: (v: boolean) => void;
  resetDemo: () => void;
  loaderTermine: boolean;
  setLoaderTermine: (v: boolean) => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

const LOADER_VU_KEY = "ebene:loader-vu";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function notifier() {
  window.dispatchEvent(new StorageEvent("storage"));
}

function getProfilSnapshot(): Profil {
  return (window.localStorage.getItem(STORE_KEYS.profile) as Profil | null) ?? "visiteur";
}

function getReduireAnimationsSnapshot(): boolean {
  const stored = window.localStorage.getItem(STORE_KEYS.reduceMotion);
  if (stored) return stored === "1";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getLoaderTermineSnapshot(): boolean {
  return window.sessionStorage.getItem(LOADER_VU_KEY) === "1";
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const profil = useSyncExternalStore(subscribe, getProfilSnapshot, () => "visiteur" as Profil);
  const reduireAnimations = useSyncExternalStore(subscribe, getReduireAnimationsSnapshot, () => false);
  const loaderTermine = useSyncExternalStore(subscribe, getLoaderTermineSnapshot, () => false);

  function setProfil(p: Profil) {
    window.localStorage.setItem(STORE_KEYS.profile, p);
    notifier();
  }

  function setReduireAnimations(v: boolean) {
    window.localStorage.setItem(STORE_KEYS.reduceMotion, v ? "1" : "0");
    notifier();
  }

  function setLoaderTermine(v: boolean) {
    if (v) window.sessionStorage.setItem(LOADER_VU_KEY, "1");
    notifier();
  }

  return (
    <DemoContext.Provider
      value={{
        profil,
        setProfil,
        reduireAnimations,
        setReduireAnimations,
        resetDemo,
        loaderTermine,
        setLoaderTermine,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
