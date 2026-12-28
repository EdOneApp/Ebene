// Registre d'images libres de droit (licence Unsplash — usage commercial autorisé,
// aucune attribution requise). Aucune de ces photos ne représente Florent, un chantier
// ou un client réel d'Ébène : ce sont des images d'ambiance, jamais présentées comme
// un chantier réalisé par Ébène (cf. cahier des charges, section 14).
//
// `img(key, w, q)` ajoute les paramètres de taille à la volée (imgix) : passez la
// largeur réellement affichée pour éviter de télécharger une image plus lourde que
// nécessaire.

const U = (id: string) =>
  `https://images.unsplash.com/photo-${id}?ixlib=rb-4.1.0&fm=jpg&crop=entropy&cs=srgb`;

export function img(url: string, w: number, q = 72) {
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}w=${w}&q=${q}&auto=format`;
}

export const IMAGES = {
  // Chantiers en construction (gros œuvre), Zimbabwe — Divaris Shirichena.
  chantier1: U("1787672357923-ab85681ab58c"), // maison en béton, structure
  chantier2: U("1787672357743-41e09c68b69b"), // maison moderne en construction
  chantier3: U("1787672357478-3108ef31a13e"), // pose de briques
  chantier4: U("1787672357559-50828e2322f9"), // maison grise en construction
  chantier5: U("1787672357652-b1c8c1d17dc8"), // structure béton inachevée
  chantier6: U("1773427457869-6fbded8b89b9"), // maison pierre et noir en construction
  chantier7: U("1769780265587-037ee842c0b0"), // villa contemporaine, finitions pierre
  chantier8: U("1787672358592-774a573fb251"), // toiture en tuiles, construction
  chantier9: U("1787672358547-329e925361af"), // briques apparentes, construction

  // Maisons terminées, extérieurs.
  maisonDusk: U("1776222075410-5acc108845c8"), // maison éclairée à la tombée du jour
  maisonDeuxEtages: U("1721815693498-cc28507c0ba2"),
  maisonBlancheModerne: U("1771366260867-7e07094579d7"),
  maisonBlancBrun: U("1580587771525-78b9dba3b914"),
  maisonPatio: U("1776186243408-3c0489503faa"),
  maisonLumiere: U("1748063578185-3d68121b11ff"),
  maisonPiscineJardin: U("1783125127199-860da9744dcc"),
  maisonBlancheCiel: U("1600596542815-ffad4c1539a9"),
  maisonPiscineTransats: U("1706808849780-7a04fbac83ef"),
  maisonBlancheCiel2: U("1628012209120-d9db7abf7eab"),
  maisonDusk2: U("1757524492552-d47a66a2b63e"),

  // Plans, dessin technique, bureau d'architecte.
  planMains: U("1503387762-592deb58ef4e"),
  planFenetres: U("1721244654392-9c912a6eb236"),
  planImmeuble: U("1721244654394-36a7bc2da288"),
  planOutils: U("1603901622056-0a5bee231395"),
  planEtale: U("1762146828422-50a8bd416d3c"),

  // Intérieurs chaleureux.
  interieur1: U("1631679706909-1844bbd07221"),
  interieur2: U("1724582586529-62622e50c0b3"),
  interieur3: U("1554995207-c18c203602cb"),
  interieur4: U("1632119580908-ae947d4c7691"),

  // Matières et finitions (carrelage, revêtements).
  carrelage1: U("1678742755904-6c3fc8ba6602"),
  carrelage2: U("1548967199-79324abbe7dc"),
  carrelage3: U("1599209250635-26c180f28419"),
  carrelage4: U("1614598632980-35ee54daa5b9"),

  // Terrains, parcelles, paysages.
  terrain1: U("1715345312087-9460c9f5ea0d"),
  terrain2: U("1651769005074-2ef5c6f74276"),
  terrain3: U("1791632299932-677991b057a1"),
  terrain4: U("1591274584606-e1f7fd5b1830"),
  terrain5: U("1752244900237-8eb6c37ff642"),
  terrain6: U("1559755972-7f97db3d975e"),
  terrain7: U("1751999515510-f253ec8c514c"),
  terrain8: U("1717028395519-6db1299f4440"),
  pisteLateritique1: U("1763241841248-012e2c943f19"),
  pisteLateritique2: U("1781728924553-58a158a07b87"),

  // Vues aériennes, quartiers.
  aerien1: U("1746170999518-37d7a60e4561"),
  aerien2: U("1746171002636-c4e3f621acb4"),
  aerien3: U("1746170994065-93bda39a474f"),
  aerienQuartier: U("1582742850838-24590fb39fdc"),

  // Équipe (illustration — pas l'équipe réelle d'Ébène).
  equipe1: U("1541888946425-d81bb19240f5"),
  equipe2: U("1558227691-41ea78d1f631"),
  equipe3: U("1724582586458-a51791349977"),
} as const;

export type ImageKey = keyof typeof IMAGES;
