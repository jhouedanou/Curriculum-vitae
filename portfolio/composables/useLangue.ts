// Langues du site : français (écrit dans les pages), anglais (second argument de t), et deux langues chinoises
// (data/langues/zh.ts et yue.ts), chargées seulement quand le visiteur les choisit.
import type { Projet } from '~/data/projets'
import type { Traduction } from '~/data/langues/types'

export type Langue = 'fr' | 'en' | 'zh' | 'yue'
type Chinoise = 'zh' | 'yue'

// `html` : code écrit dans <html lang>, lu par les moteurs, les lecteurs d'écran et le choix des polices.
export const LANGUES: { code: Langue; nom: string; html: string; accueil: string }[] = [
  { code: 'fr', nom: 'Français', html: 'fr', accueil: '/' },
  { code: 'en', nom: 'English', html: 'en', accueil: '/' },
  { code: 'zh', nom: '普通话', html: 'zh-Hans', accueil: '/zh/' },
  { code: 'yue', nom: '粵語', html: 'yue-Hant', accueil: '/yue/' },
]

const fichiers: Record<Chinoise, () => Promise<{ default: Traduction }>> = {
  zh: () => import('~/data/langues/zh'),
  yue: () => import('~/data/langues/yue'),
}
const chargees: Partial<Record<Langue, Traduction>> = {}

// `traduite: false` : page sans version chinoise, tout son texte reste en anglais (page d'essai).
export const useLangue = ({ traduite = true } = {}) => {
  const langue = useState<Langue>('langue', () => 'fr')
  const infos = computed(() => LANGUES.find(l => l.code === langue.value)!)
  const accueil = computed(() => infos.value.accueil)
  const chinois = computed(() => langue.value === 'zh' || langue.value === 'yue')

  // t(français, anglais). Pour une phrase calculée, donner aussi le mandarin et le cantonais.
  // Sans traduction chinoise, on affiche l'anglais.
  const t = (fr: string, en: string, zh?: string, yue?: string) => {
    if (langue.value === 'fr') return fr
    if (langue.value === 'en' || !traduite) return en
    return (langue.value === 'zh' ? zh : yue) ?? chargees[langue.value]?.textes[fr] ?? en
  }

  // Texte d'un projet dans la langue du visiteur.
  const champs = { role: 0, description: 1, fullDescription: 2, challenges: 3, results: 4 } as const
  const tp = (p: Projet, champ: keyof typeof champs): string => {
    if (langue.value === 'fr') return p[champ] || ''
    return (traduite && chargees[langue.value]?.projets[p.id]?.[champs[champ]]) || p[`${champ}En`] || p[champ] || ''
  }

  // Change la langue : le fichier de traduction est chargé avant l'affichage.
  const regler = async (l: Langue) => {
    if ((l === 'zh' || l === 'yue') && !chargees[l]) chargees[l] = (await fichiers[l]()).default
    langue.value = l
  }
  return { langue, infos, accueil, chinois, t, tp, regler }
}

// Choix fait par le visiteur dans la liste des langues. Français et anglais : gardés pour ses prochaines visites.
// Chinois : gardé pour cette visite seulement, pour que le site ne reste pas en chinois après un simple essai
// (un navigateur en chinois l'ouvre de toute façon en chinois). Sur l'accueil, l'adresse suit la langue.
// La clé « langue », utilisée avant, gardait aussi le chinois : elle n'est plus lue.
const CLE_LANGUE = 'langue-choisie'
export const useChoixLangue = () => {
  const { regler } = useLangue()
  const route = useRoute()
  return async (l: Langue) => {
    const accueils = LANGUES.map(x => x.accueil)
    const ici = route.path.replace(/\/?$/, '/')
    await regler(l)
    try {
      const chinoise = l === 'zh' || l === 'yue'
      ;(chinoise ? localStorage : sessionStorage).removeItem(CLE_LANGUE)
      ;(chinoise ? sessionStorage : localStorage).setItem(CLE_LANGUE, l)
    } catch { /* stockage refusé : la langue vaut pour cette visite */ }
    const cible = LANGUES.find(x => x.code === l)!.accueil
    if (accueils.includes(ici) && ici !== cible) await navigateTo(cible)
  }
}
