// Grandes captures des projets (dossier public/cas) et ordre d'affichage.
// La liste des fichiers est lue au build : ajouter « <nom-du-projet>-1.jpg » dans public/cas suffit.
const fichiers = Object.keys(import.meta.glob('../public/cas/*.jpg')).map(f => f.split('/').pop()!)

export const captures = (slug: string): string[] =>
  fichiers.filter(f => f.startsWith(slug + '-') && /^\d+\.jpg$/.test(f.slice(slug.length + 1))).sort().map(f => 'cas/' + f)

// Projets mis en avant : ils passent en premier dans la liste.
export const enAvant = ['eat-is-family', 'txtengage-landing-page-vodacom', 'friesland-bonnet-rouge-crm-terrain', 'dashboard-timeo-rh', 'parc-des-expositions-d-abidjan', 'brikelec-la-centrale-du-futur-ciprel', 'bracongo-stages', 'les-defis-du-stand-azito-energie-sirexe']

export const ordonner = <T extends { slug: string }>(projets: T[]): T[] =>
  [...enAvant.map(s => projets.find(p => p.slug === s)).filter((p): p is T => !!p), ...projets.filter(p => !enAvant.includes(p.slug))]
