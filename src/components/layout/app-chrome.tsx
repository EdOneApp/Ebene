"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { Header } from "./header";
import { Footer } from "./footer";
import { MusicDock } from "./music-dock";
import { Loader3D } from "@/components/3d/loader-3d";
import { useDemo } from "@/components/providers/demo-provider";
import { usePathname } from "next/navigation";

const SANS_CHROME = ["/connexion", "/inscription", "/mot-de-passe-oublie", "/reinitialisation", "/verification"];

function neJamaisChanger() {
  return () => {};
}

export function AppChrome({ children }: { children: ReactNode }) {
  const { loaderTermine, setLoaderTermine, reduireAnimations } = useDemo();
  // Vaut toujours true après l'hydratation côté client, false pendant le rendu serveur.
  const monte = useSyncExternalStore(neJamaisChanger, () => true, () => false);
  const pathname = usePathname();

  useEffect(() => {
    if (monte && reduireAnimations && !loaderTermine) setLoaderTermine(true);
  }, [monte, reduireAnimations, loaderTermine, setLoaderTermine]);

  useEffect(() => {
    if (loaderTermine) window.dispatchEvent(new Event("ebene:charge"));
  }, [loaderTermine]);

  const masquerChrome = SANS_CHROME.some((p) => pathname.startsWith(p));

  return (
    <>
      {monte && !loaderTermine && !reduireAnimations && (
        <Loader3D onFinish={() => setLoaderTermine(true)} />
      )}
      {!masquerChrome && <Header />}
      <main id="contenu-principal">{children}</main>
      {!masquerChrome && <Footer />}
      {!masquerChrome && monte && <MusicDock />}
    </>
  );
}
