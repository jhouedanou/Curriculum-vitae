// Langue du site : français par défaut, anglais au choix. Le choix du visiteur est gardé pour sa prochaine visite.
const CLE = 'langue-choisie'
export const useLangue = () => {
  const langue = useState<'fr' | 'en'>('langue', () => 'fr')
  const t = (fr: string, en: string) => (langue.value === 'fr' ? fr : en)
  const regler = (l: 'fr' | 'en') => {
    langue.value = l
    document.documentElement.lang = l
  }
  const basculer = () => {
    regler(langue.value === 'fr' ? 'en' : 'fr')
    try { localStorage.setItem(CLE, langue.value) } catch { /* stockage refusé : le choix vaut pour cette visite */ }
  }
  // Appelé une fois la page prête (app.vue) : seul l'anglais change quelque chose.
  const reprendre = () => {
    try { if (localStorage.getItem(CLE) === 'en') regler('en') } catch { /* stockage refusé : français */ }
  }
  return { langue, t, basculer, reprendre }
}
