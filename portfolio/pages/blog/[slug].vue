<script setup lang="ts">
// Page d'un billet du blog. Le texte vient de data/articles.json (dossier blog/, scripts-articles.mjs).
import billets from '~/data/articles.json'

const SITE = 'https://portfolio.houedanou.com/'
const route = useRoute()
const { langue } = useLangue()
const rang = billets.findIndex(b => b.slug === route.params.slug)
if (rang < 0) throw createError({ statusCode: 404, statusMessage: 'Billet introuvable', fatal: true })
const b = billets[rang]
const autres = billets.filter(x => x.slug !== b.slug).slice(0, 3)
const ADRESSE = SITE + 'blog/' + b.slug + '/'
const image = b.image ? (b.image.startsWith('http') ? b.image : SITE + b.image.replace(/^\//, '')) : SITE + 'partage.jpg'
const date = (d: string) => new Date(d).toLocaleDateString(langue.value === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
const minutes = Math.max(1, Math.round(b.mots / 220))

useHead({
  title: `${b.titre} | Jean Luc Houédanou`,
  meta: [
    { name: 'description', content: b.description },
    ...(b.motscles.length ? [{ name: 'keywords', content: b.motscles.join(', ') }] : []),
    { property: 'og:type', content: 'article' },
    { property: 'og:title', content: b.titre },
    { property: 'og:description', content: b.description },
    { property: 'og:url', content: ADRESSE },
    { property: 'og:image', content: image },
    { property: 'article:published_time', content: b.date },
  ],
  link: [{ rel: 'canonical', href: ADRESSE }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'BlogPosting', headline: b.titre, description: b.description, url: ADRESSE, mainEntityOfPage: ADRESSE, image,
      datePublished: b.date, dateModified: b.maj || b.date, inLanguage: 'fr', wordCount: b.mots,
      keywords: b.motscles.join(', ') || undefined,
      author: { '@id': SITE + '#moi' }, publisher: { '@id': SITE + '#moi' }, isPartOf: { '@id': SITE + 'blog/#blog' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + 'blog/' },
      { '@type': 'ListItem', position: 3, name: b.titre, item: ADRESSE },
    ] },
  ] }) }],
})
</script>

<template>
  <main class="billet-page">
    <article>
      <header class="tete enveloppe">
        <NuxtLink to="/blog/" class="etiquette retour">← Blog</NuxtLink>
        <p class="etiquette repere"><time :datetime="b.date">{{ date(b.date) }}</time> · {{ minutes }} min de lecture</p>
        <h1 class="titre grand">{{ b.titre }}</h1>
        <p class="chapeau">{{ b.description }}</p>
      </header>
      <img v-if="b.image" :src="b.image" :alt="b.titre" class="enveloppe couverture" width="1600" height="900">
      <!-- eslint-disable-next-line vue/no-v-html : texte écrit par le propriétaire dans blog/, converti au build. -->
      <div class="enveloppe corps" v-html="b.html" />
      <p class="enveloppe signature">Jean Luc Houédanou, développeur web freelance à Abidjan. <NuxtLink :to="{ path: '/', hash: '#contact' }">Parlons de votre projet</NuxtLink>.</p>
    </article>
    <nav v-if="autres.length" class="enveloppe autres" aria-label="Autres billets">
      <p class="etiquette repere">Autres billets</p>
      <NuxtLink v-for="a in autres" :key="a.slug" :to="'/blog/' + a.slug + '/'" class="titre autre">{{ a.titre }}</NuxtLink>
    </nav>
    <Contact />
  </main>
</template>

<style scoped>
.tete { padding-top: calc(var(--etat) + clamp(96px, 11vw, 150px)); padding-bottom: clamp(24px, 3vw, 40px); max-width: 1100px; }
.retour { display: inline-flex; align-items: center; min-height: 44px; color: var(--doux); margin-bottom: clamp(16px, 3vw, 44px); }
.retour:hover { color: var(--clair); }
.grand { font-size: clamp(38px, 5.6vw, 92px); text-wrap: balance; }
.chapeau { margin-top: clamp(18px, 2.4vw, 32px); font: 300 clamp(20px, 2vw, 30px)/1.3 var(--titre); color: var(--doux); max-width: 40ch; }
.couverture { display: block; width: 100%; max-width: 1100px; height: auto; border-radius: 12px; box-sizing: border-box; }
.corps { max-width: calc(68ch + 2 * var(--bord)); padding-block: clamp(32px, 4vw, 56px); font-size: clamp(18px, 1.3vw, 20px); line-height: 1.65; }
.corps :deep(h2) { font: 400 clamp(28px, 2.6vw, 40px)/1.15 var(--titre); margin: 1.8em 0 .6em; }
.corps :deep(h3) { font-size: 1.15em; font-weight: 700; margin: 1.4em 0 .4em; }
.corps :deep(p), .corps :deep(ul), .corps :deep(ol), .corps :deep(blockquote) { margin: 0 0 1.1em; }
.corps :deep(a) { color: var(--cuivre-clair); text-decoration: underline; }
.corps :deep(img) { max-width: 100%; height: auto; border-radius: 10px; }
.corps :deep(blockquote) { padding-left: 1em; color: var(--doux); }
.corps :deep(pre) { overflow-x: auto; padding: 16px; border-radius: 10px; background: var(--papier); }
.signature { max-width: 68ch; color: var(--doux); padding-bottom: clamp(40px, 6vw, 90px); }
.signature a { color: var(--cuivre-clair); }
.autres { display: grid; gap: 14px; padding-bottom: clamp(48px, 7vw, 110px); }
.autre { font-size: clamp(24px, 2.4vw, 36px); color: var(--clair); }
.autre:hover { color: var(--cuivre-clair); }
</style>
