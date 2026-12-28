"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDemo } from "@/components/providers/demo-provider";
import { AccesReserve } from "@/components/espace/acces-reserve";
import { cn } from "@/lib/utils";

const MODULES = [
  { href: "/admin", label: "Vue d'ensemble", roles: ["super-administrateur", "responsable-de-projets", "chef-de-chantier", "commercial", "comptable", "editeur"] },
  { href: "/admin/demandes", label: "Demandes", roles: ["super-administrateur", "commercial"] },
  { href: "/admin/devis", label: "Devis", roles: ["super-administrateur", "commercial"] },
  { href: "/admin/clients", label: "Clients", roles: ["super-administrateur", "responsable-de-projets", "commercial"] },
  { href: "/admin/projets", label: "Projets", roles: ["super-administrateur", "responsable-de-projets"] },
  { href: "/admin/planning", label: "Planning", roles: ["super-administrateur", "responsable-de-projets"] },
  { href: "/admin/suivi-de-chantier", label: "Suivi de chantier", roles: ["super-administrateur", "responsable-de-projets", "chef-de-chantier"] },
  { href: "/admin/achats-et-depenses", label: "Achats et dépenses", roles: ["super-administrateur", "responsable-de-projets", "comptable"] },
  { href: "/admin/facturation", label: "Facturation", roles: ["super-administrateur", "comptable"] },
  { href: "/admin/intervenants", label: "Intervenants", roles: ["super-administrateur", "responsable-de-projets"] },
  { href: "/admin/terrains", label: "Terrains", roles: ["super-administrateur", "editeur", "commercial"] },
  { href: "/admin/modeles", label: "Modèles", roles: ["super-administrateur", "editeur"] },
  { href: "/admin/contenus", label: "Contenus", roles: ["super-administrateur", "editeur"] },
  { href: "/admin/messages-et-rendez-vous", label: "Messages et rendez-vous", roles: ["super-administrateur", "commercial"] },
  { href: "/admin/statistiques", label: "Statistiques", roles: ["super-administrateur", "responsable-de-projets", "comptable"] },
  { href: "/admin/parametres", label: "Paramètres", roles: ["super-administrateur"] },
  { href: "/admin/journal-dactivite", label: "Journal d'activité", roles: ["super-administrateur"] },
] as const;

const ROLES = [
  { id: "super-administrateur", label: "Super administrateur" },
  { id: "responsable-de-projets", label: "Responsable de projets" },
  { id: "chef-de-chantier", label: "Chef de chantier" },
  { id: "commercial", label: "Commercial" },
  { id: "comptable", label: "Comptable" },
  { id: "editeur", label: "Éditeur" },
] as const;

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { profil } = useDemo();
  const pathname = usePathname();
  const [role, setRole] = useState<(typeof ROLES)[number]["id"]>("super-administrateur");

  if (profil !== "admin") {
    return (
      <AccesReserve
        autorises={["admin"]}
        titre="Dashboard administrateur"
        description="Cet espace est réservé à l'équipe Ébène. Choisissez le profil de démonstration « Administrateur » pour continuer."
      />
    );
  }

  const visibles = MODULES.filter((m) => (m.roles as readonly string[]).includes(role));

  return (
    <div className="flex min-h-screen bg-aubier pt-16">
      <aside className="no-scrollbar sticky top-16 hidden h-[calc(100vh-4rem)] w-72 shrink-0 flex-col gap-1 overflow-y-auto border-r border-ebene/10 bg-aubier px-4 py-8 lg:flex">
        <label className="mb-4 flex flex-col gap-1 font-mono-plan text-[11px] uppercase tracking-wider text-beton">
          Rôle affiché (démonstration)
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as typeof role)}
            className="rounded-lg border border-ebene/20 bg-transparent px-2 py-2 text-sm text-ebene"
          >
            {ROLES.map((r) => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </select>
        </label>
        {visibles.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className={cn(
              "rounded-lg px-3 py-2 text-sm transition-colors hover:bg-ebene/5",
              pathname === m.href && "bg-laterite/10 text-laterite"
            )}
          >
            {m.label}
          </Link>
        ))}
        <p className="mt-6 font-mono-plan text-[10px] text-beton">
          La visibilité change selon le rôle choisi, comme en production. Le contenu de démonstration reste identique.
        </p>
      </aside>
      <div className="min-w-0 flex-1 px-6 py-8 sm:px-10">{children}</div>
    </div>
  );
}
