"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center sm:px-12">
      <svg width="160" height="90" viewBox="0 0 160 90" className="text-beton" aria-hidden="true">
        <rect x="10" y="10" width="140" height="70" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <path d="M20 40 L60 40 M80 40 L140 40 M90 60 L100 60" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
        <text x="80" y="25" textAnchor="middle" fontSize="10" fill="currentColor" fontFamily="monospace">
          — m²
        </text>
      </svg>

      <p className="mt-10 font-mono-plan text-xs uppercase tracking-widest text-laterite">500 — Erreur du site</p>
      <h1 className="mt-4 font-display text-4xl sm:text-5xl">Le plan perd ses cotes</h1>
      <p className="mt-4 max-w-xl text-beton">
        Une erreur inattendue est survenue sur cette page. Le reste du site n&apos;est pas affecté — vous pouvez
        réessayer ou nous contacter si le problème persiste.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <button
          onClick={() => reset()}
          className="rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier"
        >
          Réessayer
        </button>
        <Link href="/contact" className="rounded-full border border-ebene/20 px-6 py-3 font-mono-plan text-xs uppercase tracking-wider">
          Contacter l&apos;équipe
        </Link>
      </div>
    </section>
  );
}
