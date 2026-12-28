import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJETS } from "@/lib/demo-data";
import { FicheProjetClient } from "@/components/espace/fiche-projet-client";

export function generateStaticParams() {
  return PROJETS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const projet = PROJETS.find((p) => p.id === id);
  return { title: projet ? projet.nom : "Projet" };
}

export default async function FicheProjetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const projet = PROJETS.find((p) => p.id === id);
  if (!projet) notFound();
  return <FicheProjetClient projet={projet} />;
}
