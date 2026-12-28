"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  email: z.string().email("Adresse e-mail invalide"),
  motDePasse: z.string().min(1, "Mot de passe requis"),
});

type FormValues = z.infer<typeof schema>;

export function ConnexionForm() {
  const [message, setMessage] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  function onSubmit() {
    setMessage("Ceci est une démonstration : aucune authentification réelle n'a lieu. Choisissez un profil ci-dessous pour continuer.");
    document.getElementById("profils-demo")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 font-mono-plan text-[11px] uppercase tracking-wider text-aubier/70">
        E-mail
        <input
          type="email"
          autoComplete="email"
          {...register("email")}
          className="rounded-lg border border-aubier/20 bg-transparent px-3 py-2.5 font-sans text-sm text-aubier normal-case tracking-normal focus:border-laterite"
          placeholder="vous@exemple.com"
        />
        {errors.email && <span className="text-laterite">{errors.email.message}</span>}
      </label>

      <label className="flex flex-col gap-1.5 font-mono-plan text-[11px] uppercase tracking-wider text-aubier/70">
        Mot de passe
        <input
          type="password"
          autoComplete="current-password"
          {...register("motDePasse")}
          className="rounded-lg border border-aubier/20 bg-transparent px-3 py-2.5 font-sans text-sm text-aubier normal-case tracking-normal focus:border-laterite"
          placeholder="••••••••"
        />
        {errors.motDePasse && <span className="text-laterite">{errors.motDePasse.message}</span>}
      </label>

      <button
        type="submit"
        className="mt-2 rounded-full bg-laterite px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider text-aubier transition-opacity hover:opacity-90"
      >
        Se connecter
      </button>

      {message && <p className="font-mono-plan text-[11px] text-sable">{message}</p>}
    </form>
  );
}
