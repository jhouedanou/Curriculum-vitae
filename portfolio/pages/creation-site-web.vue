<script setup lang="ts">
// Page service « Création de site web à Abidjan » : texte, tarifs (3 cartes) et calculateur de devis.
// Les prix viennent de la grille validée par le propriétaire le 19 déc. 2026. Ils sont à un seul endroit : TARIFS.
const { t } = useLangue()
const { numero } = useContact()

const SITE = 'https://portfolio.houedanou.com/'
const ADRESSE = SITE + 'creation-site-web/'

const TARIFS = {
  site: 150000,        // site web ou refonte, 5 pages comprises
  surMesure: 260000,   // développement sur mesure avec maquette, 5 pages comprises
  maintenance: 75000,  // par mois
  page: 15000,         // par page en plus
  maquette: 60000,     // maquette Figma pour un site simple (comprise dans le sur mesure)
  blog: 40000,
  langue: 50000,       // par langue en plus
  boutique: 150000,
  mobileMoney: 60000,
  referencement: 50000,
  redaction: 10000,    // par page rédigée
}
const PAGES_INCLUSES = 5

// 150000 → « 150 000 » (espace insécable, lisible dans les deux langues).
const prix = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
const fcfa = (n: number) => prix(n) + '\u00a0FCFA'

// Calculateur
const type = ref<'site' | 'surMesure'>('site')
const pagesEnPlus = ref(0)
const languesEnPlus = ref(0)
const options = reactive({ maquette: false, blog: false, boutique: false, mobileMoney: false, referencement: false, redaction: false })
const maintenance = ref(false)

const borne = (v: number, max: number) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)))
const pagesTotal = computed(() => PAGES_INCLUSES + borne(pagesEnPlus.value, 50))

const lignes = computed(() => {
  const l: { nom: string, montant: number }[] = []
  l.push({ nom: type.value === 'site' ? t('Site web ou refonte (5 pages)', 'Website or redesign (5 pages)') : t('Sur mesure avec maquette (5 pages)', 'Custom build with mockup (5 pages)'), montant: TARIFS[type.value] })
  const p = borne(pagesEnPlus.value, 50)
  if (p) l.push({ nom: t(`${p} page${p > 1 ? 's' : ''} en plus`, `${p} extra page${p > 1 ? 's' : ''}`), montant: p * TARIFS.page })
  if (options.maquette && type.value === 'site') l.push({ nom: t('Maquette Figma', 'Figma mockup'), montant: TARIFS.maquette })
  if (options.blog) l.push({ nom: 'Blog', montant: TARIFS.blog })
  const lg = borne(languesEnPlus.value, 5)
  if (lg) l.push({ nom: t(`${lg} langue${lg > 1 ? 's' : ''} en plus`, `${lg} extra language${lg > 1 ? 's' : ''}`), montant: lg * TARIFS.langue })
  if (options.boutique) l.push({ nom: t('Boutique en ligne', 'Online shop'), montant: TARIFS.boutique })
  if (options.mobileMoney) l.push({ nom: t('Paiement mobile money', 'Mobile money payment'), montant: TARIFS.mobileMoney })
  if (options.referencement) l.push({ nom: t('Référencement de base', 'Basic SEO'), montant: TARIFS.referencement })
  if (options.redaction) l.push({ nom: t(`Rédaction des textes (${pagesTotal.value} pages)`, `Copywriting (${pagesTotal.value} pages)`), montant: pagesTotal.value * TARIFS.redaction })
  return l
})
const total = computed(() => lignes.value.reduce((s, x) => s + x.montant, 0))

// Message prérempli : le même texte pour WhatsApp et pour le formulaire en bas de page.
const message = computed(() => [
  t('Bonjour Jean Luc, j’ai fait une estimation sur votre page Création de site web :', 'Hello Jean Luc, I made an estimate on your website creation page:'),
  ...lignes.value.map(x => '- ' + x.nom + ' : ' + fcfa(x.montant)),
  t('Total estimé : à partir de ', 'Estimated total: from ') + fcfa(total.value),
  ...(maintenance.value ? [t('Maintenance : ', 'Maintenance: ') + fcfa(TARIFS.maintenance) + t(' par mois', ' per month')] : []),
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

// Textes de la page (repris du brouillon « Relire ta page Création de site web »).
const cartes = computed(() => [
  { nom: t('Site web et refonte', 'Website and redesign'), prix: t('dès ', 'from ') + fcfa(TARIFS.site), note: t('jusqu’à 5 pages', 'up to 5 pages'), texte: t('Un site vitrine clair et rapide, ou la refonte de votre site actuel sans perdre son référencement.', 'A clear, fast showcase site, or a redesign of your current site without losing its search ranking.') },
  { nom: t('Sur mesure et maquette', 'Custom build and mockup'), prix: t('dès ', 'from ') + fcfa(TARIFS.surMesure), note: t('maquette comprise, jusqu’à 5 pages', 'mockup included, up to 5 pages'), texte: t('Vous voyez la maquette avant le code, puis je développe un site pensé pour votre activité.', 'You see the mockup before the code, then I build a site designed around your business.') },
  { nom: 'Maintenance', prix: fcfa(TARIFS.maintenance) + t('/mois', '/month'), note: t('suivi mensuel', 'monthly follow-up'), texte: t('Mises à jour, sécurité et sauvegardes après la mise en ligne.', 'Updates, security and backups after launch.') },
])
const faits = computed(() => [
  { nom: t('Site vitrine', 'Showcase site'), texte: t('quelques pages pour présenter votre activité, vos services et vos contacts.', 'a few pages to present your business, your services and how to reach you.') },
  { nom: t('Site d’entreprise', 'Company website'), texte: t('plus de pages, un espace actualités ou blog, et un back-office pour vos équipes.', 'more pages, a news or blog section, and a back office for your teams.') },
  { nom: t('Refonte', 'Redesign'), texte: t('reprise d’un site existant, plus moderne et plus rapide, sans perdre son référencement.', 'an existing site made more modern and faster, without losing its search ranking.') },
  { nom: t('Hébergement et maintenance', 'Hosting and maintenance'), texte: t('mises à jour, sauvegardes et sécurité après la mise en ligne.', 'updates, backups and security after launch.') },
])
const faq = computed(() => [
  { q: t('Combien coûte un site web à Abidjan ?', 'How much does a website cost in Abidjan?'), r: t(`Un site web ou une refonte commence à ${fcfa(TARIFS.site)}, un site sur mesure avec maquette à ${fcfa(TARIFS.surMesure)}. Le prix final dépend du nombre de pages et des fonctions : le calculateur ci-dessus donne une première idée, et je vous envoie un devis gratuit après un premier échange.`, `A website or redesign starts at ${fcfa(TARIFS.site)}, a custom build with mockup at ${fcfa(TARIFS.surMesure)}. The final price depends on the number of pages and features: the calculator above gives a first idea, and I send you a free quote after a first conversation.`) },
  { q: t('Est-ce que je pourrai modifier mon site moi-même ?', 'Can I update my site myself?'), r: t('Oui, vous recevez un accès au back-office et une prise en main pour mettre à jour vos textes et images.', 'Yes, you get access to the back office and a walkthrough to update your texts and images.') },
  { q: t('Vous occupez-vous de l’hébergement et du nom de domaine ?', 'Do you handle hosting and the domain name?'), r: t(`Oui, je peux réserver le nom de domaine (.ci ou .com), héberger le site et assurer la maintenance, à ${fcfa(TARIFS.maintenance)} par mois.`, `Yes, I can register the domain name (.ci or .com), host the site and maintain it, for ${fcfa(TARIFS.maintenance)} per month.`) },
  { q: t('Mon site sera-t-il visible sur Google ?', 'Will my site show up on Google?'), r: t('Chaque site est livré avec les bases du référencement : titres, descriptions, vitesse et version mobile.', 'Every site ships with SEO basics: titles, descriptions, speed and a mobile version.') },
])

const titre = 'Développeur web freelance à Abidjan | Création de site web | Jean-Luc Houédanou'
const description = `Développeur web freelance à Abidjan : site vitrine, site d’entreprise ou refonte dès ${fcfa(TARIFS.site)}. Calculez votre devis en ligne, un seul interlocuteur.`
const offre = (nom: string, montant: number, mensuel = false) => ({
  '@type': 'Offer', name: nom, priceCurrency: 'XOF', price: montant, url: ADRESSE + '#tarifs', availability: 'https://schema.org/InStock',
  priceSpecification: { '@type': mensuel ? 'UnitPriceSpecification' : 'PriceSpecification', minPrice: montant, priceCurrency: 'XOF', ...(mensuel ? { unitText: 'mois', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } } : {}) },
})
useHead({
  title: titre,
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
  <main class="service-page">
    <header class="tete enveloppe">
      <NuxtLink to="/" class="etiquette retour">← {{ t('Accueil', 'Home') }}</NuxtLink>
      <p class="etiquette repere">{{ t('Création de site web', 'Website creation') }}</p>
      <h1 class="titre grand">{{ t('Développeur web freelance à Abidjan :', 'Freelance web developer in Abidjan:') }} <em>{{ t('création de site web.', 'website creation.') }}</em></h1>
      <p class="intro">{{ t('Vous cherchez quelqu’un pour créer le site de votre entreprise à Abidjan ? Je suis Jean-Luc Houédanou, développeur web freelance depuis plusieurs années. Je conçois des sites rapides, faciles à mettre à jour et pensés pour être trouvés sur Google.', 'Looking for someone to build your company website in Abidjan? I am Jean-Luc Houédanou, a freelance web developer for several years. I build fast sites that are easy to update and designed to be found on Google.') }}</p>
      <p class="intro">{{ t('Vous avez un seul interlocuteur du premier échange à la mise en ligne, puis pour l’hébergement et la maintenance si vous le souhaitez.', 'You have one point of contact from the first conversation to launch, then for hosting and maintenance if you wish.') }}</p>
    </header>

    <section class="enveloppe bloc" aria-labelledby="faits-titre">
      <h2 id="faits-titre" class="etiquette repere">{{ t('Ce que je fais', 'What I do') }}</h2>
      <ul class="faits">
        <li v-for="f in faits" :key="f.nom"><strong>{{ f.nom }} :</strong> {{ f.texte }}</li>
      </ul>
    </section>

    <section id="tarifs" class="enveloppe bloc" aria-labelledby="tarifs-titre">
      <p class="etiquette repere">{{ t('Tarifs', 'Pricing') }}</p>
      <h2 id="tarifs-titre" class="titre moyen">{{ t('Des prix clairs,', 'Clear prices,') }} <em>{{ t('dès le départ.', 'from the start.') }}</em></h2>
      <div class="cartes">
        <article v-for="c in cartes" :key="c.nom" class="carte">
          <h3 class="titre">{{ c.nom }}</h3>
          <p class="prix">{{ c.prix }}</p>
          <p class="etiquette note">{{ c.note }}</p>
          <p class="texte">{{ c.texte }}</p>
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
            <legend class="etiquette">Options</legend>
            <label class="ligne nombre"><span>{{ t('Pages en plus', 'Extra pages') }}</span><input v-model.number="pagesEnPlus" type="number" min="0" max="50" inputmode="numeric"><span class="montant">{{ fcfa(TARIFS.page) }} {{ t('/ page', '/ page') }}</span></label>
            <label v-if="type === 'site'" class="ligne"><input v-model="options.maquette" type="checkbox"><span>{{ t('Maquette Figma', 'Figma mockup') }}</span><span class="montant">{{ fcfa(TARIFS.maquette) }}</span></label>
            <label class="ligne"><input v-model="options.blog" type="checkbox"><span>Blog</span><span class="montant">{{ fcfa(TARIFS.blog) }}</span></label>
            <label class="ligne nombre"><span>{{ t('Langues en plus', 'Extra languages') }}</span><input v-model.number="languesEnPlus" type="number" min="0" max="5" inputmode="numeric"><span class="montant">{{ fcfa(TARIFS.langue) }} {{ t('/ langue', '/ language') }}</span></label>
            <label class="ligne"><input v-model="options.boutique" type="checkbox"><span>{{ t('Boutique en ligne', 'Online shop') }}</span><span class="montant">{{ fcfa(TARIFS.boutique) }}</span></label>
            <label class="ligne"><input v-model="options.mobileMoney" type="checkbox"><span>{{ t('Paiement mobile money (Wave, Orange Money…)', 'Mobile money payment (Wave, Orange Money…)') }}</span><span class="montant">{{ fcfa(TARIFS.mobileMoney) }}</span></label>
            <label class="ligne"><input v-model="options.referencement" type="checkbox"><span>{{ t('Référencement de base', 'Basic SEO') }}</span><span class="montant">{{ fcfa(TARIFS.referencement) }}</span></label>
            <label class="ligne"><input v-model="options.redaction" type="checkbox"><span>{{ t('Rédaction des textes', 'Copywriting') }}</span><span class="montant">{{ fcfa(TARIFS.redaction) }} {{ t('/ page', '/ page') }}</span></label>
          </fieldset>
          <fieldset>
            <legend class="etiquette">Maintenance</legend>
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
        <NuxtLink :to="{ path: '/', hash: '#projets' }">{{ t('Voir mes projets', 'See my projects') }}</NuxtLink>
        <NuxtLink to="/blog/">{{ t('Lire le blog', 'Read the blog') }}</NuxtLink>
      </p>
    </section>
    <Contact />
  </main>
</template>

<style scoped>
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
.carte { display: grid; gap: 10px; align-content: start; padding: clamp(24px, 2.6vw, 36px); border-radius: 16px; background: var(--papier); }
.carte h3 { font-size: clamp(24px, 2vw, 32px); }
.prix { font: 700 clamp(26px, 2.4vw, 38px)/1.1 var(--texte); color: var(--cuivre-clair); }
.note { color: var(--doux); }
.carte .texte { color: var(--doux); margin-top: 6px; }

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
