import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { ReinitialisationForm } from "@/components/auth/reinitialisation-form";

export const metadata: Metadata = {
  title: "Réinitialisation du mot de passe",
  description: "Choisir un nouveau mot de passe pour l'espace client Ébène — démonstration.",
};

export default function ReinitialisationPage() {
  return (
    <AuthShell kicker="Authentification" titre="Nouveau mot de passe" sousTitre="Choisissez un nouveau mot de passe pour votre accès de démonstration.">
      <Suspense fallback={null}>
        <ReinitialisationForm />
      </Suspense>
    </AuthShell>
  );
}
