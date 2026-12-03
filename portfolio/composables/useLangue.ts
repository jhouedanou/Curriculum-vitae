// Petit système bilingue maison : une langue partagée et une fonction t(fr, en).
export const useLangue = () => {
  const langue = useState<'fr' | 'en'>('langue', () => 'fr')
  const t = (fr: string, en: string) => (langue.value === 'fr' ? fr : en)
  const basculer = () => {
    langue.value = langue.value === 'fr' ? 'en' : 'fr'
    if (import.meta.client) document.documentElement.lang = langue.value
  }
  return { langue, t, basculer }
}
