"use client";

import { useState } from "react";
import Link from "next/link";
import { CodeInput } from "./code-input";

export function VerificationForm() {
  const [code, setCode] = useState("");
  const [envoye, setEnvoye] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (code.length !== 6) {
      setErreur("Saisissez les six chiffres reçus par SMS ou WhatsApp.");
      return;
    }
    setErreur(null);
    setEnvoye(true);
  }

  if (envoye) {
    return (
      <div className="flex flex-col gap-4">
        <p className="rounded-lg border border-sable/30 bg-sable/5 px-4 py-3 text-sm text-aubier/90">
          Code accepté — démonstration, tout code à six chiffres est valide ici.
        </p>
        <Link
          href="/connexion"
          className="rounded-full bg-laterite px-5 py-2.5 text-center font-mono-plan text-xs uppercase tracking-wider text-aubier"
        >
          Se connecter
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <CodeInput value={code} onChange={setCode} />
      {erreur && <p className="font-mono-plan text-[11px] text-laterite">{erreur}</p>}
      <button
        type="submit"
        className="mt-2 rounded-full bg-laterite px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider text-aubier transition-opacity hover:opacity-90"
      >
        Vérifier
      </button>
      <button
        type="button"
        onClick={() => setErreur("Nouveau code envoyé — démonstration.")}
        className="font-mono-plan text-[11px] uppercase tracking-wider text-aubier/60 hover:text-aubier"
      >
        Recevoir un nouveau code
      </button>
    </form>
  );
}
