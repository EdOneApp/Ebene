"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LogoMark } from "./logo-mark";
import { useDemo } from "@/components/providers/demo-provider";
import { cn } from "@/lib/utils";
import type { Profil } from "@/lib/types";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/modeles", label: "Modèles" },
  { href: "/terrains", label: "Terrains" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/methode", label: "Méthode" },
  { href: "/florent", label: "Florent" },
  { href: "/journal", label: "Journal" },
];

const PROFILS: { id: Profil; label: string; href: string }[] = [
  { id: "visiteur", label: "Visiteur", href: "/" },
  { id: "client", label: "Client", href: "/espace" },
  { id: "chef-de-chantier", label: "Chef de chantier", href: "/espace/journal-de-chantier" },
  { id: "admin", label: "Administrateur", href: "/admin" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { profil, setProfil, reduireAnimations, setReduireAnimations } = useDemo();
  const [menuOuvert, setMenuOuvert] = useState(false);
  const immersif = pathname === "/";

  function changerProfil(id: Profil) {
    setProfil(id);
    const cible = PROFILS.find((p) => p.id === id);
    if (cible) router.push(cible.href as never);
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-3 sm:px-6",
        "bg-aubier/95 text-ebene backdrop-blur",
        immersif && "lg:bg-transparent lg:text-aubier lg:mix-blend-difference lg:backdrop-blur-none"
      )}
    >
      <Link href="/" className="flex items-center gap-2 font-display text-lg tracking-tight">
        <LogoMark />
        <span>Ébène</span>
      </Link>

      <nav className="no-scrollbar hidden items-center gap-5 overflow-x-auto font-mono-plan text-xs uppercase tracking-wider lg:flex">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn("transition-opacity hover:opacity-70", pathname.startsWith(item.href) && "text-laterite opacity-100")}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <label className="hidden items-center gap-2 font-mono-plan text-[11px] sm:flex">
          <input
            type="checkbox"
            checked={reduireAnimations}
            onChange={(e) => setReduireAnimations(e.target.checked)}
            className="accent-laterite"
          />
          réduire les animations
        </label>

        <select
          aria-label="Profil de démonstration"
          value={profil}
          onChange={(e) => changerProfil(e.target.value as Profil)}
          className="hidden rounded-full border border-current/30 bg-transparent px-3 py-1.5 font-mono-plan text-[11px] sm:block"
        >
          {PROFILS.map((p) => (
            <option key={p.id} value={p.id} className="text-ebene">
              {p.label}
            </option>
          ))}
        </select>

        <Link
          href="/connexion"
          className="hidden rounded-full border border-current/30 px-4 py-2 font-mono-plan text-xs uppercase tracking-wider transition-opacity hover:opacity-70 sm:block"
        >
          Connexion
        </Link>

        <Link
          href="/devis"
          className="rounded-full bg-laterite px-4 py-2 font-mono-plan text-xs uppercase tracking-wider text-ebene transition-opacity hover:opacity-90"
        >
          Devis
        </Link>

        <button
          aria-label="Ouvrir le menu"
          aria-expanded={menuOuvert}
          onClick={() => setMenuOuvert((v) => !v)}
          className="rounded-full border border-current/30 p-2 lg:hidden"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M2 4h14M2 9h14M2 14h14" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      {menuOuvert && (
        <div className="absolute inset-x-0 top-full flex flex-col gap-1 border-t border-ebene/10 bg-aubier p-4 text-ebene lg:hidden">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="py-2 font-display text-lg" onClick={() => setMenuOuvert(false)}>
              {item.label}
            </Link>
          ))}
          <div className="mt-2 flex items-center justify-between gap-2 font-mono-plan text-xs">
            <select
              aria-label="Profil de démonstration"
              value={profil}
              onChange={(e) => changerProfil(e.target.value as Profil)}
              className="rounded-full border border-ebene/30 px-3 py-1.5"
            >
              {PROFILS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            <Link href="/connexion" className="rounded-full border border-ebene/30 px-3 py-1.5" onClick={() => setMenuOuvert(false)}>
              Connexion
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
