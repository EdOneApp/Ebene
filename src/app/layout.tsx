import type { Metadata } from "next";
import { Martian_Mono, Montserrat, Oswald } from "next/font/google";
import "./globals.css";
import { DemoProvider } from "@/components/providers/demo-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { AppChrome } from "@/components/layout/app-chrome";

const martianMono = Martian_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const SITE_URL = "https://ebene.myoctogone.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ébène — De la terre au toit",
    template: "%s · Ébène",
  },
  description:
    "Ébène construit votre maison en Côte d'Ivoire, de la recherche du terrain à la remise des clés. Devis, suivi de chantier et consultation avec Observateur Ébène.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Ébène — De la terre au toit",
    description:
      "Site de démonstration : construction sur mesure, suivi de chantier et consultation avec Observateur Ébène.",
    url: SITE_URL,
    siteName: "Ébène",
    locale: "fr_FR",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${martianMono.variable} ${oswald.variable} ${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-aubier text-ebene">
        <a
          href="#contenu-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-laterite focus:px-4 focus:py-2 focus:text-aubier"
        >
          Aller au contenu principal
        </a>
        <DemoProvider>
          <SmoothScrollProvider>
            <AppChrome>{children}</AppChrome>
          </SmoothScrollProvider>
        </DemoProvider>
      </body>
    </html>
  );
}
