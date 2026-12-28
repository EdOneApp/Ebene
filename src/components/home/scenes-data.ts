import { IMAGES } from "@/lib/images";

export type Scene = {
  id: string;
  numero: number;
  titre: string;
  comprendre: string;
  texte: string;
  action?: { href: string; label: string };
  houseProgress: number;
  /** Clé de `@/lib/images` — ambiance photographique en arrière-plan, derrière la maquette 3D. */
  image?: string;
};

export const SCENES: Scene[] = [
  {
    id: "le-trait",
    numero: 1,
    titre: "Le trait",
    comprendre: "Qui est Ébène, ce qu'il propose",
    texte: "Une ligne dorée trace la maison en plan. Tout commence par un dessin, avant la première pierre.",
    houseProgress: 0.02,
  },
  {
    id: "le-terrain",
    numero: 2,
    titre: "Le terrain",
    comprendre: "Recherche et vérification du terrain",
    texte: "Survol d'une parcelle : bornes et cotes apparaissent. Un terrain vérifié est le premier rempart contre le litige.",
    houseProgress: 0.06,
    action: { href: "/terrains", label: "Voir les terrains" },
    image: IMAGES.terrain3,
  },
  {
    id: "le-plan",
    numero: 3,
    titre: "Le plan",
    comprendre: "Conception et budget",
    texte: "Le plan 2D se redresse et devient une maquette. Chaque mètre carré porte un montant.",
    houseProgress: 0.24,
    action: { href: "/modeles", label: "Voir les modèles" },
    image: IMAGES.planEtale,
  },
  {
    id: "le-gros-oeuvre",
    numero: 4,
    titre: "Le gros œuvre",
    comprendre: "Suivi du chantier",
    texte: "Fondations, poteaux, murs et toiture s'assemblent. La maison tient debout.",
    houseProgress: 0.5,
    image: IMAGES.chantier2,
  },
  {
    id: "le-second-oeuvre",
    numero: 5,
    titre: "Le second œuvre",
    comprendre: "Coordination des corps de métier",
    texte: "Électricité, plomberie, menuiseries : chaque corps de métier trouve sa place.",
    houseProgress: 0.68,
    image: IMAGES.chantier7,
  },
  {
    id: "les-finitions",
    numero: 6,
    titre: "Les finitions",
    comprendre: "Choix des matériaux",
    texte: "Carrelage, peinture et déco changent au toucher. La maison prend son caractère.",
    houseProgress: 0.88,
    action: { href: "/configurateur", label: "Essayer le configurateur" },
    image: IMAGES.interieur1,
  },
  {
    id: "la-livraison",
    numero: 7,
    titre: "La livraison",
    comprendre: "Réalisations",
    texte: "La maison s'éclaire à la tombée du jour. La caméra entre : c'est fini, et c'est chez vous.",
    houseProgress: 1,
    action: { href: "/realisations", label: "Voir les réalisations" },
    image: IMAGES.maisonDusk,
  },
  {
    id: "florent",
    numero: 8,
    titre: "Florent",
    comprendre: "Pourquoi lui faire confiance",
    texte: "De Bouaké aux plateaux télé, puis à la construction. Sa propre maison a coûté 3 273 950 FCFA.",
    houseProgress: 1,
    action: { href: "/florent", label: "Découvrir Florent" },
  },
  {
    id: "votre-tour",
    numero: 9,
    titre: "Votre tour",
    comprendre: "Demande de devis ou consultation",
    texte: "La maison redevient une ligne, prête à être redessinée. Par vous, cette fois.",
    houseProgress: 0,
    action: { href: "/devis", label: "Démarrer ma demande de devis" },
  },
];
