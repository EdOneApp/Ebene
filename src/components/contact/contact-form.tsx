"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  nom: z.string().min(2, "Indiquez votre nom."),
  email: z.string().email("Indiquez un e-mail valide."),
  telephone: z.string().optional(),
  sujet: z.string().min(2, "Indiquez un sujet."),
  message: z.string().min(10, "Votre message est un peu court."),
  consentement: z.boolean().refine((v) => v === true, "Le consentement est requis pour vous recontacter."),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [envoye, setEnvoye] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  if (envoye) {
    return (
      <div className="rounded-2xl border border-laterite/30 bg-laterite/5 p-8">
        <p className="font-mono-plan text-xs uppercase tracking-wider text-laterite">Message reçu — démonstration</p>
        <p className="mt-3 max-w-md text-beton">
          Aucun envoi réel n&apos;a eu lieu : ce formulaire n&apos;est pas relié à un serveur dans cette démonstration.
          En production, votre message rejoindrait directement la boîte de l&apos;équipe.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(() => setEnvoye(true))} className="flex flex-col gap-5 rounded-2xl border border-ebene/10 p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="nom" className="font-mono-plan text-xs uppercase tracking-wider text-beton">Nom</label>
          <input id="nom" {...register("nom")} className="rounded-lg border border-ebene/20 bg-transparent px-4 py-2.5" />
          {errors.nom && <p className="text-xs text-laterite">{errors.nom.message}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="telephone" className="font-mono-plan text-xs uppercase tracking-wider text-beton">Téléphone (optionnel)</label>
          <input id="telephone" {...register("telephone")} className="rounded-lg border border-ebene/20 bg-transparent px-4 py-2.5" />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="font-mono-plan text-xs uppercase tracking-wider text-beton">E-mail</label>
        <input id="email" type="email" {...register("email")} className="rounded-lg border border-ebene/20 bg-transparent px-4 py-2.5" />
        {errors.email && <p className="text-xs text-laterite">{errors.email.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="sujet" className="font-mono-plan text-xs uppercase tracking-wider text-beton">Sujet</label>
        <input id="sujet" {...register("sujet")} className="rounded-lg border border-ebene/20 bg-transparent px-4 py-2.5" />
        {errors.sujet && <p className="text-xs text-laterite">{errors.sujet.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="font-mono-plan text-xs uppercase tracking-wider text-beton">Message</label>
        <textarea id="message" rows={5} {...register("message")} className="rounded-lg border border-ebene/20 bg-transparent px-4 py-2.5" />
        {errors.message && <p className="text-xs text-laterite">{errors.message.message}</p>}
      </div>

      <label className="flex items-start gap-2 text-sm text-beton">
        <input type="checkbox" {...register("consentement")} className="mt-1 accent-laterite" />
        J&apos;accepte d&apos;être recontacté au sujet de ma demande.
      </label>
      {errors.consentement && <p className="text-xs text-laterite">{errors.consentement.message}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier disabled:opacity-60"
      >
        Envoyer le message
      </button>
    </form>
  );
}
