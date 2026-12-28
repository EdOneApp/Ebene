"use client";

import Link from "next/link";
import { useDemo } from "@/components/providers/demo-provider";
import type { Profil } from "@/lib/types";

export function AccesReserve({
  autorises,
  titre,
  description,
}: {
  autorises: Profil[];
  titre: string;
  description: string;
}) {
  const { profil, setProfil } = useDemo();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-6 pt-32 text-center">
      <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">Accès réservé</p>
      <h1 className="font-display text-3xl">{titre}</h1>
      <p className="max-w-md text-beton">{description}</p>
      <p className="font-mono-plan text-xs text-beton">Profil actuel : {profil}</p>
      <div className="flex flex-wrap justify-center gap-3">
        {autorises.map((p) => (
          <button
            key={p}
            onClick={() => setProfil(p)}
            className="rounded-full bg-laterite px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider text-aubier"
          >
            Essayer en {p}
          </button>
        ))}
        <Link href="/connexion" className="rounded-full border border-ebene/20 px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider">
          Page de connexion
        </Link>
      </div>
    </div>
  );
}
