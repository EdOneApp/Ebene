import type { Metadata } from "next";
import { Martian_Mono } from "next/font/google";
import "./globals.css";
import { DemoProvider } from "@/components/providers/demo-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { AppChrome } from "@/components/layout/app-chrome";

const martianMono = Martian_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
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
    <html lang="fr" className={`${martianMono.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=general-sans@400,500,600,700&display=swap"
        />
      </head>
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
