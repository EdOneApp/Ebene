import Link from "next/link";
import { LogoMark } from "./logo-mark";

const COLONNES = [
  {
    titre: "Construire",
    liens: [
      { href: "/services", label: "Services" },
      { href: "/modeles", label: "Modèles de maisons" },
      { href: "/configurateur", label: "Configurateur 3D" },
      { href: "/terrains", label: "Terrains" },
      { href: "/devis", label: "Demande de devis" },
    ],
  },
  {
    titre: "Découvrir",
    liens: [
      { href: "/realisations", label: "Réalisations" },
      { href: "/florent", label: "Florent" },
      { href: "/videos", label: "Vidéos" },
      { href: "/journal", label: "Journal" },
      { href: "/diaspora", label: "Diaspora" },
      { href: "/faq", label: "Questions fréquentes" },
    ],
  },
  {
    titre: "Légal",
    liens: [
      { href: "/mentions-legales", label: "Mentions légales" },
      { href: "/cgu", label: "CGU" },
      { href: "/cgv", label: "CGV" },
      { href: "/confidentialite", label: "Confidentialité" },
      { href: "/cookies", label: "Cookies" },
      { href: "/accessibilite", label: "Accessibilité" },
      { href: "/estimations-et-visuels", label: "Estimations et visuels" },
      { href: "/credits", label: "Crédits" },
      { href: "/charte", label: "Charte graphique" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-ebene/10 bg-aubier px-6 py-14 text-ebene sm:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-2 font-display text-xl">
            <LogoMark />
            Ébène
          </Link>
          <p className="mt-4 max-w-xs text-sm text-beton">
            De la terre au toit. Un site de démonstration, données fictives, non indexé par les moteurs de recherche.
          </p>
          <p className="mt-6 font-mono-plan text-xs text-beton">
            contact@ebene.myoctogone.com · WhatsApp sur demande
          </p>
        </div>

        {COLONNES.map((col) => (
          <div key={col.titre}>
            <h3 className="font-mono-plan text-xs uppercase tracking-wider text-beton">{col.titre}</h3>
            <ul className="mt-4 space-y-2">
              {col.liens.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm hover:text-laterite">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-ebene/10 pt-6 font-mono-plan text-[11px] text-beton">
        © {new Date().getFullYear()} Ébène — Démonstration de site, aucune donnée réelle.
      </div>
    </footer>
  );
}
