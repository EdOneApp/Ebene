import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Catalogue des états",
  description: "Référence des états d'erreur et d'écran vide prévus par le cahier des charges.",
};

const ETATS = [
  {
    cas: "403 — Accès refusé",
    idee: "Portail fermé",
    sortie: "Changer de profil, accueil",
    detail:
      "Survient quand un profil de démonstration tente d'ouvrir un écran réservé à un autre rôle (par exemple un visiteur sur /admin). En production, ce contrôle serait appliqué côté serveur.",
  },
  {
    cas: "401 — Session expirée",
    idee: "Lumières de la maison éteintes",
    sortie: "Se reconnecter et revenir à la page",
    detail:
      "S'affiche quand une session client ou administrateur a expiré. L'utilisateur est renvoyé vers /connexion puis vers l'écran qu'il consultait.",
  },
  {
    cas: "Hors connexion",
    idee: "Maquette en fil de fer",
    sortie: "Pages déjà consultées, réessai",
    detail:
      "Le réseau est coupé : la maquette 3D passe en fil de fer, et seules les pages déjà chargées restent consultables, avec un bouton de réessai.",
  },
  {
    cas: "Maintenance",
    idee: "Échafaudage autour du logo",
    sortie: "Heure de retour, contact",
    detail: "Le site est temporairement indisponible pour une mise à jour planifiée, avec une heure de retour annoncée.",
  },
  {
    cas: "Lien ou devis expiré",
    idee: "Tampon « expiré » sur le plan",
    sortie: "Demander une nouvelle version",
    detail:
      "Un devis ou un lien de suivi dépassé affiche ce tampon et propose de générer une nouvelle version à jour, voir /devis/suivi.",
  },
  {
    cas: "Aucun résultat",
    idee: "Terrain vide",
    sortie: "Effacer les filtres",
    detail: "Déjà implémenté sur /terrains et /modeles quand les filtres ne retournent aucune fiche.",
  },
];

export default function EtatsDemoPage() {
  return (
    <>
      <PageHero
        kicker="Référence de design"
        titre="Catalogue des états"
        description="Cette démonstration est un site statique sans serveur : les codes 403, 401, hors connexion, maintenance et lien expiré ne peuvent pas être de vraies pages d'erreur HTTP. Cette page documente l'intention visuelle prévue par le cahier des charges pour chacun d'eux, en vue d'une implémentation côté serveur en production."
      />

      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-12">
        <div className="grid gap-6 sm:grid-cols-2">
          {ETATS.map((e) => (
            <div key={e.cas} className="rounded-2xl border border-ebene/10 p-6">
              <Badge tone="laterite">{e.cas}</Badge>
              <p className="mt-4 font-display text-xl">{e.idee}</p>
              <p className="mt-2 font-mono-plan text-xs uppercase tracking-wider text-bleu-plan">
                Sortie proposée : {e.sortie}
              </p>
              <p className="mt-3 text-beton">{e.detail}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-beton">
          Pour les codes réellement rencontrés par les visiteurs, voir les vraies pages{" "}
          <code className="font-mono-plan">not-found</code> (404) et <code className="font-mono-plan">error</code>{" "}
          (erreur d&apos;affichage), déjà actives sur ce site.
        </p>
      </section>
    </>
  );
}
