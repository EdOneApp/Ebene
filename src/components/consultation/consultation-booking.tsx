"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { formatDate } from "@/lib/utils";

const schema = z.object({
  nom: z.string().min(2, "Indiquez votre nom complet."),
  contact: z.string().min(5, "Indiquez un e-mail ou un numéro de téléphone."),
  date: z.string().min(1, "Choisissez une date souhaitée."),
  canal: z.enum(["visio", "presentiel"]),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function ConsultationBooking() {
  const [confirmation, setConfirmation] = useState<{ nom: string; date: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { canal: "visio" },
  });

  function onSubmit(values: FormValues) {
    setConfirmation({ nom: values.nom, date: values.date });
  }

  if (confirmation) {
    return (
      <div className="rounded-2xl border border-laterite/30 bg-laterite/5 p-8">
        <p className="font-mono-plan text-xs uppercase tracking-wider text-laterite">Demande enregistrée — démonstration</p>
        <h3 className="mt-3 font-display text-2xl">Merci, {confirmation.nom}.</h3>
        <p className="mt-2 max-w-md text-beton">
          Votre demande de consultation pour le {formatDate(confirmation.date)} a été enregistrée. Dans cette
          démonstration, aucun rendez-vous réel n&apos;est pris : un conseiller vous recontacterait sous 48 h en production.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 rounded-2xl border border-ebene/10 p-8" noValidate>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="nom" className="font-mono-plan text-xs uppercase tracking-wider text-beton">Nom complet</label>
        <input id="nom" {...register("nom")} className="rounded-lg border border-ebene/20 bg-transparent px-4 py-2.5" />
        {errors.nom && <p className="text-xs text-laterite">{errors.nom.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact" className="font-mono-plan text-xs uppercase tracking-wider text-beton">E-mail ou téléphone</label>
        <input id="contact" {...register("contact")} className="rounded-lg border border-ebene/20 bg-transparent px-4 py-2.5" />
        {errors.contact && <p className="text-xs text-laterite">{errors.contact.message}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="date" className="font-mono-plan text-xs uppercase tracking-wider text-beton">Date souhaitée</label>
          <input id="date" type="date" {...register("date")} className="rounded-lg border border-ebene/20 bg-transparent px-4 py-2.5" />
          {errors.date && <p className="text-xs text-laterite">{errors.date.message}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="canal" className="font-mono-plan text-xs uppercase tracking-wider text-beton">Canal</label>
          <select id="canal" {...register("canal")} className="rounded-lg border border-ebene/20 bg-transparent px-4 py-2.5">
            <option value="visio">Visioconférence</option>
            <option value="presentiel">Présentiel</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="font-mono-plan text-xs uppercase tracking-wider text-beton">Votre projet, en quelques mots</label>
        <textarea id="message" rows={3} {...register("message")} className="rounded-lg border border-ebene/20 bg-transparent px-4 py-2.5" />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier disabled:opacity-60"
      >
        Réserver ma consultation
      </button>
      <p className="font-mono-plan text-[11px] text-beton">
        Paiement simulé — démonstration. Aucune transaction réelle n&apos;a lieu sur ce site.
      </p>
    </form>
  );
}
