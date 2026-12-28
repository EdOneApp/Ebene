import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { InscriptionForm } from "@/components/auth/inscription-form";

export const metadata: Metadata = {
  title: "Inscription sur invitation",
  description: "Créer un accès à l'espace client Ébène à partir d'un code d'invitation — démonstration.",
};

export default function InscriptionPage() {
  return (
    <AuthShell
      kicker="Authentification"
      titre="Inscription sur invitation"
      sousTitre="L'espace client s'ouvre uniquement sur invitation de l'équipe Ébène."
    >
      <InscriptionForm />
      <p className="mt-6 text-center font-mono-plan text-[11px] text-aubier/60">
        Déjà un accès ?{" "}
        <Link href="/connexion" className="text-sable hover:text-aubier">
          Se connecter
        </Link>
      </p>
    </AuthShell>
  );
}
