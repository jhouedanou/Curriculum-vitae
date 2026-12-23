// Numéro et liens de contact direct, à un seul endroit.
export const useContact = () => {
  const { t } = useLangue()
  const NUMERO = '+2250748348221'
  const affiche = '+225 07 48 34 82 21'
  const tel = 'tel:' + NUMERO
  // Lien WhatsApp avec un premier message déjà écrit, dans la langue du site.
  const whatsapp = computed(() => 'https://wa.me/' + NUMERO.slice(1) + '?text=' + encodeURIComponent(t('Bonjour Jean Luc, j’ai vu votre portfolio.', 'Hello Jean Luc, I saw your portfolio.',
    '您好 Jean Luc，我看了您的作品集。\n\n(Bonjour Jean Luc, j’ai vu votre portfolio.)', '你好 Jean Luc，我睇咗你嘅作品集。\n\n(Bonjour Jean Luc, j’ai vu votre portfolio.)')))
  return { affiche, tel, whatsapp, numero: NUMERO.slice(1) }
}
