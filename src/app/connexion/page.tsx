import type { Metadata } from "next";
import Link from "next/link";
import { ConnexionForm } from "@/components/auth/connexion-form";
import { ProfilPicker } from "@/components/auth/profil-picker";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Connexion",
  description: "Connexion à l'espace Ébène — démonstration, choisissez un profil pour continuer.",
};

export default function ConnexionPage() {
  return (
    <AuthShell
      kicker="Authentification"
      titre="Se connecter"
      sousTitre="Dans cette démonstration, aucun compte réel n'existe : identifiez-vous ou choisissez directement un profil."
    >
      <ConnexionForm />

      <div className="mt-6 flex items-center justify-between font-mono-plan text-[11px] text-aubier/60">
        <Link href="/inscription" className="hover:text-aubier">
          Invité ? Créer un accès
        </Link>
        <Link href="/mot-de-passe-oublie" className="hover:text-aubier">
          Mot de passe oublié ?
        </Link>
      </div>

      <div className="mt-8 border-t border-aubier/10 pt-6">
        <p className="font-mono-plan text-[11px] uppercase tracking-widest text-sable">
          Ou continuez directement en choisissant un profil de démonstration
        </p>
        <div className="mt-4">
          <ProfilPicker />
        </div>
      </div>
    </AuthShell>
  );
}
