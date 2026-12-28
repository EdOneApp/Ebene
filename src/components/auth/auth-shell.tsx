import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/layout/logo-mark";

export function AuthShell({
  kicker,
  titre,
  sousTitre,
  children,
  pied,
}: {
  kicker: string;
  titre: string;
  sousTitre?: string;
  children: ReactNode;
  pied?: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ebene px-4 py-16 text-aubier sm:px-6">
      <Link href="/" className="flex items-center gap-2 font-display text-xl tracking-tight">
        <LogoMark className="h-7 w-7" />
        Ébène
      </Link>

      <div className="mt-3 h-px w-16 bg-sable/50" />

      <div className="mt-8 w-full max-w-md rounded-2xl border border-aubier/10 bg-aubier/[0.03] p-8 shadow-[0_0_0_1px_rgba(239,232,218,0.02)]">
        <p className="font-mono-plan text-[11px] uppercase tracking-widest text-sable">{kicker}</p>
        <h1 className="mt-2 font-display text-2xl sm:text-3xl">{titre}</h1>
        {sousTitre && <p className="mt-2 text-sm text-aubier/70">{sousTitre}</p>}

        <div className="mt-6">{children}</div>
      </div>

      {pied}

      <p className="mt-8 max-w-md text-center font-mono-plan text-[11px] uppercase tracking-wider text-beton">
        Démonstration — aucun mot de passe réel n&apos;est requis
      </p>
    </div>
  );
}
