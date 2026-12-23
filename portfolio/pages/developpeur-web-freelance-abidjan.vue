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

const { t, tp, infos, accueil, chinois } = useLangue()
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
const resume = (p: (typeof tous)[number]) => tp(p, 'description')

const inclus = computed(() => [
  [t('Une adresse de test', 'A test address'), t('Vous ouvrez le site pendant que je le construis, et vous me dites ce qui ne va pas.', 'You open the site while I build it, and you tell me what is wrong.')],
  [t('Un site qui marche au téléphone', 'A site that works on phones'), t('Je commence par l’écran du téléphone, puis j’adapte à l’ordinateur.', 'I start with the phone screen, then adapt it to the computer.')],
  [t('Les bases du référencement', 'SEO basics'), t('Je remplis les titres, les descriptions, les données structurées et le sitemap que Google lit.', 'I fill in the titles, descriptions, structured data and sitemap that Google reads.')],
  [t('WhatsApp et appel', 'WhatsApp and calls'), t('Vos clients vous écrivent ou vous appellent d’un bouton. Le formulaire bloque le spam.', 'Your customers message or call you with one button. The form blocks spam.')],
  [t('Un accès pour vos équipes', 'Access for your team'), t('Vous changez vos textes et vos images vous-même. Je vous montre comment faire.', 'You change your texts and images yourself. I show you how.')],
  [t('La mise en ligne', 'The launch'), t('Je publie le site sur votre nom de domaine et je le vérifie sur téléphone et sur ordinateur.', 'I publish the site on your domain name and check it on phone and computer.')],
])

const raisons = computed(() => [
  [t('Je suis à Abidjan', 'I am in Abidjan'), t('On peut se voir, s’appeler ou s’écrire sur WhatsApp. Vous parlez directement à celui qui fait votre site.', 'We can meet, call or message on WhatsApp. You talk directly to the person making your site.')],
  [t('Vous pouvez voir mon travail', 'You can see my work'), t('J’ai fait des sites, des applications et des jeux pour CIPREL, Castel Afrique, Soboa, Dinor, Vodacom et FeexPay. Les liens sont plus bas.', 'I have made websites, apps and games for CIPREL, Castel Afrique, Soboa, Dinor, Vodacom and FeexPay. The links are below.')],
  [t('Une seule personne du début à la fin', 'One person from start to finish'), t('Je dessine, je code et je mets en ligne. Je fais ce métier depuis plusieurs années.', 'I design, code and launch. I have been doing this job for several years.')],
])

const formules = computed(() => [
  { nom: t('Site vitrine', 'Showcase website'), cible: t('Présenter votre entreprise et être trouvé sur Google.', 'Present your company and be found on Google.'), liste: [t('Maquette Figma en option', 'Optional Figma mockup'), t('Pages adaptées au téléphone', 'Phone-ready pages'), t('Référencement de base', 'SEO basics'), t('WhatsApp et formulaire', 'WhatsApp and form')], message: ['un site vitrine', 'a showcase website'] },
  { nom: t('Application web', 'Web app'), cible: t('Gérer une activité : RH, CRM terrain, plateforme par abonnement.', 'Run a business: HR, field CRM, subscription platform.'), liste: [t('Comptes et rôles', 'Accounts and roles'), t('Tableaux de bord', 'Dashboards'), t('Vue, Nuxt ou Laravel', 'Vue, Nuxt or Laravel'), t('Hébergement sécurisé', 'Secure hosting')], message: ['une application web', 'a web app'] },
  { nom: t('Application mobile ou jeu', 'Mobile app or game'), cible: t('Une application installable, un quiz ou un jeu pour un salon ou une campagne.', 'An installable app, a quiz or a game for a trade show or campaign.'), liste: [t('Application installable (PWA)', 'Installable app (PWA)'), t('Jeux et quiz de marque', 'Branded games and quizzes'), t('Classements et points', 'Leaderboards and points'), t('Fonctionne hors ligne si besoin', 'Works offline if needed')], message: ['une application mobile ou un jeu', 'a mobile app or a game'] },
  { nom: t('Maintenance', 'Maintenance'), cible: t('Garder un site existant à jour, rapide et en sécurité.', 'Keep an existing site up to date, fast and secure.'), liste: [t('Mises à jour', 'Updates'), t('Sauvegardes', 'Backups'), t('Corrections', 'Fixes'), t('Suivi des serveurs Linux', 'Linux server monitoring')], message: ['la maintenance de mon site', 'maintenance for my website'] },
])
// Message WhatsApp fait de morceaux [français, anglais]. En chinois, la version française suit : je peux lire la demande.
const ecrire = (...morceaux: string[][]) => {
  const fr = `Bonjour Jean Luc, j’ai vu votre page « Engager un développeur freelance à Abidjan ». Je voudrais ${morceaux.map(m => m[0]).join(', ')}.`
  const chinoise = morceaux.map(m => t(m[0], m[1])).join('，')
  return 'https://wa.me/' + numero + '?text=' + encodeURIComponent(t(fr,
    `Hello Jean Luc, I saw your “Hire a freelance developer in Abidjan” page. I would like ${morceaux.map(m => m[1]).join(', ')}.`,
    `您好 Jean Luc，我看了您的“聘请自由开发者”页面。我的需求：${chinoise}。\n\n(${fr})`,
    `你好 Jean Luc，我睇咗你嘅「請自由身開發者」頁面。我想要：${chinoise}。\n\n(${fr})`))
}

const etapes = computed(() => [
  [t('On en parle', 'We talk'), t('Sur WhatsApp, en visio ou autour d’un café à Abidjan. Vous me dites ce qu’il vous faut, pour quand et avec quel budget.', 'On WhatsApp, by video call or over coffee in Abidjan. You tell me what you need, by when and with what budget.')],
  [t('Je vous envoie un devis', 'I send you a quote'), t('Si vous prenez la maquette, je dessine ensuite les écrans et vous les validez.', 'If you take the mockup, I then draw the screens and you approve them.')],
  [t('Je code', 'I code'), t('Vous suivez le travail sur l’adresse de test et vous me faites vos remarques.', 'You follow the work on the test address and send me your comments.')],
  [t('Je mets en ligne', 'I launch it'), t('Le site passe sur votre nom de domaine, avec les bases du référencement. Je vous montre comment le modifier.', 'The site moves to your domain name, with the SEO basics. I show you how to edit it.')],
  [t('Suivi, en option', 'Follow-up, optional'), t('Je peux entretenir le site chaque mois, ou ajouter des pages quand vous en avez besoin.', 'I can maintain the site every month, or add pages when you need them.')],
])

// Devis express : le message WhatsApp se prépare avec deux choix.
const types = computed(() => formules.value.map(f => f.message))
const delais = [['ce mois-ci', 'this month'], ['dans 2 à 3 mois', 'in 2 to 3 months'], ['sans date fixée', 'with no set date']]
const choixType = ref(0)
const choixDelai = ref(0)
const lienDevis = computed(() => ecrire(types.value[choixType.value], delais[choixDelai.value]))

const faq = computed(() => [
  [t('Combien coûte un site web à Abidjan ?', 'How much does a website cost in Abidjan?'), t(`Un site web ou une refonte commence à ${fcfa(TARIFS.site)}, un site sur mesure avec maquette à ${fcfa(TARIFS.surMesure)}, jusqu’à 5 pages. Le prix monte avec le nombre de pages et les fonctions : comptes, paiement, deuxième langue. Le devis est gratuit et ne vous engage pas.`, `A website or redesign starts at ${fcfa(TARIFS.site)}, a custom build with mockup at ${fcfa(TARIFS.surMesure)}, up to 5 pages. The price goes up with the number of pages and the features: accounts, payment, second language. The quote is free and does not commit you.`,
    `网站制作或改版最低 ${fcfa(TARIFS.site)}，含设计稿的定制网站最低 ${fcfa(TARIFS.surMesure)}，都是最多 5 页。页面和功能越多，价格越高，例如账号、支付、第二种语言。报价免费，您没有任何义务。`,
    `網站製作或者改版最低 ${fcfa(TARIFS.site)}，連設計稿嘅度身訂造網站最低 ${fcfa(TARIFS.surMesure)}，都係最多 5 頁。頁數同功能越多，價錢越高，例如戶口、付款、第二種語言。報價免費，唔使一定要做。`)],
  [t('Travaillez-vous seulement à Abidjan ?', 'Do you only work in Abidjan?'), t('Non. J’habite Abidjan, mais j’ai aussi des clients en RD Congo, en Afrique du Sud et en France. On travaille alors à distance.', 'No. I live in Abidjan, but I also have clients in DR Congo, South Africa and France. We then work remotely.')],
  [t('Avec quelles technologies travaillez-vous ?', 'Which technologies do you use?'), t('Vue, Nuxt, Laravel et PHP le plus souvent. WordPress quand il suffit. Figma pour les maquettes, Docker et Linux pour les serveurs.', 'Vue, Nuxt, Laravel and PHP most of the time. WordPress when it is enough. Figma for mockups, Docker and Linux for servers.')],
  [t('Mon site sera-t-il visible sur Google ?', 'Will my site show up on Google?'), t('Je mets en place les bases : titres, descriptions, données structurées, sitemap et version téléphone.', 'I set up the basics: titles, descriptions, structured data, sitemap and a phone version.')],
  [t('Pouvez-vous reprendre un site existant ?', 'Can you take over an existing site?'), t('Oui. Je peux corriger des erreurs, ajouter des pages, refaire le site ou l’entretenir chaque mois.', 'Yes. I can fix errors, add pages, rebuild the site or maintain it every month.')],
  [t('Comment vous contacter ?', 'How do I reach you?'), t(`Sur WhatsApp ou par téléphone au ${affiche}, ou avec le formulaire en bas de cette page.`, `On WhatsApp or by phone at ${affiche}, or with the form at the bottom of this page.`,
    `用 WhatsApp 或电话联系：${affiche}，也可以填写本页底部的表单。`,
    `用 WhatsApp 或者電話搵我：${affiche}，亦可以填呢頁最底嘅表格。`)],
])

// Articles du blog qui parlent du métier à Abidjan, s'il y en a dans les derniers articles.
const lectures = articles.filter(a => /abidjan|freelance/i.test(a.titre + a.resume)).slice(0, 3)

const titre = 'Engager un développeur freelance à Abidjan : méthode et devis'
const description = 'Engager un développeur freelance à Abidjan : ce qui est inclus, les étapes du projet, la reprise d’un site existant et la maintenance. Devis gratuit sur WhatsApp.'
useHead({
  title: () => t(titre, titre, '聘请阿比让自由开发者：工作方法与报价', '請阿比讓自由身開發者：工作方法同報價'),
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
  <main :lang="infos.html" ref="page" class="service">
    <header class="tete enveloppe">
      <nav class="ariane etiquette" :aria-label="t('Fil d’Ariane', 'Breadcrumb')"><NuxtLink :to="accueil">{{ t('Accueil', 'Home') }}</NuxtLink> / <span>{{ t('Engager un développeur freelance', 'Hire a freelance developer') }}</span></nav>
      <h1 class="titre geant">{{ t('Engager un développeur freelance', 'Hire a freelance developer') }} <em>{{ t('à Abidjan.', 'in Abidjan.') }}</em></h1>
      <p class="chapeau">{{ t('Je crée des sites et des applications web pour les entreprises d’Abidjan et de Côte d’Ivoire. Voici comment je travaille, ce qui est inclus et ce que ça coûte.', 'I build websites and web apps for companies in Abidjan and Côte d’Ivoire. Here is how I work, what is included and what it costs.') }}</p>
      <div class="actions">
        <a class="bouton plein" :href="ecrire(['un devis pour mon projet', 'a quote for my project'])" target="_blank" rel="noopener">{{ t('Demander un devis sur WhatsApp', 'Get a quote on WhatsApp') }}</a>
        <a class="bouton vide" href="#realisations">{{ t('Voir les réalisations', 'See the work') }}</a>
      </div>
      <p class="clients etiquette">{{ t('Ils m’ont confié leur projet', 'They trusted me with their project') }}{{ chinois ? '：' : ' : ' }}CIPREL, Castel Afrique, Soboa, Dinor, Vodacom, FeexPay, Friesland, Big Five</p>
    </header>

    <section class="section enveloppe" aria-labelledby="inclus">
      <p class="etiquette repere">{{ t('Prestations', 'Services') }}</p>
      <h2 id="inclus" class="titre grand">{{ t('Ce qui est inclus', 'What is included') }} <em>{{ t('dans chaque projet.', 'in every project.') }}</em></h2>
      <ul class="grille trois">
        <li v-for="[nom, texte] in inclus" :key="nom" class="bloc"><h3 class="titre">{{ nom }}</h3><p>{{ texte }}</p></li>
      </ul>
      <p class="intro options">{{ t(`En option : une maquette Figma (${fcfa(TARIFS.maquette)}, comprise dans le site sur mesure) et une langue en plus (${fcfa(TARIFS.langue)}). Après la livraison, la maintenance (hébergement, sécurité, mises à jour et sauvegardes) coûte ${fcfa(TARIFS.maintenance)} par mois.`, `Optional: a Figma mockup (${fcfa(TARIFS.maquette)}, included in the custom build) and an extra language (${fcfa(TARIFS.langue)}). After delivery, maintenance (hosting, security, updates and backups) costs ${fcfa(TARIFS.maintenance)} per month.`,
        `可选项：Figma 设计稿（${fcfa(TARIFS.maquette)}，定制网站已包含）和增加一种语言（${fcfa(TARIFS.langue)}）。交付之后，维护（托管、安全、更新和备份）每月 ${fcfa(TARIFS.maintenance)}。价格以西非法郎（FCFA）计算，1 欧元 = 655.957 西非法郎。`,
        `可以加：Figma 設計稿（${fcfa(TARIFS.maquette)}，度身訂造網站已經包咗）同多一種語言（${fcfa(TARIFS.langue)}）。交貨之後，維護（寄存、保安、更新同備份）每個月 ${fcfa(TARIFS.maintenance)}。價錢以西非法郎（FCFA）計算，1 歐元 = 655.957 西非法郎。`) }}</p>
    </section>

    <section class="section enveloppe" aria-labelledby="pourquoi">
      <p class="etiquette repere">{{ t('Pourquoi moi', 'Why me') }}</p>
      <h2 id="pourquoi" class="titre grand">{{ t('Vous parlez à la personne', 'You talk to the person') }} <em>{{ t('qui code.', 'who codes.') }}</em></h2>
      <ol class="raisons">
        <li v-for="([nom, texte], i) in raisons" :key="nom"><span class="numero titre" aria-hidden="true">0{{ i + 1 }}</span><div><h3 class="titre">{{ nom }}</h3><p>{{ texte }}</p></div></li>
      </ol>
    </section>

    <section class="section enveloppe" aria-labelledby="formules">
      <p class="etiquette repere">{{ t('Formules', 'Packages') }}</p>
      <h2 id="formules" class="titre grand">{{ t('Ce que vous pouvez', 'What you can') }} <em>{{ t('me demander.', 'ask me for.') }}</em></h2>
      <p class="intro">{{ t('On parle d’abord de votre projet. Je compte ensuite les pages et les fonctions, et je vous envoie un devis gratuit, sans engagement.', 'We talk about your project first. Then I count the pages and features, and send you a free quote, with no commitment.') }}</p>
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
      <NuxtLink :to="{ path: accueil, hash: '#projets' }" class="lien plus">{{ t('Tous les projets', 'All projects') }}</NuxtLink>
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
          <select v-model="choixType"><option v-for="(o, i) in types" :key="i" :value="i">{{ t(o[0], o[1]) }}</option></select>
        </label>
        <label>{{ t('Pour quand', 'When') }}
          <select v-model="choixDelai"><option v-for="(o, i) in delais" :key="i" :value="i">{{ t(o[0], o[1]) }}</option></select>
        </label>
        <a class="bouton plein" :href="lienDevis" target="_blank" rel="noopener">{{ t('Écrire sur WhatsApp', 'Message on WhatsApp') }}</a>
      </form>
      <p class="intro">{{ t('Ou appelez le', 'Or call') }} <a :href="tel">{{ affiche }}</a>{{ chinois ? '。' : '.' }}</p>
    </section>

    <section class="section enveloppe" aria-labelledby="questions">
      <p class="etiquette repere">{{ t('FAQ', 'FAQ') }}</p>
      <h2 id="questions" class="titre grand">{{ t('Questions', 'Frequently asked') }} <em>{{ t('fréquentes.', 'questions.') }}</em></h2>
      <div class="faq">
        <details v-for="([q, r], i) in faq" :key="q" :open="i === 0"><summary class="titre">{{ q }}</summary><p>{{ r }}</p></details>
      </div>
    </section>

    <section v-if="lectures.length" class="section enveloppe" aria-labelledby="lire">
      <p class="etiquette repere">{{ t('Blog', 'Blog') }}</p>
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
