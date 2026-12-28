import type { NiveauFinition } from "./estimation";

export type DevisState = {
  // 1. Projet
  projet: "construire" | "acheter-terrain" | "terminer-chantier" | "investir" | "";
  // 2. Terrain
  terrainAcquis: boolean | null;
  ville: string;
  surfaceTerrainM2: string;
  documentsDisponibles: string[];
  // 3. Maison
  modele: string;
  pieces: number;
  niveaux: 1 | 2;
  surfaceM2: string;
  // 4. Finition
  finition: NiveauFinition | "";
  // 5. Budget et calendrier
  budgetFourchette: [number, number];
  dateSouhaitee: string;
  financement: "comptant" | "pret" | "mixte" | "";
  // 6. Fichiers
  fichiers: string[];
  // 7. Coordonnées
  nom: string;
  paysResidence: string;
  telephone: string;
  whatsapp: string;
  canalPrefere: "whatsapp" | "email" | "telephone" | "";
  email: string;
  consentement: boolean;
};

export const DEVIS_VIDE: DevisState = {
  projet: "",
  terrainAcquis: null,
  ville: "",
  surfaceTerrainM2: "",
  documentsDisponibles: [],
  modele: "",
  pieces: 3,
  niveaux: 1,
  surfaceM2: "",
  finition: "",
  budgetFourchette: [8_000_000, 15_000_000],
  dateSouhaitee: "",
  financement: "",
  fichiers: [],
  nom: "",
  paysResidence: "",
  telephone: "",
  whatsapp: "",
  canalPrefere: "",
  email: "",
  consentement: false,
};

export const BROUILLON_KEY = "ebene:devis-brouillon";

export const ETAPES = [
  "Projet",
  "Terrain",
  "Maison",
  "Finition",
  "Budget",
  "Fichiers",
  "Coordonnées",
  "Récapitulatif",
] as const;
