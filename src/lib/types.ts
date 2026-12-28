// Entités de données — voir section 11 du cahier des charges.
// Tout est fictif dans la démo et étiqueté comme tel.

export type ConstructionStage =
  | "terrain"
  | "etudes"
  | "preparation"
  | "gros-oeuvre"
  | "toiture"
  | "menuiseries"
  | "reseaux"
  | "revetements"
  | "equipements"
  | "exterieurs"
  | "reception";

export const CONSTRUCTION_STAGES: { id: ConstructionStage; label: string; postes: string[] }[] = [
  { id: "terrain", label: "Terrain", postes: ["Achat", "Frais de notaire", "Bornage", "Étude de sol"] },
  { id: "etudes", label: "Études", postes: ["Architecte", "Plans", "Études techniques", "Permis"] },
  { id: "preparation", label: "Préparation", postes: ["Nettoyage", "Terrassement", "Clôture", "Eau et électricité de chantier"] },
  { id: "gros-oeuvre", label: "Gros œuvre", postes: ["Fondations", "Dallage", "Murs", "Poteaux", "Dalle"] },
  { id: "toiture", label: "Toiture", postes: ["Charpente", "Couverture", "Étanchéité", "Évacuation des eaux"] },
  { id: "menuiseries", label: "Menuiseries", postes: ["Portes", "Fenêtres", "Grilles", "Garde-corps"] },
  { id: "reseaux", label: "Réseaux", postes: ["Électricité", "Plomberie", "Climatisation", "Assainissement"] },
  { id: "revetements", label: "Revêtements", postes: ["Enduits", "Faux plafond", "Carrelage", "Peinture"] },
  { id: "equipements", label: "Équipements", postes: ["Cuisine", "Sanitaires", "Luminaires", "Placards"] },
  { id: "exterieurs", label: "Extérieurs et décoration", postes: ["Terrasse", "Portail", "Jardin", "Mobilier"] },
  { id: "reception", label: "Réception", postes: ["Contrôles", "Levée des réserves", "Remise des clés"] },
];

export type Service = {
  slug: string;
  numero: number;
  nom: string;
  accroche: string;
  public: string;
  inclus: string[];
  exclus: string[];
  livrables: string[];
  etapes: string[];
  faq: { q: string; r: string }[];
};

export type ModeleMaison = {
  slug: string;
  nom: string;
  pieces: number;
  niveaux: number;
  surfaceM2: number;
  budgetMinFcfa: number;
  budgetMaxFcfa: number;
  usage: ("habiter" | "louer")[];
  description: string;
  options: string[];
};

export type Terrain = {
  slug: string;
  ville: string;
  quartier: string;
  surfaceM2: number;
  prixFcfa: number;
  acces: string;
  reseaux: string[];
  documents: { nom: string; statut: "fourni" | "en-verification" | "manquant" }[];
};

export type Realisation = {
  slug: string;
  titre: string;
  ville: string;
  statut: "livree" | "en-cours";
  dureeMoisPrevue: number;
  dureeMoisReelle?: number;
  resume: string;
};

export type Article = {
  slug: string;
  titre: string;
  categorie: string;
  resume: string;
  dateISO: string;
  contenu: string[];
};

export type DemandeStatut =
  | "recue"
  | "en-etude"
  | "a-completer"
  | "devis-envoye"
  | "acceptee"
  | "refusee"
  | "expiree";

export type Demande = {
  dossier: string;
  dateISO: string;
  nom: string;
  pays: string;
  telephone: string;
  canal: "whatsapp" | "email" | "telephone";
  projet: string;
  ville: string;
  budgetFcfa: [number, number];
  statut: DemandeStatut;
};

export type PosteCout = {
  nom: string;
  prevu: number;
  engage: number;
  paye: number;
};

export type Projet = {
  id: string;
  nom: string;
  client: string;
  ville: string;
  adresse: string;
  dateDebutISO: string;
  dateLivraisonPrevueISO: string;
  etapeActuelle: ConstructionStage;
  avancementPct: number;
  budgetTotalFcfa: number;
  postes: Record<ConstructionStage, PosteCout[]>;
};

export type Profil = "visiteur" | "client" | "chef-de-chantier" | "admin";
