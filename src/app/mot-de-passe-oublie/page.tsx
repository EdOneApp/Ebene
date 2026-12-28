import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { MotDePasseOublieForm } from "@/components/auth/mot-de-passe-oublie-form";

export const metadata: Metadata = {
  title: "Mot de passe oublié",
  description: "Réinitialiser l'accès à l'espace client Ébène — démonstration.",
};

export default function MotDePasseOubliePage() {
  return (
    <AuthShell
      kicker="Authentification"
      titre="Mot de passe oublié"
      sousTitre="Indiquez votre e-mail, nous simulons l'envoi d'un lien de réinitialisation."
    >
      <MotDePasseOublieForm />
      <p className="mt-6 text-center font-mono-plan text-[11px] text-aubier/60">
        <Link href="/connexion" className="text-sable hover:text-aubier">
          Retour à la connexion
        </Link>
      </p>
    </AuthShell>
  );
}
