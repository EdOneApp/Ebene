"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDemo } from "@/components/providers/demo-provider";
import { useProjetActif } from "@/lib/projet-actif";
import { PROJETS } from "@/lib/demo-data";
import { AccesReserve } from "./acces-reserve";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/espace", label: "Accueil" },
  { href: "/espace/projets", label: "Mes projets" },
  { href: "/espace/etapes", label: "Étapes" },
  { href: "/espace/budget", label: "Budget" },
  { href: "/espace/devis", label: "Devis" },
  { href: "/espace/factures", label: "Factures et paiements" },
  { href: "/espace/avenants", label: "Avenants" },
  { href: "/espace/materiaux", label: "Choix des matériaux" },
  { href: "/espace/journal-de-chantier", label: "Journal de chantier" },
  { href: "/espace/documents", label: "Documents" },
  { href: "/espace/messages", label: "Messages" },
  { href: "/espace/rendez-vous", label: "Rendez-vous" },
  { href: "/espace/reserves", label: "Réserves et garantie" },
  { href: "/espace/notifications", label: "Notifications" },
  { href: "/espace/profil", label: "Profil" },
];

export function EspaceShell({ children }: { children: React.ReactNode }) {
  const { profil } = useDemo();
  const pathname = usePathname();
  const { projetId, setProjetId } = useProjetActif();

  if (profil !== "client" && profil !== "chef-de-chantier" && profil !== "admin") {
    return (
      <AccesReserve
        autorises={["client", "chef-de-chantier"]}
        titre="Espace client"
        description="Cet espace est réservé aux clients et aux chefs de chantier. Choisissez un profil de démonstration pour continuer."
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-aubier pt-16">
      <aside className="no-scrollbar sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 flex-col gap-1 overflow-y-auto border-r border-ebene/10 bg-aubier px-4 py-8 lg:flex">
        <label className="mb-4 flex flex-col gap-1 font-mono-plan text-[11px] uppercase tracking-wider text-beton">
          Projet actif
          <select
            value={projetId}
            onChange={(e) => setProjetId(e.target.value)}
            className="rounded-lg border border-ebene/20 bg-transparent px-2 py-2 text-sm text-ebene"
          >
            {PROJETS.map((p) => (
              <option key={p.id} value={p.id}>{p.nom}</option>
            ))}
          </select>
        </label>
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-lg px-3 py-2 text-sm transition-colors hover:bg-ebene/5",
              pathname === item.href && "bg-laterite/10 text-laterite"
            )}
          >
            {item.label}
          </Link>
        ))}
      </aside>
      <div className="min-w-0 flex-1 px-6 py-8 sm:px-10">{children}</div>
    </div>
  );
}
