"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { z } from "zod";
import Link from "next/link";

const schema = z
  .object({
    motDePasse: z.string().min(8, "Au moins 8 caractères"),
    confirmation: z.string().min(1, "Confirmation requise"),
  })
  .refine((v) => v.motDePasse === v.confirmation, {
    message: "Les deux mots de passe ne correspondent pas",
    path: ["confirmation"],
  });

type FormValues = z.infer<typeof schema>;

export function ReinitialisationForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [envoye, setEnvoye] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  if (envoye) {
    return (
      <div className="flex flex-col gap-4">
        <p className="rounded-lg border border-sable/30 bg-sable/5 px-4 py-3 text-sm text-aubier/90">
          Mot de passe réinitialisé — démonstration, aucun compte n&apos;a réellement été modifié.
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
    <form onSubmit={handleSubmit(() => setEnvoye(true))} noValidate className="flex flex-col gap-4">
      <p className="font-mono-plan text-[11px] text-aubier/50">
        Jeton de réinitialisation : {token ?? "aucun"} (démonstration — toute valeur est acceptée)
      </p>

      <label className="flex flex-col gap-1.5 font-mono-plan text-[11px] uppercase tracking-wider text-aubier/70">
        Nouveau mot de passe
        <input
          type="password"
          {...register("motDePasse")}
          className="rounded-lg border border-aubier/20 bg-transparent px-3 py-2.5 font-sans text-sm text-aubier normal-case tracking-normal focus:border-laterite"
          placeholder="8 caractères minimum"
        />
        {errors.motDePasse && <span className="text-laterite">{errors.motDePasse.message}</span>}
      </label>

      <label className="flex flex-col gap-1.5 font-mono-plan text-[11px] uppercase tracking-wider text-aubier/70">
        Confirmer le mot de passe
        <input
          type="password"
          {...register("confirmation")}
          className="rounded-lg border border-aubier/20 bg-transparent px-3 py-2.5 font-sans text-sm text-aubier normal-case tracking-normal focus:border-laterite"
          placeholder="Répétez le mot de passe"
        />
        {errors.confirmation && <span className="text-laterite">{errors.confirmation.message}</span>}
      </label>

      <button
        type="submit"
        className="mt-2 rounded-full bg-laterite px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider text-aubier transition-opacity hover:opacity-90"
      >
        Réinitialiser
      </button>
    </form>
  );
}
