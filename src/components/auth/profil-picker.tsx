"use client";

import { useRouter } from "next/navigation";
import { useDemo } from "@/components/providers/demo-provider";
import type { Profil } from "@/lib/types";

const PROFILS: { id: Profil; label: string; description: string; href: string }[] = [
  { id: "visiteur", label: "Visiteur", description: "Parcourir le site public", href: "/" },
  { id: "client", label: "Client", description: "Suivre un projet en cours", href: "/espace" },
  { id: "chef-de-chantier", label: "Chef de chantier", description: "Publier un compte rendu", href: "/espace/journal-de-chantier" },
  { id: "admin", label: "Administrateur", description: "Piloter demandes et chantiers", href: "/admin" },
];

export function ProfilPicker() {
  const { setProfil } = useDemo();
  const router = useRouter();

  function choisir(p: (typeof PROFILS)[number]) {
    setProfil(p.id);
    router.push(p.href);
  }

  return (
    <div id="profils-demo" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {PROFILS.map((p) => (
        <button
          key={p.id}
          onClick={() => choisir(p)}
          className="flex flex-col items-start gap-1 rounded-xl border border-aubier/15 px-4 py-3.5 text-left transition-colors hover:border-laterite/60 hover:bg-aubier/[0.04]"
        >
          <span className="font-display text-base">Continuer comme {p.label}</span>
          <span className="font-mono-plan text-[10px] uppercase tracking-wider text-aubier/50">{p.description}</span>
        </button>
      ))}
    </div>
  );
}
