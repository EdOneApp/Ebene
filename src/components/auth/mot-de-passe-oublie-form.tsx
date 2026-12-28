"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";

const schema = z.object({
  email: z.string().email("Adresse e-mail invalide"),
});

type FormValues = z.infer<typeof schema>;

export function MotDePasseOublieForm() {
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
          E-mail de réinitialisation simulé. Dans la démonstration, poursuivez directement avec le lien ci-dessous — un vrai e-mail ne vous a pas été envoyé.
        </p>
        <Link
          href="/reinitialisation?token=demo"
          className="rounded-full bg-laterite px-5 py-2.5 text-center font-mono-plan text-xs uppercase tracking-wider text-aubier"
        >
          Continuer vers la réinitialisation
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(() => setEnvoye(true))} noValidate className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 font-mono-plan text-[11px] uppercase tracking-wider text-aubier/70">
        E-mail associé à votre compte
        <input
          type="email"
          {...register("email")}
          className="rounded-lg border border-aubier/20 bg-transparent px-3 py-2.5 font-sans text-sm text-aubier normal-case tracking-normal focus:border-laterite"
          placeholder="vous@exemple.com"
        />
        {errors.email && <span className="text-laterite">{errors.email.message}</span>}
      </label>

      <button
        type="submit"
        className="mt-2 rounded-full bg-laterite px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider text-aubier transition-opacity hover:opacity-90"
      >
        Envoyer le lien de réinitialisation
      </button>
    </form>
  );
}
