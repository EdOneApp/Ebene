import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { VerificationForm } from "@/components/auth/verification-form";

export const metadata: Metadata = {
  title: "Vérification par code",
  description: "Confirmer votre identité avec un code à six chiffres — démonstration.",
};

export default function VerificationPage() {
  return (
    <AuthShell kicker="Authentification" titre="Vérification par code" sousTitre="Un code à six chiffres vous a été envoyé par SMS ou WhatsApp.">
      <VerificationForm />
    </AuthShell>
  );
}
