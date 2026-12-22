// Les CV à télécharger, dans la langue du visiteur. Les PDF sont à la racine du site (job-bot/outils/cv_visuel.py).
export const useCv = () => {
  const { t } = useLangue()
  return computed(() => [
    { nom: t('CV visuel', 'Visual résumé'), adresse: '/' + t('CV_visuel_Jean_Luc_Houedanou_FR.pdf', 'CV_visuel_Jean_Luc_Houedanou_EN.pdf') },
    { nom: t('CV ATS', 'ATS résumé'), adresse: '/' + t('CV_ATS_Jean_Luc_Houedanou_FR.pdf', 'CV_ATS_Jean_Luc_Houedanou_EN.pdf') },
  ])
}
