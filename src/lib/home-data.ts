// Données spécifiques à la page d'accueil (pôles, étapes, zones, rénovations),
// construites à partir des mêmes entités que le reste du site (SERVICES, TERRAINS,
// CONSTRUCTION_STAGES) pour que rien ne manque et rien ne se contredise.
import { SERVICES, TERRAINS } from "./demo-data";
import { CONSTRUCTION_STAGES } from "./types";
import { getServiceBySlug } from "./demo-data";

export type Pole = {
  id: string;
  index: string;
  title: string;
  line: string;
  pitch: string;
  items: string[];
  image: string;
  href: string;
};

export const POLES: Pole[] = [
  {
    id: "foncier",
    index: "01",
    title: "Terrain",
    line: "Le bon terrain, les bons papiers.",
    pitch: "Recherche, visite et vérification des documents avant tout engagement — avec les professionnels du foncier.",
    items: [getServiceBySlug("recherche-achat-terrain")!.nom, "Documents vérifiés", "Terrains dans 10 villes", "Visite sur place ou en vidéo"],
    image: "/media/photos/lot-roads.jpg",
    href: "/terrains",
  },
  {
    id: "construction",
    index: "02",
    title: "Construction",
    line: "Des fondations jusqu'aux finitions.",
    pitch: "Conception, construction clé en main et suivi de chantier : une seule équipe du premier coup de pelle à la remise des clés.",
    items: [getServiceBySlug("conception")!.nom, getServiceBySlug("construction")!.nom, getServiceBySlug("suivi-de-chantier")!.nom],
    image: "/media/photos/villa-dusk.jpg",
    href: "/services",
  },
  {
    id: "finitions",
    index: "03",
    title: "Finitions",
    line: "Votre maison, votre caractère.",
    pitch: "Finitions, décoration et investissement locatif : on redonne de la valeur à ce que vous construisez ou possédez déjà.",
    items: [getServiceBySlug("finitions-et-decoration")!.nom, getServiceBySlug("investissement-locatif")!.nom, getServiceBySlug("consultation")!.nom],
    image: "/media/photos/reno-after-1.jpg",
    href: "/services/finitions-et-decoration",
  },
];

export const STEPS = [
  { n: "01", title: "Choisir le terrain", text: "On écoute votre projet et votre budget, puis on vous présente les parcelles qui y répondent.", image: "/media/photos/lot-plots.jpg" },
  { n: "02", title: "Sécuriser les papiers", text: "Vérification du foncier, bornage : vous savez ce que vous achetez.", image: "/media/photos/surveyor.jpg" },
  { n: "03", title: "Plans et devis", text: "Plans adaptés à votre terrain et à votre famille, devis détaillé poste par poste.", image: "/media/photos/plans.jpg" },
  { n: "04", title: "Construire", text: "Fondations, élévation, toiture, réseaux : notre équipe suit et contrôle chaque étape.", image: "/media/photos/roof-workers.jpg" },
  { n: "05", title: "Remise des clés", text: "Réception des travaux avec vous, levée des réserves, et les clés dans votre main.", image: "/media/photos/keys.jpg" },
];

export type Zone = {
  slug: string;
  city: string;
  region: string;
  hook: string;
  pitch: string;
  highlights: string[];
  cover: string;
};

export const ZONES: Zone[] = [
  {
    slug: "yamoussoukro-1",
    city: "Yamoussoukro",
    region: "Capitale politique",
    hook: "Investir au cœur du pays.",
    pitch: "La capitale politique de la Côte d'Ivoire, ses larges avenues. Un terrain pour bâtir sa résidence principale ou préparer un investissement de long terme.",
    highlights: ["Ville en expansion", "Idéal résidence ou investissement", "Visite sur place ou en vidéo"],
    cover: "/media/photos/yamoussoukro.jpg",
  },
  {
    slug: "bouake-1",
    city: "Bouaké",
    region: "Ville de Florent",
    hook: "Là où tout a commencé.",
    pitch: "La ville natale d'Observateur Ébène. Des parcelles accessibles, au cœur du pays, pour une première maison.",
    highlights: ["Ville de Florent", "Parcelles accessibles", "Réseaux disponibles"],
    cover: "/media/photos/hill-aerial.jpg",
  },
  {
    slug: "anyama-1",
    city: "Anyama",
    region: "Aux portes d'Abidjan",
    hook: "Le Grand Abidjan, sans le prix d'Abidjan.",
    pitch: "Au nord d'Abidjan, de quoi bâtir à proximité de la capitale économique, sur des parcelles plus accessibles.",
    highlights: ["Proche d'Abidjan", "Parcelles accessibles", "Idéal première maison"],
    cover: "/media/photos/green-plot.jpg",
  },
];

export const RENOVATIONS = [
  { title: "Séjour réhabilité", place: "Maison familiale", before: "/media/photos/reno-before-1.jpg", after: "/media/photos/reno-after-1.jpg" },
  { title: "Façade modernisée", place: "Villa", before: "/media/photos/reno-before-2.jpg", after: "/media/photos/reno-after-2.jpg" },
  { title: "Cuisine refaite", place: "Appartement", before: "/media/photos/reno-before-3.jpg", after: "/media/photos/reno-after-3.jpg" },
];

export const ETAPES_CLES = [
  CONSTRUCTION_STAGES[0],
  CONSTRUCTION_STAGES[3],
  CONSTRUCTION_STAGES[6],
  CONSTRUCTION_STAGES[7],
  CONSTRUCTION_STAGES[10],
];

export const SERVICES_MARQUEE_ITEMS = SERVICES.map((s) => s.nom);

export const TERRAINS_COUNT = TERRAINS.length;
