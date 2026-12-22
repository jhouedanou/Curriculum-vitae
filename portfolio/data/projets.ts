// Source unique : projects-data.js, à la racine du dépôt. Ce fichier ne recopie aucun projet.
import brut from '../../projects-data.js?raw'

export interface Projet {
  id: number; title: string; role: string; roleEn: string
  description: string; descriptionEn: string; fullDescription: string; fullDescriptionEn: string
  technologies: string[]; url: string; horsLigne?: boolean; category: string; thumb?: string
  challenges?: string; challengesEn?: string; results?: string; resultsEn?: string
  slug: string; image: string | null
}

const fenetre: { PORTFOLIO_PROJECTS?: Omit<Projet, 'slug' | 'image'>[] } = {}
new Function('window', brut)(fenetre)

const enSlug = (titre: string) => titre.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const projets: Projet[] = (fenetre.PORTFOLIO_PROJECTS || []).map(p => ({
  ...p,
  title: p.title.replace(' — ', ' : '),
  slug: enSlug(p.title),
  // assets/projets/x.jpg (dépôt) est servi sous /projets/x.jpg
  image: p.thumb ? p.thumb.replace('assets/projets/', 'projets/') : null,
}))
