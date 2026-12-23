<script setup lang="ts">
// Blog du portfolio. Pas de lien dans le menu : la page est trouvée par les moteurs de recherche (sitemap).
// Les billets viennent de data/articles.json (scripts-articles.mjs, dossier blog/).
// En dessous, les derniers articles de houedanou.com (data/blog.json).
import billets from '~/data/articles.json'
import externes from '~/data/blog.json'

const SITE = 'https://portfolio.houedanou.com/'
const ADRESSE = SITE + 'blog/'
const { langue } = useLangue()
const date = (d: string) => new Date(d).toLocaleDateString(langue.value === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Abidjan' })
const minutes = (m: number) => Math.max(1, Math.round(m / 220))
const titre = 'Blog : conseils pour votre site web en Côte d’Ivoire | Jean Luc Houédanou'
const description = 'Conseils pour votre site web en Côte d’Ivoire, par Jean Luc Houédanou, développeur à Abidjan : création de site web, prix, hébergement, SEO et applications web pour les entreprises de Côte d’Ivoire.'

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
  link: [
    { rel: 'canonical', href: ADRESSE },
    { rel: 'alternate', type: 'application/rss+xml', title: 'Blog de Jean Luc Houédanou', href: ADRESSE + 'rss.xml' },
  ],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'Blog', '@id': ADRESSE + '#blog', name: 'Blog de Jean Luc Houédanou', url: ADRESSE, description, inLanguage: 'fr',
      author: { '@id': SITE + '#moi' }, publisher: { '@id': SITE + '#moi' },
      about: [{ '@type': 'Thing', name: 'Développement web' }, { '@type': 'Place', name: 'Abidjan, Côte d’Ivoire' }],
      blogPost: billets.map(b => ({ '@type': 'BlogPosting', '@id': ADRESSE + b.slug + '/#billet', headline: b.titre, description: b.description, url: ADRESSE + b.slug + '/', datePublished: b.date, dateModified: b.maj || b.date, keywords: b.motscles.join(', '), author: { '@id': SITE + '#moi' } })) },
    { '@type': 'ItemList', itemListElement: billets.map((b, i) => ({ '@type': 'ListItem', position: i + 1, url: ADRESSE + b.slug + '/', name: b.titre })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: ADRESSE },
    ] },
  ] }) }],
})
</script>

<template>
  <main lang="fr" class="blog-page">
    <header class="tete enveloppe">
      <NuxtLink to="/" class="etiquette retour">← Accueil</NuxtLink>
      <p class="etiquette repere">Blog</p>
      <h1 class="titre grand">Conseils pour votre site web <em>en Côte d’Ivoire.</em></h1>
      <p class="intro">Je conçois des sites et des applications web pour les entreprises de Côte d’Ivoire. Ici, j’explique ce que je fais au quotidien : créer un site web à Abidjan, choisir un hébergement, être trouvé sur Google, faire vivre un projet après sa mise en ligne.</p>
    </header>

    <section class="enveloppe liste" aria-labelledby="billets">
      <h2 id="billets" class="etiquette repere">Billets</h2>
      <ol v-if="billets.length" class="billets">
        <li v-for="b in billets" :key="b.slug">
          <NuxtLink :to="'/blog/' + b.slug + '/'" class="billet">
            <span class="etiquette meta"><time :datetime="b.date">{{ date(b.date) }}</time><span>{{ minutes(b.mots) }} min de lecture</span></span>
            <span class="titre nom">{{ b.titre }}</span>
            <span class="resume">{{ b.description }}</span>
            <span class="etiquette lire">Lire le billet →</span>
          </NuxtLink>
        </li>
      </ol>
      <p v-else class="vide">Les premiers billets arrivent très bientôt.</p>
    </section>

    <section class="enveloppe liste" aria-labelledby="ailleurs">
      <h2 id="ailleurs" class="etiquette repere">Aussi sur houedanou.com</h2>
      <ul class="billets">
        <li v-for="a in externes" :key="a.lien">
          <a :href="a.lien" target="_blank" rel="noopener" class="billet">
            <time class="etiquette" :datetime="a.date">{{ date(a.date) }}</time>
            <span class="titre nom">{{ a.titre }}</span>
            <span class="resume">{{ a.resume }}</span>
          </a>
        </li>
      </ul>
    </section>
    <Contact />
  </main>
</template>

<style scoped>
.tete { padding-top: calc(var(--etat) + clamp(96px, 11vw, 150px)); padding-bottom: clamp(32px, 4vw, 56px); }
.retour { display: inline-flex; align-items: center; min-height: 44px; color: var(--doux); margin-bottom: clamp(16px, 3vw, 44px); }
.retour:hover { color: var(--clair); }
.grand { font-size: clamp(44px, 7vw, 120px); max-width: 16ch; text-wrap: balance; }
.intro { max-width: 60ch; margin-top: clamp(20px, 3vw, 40px); color: var(--doux); font-size: clamp(18px, 1.4vw, 21px); line-height: 1.5; }
.liste { padding-bottom: clamp(48px, 7vw, 110px); }
.billets { list-style: none; margin: 0; padding: 0; display: grid; }
.billet { display: grid; gap: 10px; padding-block: clamp(20px, 2.4vw, 32px); border-top: 1px solid var(--trait); color: var(--clair); }
.billet time { color: var(--doux); }
.meta { display: flex; flex-wrap: wrap; gap: 6px 14px; color: var(--doux); }
.lire { color: var(--cuivre-clair); }
.nom { font-size: clamp(26px, 2.6vw, 42px); line-height: 1.1; }
.billet:hover .nom { color: var(--cuivre-clair); }
.resume { color: var(--doux); max-width: 70ch; font-size: clamp(16px, 1.15vw, 18px); line-height: 1.55; }
.nom { max-width: 28ch; text-wrap: balance; }
.vide { color: var(--doux); }
</style>
