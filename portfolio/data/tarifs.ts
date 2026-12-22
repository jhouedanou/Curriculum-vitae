// Tarifs validés par le propriétaire le 19 déc. 2026, en FCFA. Source unique : page tarifs et page de service.
export const TARIFS = {
  site: 150000,        // site web ou refonte, 5 pages comprises
  surMesure: 260000,   // développement sur mesure avec maquette, 5 pages comprises
  maintenance: 75000,  // par mois
  page: 15000,         // par page en plus
  maquette: 60000,     // maquette Figma pour un site simple (comprise dans le sur mesure)
  blog: 40000,
  langue: 50000,       // par langue en plus
  boutique: 150000,
  mobileMoney: 60000,
  referencement: 50000, // référencement avancé : les bases sont comprises dans chaque site
  redaction: 10000,    // par page rédigée
}

// 150000 → « 150 000 » (espace insécable, lisible dans les deux langues).
const prix = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
export const fcfa = (n: number) => prix(n) + '\u00a0FCFA'
