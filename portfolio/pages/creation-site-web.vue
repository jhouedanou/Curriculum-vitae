<script setup lang="ts">
// Page service « Création de site web à Abidjan » : texte, tarifs (3 cartes) et calculateur de devis.
// Les prix sont à un seul endroit : data/tarifs.ts.
import { TARIFS, fcfa } from '~/data/tarifs'

const { t, infos, accueil, chinois } = useLangue()
const deuxPoints = computed(() => (chinois.value ? '：' : ' :'))
const { numero } = useContact()

const SITE = 'https://portfolio.houedanou.com/'
const ADRESSE = SITE + 'creation-site-web/'

const PAGES_INCLUSES = 5

// Calculateur
const type = ref<'site' | 'surMesure'>('site')
const pagesEnPlus = ref(0)
const languesEnPlus = ref(0)
const options = reactive({ maquette: false, blog: false, boutique: false, mobileMoney: false, redaction: false })
const maintenance = ref(false)

const borne = (v: number, max: number) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)))
const pagesTotal = computed(() => PAGES_INCLUSES + borne(pagesEnPlus.value, 50))

const lignes = computed(() => {
  // `fr` : nom français de la ligne, pour la version française jointe aux messages en chinois.
  const l: { nom: string, fr: string, montant: number }[] = []
  const ajouter = (montant: number, fr: string, en: string, zh?: string, yue?: string) => l.push({ nom: t(fr, en, zh, yue), fr, montant })
  if (type.value === 'site') ajouter(TARIFS.site, 'Site web ou refonte (5 pages)', 'Website or redesign (5 pages)')
  else ajouter(TARIFS.surMesure, 'Sur mesure avec maquette (5 pages)', 'Custom build with mockup (5 pages)')
  const p = borne(pagesEnPlus.value, 50)
  if (p) ajouter(p * TARIFS.page, `${p} page${p > 1 ? 's' : ''} en plus`, `${p} extra page${p > 1 ? 's' : ''}`, `增加 ${p} 页`, `加 ${p} 頁`)
  if (options.maquette && type.value === 'site') ajouter(TARIFS.maquette, 'Maquette Figma', 'Figma mockup')
  if (options.blog) ajouter(TARIFS.blog, 'Blog', 'Blog')
  const lg = borne(languesEnPlus.value, 5)
  if (lg) ajouter(lg * TARIFS.langue, `${lg} langue${lg > 1 ? 's' : ''} en plus`, `${lg} extra language${lg > 1 ? 's' : ''}`, `增加 ${lg} 种语言`, `加 ${lg} 種語言`)
  if (options.boutique) ajouter(TARIFS.boutique, 'Boutique en ligne', 'Online shop')
  if (options.mobileMoney) ajouter(TARIFS.mobileMoney, 'Paiement mobile money', 'Mobile money payment')
  if (options.redaction) ajouter(pagesTotal.value * TARIFS.redaction, `Rédaction des textes (${pagesTotal.value} pages)`, `Copywriting (${pagesTotal.value} pages)`, `文案撰写（${pagesTotal.value} 页）`, `撰寫文案（${pagesTotal.value} 頁）`)
  return l
})
const total = computed(() => lignes.value.reduce((s, x) => s + x.montant, 0))

// Message prérempli : le même texte pour WhatsApp et pour le formulaire en bas de page.
const message = computed(() => [
  t('Bonjour Jean Luc, j’ai fait une estimation sur votre page Création de site web :', 'Hello Jean Luc, I made an estimate on your website creation page:'),
  ...lignes.value.map(x => '- ' + x.nom + deuxPoints.value + (chinois.value ? '' : ' ') + fcfa(x.montant)),
  t('Total estimé : à partir de ', 'Estimated total: from ') + fcfa(total.value),
  ...(maintenance.value ? [t('Maintenance : ', 'Maintenance: ') + fcfa(TARIFS.maintenance) + t(' par mois', ' per month')] : []),
  // Message en chinois : la version française suit, pour que je puisse lire la demande.
  ...(chinois.value ? ['', '(Français)', ...lignes.value.map(x => '- ' + x.fr + ' : ' + fcfa(x.montant)), 'Total estimé : à partir de ' + fcfa(total.value), ...(maintenance.value ? ['Maintenance : ' + fcfa(TARIFS.maintenance) + ' par mois'] : [])] : []),
].join('\n'))
const lienWhatsapp = computed(() => 'https://wa.me/' + numero + '?text=' + encodeURIComponent(message.value))
const messageFormulaire = useState('message-projet', () => '')
const versFormulaire = () => {
  messageFormulaire.value = message.value
  nextTick(() => {
    const champ = document.querySelector<HTMLTextAreaElement>('#contact textarea')
    const { $lenis } = useNuxtApp()
    if ($lenis) $lenis.scrollTo('#contact', { offset: -90 }); else document.getElementById('contact')?.scrollIntoView()
    champ?.focus({ preventScroll: true })
  })
}

// Bouton d'une carte de tarif : règle le calculateur sur ce choix, puis y descend.
const choisir = (c: 'site' | 'surMesure' | 'maintenance') => {
  if (c === 'maintenance') maintenance.value = true; else type.value = c
  const { $lenis } = useNuxtApp()
  if ($lenis) $lenis.scrollTo('#devis', { offset: -90 }); else document.getElementById('devis')?.scrollIntoView()
}

// Textes de la page (repris du brouillon « Relire ta page Création de site web »).
const cartes = computed(() => [
  { nom: t('Site web et refonte', 'Website and redesign'), choix: 'site' as const, prix: t('dès ', 'from ') + fcfa(TARIFS.site), note: t('jusqu’à 5 pages', 'up to 5 pages'), texte: t('Quelques pages pour présenter votre entreprise, ou votre site actuel refait.', 'A few pages to present your company, or your current site rebuilt.') },
  { nom: t('Sur mesure et maquette', 'Custom build and mockup'), choix: 'surMesure' as const, prix: t('dès ', 'from ') + fcfa(TARIFS.surMesure), note: t('maquette comprise, jusqu’à 5 pages', 'mockup included, up to 5 pages'), texte: t('Je dessine d’abord la maquette, vous la validez, puis je code.', 'I draw the mockup first, you approve it, then I code.') },
  { nom: t('Maintenance', 'Maintenance'), choix: 'maintenance' as const, prix: fcfa(TARIFS.maintenance) + t('/mois', '/month'), note: t('suivi mensuel', 'monthly follow-up'), texte: t('Je m’occupe de l’hébergement, des mises à jour, des sauvegardes et de la sécurité.', 'I take care of hosting, updates, backups and security.') },
])
const faits = computed(() => [
  { nom: t('Site vitrine', 'Showcase site'), texte: t('quelques pages qui disent qui vous êtes, ce que vous vendez et comment vous joindre.', 'a few pages that say who you are, what you sell and how to reach you.') },
  { nom: t('Site d’entreprise', 'Company website'), texte: t('plus de pages, un blog ou des actualités, et un accès pour que vos équipes publient elles-mêmes.', 'more pages, a blog or news, and access so your team can publish on its own.') },
  { nom: t('Refonte', 'Redesign'), texte: t('je refais votre site actuel, plus moderne et plus rapide, sans perdre son référencement.', 'I rebuild your current site, more modern and faster, without losing its search ranking.') },
  { nom: t('Hébergement et maintenance', 'Hosting and maintenance'), texte: t('je garde le site en ligne, à jour et sauvegardé.', 'I keep the site online, up to date and backed up.') },
])
const faq = computed(() => [
  { q: t('Combien coûte un site web à Abidjan ?', 'How much does a website cost in Abidjan?'), r: t(`Un site web ou une refonte commence à ${fcfa(TARIFS.site)}, un site sur mesure avec maquette à ${fcfa(TARIFS.surMesure)}. Le prix monte avec le nombre de pages et les fonctions. Le calculateur ci-dessus vous donne une idée, et je vous envoie un devis gratuit quand on en a parlé.`, `A website or redesign starts at ${fcfa(TARIFS.site)}, a custom build with mockup at ${fcfa(TARIFS.surMesure)}. The price goes up with the number of pages and the features. The calculator above gives you an idea, and I send you a free quote once we have talked.`,
    `网站制作或改版最低 ${fcfa(TARIFS.site)}，含设计稿的定制网站最低 ${fcfa(TARIFS.surMesure)}。页面和功能越多，价格越高。上面的计算器可以给您一个参考，沟通之后我会免费发报价给您。`,
    `網站製作或者改版最低 ${fcfa(TARIFS.site)}，連設計稿嘅度身訂造網站最低 ${fcfa(TARIFS.surMesure)}。頁數同功能越多，價錢越高。上面個計算機可以畀你參考，傾過之後我會免費畀報價你。`) },
  { q: t('Est-ce que je pourrai modifier mon site moi-même ?', 'Can I update my site myself?'), r: t('Oui. Vous changez les textes et les images vous-même, et je vous montre comment faire.', 'Yes. You change the texts and images yourself, and I show you how.') },
  { q: t('Vous occupez-vous de l’hébergement et du nom de domaine ?', 'Do you handle hosting and the domain name?'), r: t(`Oui. Je peux réserver le nom de domaine (.ci ou .com). La maintenance, hébergement compris, coûte ${fcfa(TARIFS.maintenance)} par mois.`, `Yes. I can register the domain name (.ci or .com). Maintenance, hosting included, costs ${fcfa(TARIFS.maintenance)} per month.`,
    `负责。我可以帮您注册域名（.ci 或 .com）。维护费含托管，每月 ${fcfa(TARIFS.maintenance)}。`,
    `會。我可以幫你登記域名（.ci 或者 .com）。維護費連寄存，每個月 ${fcfa(TARIFS.maintenance)}。`) },
  { q: t('Mon site sera-t-il visible sur Google ?', 'Will my site show up on Google?'), r: t('Je mets en place les bases : titres, descriptions, données structurées, sitemap et version téléphone.', 'I set up the basics: titles, descriptions, structured data, sitemap and a phone version.') },
])

const titre = 'Création de site web à Abidjan : tarifs et devis | Jean Luc Houédanou'
const description = `Création de site web à Abidjan : site vitrine, site d’entreprise ou refonte dès ${fcfa(TARIFS.site)}. Calculez votre devis en ligne, un seul interlocuteur.`
const offre = (nom: string, montant: number, mensuel = false) => ({
  '@type': 'Offer', name: nom, priceCurrency: 'XOF', price: montant, url: ADRESSE + '#tarifs', availability: 'https://schema.org/InStock',
  priceSpecification: { '@type': mensuel ? 'UnitPriceSpecification' : 'PriceSpecification', minPrice: montant, priceCurrency: 'XOF', ...(mensuel ? { unitText: 'mois', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } } : {}) },
})
useHead({
  title: () => t(titre, titre, '阿比让网站制作：价格与报价 | Jean Luc Houédanou', '阿比讓網站製作：價錢同報價 | Jean Luc Houédanou'),
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: titre },
    { property: 'og:description', content: description },
    { property: 'og:url', content: ADRESSE },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:title', content: titre },
    { name: 'twitter:description', content: description },
  ],
  link: [{ rel: 'canonical', href: ADRESSE }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', '@id': ADRESSE + '#service', name: 'Création de site web à Abidjan', serviceType: 'Création de site web', url: ADRESSE, description,
      provider: { '@id': SITE + '#moi' }, areaServed: [{ '@type': 'City', name: 'Abidjan' }, { '@type': 'Country', name: 'Côte d’Ivoire' }],
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Tarifs création de site web', itemListElement: [
        offre('Site web et refonte (jusqu’à 5 pages)', TARIFS.site),
        offre('Développement sur mesure et maquette (jusqu’à 5 pages)', TARIFS.surMesure),
        offre('Maintenance mensuelle', TARIFS.maintenance, true),
      ] } },
    { '@type': 'FAQPage', mainEntity: faq.value.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.r } })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Création de site web', item: ADRESSE },
    ] },
  ] }) }],
})
</script>

<template>
  <main :lang="infos.html" class="service-page">
    <header class="tete enveloppe">
      <NuxtLink :to="accueil" class="etiquette retour">← {{ t('Accueil', 'Home') }}</NuxtLink>
      <p class="etiquette repere">{{ t('Création de site web', 'Website creation') }}</p>
      <h1 class="titre grand">{{ t('Création de site web à Abidjan :', 'Website creation in Abidjan:') }} <em>{{ t('tarifs et devis.', 'pricing and quote.') }}</em></h1>
      <p class="intro">{{ t('Je suis Jean Luc Houédanou, développeur web freelance depuis plusieurs années. Je crée des sites pour les entreprises d’Abidjan. Les prix sont juste en dessous, avec un calculateur pour estimer le vôtre.', 'I am Jean Luc Houédanou, a freelance web developer for several years. I build websites for companies in Abidjan. The prices are just below, with a calculator to estimate yours.') }}</p>
      <p class="intro">{{ t('Vous parlez avec moi du premier message à la mise en ligne. Après, je peux aussi héberger le site et l’entretenir.', 'You talk to me from the first message to launch. After that, I can also host and maintain the site.') }}</p>
    </header>

    <section class="enveloppe bloc" aria-labelledby="faits-titre">
      <h2 id="faits-titre" class="etiquette repere">{{ t('Ce que je fais', 'What I do') }}</h2>
      <ul class="faits">
        <li v-for="f in faits" :key="f.nom"><strong>{{ f.nom }}{{ deuxPoints }}</strong> {{ f.texte }}</li>
      </ul>
    </section>

    <section id="tarifs" class="enveloppe bloc" aria-labelledby="tarifs-titre">
      <p class="etiquette repere">{{ t('Tarifs', 'Pricing') }}</p>
      <h2 id="tarifs-titre" class="titre moyen">{{ t('Combien coûte', 'What your site') }} <em>{{ t('votre site.', 'costs.') }}</em></h2>
      <!-- La monnaie est peu connue en Chine. La parité avec l'euro est fixe. -->
      <p v-if="chinois" class="intro monnaie">{{ t('', '', '价格以西非法郎（FCFA）计算。汇率固定：1 欧元 = 655.957 西非法郎。', '價錢以西非法郎（FCFA）計算。匯率固定：1 歐元 = 655.957 西非法郎。') }}</p>
      <div class="cartes">
        <article v-for="c in cartes" :key="c.nom" class="carte">
          <h3 class="titre">{{ c.nom }}</h3>
          <p class="prix">{{ c.prix }}</p>
          <p class="etiquette note">{{ c.note }}</p>
          <p class="texte">{{ c.texte }}</p>
          <button type="button" class="bouton plein" @click="choisir(c.choix)">{{ t('Calculer mon devis', 'Calculate my quote') }}</button>
        </article>
      </div>
    </section>

    <section id="devis" class="enveloppe bloc" aria-labelledby="devis-titre">
      <p class="etiquette repere">{{ t('Calculateur de devis', 'Quote calculator') }}</p>
      <h2 id="devis-titre" class="titre moyen">{{ t('Estimez votre site', 'Estimate your site') }} <em>{{ t('en une minute.', 'in a minute.') }}</em></h2>
      <div class="calcul">
        <form class="choix" @submit.prevent>
          <fieldset>
            <legend class="etiquette">{{ t('Type de projet', 'Project type') }}</legend>
            <label class="ligne"><input v-model="type" type="radio" name="type" value="site"><span>{{ t('Site web ou refonte', 'Website or redesign') }}</span><span class="montant">{{ fcfa(TARIFS.site) }}</span></label>
            <label class="ligne"><input v-model="type" type="radio" name="type" value="surMesure"><span>{{ t('Sur mesure avec maquette', 'Custom build with mockup') }}</span><span class="montant">{{ fcfa(TARIFS.surMesure) }}</span></label>
            <p class="aide">{{ t('5 pages comprises dans les deux cas.', '5 pages included in both cases.') }}</p>
          </fieldset>
          <fieldset>
            <legend class="etiquette">{{ t('Options', 'Options') }}</legend>
            <label class="ligne nombre"><span>{{ t('Pages en plus', 'Extra pages') }}</span><input v-model.number="pagesEnPlus" type="number" min="0" max="50" inputmode="numeric"><span class="montant">{{ fcfa(TARIFS.page) }} {{ t('/ page', '/ page') }}</span></label>
            <label v-if="type === 'site'" class="ligne"><input v-model="options.maquette" type="checkbox"><span>{{ t('Maquette Figma', 'Figma mockup') }}</span><span class="montant">{{ fcfa(TARIFS.maquette) }}</span></label>
            <label class="ligne"><input v-model="options.blog" type="checkbox"><span>{{ t('Blog', 'Blog') }}</span><span class="montant">{{ fcfa(TARIFS.blog) }}</span></label>
            <label class="ligne nombre"><span>{{ t('Langues en plus', 'Extra languages') }}</span><input v-model.number="languesEnPlus" type="number" min="0" max="5" inputmode="numeric"><span class="montant">{{ fcfa(TARIFS.langue) }} {{ t('/ langue', '/ language') }}</span></label>
            <label class="ligne"><input v-model="options.boutique" type="checkbox"><span>{{ t('Boutique en ligne', 'Online shop') }}</span><span class="montant">{{ fcfa(TARIFS.boutique) }}</span></label>
            <label class="ligne"><input v-model="options.mobileMoney" type="checkbox"><span>{{ t('Paiement mobile money (Wave, Orange Money…)', 'Mobile money payment (Wave, Orange Money…)') }}</span><span class="montant">{{ fcfa(TARIFS.mobileMoney) }}</span></label>
            <label class="ligne"><input v-model="options.redaction" type="checkbox"><span>{{ t('Rédaction des textes', 'Copywriting') }}</span><span class="montant">{{ fcfa(TARIFS.redaction) }} {{ t('/ page', '/ page') }}</span></label>
          </fieldset>
          <fieldset>
            <legend class="etiquette">{{ t('Maintenance', 'Maintenance') }}</legend>
            <label class="ligne"><input v-model="maintenance" type="checkbox"><span>{{ t('Ajouter la maintenance', 'Add maintenance') }}</span><span class="montant">{{ fcfa(TARIFS.maintenance) }} {{ t('/ mois', '/ month') }}</span></label>
          </fieldset>
        </form>

        <aside class="resultat" aria-live="polite">
          <p class="etiquette">{{ t('Votre estimation', 'Your estimate') }}</p>
          <p class="total titre"><span class="etiquette">{{ t('à partir de', 'from') }}</span> {{ fcfa(total) }}</p>
          <p v-if="maintenance" class="mensuel">+ {{ fcfa(TARIFS.maintenance) }} {{ t('par mois pour la maintenance', 'per month for maintenance') }}</p>
          <ul class="detail">
            <li v-for="x in lignes" :key="x.nom"><span>{{ x.nom }}</span><span>{{ fcfa(x.montant) }}</span></li>
          </ul>
          <p class="indicatif">{{ t('Estimation indicative. Le prix final est fixé dans un devis gratuit, après un premier échange.', 'Indicative estimate. The final price is set in a free quote, after a first conversation.') }}</p>
          <div class="actions">
            <a :href="lienWhatsapp" target="_blank" rel="noopener" class="etiquette bouton plein">{{ t('Envoyer sur WhatsApp', 'Send on WhatsApp') }}</a>
            <button type="button" class="etiquette bouton" @click="versFormulaire">{{ t('Remplir le formulaire', 'Use the form') }}</button>
          </div>
        </aside>
      </div>
    </section>

    <section class="enveloppe bloc" aria-labelledby="faq-titre">
      <h2 id="faq-titre" class="etiquette repere">{{ t('Questions fréquentes', 'Frequently asked questions') }}</h2>
      <div class="faq">
        <details v-for="f in faq" :key="f.q">
          <summary class="titre">{{ f.q }}</summary>
          <p>{{ f.r }}</p>
        </details>
      </div>
      <p class="liens">
        <NuxtLink :to="{ path: accueil, hash: '#projets' }">{{ t('Voir mes projets', 'See my projects') }}</NuxtLink>
        <NuxtLink to="/developpeur-web-freelance-abidjan/">{{ t('Ma méthode de travail', 'How I work') }}</NuxtLink>
        <NuxtLink to="/blog/">{{ t('Lire le blog', 'Read the blog') }}</NuxtLink>
      </p>
    </section>
    <Contact />
  </main>
</template>

<style scoped>
.monnaie { margin-bottom: 24px; }
.tete { padding-top: calc(var(--etat) + clamp(96px, 11vw, 150px)); padding-bottom: clamp(32px, 4vw, 56px); }
.retour { display: inline-flex; align-items: center; min-height: 44px; color: var(--doux); margin-bottom: clamp(16px, 3vw, 44px); }
.retour:hover { color: var(--clair); }
.grand { font-size: clamp(40px, 6.4vw, 108px); max-width: 17ch; text-wrap: balance; }
.moyen { font-size: clamp(32px, 4.4vw, 68px); max-width: 18ch; text-wrap: balance; margin-bottom: clamp(28px, 4vw, 56px); }
.intro { max-width: 60ch; margin-top: clamp(20px, 3vw, 32px); color: var(--doux); font-size: clamp(18px, 1.4vw, 21px); line-height: 1.5; }
.bloc { padding-bottom: clamp(56px, 8vw, 120px); }
.faits { display: grid; gap: 14px; max-width: 70ch; color: var(--doux); font-size: clamp(16px, 1.2vw, 19px); }
.faits strong { color: var(--clair); font-weight: 700; }

.cartes { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(16px, 2vw, 28px); }
.carte { display: flex; flex-direction: column; gap: 10px; padding: clamp(24px, 2.6vw, 36px); border-radius: 16px; background: var(--papier); }
.carte h3 { font-size: clamp(24px, 2vw, 32px); }
.prix { font: 700 clamp(26px, 2.4vw, 38px)/1.1 var(--texte); color: var(--cuivre-clair); }
.note { color: var(--doux); }
.carte .texte { color: var(--doux); margin-top: 6px; }
.carte .bouton { align-self: flex-start; margin-top: auto; border: 0; font: 700 16px/1.2 var(--texte); cursor: pointer; }
.carte .texte { margin-bottom: 14px; }

.calcul { display: grid; grid-template-columns: 1.3fr 1fr; gap: clamp(24px, 4vw, 56px); align-items: start; }
.choix { display: grid; gap: 28px; }
fieldset { border: 0; margin: 0; padding: 0; display: grid; gap: 4px; }
legend { color: var(--doux); margin-bottom: 10px; padding: 0; }
.ligne { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 14px; min-height: 48px; padding: 6px 0; cursor: pointer; }
.ligne.nombre { grid-template-columns: 1fr auto auto; }
.ligne input[type="radio"], .ligne input[type="checkbox"] { width: 22px; height: 22px; accent-color: var(--cuivre); margin: 0; }
.ligne input[type="number"] { width: 72px; min-height: 44px; padding: 6px 10px; border: 1px solid var(--trait); border-radius: 8px; background: var(--surface); color: var(--clair); font: inherit; text-align: center; }
.montant { color: var(--cuivre-clair); white-space: nowrap; font-variant-numeric: tabular-nums; }
.aide { color: var(--doux); font-size: 15px; }

.resultat { position: sticky; top: 110px; display: grid; gap: 14px; padding: clamp(24px, 2.6vw, 36px); border-radius: 16px; background: var(--papier); }
.resultat > .etiquette { color: var(--doux); }
.total { font-size: clamp(36px, 3.6vw, 56px); color: var(--cuivre-clair); display: grid; gap: 6px; }
.total .etiquette { color: var(--doux); letter-spacing: 0; }
.mensuel { color: var(--clair); }
.detail { display: grid; gap: 6px; color: var(--doux); font-size: 15px; }
.detail li { display: flex; justify-content: space-between; gap: 16px; }
.detail li span:last-child { white-space: nowrap; font-variant-numeric: tabular-nums; }
.indicatif { color: var(--doux); font-size: 15px; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 6px; }
.bouton { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 12px 22px; border-radius: 999px; background: rgba(243, 238, 229, .1); color: var(--clair); }
.bouton:hover { background: rgba(243, 238, 229, .18); }
.bouton.plein { background: var(--cuivre); color: var(--nuit); }
.bouton.plein:hover { background: var(--cuivre-clair); }

.faq { display: grid; gap: 4px; max-width: 80ch; }
.faq details { padding-block: 18px; border-top: 1px solid var(--trait); }
.faq summary { cursor: pointer; font-size: clamp(22px, 1.9vw, 30px); line-height: 1.2; min-height: 44px; }
.faq p { margin-top: 12px; color: var(--doux); }
.liens { display: flex; flex-wrap: wrap; gap: 8px 28px; margin-top: clamp(28px, 4vw, 48px); }
.liens a { display: inline-flex; align-items: center; min-height: 44px; color: var(--cuivre-clair); }

@media (max-width: 900px) {
  .cartes { grid-template-columns: 1fr; }
  .calcul { grid-template-columns: 1fr; }
  .resultat { position: static; }
}
</style>
