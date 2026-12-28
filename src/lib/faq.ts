export const FAQ_THEMES: { theme: string; questions: { q: string; r: string }[] }[] = [
  {
    theme: "Construire à distance",
    questions: [
      { q: "Puis-je suivre mon chantier depuis la France ?", r: "Oui. L'espace client reçoit des photos et vidéos datées à chaque étape, sans vous déplacer." },
      { q: "Comment valider un choix si je ne suis pas sur place ?", r: "Chaque choix de matériaux ou devis se valide en ligne, avec une date limite claire." },
    ],
  },
  {
    theme: "Terrain",
    questions: [
      { q: "Quels documents vérifiez-vous ?", r: "Titre foncier ou attestation villageoise, bornage, et absence de litige en cours." },
      { q: "La position des terrains sur la carte est-elle exacte ?", r: "Non, elle reste volontairement approximative tant que l'achat n'est pas engagé." },
    ],
  },
  {
    theme: "Budget",
    questions: [
      { q: "Les estimations sont-elles contractuelles ?", r: "Non. Toute fourchette affichée porte la mention « estimation non contractuelle »." },
      { q: "Les montants sont-ils en FCFA ou en euros ?", r: "En FCFA, avec un équivalent en euros donné à titre indicatif." },
    ],
  },
  {
    theme: "Devis et consultation",
    questions: [
      { q: "Combien coûte la consultation ?", r: "200 000 FCFA sur rendez-vous, pour cadrer votre projet (détail en section 16, à confirmer avec Florent)." },
      { q: "Combien de temps pour recevoir un devis ?", r: "Un numéro de dossier est délivré immédiatement, le devis détaillé suit après étude." },
    ],
  },
  {
    theme: "Démonstration",
    questions: [
      { q: "Ce site est-il déjà en ligne pour le public ?", r: "Non, c'est une démonstration d'interface, sans backend, exclue des moteurs de recherche." },
      { q: "Les projets, clients et chantiers affichés sont-ils réels ?", r: "Non, toutes les données sont fictives et clairement signalées « Démonstration »." },
    ],
  },
];
