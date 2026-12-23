// Textes alternatifs des images de projet : ils décrivent l'image, sans liste de mots clés.
export const useReferencement = () => {
  const { t } = useLangue()
  const alt = (projet: string) => t(`Capture du projet ${projet}`, `Screenshot of the ${projet} project`, `${projet} 项目截图`, `${projet} 項目截圖`)
  return { alt }
}
