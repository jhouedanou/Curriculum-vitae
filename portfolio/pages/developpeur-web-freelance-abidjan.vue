<script setup lang="ts">
// Page de service « engager un développeur freelance à Abidjan » : méthode, raisons, devis. La recherche
// « développeur web freelance à Abidjan » est réservée à l'accueil. Absente du menu : on y arrive par
// Google, le pied de page et le sitemap. Structure inspirée des pages de service (bamosg.dev) : prestations, raisons,
// formules sur devis, réalisations, méthode, devis WhatsApp, FAQ. Contenu tiré des fiches projets : rien d'inventé
// (prix lus dans data/tarifs.ts, pas d'avis clients, pas de moyen de paiement qu'aucun projet ne cite).
import { projets as tous } from '~/data/projets'
import { captures, enAvant } from '~/data/cas'
import { TARIFS, fcfa } from '~/data/tarifs'
import articles from '~/data/blog.json'

const { t, langue } = useLangue()
const { alt } = useReferencement()
const { numero, affiche, tel } = useContact()
const base = useRuntimeConfig().app.baseURL
// Mouvements liés au défilement : traits des titres, et ligne qui relie les 5 étapes de la méthode.
const page = ref<HTMLElement | null>(null)
const methode = ref<HTMLElement | null>(null)
useDefilement(page)
let mm: gsap.MatchMedia | null = null
onMounted(() => {
  const { $gsap } = useNuxtApp()
  mm = $gsap.matchMedia()
  mm.add('(min-width: 1101px) and (prefers-reduced-motion: no-preference)', () => {
    const liste = methode.value!, pas = [...liste.children] as HTMLElement[]
    liste.classList.add('suivi')
    $gsap.fromTo(liste, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: liste, start: 'top 80%', end: 'top 35%', scrub: true,
      onUpdate: st => pas.forEach((li, i) => li.classList.toggle('fait', st.progress >= i / pas.length)) } })
    return () => { liste.classList.remove('suivi'); pas.forEach(li => li.classList.remove('fait')) }
  })
})
onBeforeUnmount(() => mm?.revert())
const ADRESSE = 'https://portfolio.houedanou.com/developpeur-web-freelance-abidjan/'

const realisations = enAvant.slice(0, 6)
  .map(s => tous.find(p => p.slug === s))
  .filter((p): p is (typeof tous)[number] => !!p)
  .map(p => ({ ...p, capture: base + (captures(p.slug)[0] || p.image || '').replace(/^\//, '') }))
const resume = (p: (typeof tous)[number]) => (langue.value === 'en' && p.descriptionEn ? p.descriptionEn : p.description)

const inclus = computed(() => [
  [t('Adresse de test', 'Test address'), t('Vous suivez l’avancement en ligne et vous donnez votre avis avant la mise en ligne.', 'You follow progress online and give feedback before launch.')],
  [t('Site rapide sur téléphone', 'Fast on phones'), t('Pensé d’abord pour le téléphone, là où vos clients vous cherchent.', 'Designed for phones first, where your customers look for you.')],
  [t('Référencement de base', 'SEO basics'), t('Titres, descriptions, données structurées et sitemap pour être trouvé sur Google à Abidjan.', 'Titles, descriptions, structured data and sitemap to be found on Google in Abidjan.')],
  [t('Contact direct', 'Direct contact'), t('Boutons WhatsApp et appel, formulaire de contact protégé contre le spam.', 'WhatsApp and call buttons, a contact form protected against spam.')],
  [t('Prise en main', 'Hand-over'), t('Un accès au back-office et une explication pour modifier vos textes et vos images.', 'Back office access and a walkthrough to update your texts and images.')],
  [t('Mise en ligne', 'Launch'), t('Votre site publié sur votre nom de domaine, vérifié sur téléphone et ordinateur.', 'Your site published on your domain name, checked on phone and computer.')],
])

const raisons = computed(() => [
  [t('Sur place, à Abidjan', 'On site, in Abidjan'), t('Même fuseau horaire, rendez-vous possibles, échanges sur WhatsApp. Pas d’intermédiaire entre vous et la personne qui code.', 'Same time zone, meetings possible, chats on WhatsApp. No middleman between you and the person who codes.')],
  [t('Des projets en production', 'Projects in production'), t('Sites, applications et jeux pour CIPREL, Castel Afrique, Soboa, Dinor, Vodacom ou FeexPay. Chaque projet est en ligne.', 'Websites, apps and games for CIPREL, Castel Afrique, Soboa, Dinor, Vodacom or FeexPay. Every project is live.')],
  [t('Du design au serveur', 'From design to server'), t('Une seule personne pour la maquette, le développement, la mise en ligne et la maintenance, avec plusieurs années d’expérience.', 'One person for the mockup, the build, the launch and the maintenance, with several years of experience.')],
])

const formules = computed(() => [
  { nom: t('Site vitrine', 'Showcase website'), cible: t('Présenter votre entreprise et être trouvé sur Google.', 'Present your company and be found on Google.'), liste: [t('Maquette Figma en option', 'Optional Figma mockup'), t('Pages adaptées au téléphone', 'Phone-ready pages'), t('Référencement de base', 'SEO basics'), t('WhatsApp et formulaire', 'WhatsApp and form')], message: t('un site vitrine', 'a showcase website') },
  { nom: t('Application web', 'Web app'), cible: t('Gérer une activité : RH, CRM terrain, plateforme par abonnement.', 'Run a business: HR, field CRM, subscription platform.'), liste: [t('Comptes et rôles', 'Accounts and roles'), t('Tableaux de bord', 'Dashboards'), t('Vue, Nuxt ou Laravel', 'Vue, Nuxt or Laravel'), t('Hébergement sécurisé', 'Secure hosting')], message: t('une application web', 'a web app') },
  { nom: t('Application mobile ou jeu', 'Mobile app or game'), cible: t('Une application installable, un quiz ou un jeu pour un salon ou une campagne.', 'An installable app, a quiz or a game for a trade show or campaign.'), liste: [t('Application installable (PWA)', 'Installable app (PWA)'), t('Jeux et quiz de marque', 'Branded games and quizzes'), t('Classements et points', 'Leaderboards and points'), t('Fonctionne hors ligne si besoin', 'Works offline if needed')], message: t('une application mobile ou un jeu', 'a mobile app or a game') },
  { nom: t('Maintenance', 'Maintenance'), cible: t('Garder un site existant à jour, rapide et en sécurité.', 'Keep an existing site up to date, fast and secure.'), liste: [t('Mises à jour', 'Updates'), t('Sauvegardes', 'Backups'), t('Corrections', 'Fixes'), t('Suivi des serveurs Linux', 'Linux server monitoring')], message: t('la maintenance de mon site', 'maintenance for my website') },
])
const ecrire = (texte: string) => 'https://wa.me/' + numero + '?text=' + encodeURIComponent(t(
  `Bonjour Jean Luc, j’ai vu votre page « Engager un développeur freelance à Abidjan ». Je voudrais ${texte}.`,
  `Hello Jean Luc, I saw your “Hire a freelance developer in Abidjan” page. I would like ${texte}.`))

const etapes = computed(() => [
  [t('On en parle', 'We talk'), t('Sur WhatsApp, en visio ou autour d’un café à Abidjan : vos objectifs, vos délais, votre budget.', 'On WhatsApp, on a video call or over coffee in Abidjan: your goals, timing and budget.')],
  [t('Devis', 'Quote'), t('Un devis clair, puis la maquette des écrans à valider si vous la choisissez.', 'A clear quote, then the screen mockup to approve if you choose it.')],
  [t('Développement', 'Build'), t('Vous suivez l’avancement sur une adresse de test, étape par étape.', 'You follow progress on a test address, step by step.')],
  [t('Mise en ligne', 'Launch'), t('Publication sur votre nom de domaine, bases du référencement, puis prise en main.', 'Published on your domain name, SEO basics, then a hand-over.')],
  [t('Suivi, en option', 'Follow-up, optional'), t('Une maintenance au mois, et de nouvelles pages quand vous en avez besoin.', 'Monthly maintenance, and new pages when you need them.')],
])

// Devis express : le message WhatsApp se prépare avec deux choix.
const types = computed(() => formules.value.map(f => f.message))
const delais = computed(() => [t('ce mois-ci', 'this month'), t('dans 2 à 3 mois', 'in 2 to 3 months'), t('sans date fixée', 'with no set date')])
const choixType = ref(0)
const choixDelai = ref(0)
const lienDevis = computed(() => ecrire(`${types.value[choixType.value]}, ${delais.value[choixDelai.value]}`))

const faq = computed(() => [
  [t('Combien coûte un site web à Abidjan ?', 'How much does a website cost in Abidjan?'), t(`Un site web ou une refonte commence à ${fcfa(TARIFS.site)}, un site sur mesure avec maquette à ${fcfa(TARIFS.surMesure)}, jusqu’à 5 pages. Le prix final dépend du nombre de pages, des fonctions (comptes, paiement, deux langues) et des délais. Le devis est gratuit et sans engagement.`, `A website or redesign starts at ${fcfa(TARIFS.site)}, a custom build with mockup at ${fcfa(TARIFS.surMesure)}, up to 5 pages. The final price depends on the number of pages, the features (accounts, payment, two languages) and the timing. The quote is free and with no commitment.`)],
  [t('Travaillez-vous seulement à Abidjan ?', 'Do you only work in Abidjan?'), t('Je suis basé à Abidjan, mais je travaille aussi à distance : des clients en Côte d’Ivoire, en RD Congo, en Afrique du Sud et en France.', 'I am based in Abidjan, but I also work remotely: clients in Côte d’Ivoire, DR Congo, South Africa and France.')],
  [t('Avec quelles technologies travaillez-vous ?', 'Which technologies do you use?'), t('Vue, Nuxt, Laravel et PHP pour les sites et applications, WordPress quand il convient, Figma pour les maquettes, Docker et Linux pour l’hébergement.', 'Vue, Nuxt, Laravel and PHP for websites and apps, WordPress when it fits, Figma for mockups, Docker and Linux for hosting.')],
  [t('Mon site sera-t-il visible sur Google ?', 'Will my site show up on Google?'), t('Chaque site est livré avec les bases du référencement : titres, descriptions, données structurées, sitemap et pages rapides sur téléphone.', 'Every site ships with SEO basics: titles, descriptions, structured data, sitemap and fast pages on phones.')],
  [t('Pouvez-vous reprendre un site existant ?', 'Can you take over an existing site?'), t('Oui : refonte, corrections, ajout de pages ou maintenance d’un site déjà en ligne.', 'Yes: redesign, fixes, new pages or maintenance of a site already online.')],
  [t('Comment vous contacter ?', 'How do I reach you?'), t(`Sur WhatsApp ou par téléphone au ${affiche}, ou avec le formulaire en bas de cette page.`, `On WhatsApp or by phone at ${affiche}, or with the form at the bottom of this page.`)],
])

// Articles du blog qui parlent du métier à Abidjan, s'il y en a dans les derniers articles.
const lectures = articles.filter(a => /abidjan|freelance/i.test(a.titre + a.resume)).slice(0, 3)

const titre = 'Engager un développeur freelance à Abidjan : méthode et devis'
const description = 'Engager un développeur freelance à Abidjan : ce qui est inclus, les étapes du projet, la reprise d’un site existant et la maintenance. Devis gratuit sur WhatsApp.'
useHead({
  title: titre,
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: titre },
    { property: 'og:description', content: description },
    { property: 'og:url', content: ADRESSE },
  ],
  link: [{ rel: 'canonical', href: ADRESSE }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', '@id': ADRESSE + '#service', name: 'Développement web en freelance à Abidjan', serviceType: ['Création de site web', 'Développement d’applications web', 'Applications mobiles', 'Maintenance de site web'], url: ADRESSE,
      provider: { '@id': 'https://portfolio.houedanou.com/#moi' },
      areaServed: [{ '@type': 'City', name: 'Abidjan' }, { '@type': 'Country', name: 'Côte d’Ivoire' }] },
    { '@type': 'FAQPage', mainEntity: faq.value.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://portfolio.houedanou.com/' },
      { '@type': 'ListItem', position: 2, name: 'Engager un développeur freelance', item: ADRESSE }] },
  ] }) }],
})
</script>

<template>
  <main ref="page" class="service">
    <header class="tete enveloppe">
      <nav class="ariane etiquette" :aria-label="t('Fil d’Ariane', 'Breadcrumb')"><NuxtLink to="/">{{ t('Accueil', 'Home') }}</NuxtLink> / <span>{{ t('Engager un développeur freelance', 'Hire a freelance developer') }}</span></nav>
      <h1 class="titre geant">{{ t('Engager un développeur freelance', 'Hire a freelance developer') }} <em>{{ t('à Abidjan.', 'in Abidjan.') }}</em></h1>
      <p class="chapeau">{{ t('Je crée des sites web, des applications web et mobiles pour les entreprises d’Abidjan et de Côte d’Ivoire : de la maquette à la mise en ligne, puis le suivi.', 'I build websites, web and mobile apps for companies in Abidjan and Côte d’Ivoire: from mockup to launch, then follow-up.') }}</p>
      <div class="actions">
        <a class="bouton plein" :href="ecrire(t('un devis pour mon projet', 'a quote for my project'))" target="_blank" rel="noopener">{{ t('Demander un devis sur WhatsApp', 'Get a quote on WhatsApp') }}</a>
        <a class="bouton vide" href="#realisations">{{ t('Voir les réalisations', 'See the work') }}</a>
      </div>
      <p class="clients etiquette">{{ t('Ils m’ont confié leur projet', 'They trusted me with their project') }} : CIPREL, Castel Afrique, Soboa, Dinor, Vodacom, FeexPay, Friesland, Big Five</p>
    </header>

    <section class="section enveloppe" aria-labelledby="inclus">
      <p class="etiquette repere">{{ t('Prestations', 'Services') }}</p>
      <h2 id="inclus" class="titre grand">{{ t('Ce qui est inclus', 'What is included') }} <em>{{ t('dans chaque projet.', 'in every project.') }}</em></h2>
      <ul class="grille trois">
        <li v-for="[nom, texte] in inclus" :key="nom" class="bloc"><h3 class="titre">{{ nom }}</h3><p>{{ texte }}</p></li>
      </ul>
      <p class="intro options">{{ t(`En option : une maquette Figma (${fcfa(TARIFS.maquette)}, comprise dans le site sur mesure) et une langue en plus (${fcfa(TARIFS.langue)}). Après la livraison, la maintenance (hébergement, sécurité, mises à jour et sauvegardes) coûte ${fcfa(TARIFS.maintenance)} par mois.`, `Optional: a Figma mockup (${fcfa(TARIFS.maquette)}, included in the custom build) and an extra language (${fcfa(TARIFS.langue)}). After delivery, maintenance (hosting, security, updates and backups) costs ${fcfa(TARIFS.maintenance)} per month.`) }}</p>
    </section>

    <section class="section enveloppe" aria-labelledby="pourquoi">
      <p class="etiquette repere">{{ t('Pourquoi moi', 'Why me') }}</p>
      <h2 id="pourquoi" class="titre grand">{{ t('Un développeur', 'A developer') }} <em>{{ t('près de vous.', 'close to you.') }}</em></h2>
      <ol class="raisons">
        <li v-for="([nom, texte], i) in raisons" :key="nom"><span class="numero titre" aria-hidden="true">0{{ i + 1 }}</span><div><h3 class="titre">{{ nom }}</h3><p>{{ texte }}</p></div></li>
      </ol>
    </section>

    <section class="section enveloppe" aria-labelledby="formules">
      <p class="etiquette repere">{{ t('Formules', 'Packages') }}</p>
      <h2 id="formules" class="titre grand">{{ t('Un devis clair,', 'A clear quote,') }} <em>{{ t('selon votre projet.', 'for your project.') }}</em></h2>
      <p class="intro">{{ t('Chaque projet est chiffré après un premier échange : nombre de pages, fonctions et délais. Le devis est gratuit et sans engagement.', 'Each project is priced after a first chat: pages, features and timing. The quote is free and with no commitment.') }}</p>
      <div class="grille quatre">
        <article v-for="f in formules" :key="f.nom" class="formule">
          <h3 class="titre">{{ f.nom }}</h3>
          <p>{{ f.cible }}</p>
          <ul><li v-for="l in f.liste" :key="l">{{ l }}</li></ul>
          <a class="lien" :href="ecrire(f.message)" target="_blank" rel="noopener">{{ t('Demander un devis', 'Get a quote') }} ↗</a>
        </article>
      </div>
      <NuxtLink to="/creation-site-web/" class="lien plus">{{ t('Tarifs et calculateur de devis', 'Pricing and quote calculator') }}</NuxtLink>
    </section>

    <section id="realisations" class="section enveloppe" aria-labelledby="titre-realisations">
      <p class="etiquette repere">{{ t('Réalisations', 'Work') }}</p>
      <h2 id="titre-realisations" class="titre grand">{{ t('Des projets', 'Projects') }} <em>{{ t('en ligne.', 'that are live.') }}</em></h2>
      <div class="grille trois vitrine">
        <NuxtLink v-for="p in realisations" :key="p.slug" :to="'/projets/' + p.slug + '/'" class="projet" data-curseur="voir" @click="partir">
          <span class="image" data-voyage><img :src="p.capture" :alt="alt(p.title)" width="800" height="470" loading="lazy" decoding="async"></span>
          <span class="nom titre">{{ p.title }}</span>
          <span class="resume">{{ resume(p) }}</span>
        </NuxtLink>
      </div>
      <NuxtLink :to="{ path: '/', hash: '#projets' }" class="lien plus">{{ t('Tous les projets', 'All projects') }}</NuxtLink>
    </section>

    <section class="section enveloppe" aria-labelledby="methode">
      <p class="etiquette repere">{{ t('Méthode', 'Process') }}</p>
      <h2 id="methode" class="titre grand">{{ t('De l’idée', 'From idea') }} <em>{{ t('au site en ligne.', 'to live site.') }}</em></h2>
      <ol ref="methode" class="etapes">
        <li v-for="([nom, texte], i) in etapes" :key="nom"><span class="numero titre" aria-hidden="true">{{ i + 1 }}</span><h3 class="titre">{{ nom }}</h3><p>{{ texte }}</p></li>
      </ol>
    </section>

    <section class="section enveloppe devis" aria-labelledby="devis">
      <h2 id="devis" class="titre grand">{{ t('Votre devis,', 'Your quote,') }} <em>{{ t('en deux choix.', 'in two choices.') }}</em></h2>
      <form class="choix" @submit.prevent>
        <label>{{ t('Votre projet', 'Your project') }}
          <select v-model="choixType"><option v-for="(o, i) in types" :key="i" :value="i">{{ o }}</option></select>
        </label>
        <label>{{ t('Pour quand', 'When') }}
          <select v-model="choixDelai"><option v-for="(o, i) in delais" :key="i" :value="i">{{ o }}</option></select>
        </label>
        <a class="bouton plein" :href="lienDevis" target="_blank" rel="noopener">{{ t('Écrire sur WhatsApp', 'Message on WhatsApp') }}</a>
      </form>
      <p class="intro">{{ t('Ou appelez le', 'Or call') }} <a :href="tel">{{ affiche }}</a>.</p>
    </section>

    <section class="section enveloppe" aria-labelledby="questions">
      <p class="etiquette repere">FAQ</p>
      <h2 id="questions" class="titre grand">{{ t('Questions', 'Frequently asked') }} <em>{{ t('fréquentes.', 'questions.') }}</em></h2>
      <div class="faq">
        <details v-for="([q, r], i) in faq" :key="q" :open="i === 0"><summary class="titre">{{ q }}</summary><p>{{ r }}</p></details>
      </div>
    </section>

    <section v-if="lectures.length" class="section enveloppe" aria-labelledby="lire">
      <p class="etiquette repere">Blog</p>
      <h2 id="lire" class="titre grand">{{ t('À lire', 'Further reading') }} <em>{{ t('sur le blog.', 'on the blog.') }}</em></h2>
      <ul class="lectures">
        <li v-for="a in lectures" :key="a.lien"><a :href="a.lien" target="_blank" rel="noopener"><span class="titre">{{ a.titre }}</span><span>{{ a.resume }}</span></a></li>
      </ul>
    </section>

    <Contact />
  </main>
</template>

<style scoped>
.tete { padding-top: calc(var(--etat) + 120px); padding-bottom: clamp(48px, 8vw, 120px); background: radial-gradient(ellipse 60% 55% at 80% 30%, rgba(137, 148, 228, .16), transparent 70%); }
.ariane { color: var(--doux); margin-bottom: 28px; }
.ariane a { color: var(--clair); display: inline-flex; align-items: center; min-height: 44px; }
.geant { font-size: clamp(48px, 9vw, 160px); max-width: 12ch; text-wrap: balance; }
.chapeau { max-width: 44ch; margin-top: 28px; color: var(--doux); font-size: clamp(18px, 1.6vw, 24px); }
.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
.bouton { display: inline-flex; align-items: center; min-height: 52px; padding: 0 26px; border-radius: 999px; font-weight: 700; }
.plein { background: var(--cuivre); color: var(--nuit); }
.plein:hover { background: var(--cuivre-clair); }
.vide { background: rgba(243, 238, 229, .1); color: var(--clair); }
.vide:hover { background: rgba(243, 238, 229, .18); }
.clients { margin-top: 40px; color: var(--doux); max-width: 70ch; }
.grand { font-size: clamp(36px, 5vw, 84px); max-width: 14ch; text-wrap: balance; margin-bottom: clamp(28px, 4vw, 56px); }
.intro { max-width: 56ch; color: var(--doux); margin: -12px 0 32px; }
.options { margin: 32px 0 0; }
.intro a { display: inline-flex; align-items: center; min-height: 44px; color: var(--cuivre-clair); font-weight: 700; }
.grille { list-style: none; padding: 0; margin: 0; display: grid; gap: clamp(16px, 2.4vw, 32px); }
.trois { grid-template-columns: repeat(3, 1fr); }
.quatre { grid-template-columns: repeat(4, 1fr); }
.bloc, .formule { display: grid; gap: 12px; align-content: start; padding: clamp(22px, 2.4vw, 32px); border-radius: 16px; background: var(--papier); }
.bloc h3, .formule h3 { font-size: clamp(22px, 1.9vw, 30px); }
.bloc p, .formule p { color: var(--doux); }
.formule ul { margin: 0; padding-left: 18px; color: var(--clair); display: grid; gap: 6px; }
.lien { display: inline-flex; align-items: center; min-height: 44px; color: var(--cuivre-clair); font-weight: 700; }
.lien:hover { text-decoration: underline; }
.raisons { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(20px, 3vw, 48px); }
.raisons li { display: grid; gap: 14px; align-content: start; }
.raisons h3 { font-size: clamp(24px, 2.2vw, 34px); margin-bottom: 10px; }
.raisons p, .etapes p { color: var(--doux); }
.numero { color: var(--cuivre-clair); font-style: italic; font-size: clamp(30px, 3vw, 48px); }
.projet { display: grid; gap: 10px; color: var(--clair); }
.projet .image { display: block; aspect-ratio: 16 / 9.4; border-radius: 14px; overflow: hidden; background: var(--papier); }
.projet img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: transform .6s cubic-bezier(.2, .8, .2, 1); }
.projet:hover img { transform: scale(1.04); }
.projet .nom { font-size: clamp(22px, 1.9vw, 30px); }
.projet:hover .nom { color: var(--cuivre-clair); }
.projet .resume { color: var(--doux); font-size: 16px; }
.plus { margin-top: 24px; }
/* La première réalisation est affichée en grand ; les autres l'entourent. */
@media (min-width: 901px) { .vitrine .projet:first-child { grid-column: span 2; grid-row: span 2; align-content: start; } .vitrine .projet:first-child .nom { font-size: clamp(30px, 3vw, 48px); } }
/* Méthode : une ligne relie les étapes et se remplit avec le défilement ; les étapes passées sont en cuivre. */
@media (min-width: 1101px) {
  .etapes { position: relative; padding-top: 28px; }
  .etapes::before, .etapes::after { content: ""; position: absolute; inset: 0 0 auto; height: 2px; background: var(--trait); }
  .etapes::after { background: var(--cuivre-clair); transform-origin: 0 50%; transform: scaleX(var(--p, 1)); }
  .etapes .numero { transition: color .25s; }
  .etapes.suivi li:not(.fait) .numero { color: var(--doux); }
}
.etapes { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(5, 1fr); gap: clamp(16px, 2vw, 28px); counter-reset: e; }
.etapes li { display: grid; gap: 10px; align-content: start; }
.etapes h3 { font-size: clamp(22px, 1.8vw, 28px); }
.devis { border-radius: 24px; background: var(--surface); padding-block: clamp(48px, 7vw, 96px); }
.choix { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 16px; margin-bottom: 24px; }
.choix label { display: grid; gap: 8px; font-weight: 700; flex: 1 1 220px; }
.choix select { min-height: 52px; padding: 0 14px; border: 1px solid var(--trait); border-radius: 12px; background: var(--papier); color: var(--clair); font: 400 16px var(--texte); }
.faq { display: grid; gap: 8px; max-width: 900px; }
.faq details { border-radius: 14px; background: var(--papier); padding: 0 24px; }
.faq summary { display: flex; align-items: center; min-height: 64px; cursor: pointer; font-size: clamp(20px, 1.7vw, 26px); list-style: none; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary::after { content: "+"; margin-left: auto; width: 44px; text-align: center; flex: none; color: var(--cuivre-clair); font-family: var(--texte); transition: rotate .25s; }
.faq details[open] summary::after { rotate: 45deg; }
.faq summary { transition: color .25s; }
.faq summary:hover { color: var(--cuivre-clair); }
.faq p { color: var(--doux); padding-bottom: 22px; max-width: 70ch; }
.lectures { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
.lectures a { display: grid; gap: 6px; padding: 18px 0; color: var(--clair); }
.lectures .titre { font-size: clamp(22px, 2vw, 32px); }
.lectures a:hover .titre { color: var(--cuivre-clair); }
.lectures a span:last-child { color: var(--doux); }
@media (max-width: 1100px) { .quatre { grid-template-columns: repeat(2, 1fr); } .etapes { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 900px) { .trois, .raisons { grid-template-columns: 1fr; } }
@media (max-width: 600px) { .quatre, .etapes { grid-template-columns: 1fr; } }
</style>
