// Textes alternatifs des images de projet : le nom du projet, puis les deux recherches visées.
export const useReferencement = () => {
  const { t } = useLangue()
  const recherches = computed(() => t('développeur web freelance à Abidjan, conception de site web à Abidjan', 'freelance web developer in Abidjan, website design in Abidjan'))
  const alt = (debut: string) => `${debut} : ${recherches.value}`
  return { alt }
}
