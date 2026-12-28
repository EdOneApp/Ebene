// Barème indicatif, modifiable par l'administrateur en production (section 7 et 9).
// Toute estimation porte la mention « estimation non contractuelle ».

export const BAREME = {
  prixM2ParFinition: {
    essentiel: 140_000,
    confort: 190_000,
    prestige: 260_000,
  },
  fraisTerrainNonAcquisPct: 0.12,
  margeImprevusPct: 0.08,
};

export type NiveauFinition = keyof typeof BAREME.prixM2ParFinition;

export function estimerBudget(input: {
  surfaceM2: number;
  finition: NiveauFinition;
  terrainDejaAcquis: boolean;
}) {
  const base = input.surfaceM2 * BAREME.prixM2ParFinition[input.finition];
  const fraisTerrain = input.terrainDejaAcquis ? 0 : base * BAREME.fraisTerrainNonAcquisPct;
  const sousTotal = base + fraisTerrain;
  const imprevus = sousTotal * BAREME.margeImprevusPct;
  const total = sousTotal + imprevus;
  return {
    min: Math.round(total * 0.9),
    max: Math.round(total * 1.15),
  };
}
