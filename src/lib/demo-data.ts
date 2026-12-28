// Jeu de données de démonstration — entièrement fictif, étiqueté « Démonstration ».
// Voir section 11.2 du cahier des charges pour les volumes prévus.
import type { Article, Demande, ModeleMaison, Projet, Realisation, Service, Terrain } from "./types";

export const SERVICES: Service[] = [
  {
    slug: "consultation",
    numero: 1,
    nom: "Consultation",
    accroche: "Cadrer le besoin, le budget et la marche à suivre avant tout engagement.",
    public: "Toute personne qui a un projet de construction mais ne sait pas par où commencer.",
    inclus: ["Entretien d'une heure", "Lecture de vos documents existants", "Feuille de route écrite"],
    exclus: ["Recherche de terrain", "Chiffrage détaillé poste par poste"],
    livrables: ["Compte-rendu de consultation (PDF)", "Liste des prochaines étapes"],
    etapes: ["Prise de rendez-vous", "Entretien", "Envoi du compte-rendu sous 72h"],
    faq: [
      { q: "La consultation est-elle déduite si je signe ensuite ?", r: "Le principe d'une déduction est à confirmer avec Florent — voir section 16 du cahier des charges." },
      { q: "Peut-on faire la consultation à distance ?", r: "Oui, en visioconférence, avec le même livrable qu'en présentiel." },
    ],
  },
  {
    slug: "recherche-achat-terrain",
    numero: 2,
    nom: "Recherche et achat de terrain",
    accroche: "Sélection, visite et vérification des documents avec les professionnels compétents.",
    public: "Celles et ceux qui n'ont pas encore de terrain ou craignent un litige foncier.",
    inclus: ["Présélection de terrains", "Visite accompagnée ou filmée", "Vérification documentaire"],
    exclus: ["Financement de l'achat", "Garantie sur un litige antérieur à la vérification"],
    livrables: ["Fiches terrain comparées", "Rapport de vérification par parcelle"],
    etapes: ["Cahier des besoins", "Présélection", "Visites", "Vérification", "Accompagnement à l'acte"],
    faq: [{ q: "Qui vérifie les documents ?", r: "Des professionnels du foncier partenaires d'Ébène, nommés au moment du mandat." }],
  },
  {
    slug: "conception",
    numero: 3,
    nom: "Conception",
    accroche: "Plans, maquette 3D et dossier de permis, avec un architecte.",
    public: "Clients ayant un terrain et souhaitant un projet sur mesure.",
    inclus: ["Esquisses", "Plans définitifs", "Maquette 3D", "Montage du dossier de permis"],
    exclus: ["Dépôt et suivi administratif du permis en mairie"],
    livrables: ["Plans signés", "Maquette 3D navigable", "Dossier de permis"],
    etapes: ["Programme", "Esquisse", "Avant-projet", "Projet définitif", "Dossier de permis"],
    faq: [{ q: "Puis-je partir d'un modèle existant ?", r: "Oui, tous les modèles du catalogue peuvent servir de base et être adaptés." }],
  },
  {
    slug: "construction",
    numero: 4,
    nom: "Construction",
    accroche: "Maison individuelle, du gros œuvre à la remise des clés.",
    public: "Clients avec un projet validé, prêts à lancer le chantier.",
    inclus: ["Coordination des corps de métier", "Comptes rendus réguliers", "Suivi budgétaire par poste"],
    exclus: ["Mobilier et décoration non prévus au devis"],
    livrables: ["Journal de chantier photo et vidéo", "Procès-verbal de réception"],
    etapes: ["Préparation", "Gros œuvre", "Toiture", "Menuiseries", "Réseaux", "Revêtements", "Équipements", "Réception"],
    faq: [{ q: "Comment suivre le chantier à distance ?", r: "Via l'espace client : photos datées, avancement et budget en temps réel." }],
  },
  {
    slug: "suivi-de-chantier",
    numero: 5,
    nom: "Suivi de chantier",
    accroche: "Contrôle et comptes rendus pour un chantier confié à d'autres entreprises.",
    public: "Clients qui ont déjà une entreprise mais veulent un regard indépendant.",
    inclus: ["Visites de contrôle régulières", "Comptes rendus écrits et photo", "Alerte en cas d'écart"],
    exclus: ["Exécution des travaux eux-mêmes"],
    livrables: ["Rapport de visite", "Tableau de bord d'avancement"],
    etapes: ["Diagnostic initial", "Fréquence des visites convenue", "Comptes rendus réguliers"],
    faq: [{ q: "Le suivi remplace-t-il le maître d'œuvre en place ?", r: "Non, il complète son travail par un regard indépendant pour le client." }],
  },
  {
    slug: "investissement-locatif",
    numero: 6,
    nom: "Investissement locatif",
    accroche: "Choix du modèle, budget et calendrier pour un bien destiné à la location.",
    public: "Investisseurs qui cherchent un rendement plutôt qu'une résidence principale.",
    inclus: ["Analyse de rendement par modèle", "Chiffrage global", "Calendrier de livraison"],
    exclus: ["Gestion locative une fois le bien livré"],
    livrables: ["Étude de rendement", "Devis détaillé"],
    etapes: ["Objectifs d'investissement", "Choix du modèle", "Chiffrage", "Construction", "Livraison"],
    faq: [{ q: "Quels modèles sont adaptés à la location ?", r: "Voir le filtre « usage : louer » sur la page Modèles." }],
  },
  {
    slug: "finitions-et-decoration",
    numero: 7,
    nom: "Finitions et décoration",
    accroche: "Carrelage, peinture, cuisine et aménagement extérieur.",
    public: "Clients en fin de chantier ou souhaitant rénover les finitions existantes.",
    inclus: ["Sélection des matériaux", "Pose", "Aménagement extérieur de base"],
    exclus: ["Mobilier meublant sur mesure"],
    livrables: ["Catalogue de choix validés", "Garanties et notices des équipements"],
    etapes: ["Choix des matériaux", "Commande", "Pose", "Réception des finitions"],
    faq: [{ q: "Peut-on changer un choix en cours de chantier ?", r: "Oui, avant la date limite indiquée pour chaque lot, via un avenant." }],
  },
];

export const MODELES: ModeleMaison[] = [
  { slug: "latanier", nom: "Latanier", pieces: 2, niveaux: 1, surfaceM2: 45, budgetMinFcfa: 4_500_000, budgetMaxFcfa: 7_000_000, usage: ["habiter", "louer"], description: "Un modèle compact inspiré de la maison de deux pièces d'Observateur Ébène, pensé pour un premier budget.", options: ["Véranda", "Extension une chambre"] },
  { slug: "acajou", nom: "Acajou", pieces: 3, niveaux: 1, surfaceM2: 72, budgetMinFcfa: 9_000_000, budgetMaxFcfa: 14_000_000, usage: ["habiter"], description: "Plain-pied familial avec séjour traversant et terrasse couverte.", options: ["Garage", "Buanderie"] },
  { slug: "iroko", nom: "Iroko", pieces: 4, niveaux: 1, surfaceM2: 95, budgetMinFcfa: 13_000_000, budgetMaxFcfa: 19_000_000, usage: ["habiter", "louer"], description: "Quatre pièces organisées autour d'une cour intérieure ventilée.", options: ["Suite parentale", "Panneaux solaires"] },
  { slug: "samba", nom: "Samba", pieces: 4, niveaux: 2, surfaceM2: 120, budgetMinFcfa: 18_000_000, budgetMaxFcfa: 27_000_000, usage: ["habiter"], description: "Maison à étage, chambres à l'étage et pièces de vie au rez-de-chaussée.", options: ["Bureau", "Rooftop"] },
  { slug: "fraké", nom: "Fraké", pieces: 5, niveaux: 2, surfaceM2: 150, budgetMinFcfa: 24_000_000, budgetMaxFcfa: 36_000_000, usage: ["habiter"], description: "Résidence familiale avec double séjour et suite parentale indépendante.", options: ["Piscine", "Dépendance"] },
  { slug: "tiama", nom: "Tiama", pieces: 2, niveaux: 1, surfaceM2: 55, budgetMinFcfa: 6_000_000, budgetMaxFcfa: 9_000_000, usage: ["louer"], description: "Modèle duplicable pensé pour la location, deux unités mitoyennes possibles.", options: ["Compteurs séparés", "Clôture renforcée"] },
  { slug: "doussié", nom: "Doussié", pieces: 6, niveaux: 2, surfaceM2: 190, budgetMinFcfa: 32_000_000, budgetMaxFcfa: 48_000_000, usage: ["habiter"], description: "Grande maison familiale, six pièces, garage double et jardin paysager.", options: ["Ascenseur", "Groupe électrogène"] },
  { slug: "bété", nom: "Bété", pieces: 3, niveaux: 1, surfaceM2: 68, budgetMinFcfa: 8_500_000, budgetMaxFcfa: 13_000_000, usage: ["habiter", "louer"], description: "Trois pièces modulables, cloisons déplaçables entre chambre et bureau.", options: ["Climatisation", "Portail motorisé"] },
];

export const TERRAINS: Terrain[] = [
  { slug: "bingerville-1", ville: "Bingerville", quartier: "Adjamé-Santé", surfaceM2: 400, prixFcfa: 12_000_000, acces: "Route bitumée", reseaux: ["Eau", "Électricité"], documents: [{ nom: "Titre foncier", statut: "fourni" }, { nom: "Certificat de propriété", statut: "en-verification" }] },
  { slug: "anyama-1", ville: "Anyama", quartier: "Akéikoi", surfaceM2: 300, prixFcfa: 7_500_000, acces: "Piste praticable", reseaux: ["Électricité"], documents: [{ nom: "Attestation villageoise", statut: "fourni" }, { nom: "Titre foncier", statut: "manquant" }] },
  { slug: "bouake-1", ville: "Bouaké", quartier: "Kennedy", surfaceM2: 500, prixFcfa: 9_000_000, acces: "Route bitumée", reseaux: ["Eau", "Électricité", "Assainissement"], documents: [{ nom: "Titre foncier", statut: "fourni" }] },
  { slug: "yamoussoukro-1", ville: "Yamoussoukro", quartier: "Habitat", surfaceM2: 600, prixFcfa: 15_000_000, acces: "Route bitumée", reseaux: ["Eau", "Électricité"], documents: [{ nom: "Titre foncier", statut: "fourni" }, { nom: "Plan de bornage", statut: "fourni" }] },
  { slug: "grand-bassam-1", ville: "Grand-Bassam", quartier: "Zone résidentielle", surfaceM2: 450, prixFcfa: 22_000_000, acces: "Route bitumée", reseaux: ["Eau", "Électricité"], documents: [{ nom: "Titre foncier", statut: "en-verification" }] },
  { slug: "dabou-1", ville: "Dabou", quartier: "Centre", surfaceM2: 350, prixFcfa: 6_500_000, acces: "Piste praticable", reseaux: ["Électricité"], documents: [{ nom: "Attestation villageoise", statut: "fourni" }] },
  { slug: "abidjan-songon-1", ville: "Abidjan", quartier: "Songon", surfaceM2: 500, prixFcfa: 18_000_000, acces: "Route bitumée", reseaux: ["Eau", "Électricité"], documents: [{ nom: "Titre foncier", statut: "fourni" }, { nom: "Certificat de propriété", statut: "fourni" }] },
  { slug: "bonoua-1", ville: "Bonoua", quartier: "Périphérie", surfaceM2: 400, prixFcfa: 8_000_000, acces: "Piste praticable", reseaux: ["Électricité"], documents: [{ nom: "Titre foncier", statut: "manquant" }] },
  { slug: "daoukro-1", ville: "Daoukro", quartier: "Centre-ville", surfaceM2: 550, prixFcfa: 5_500_000, acces: "Route bitumée", reseaux: ["Eau", "Électricité"], documents: [{ nom: "Titre foncier", statut: "fourni" }] },
  { slug: "assinie-1", ville: "Assinie", quartier: "Bord lagune", surfaceM2: 700, prixFcfa: 35_000_000, acces: "Route bitumée", reseaux: ["Eau", "Électricité"], documents: [{ nom: "Titre foncier", statut: "en-verification" }, { nom: "Étude de sol", statut: "fourni" }] },
];

export const REALISATIONS: Realisation[] = [
  { slug: "maison-florent-bouake", titre: "La maison à 5 000 € de Florent", ville: "Bouaké", statut: "livree", dureeMoisPrevue: 5, dureeMoisReelle: 6, resume: "La maison de deux pièces d'Observateur Ébène, budget publié en juillet 2024 : 3 273 950 FCFA." },
  { slug: "villa-adjame", titre: "Villa familiale à étage", ville: "Abidjan", statut: "livree", dureeMoisPrevue: 10, dureeMoisReelle: 11, resume: "Modèle Samba construit pour une famille installée en France." },
  { slug: "duplex-locatif-anyama", titre: "Duplex locatif", ville: "Anyama", statut: "livree", dureeMoisPrevue: 7, dureeMoisReelle: 7, resume: "Deux unités Tiama mitoyennes, livrées pour un investisseur locatif." },
  { slug: "residence-yamoussoukro", titre: "Résidence Doussié", ville: "Yamoussoukro", statut: "en-cours", dureeMoisPrevue: 14, resume: "Grande maison familiale actuellement au stade second œuvre." },
  { slug: "maison-bingerville", titre: "Maison Acajou", ville: "Bingerville", statut: "en-cours", dureeMoisPrevue: 8, resume: "Chantier en gros œuvre, suivi par un chef de chantier dédié." },
  { slug: "maison-grand-bassam", titre: "Maison de bord de mer", ville: "Grand-Bassam", statut: "livree", dureeMoisPrevue: 9, dureeMoisReelle: 9, resume: "Modèle Fraké avec piscine, livré pour un client de la diaspora." },
];

export const ARTICLES: Article[] = [
  { slug: "verifier-un-terrain-avant-dacheter", titre: "Vérifier un terrain avant d'acheter", categorie: "Terrain", resume: "Les documents et vérifications indispensables avant toute offre d'achat.", dateISO: "2026-11-03", contenu: ["Un terrain sans titre foncier vérifié est le premier risque d'un projet de construction.", "Avant toute offre, vérifiez l'attestation villageoise ou le titre foncier, la situation du bornage, et l'absence de litige en cours."] },
  { slug: "budget-dune-maison-poste-par-poste", titre: "Le budget d'une maison, poste par poste", categorie: "Budget", resume: "Comprendre où va l'argent, du terrain à la remise des clés.", dateISO: "2026-11-10", contenu: ["Un budget de construction se découpe en onze étapes, du terrain à la réception.", "Chaque poste a un montant prévu, engagé, payé et un reste à charge, visible dans l'espace client."] },
  { slug: "construire-depuis-letranger", titre: "Construire depuis l'étranger", categorie: "Diaspora", resume: "Comment suivre un chantier à distance, avec des preuves datées.", dateISO: "2026-11-17", contenu: ["La diaspora construit souvent sans pouvoir se déplacer régulièrement.", "Le journal de chantier photo et vidéo, daté à chaque étape, remplace la visite physique."] },
  { slug: "lire-un-devis", titre: "Lire un devis de construction", categorie: "Devis", resume: "Ce qu'un devis sérieux doit contenir, ligne par ligne.", dateISO: "2026-11-24", contenu: ["Un devis complet détaille chaque poste de coût, pas seulement un montant global.", "Méfiez-vous d'un devis sans détail par étape ni mention de l'estimation non contractuelle."] },
  { slug: "choisir-son-carrelage", titre: "Choisir son carrelage", categorie: "Finitions", resume: "Les critères pratiques avant les critères esthétiques.", dateISO: "2026-12-01", contenu: ["Le carrelage se choisit d'abord selon l'usage de la pièce : humidité, trafic, entretien.", "Les options proposées dans l'espace client indiquent toujours l'écart de prix par rapport au choix standard."] },
  { slug: "les-etapes-du-permis-de-construire", titre: "Les étapes du permis de construire", categorie: "Conception", resume: "Le parcours administratif, de la demande à l'autorisation.", dateISO: "2026-12-08", contenu: ["Le dossier de permis regroupe les plans signés par l'architecte et les pièces administratives requises.", "Les délais d'instruction varient selon la commune : prévoir une marge dans le calendrier."] },
  { slug: "pourquoi-un-architecte", titre: "Pourquoi passer par un architecte", categorie: "Conception", resume: "Ce qu'un architecte apporte au-delà du plan.", dateISO: "2026-12-15", contenu: ["Un architecte engage sa responsabilité sur la conformité technique et réglementaire du projet.", "Il arbitre aussi entre budget, surface et qualité de vie dès l'avant-projet."] },
  { slug: "investir-dans-le-locatif-en-cote-divoire", titre: "Investir dans le locatif en Côte d'Ivoire", categorie: "Investissement", resume: "Ce qui change un modèle de résidence en modèle de rendement.", dateISO: "2026-12-22", contenu: ["Un bien locatif se pense différemment d'une résidence principale : compteurs séparés, entretien réduit, délai de retour.", "Le choix du modèle et de la ville pèse autant que le prix de construction."] },
];

export const DEMANDES: Demande[] = [
  { dossier: "EB-2026-4821", dateISO: "2026-12-20", nom: "Aïcha Koné", pays: "Côte d'Ivoire", telephone: "+225 07 00 00 01", canal: "whatsapp", projet: "Construire", ville: "Abidjan", budgetFcfa: [15_000_000, 20_000_000], statut: "devis-envoye" },
  { dossier: "EB-2026-4822", dateISO: "2026-12-19", nom: "Marc Dubois", pays: "France", telephone: "+33 6 00 00 00 02", canal: "email", projet: "Construire", ville: "Bouaké", budgetFcfa: [8_000_000, 12_000_000], statut: "en-etude" },
  { dossier: "EB-2026-4823", dateISO: "2026-12-18", nom: "Fatou Diabaté", pays: "Côte d'Ivoire", telephone: "+225 07 00 00 03", canal: "telephone", projet: "Acheter un terrain", ville: "Grand-Bassam", budgetFcfa: [10_000_000, 25_000_000], statut: "recue" },
  { dossier: "EB-2026-4824", dateISO: "2026-12-17", nom: "Jean-Paul N'Guessan", pays: "Côte d'Ivoire", telephone: "+225 07 00 00 04", canal: "whatsapp", projet: "Investir", ville: "Anyama", budgetFcfa: [6_000_000, 9_000_000], statut: "acceptee" },
  { dossier: "EB-2026-4825", dateISO: "2026-12-16", nom: "Claire Martin", pays: "France", telephone: "+33 6 00 00 00 05", canal: "email", projet: "Construire", ville: "Yamoussoukro", budgetFcfa: [25_000_000, 35_000_000], statut: "a-completer" },
  { dossier: "EB-2026-4826", dateISO: "2026-12-15", nom: "Issa Traoré", pays: "Côte d'Ivoire", telephone: "+225 07 00 00 06", canal: "telephone", projet: "Terminer un chantier", ville: "Daloa", budgetFcfa: [4_000_000, 7_000_000], statut: "en-etude" },
  { dossier: "EB-2026-4827", dateISO: "2026-12-14", nom: "Sandrine Kouassi", pays: "Côte d'Ivoire", telephone: "+225 07 00 00 07", canal: "whatsapp", projet: "Construire", ville: "Dabou", budgetFcfa: [8_000_000, 13_000_000], statut: "refusee" },
  { dossier: "EB-2026-4828", dateISO: "2026-12-12", nom: "Thomas Leroy", pays: "France", telephone: "+33 6 00 00 00 08", canal: "email", projet: "Investir", ville: "Assinie", budgetFcfa: [30_000_000, 45_000_000], statut: "devis-envoye" },
  { dossier: "EB-2026-4829", dateISO: "2026-12-10", nom: "Ama Brou", pays: "Côte d'Ivoire", telephone: "+225 07 00 00 09", canal: "whatsapp", projet: "Construire", ville: "Bingerville", budgetFcfa: [9_000_000, 14_000_000], statut: "acceptee" },
  { dossier: "EB-2026-4830", dateISO: "2026-12-08", nom: "Paul Yao", pays: "Côte d'Ivoire", telephone: "+225 07 00 00 10", canal: "telephone", projet: "Acheter un terrain", ville: "Bonoua", budgetFcfa: [5_000_000, 9_000_000], statut: "expiree" },
  { dossier: "EB-2026-4831", dateISO: "2026-12-05", nom: "Elise Bernard", pays: "Belgique", telephone: "+32 4 00 00 00 11", canal: "email", projet: "Construire", ville: "Grand-Bassam", budgetFcfa: [20_000_000, 28_000_000], statut: "en-etude" },
  { dossier: "EB-2026-4832", dateISO: "2026-12-02", nom: "Kader Ouattara", pays: "Côte d'Ivoire", telephone: "+225 07 00 00 12", canal: "whatsapp", projet: "Construire", ville: "Daoukro", budgetFcfa: [5_500_000, 8_000_000], statut: "recue" },
];

function postesVides(prevuTotal: number): Projet["postes"] {
  const répartition: Record<string, number> = {
    terrain: 0.1, etudes: 0.08, preparation: 0.05, "gros-oeuvre": 0.25, toiture: 0.12,
    menuiseries: 0.08, reseaux: 0.1, revetements: 0.1, equipements: 0.06, exterieurs: 0.04, reception: 0.02,
  };
  const out = {} as Projet["postes"];
  for (const [stage, part] of Object.entries(répartition)) {
    const prevu = Math.round((prevuTotal * part) / 3);
    out[stage as keyof Projet["postes"]] = [1, 2, 3].map((n) => ({ nom: `Lot ${n}`, prevu, engage: 0, paye: 0 }));
  }
  return out;
}

export const PROJETS: Projet[] = [
  { id: "p1", nom: "Villa Acajou — Bingerville", client: "Ama Brou", ville: "Bingerville", adresse: "Lot 214, Adjamé-Santé", dateDebutISO: "2026-06-01", dateLivraisonPrevueISO: "2027-04-01", etapeActuelle: "gros-oeuvre", avancementPct: 38, budgetTotalFcfa: 12_500_000, postes: postesVides(12_500_000) },
  { id: "p2", nom: "Résidence Doussié — Yamoussoukro", client: "Claire Martin", ville: "Yamoussoukro", adresse: "Quartier Habitat, lot 9", dateDebutISO: "2026-02-15", dateLivraisonPrevueISO: "2027-06-15", etapeActuelle: "reseaux", avancementPct: 61, budgetTotalFcfa: 41_000_000, postes: postesVides(41_000_000) },
  { id: "p3", nom: "Duplex locatif — Anyama", client: "Jean-Paul N'Guessan", ville: "Anyama", adresse: "Akéikoi, lot 3", dateDebutISO: "2026-09-01", dateLivraisonPrevueISO: "2027-03-01", etapeActuelle: "toiture", avancementPct: 47, budgetTotalFcfa: 15_000_000, postes: postesVides(15_000_000) },
  { id: "p4", nom: "Maison Latanier — Bouaké", client: "Marc Dubois", ville: "Bouaké", adresse: "Kennedy, lot 12", dateDebutISO: "2026-10-01", dateLivraisonPrevueISO: "2027-02-01", etapeActuelle: "preparation", avancementPct: 14, budgetTotalFcfa: 6_200_000, postes: postesVides(6_200_000) },
  { id: "p5", nom: "Villa Fraké — Grand-Bassam", client: "Thomas Leroy", ville: "Grand-Bassam", adresse: "Zone résidentielle, lot 5", dateDebutISO: "2025-11-01", dateLivraisonPrevueISO: "2026-12-15", etapeActuelle: "revetements", avancementPct: 82, budgetTotalFcfa: 32_000_000, postes: postesVides(32_000_000) },
  { id: "p6", nom: "Maison Iroko — Dabou", client: "Sandrine Kouassi", ville: "Dabou", adresse: "Centre, lot 7", dateDebutISO: "2026-05-01", dateLivraisonPrevueISO: "2027-01-01", etapeActuelle: "equipements", avancementPct: 91, budgetTotalFcfa: 17_500_000, postes: postesVides(17_500_000) },
];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
export function getModeleBySlug(slug: string) {
  return MODELES.find((m) => m.slug === slug);
}
export function getTerrainBySlug(slug: string) {
  return TERRAINS.find((t) => t.slug === slug);
}
export function getRealisationBySlug(slug: string) {
  return REALISATIONS.find((r) => r.slug === slug);
}
export function getArticleBySlug(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}
