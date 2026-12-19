<script setup lang="ts">
// Page d'un billet du blog. Le texte vient de data/billets/<slug>.json (dossier blog/, scripts-articles.mjs) :
// la page ne charge que son propre billet. La liste (data/articles.json) sert aux billets liés.
import liste from '~/data/articles.json'

type Billet = { slug: string, titre: string, description: string, date: string, maj?: string, image: string, motscles: string[], mots: number, sommaire: { id: string, texte: string }[], html: string }
const fichiers = import.meta.glob<{ default: Billet }>('../../data/billets/*.json')

const SITE = 'https://portfolio.houedanou.com/'
const AUTEUR = { '@type': 'Person', '@id': SITE + '#moi', name: 'Jean Luc Houédanou', url: SITE, jobTitle: 'Développeur web freelance', address: { '@type': 'PostalAddress', addressLocality: 'Abidjan', addressCountry: 'CI' } }
const route = useRoute()
const charger = fichiers[`../../data/billets/${route.params.slug}.json`]
if (!charger) throw createError({ statusCode: 404, statusMessage: 'Billet introuvable', fatal: true })
const b = (await charger()).default

const ADRESSE = SITE + 'blog/' + b.slug + '/'
const image = b.image ? (b.image.startsWith('http') ? b.image : SITE + b.image.replace(/^\//, '')) : SITE + 'partage.jpg'
const date = (d: string) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
const minutes = Math.max(1, Math.round(b.mots / 220))
const majVisible = b.maj && b.maj.slice(0, 10) !== b.date.slice(0, 10)

// Billets liés : ceux qui partagent le plus de mots clés (hors le mot clé commun à tous).
const commun = 'développeur web freelance abidjan'
const cles = (m: string[]) => m.map(x => x.toLowerCase()).filter(x => x !== commun)
const miens = new Set(cles(b.motscles))
const lies = liste.filter(x => x.slug !== b.slug)
  .map(x => ({ ...x, score: cles(x.motscles).filter(k => miens.has(k) || [...miens].some(m => m.split(' ').some(w => w.length > 4 && k.includes(w)))).length }))
  .sort((x, y) => y.score - x.score).slice(0, 3)

// Titre : le mot clé du site s'ajoute quand la place le permet (Google coupe vers 60 à 65 caractères).
const suffixe = ' | Développeur web freelance Abidjan'
const titrePage = (b.titre + suffixe).length <= 70 ? b.titre + suffixe : b.titre + ' | Jean Luc Houédanou'

useHead({
  title: titrePage,
  meta: [
    { name: 'description', content: b.description },
    { name: 'author', content: 'Jean Luc Houédanou' },
    { property: 'og:type', content: 'article' },
    { property: 'og:title', content: b.titre },
    { property: 'og:description', content: b.description },
    { property: 'og:url', content: ADRESSE },
    { property: 'og:image', content: image },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: b.titre },
    { property: 'article:published_time', content: b.date },
    { property: 'article:modified_time', content: b.maj || b.date },
    { property: 'article:author', content: SITE },
    ...b.motscles.map(k => ({ property: 'article:tag', content: k })),
    { name: 'twitter:title', content: b.titre },
    { name: 'twitter:description', content: b.description },
    { name: 'twitter:image', content: image },
  ],
  link: [
    { rel: 'canonical', href: ADRESSE },
    { rel: 'alternate', type: 'application/rss+xml', title: 'Blog de Jean Luc Houédanou', href: SITE + 'blog/rss.xml' },
  ],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'BlogPosting', '@id': ADRESSE + '#billet', headline: b.titre, description: b.description, url: ADRESSE,
      mainEntityOfPage: { '@type': 'WebPage', '@id': ADRESSE },
      image: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
      datePublished: b.date, dateModified: b.maj || b.date, inLanguage: 'fr', wordCount: b.mots, timeRequired: `PT${minutes}M`,
      keywords: b.motscles.join(', ') || undefined, author: AUTEUR, publisher: AUTEUR,
      isPartOf: { '@type': 'Blog', '@id': SITE + 'blog/#blog', name: 'Blog de Jean Luc Houédanou', url: SITE + 'blog/' },
      about: [{ '@type': 'Place', name: 'Abidjan, Côte d’Ivoire' }],
      hasPart: b.sommaire.map(s => ({ '@type': 'WebPageElement', name: s.texte, url: ADRESSE + '#' + s.id })) },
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
        <nav aria-label="Fil d’Ariane" class="ariane etiquette">
          <ol>
            <li><NuxtLink to="/">Accueil</NuxtLink></li>
            <li><NuxtLink to="/blog/">Blog</NuxtLink></li>
            <li aria-current="page">{{ b.titre }}</li>
          </ol>
        </nav>
        <p class="etiquette repere">
          <span>Par <NuxtLink to="/" rel="author">Jean Luc Houédanou</NuxtLink></span>
          <span>· <time :datetime="b.date">{{ date(b.date) }}</time></span>
          <span v-if="majVisible">· mis à jour le <time :datetime="b.maj">{{ date(b.maj!) }}</time></span>
          <span>· {{ minutes }} min de lecture</span>
        </p>
        <h1 class="titre grand">{{ b.titre }}</h1>
        <p class="chapeau">{{ b.description }}</p>
      </header>

      <div class="enveloppe mise">
        <aside v-if="b.sommaire.length > 1" class="sommaire" aria-labelledby="sommaire-titre">
          <details open>
            <summary id="sommaire-titre" class="etiquette">Sommaire</summary>
            <ol>
              <li v-for="s in b.sommaire" :key="s.id"><a :href="'#' + s.id">{{ s.texte }}</a></li>
            </ol>
          </details>
        </aside>
        <div>
          <img v-if="b.image" :src="b.image" :alt="b.titre" class="couverture" width="1200" height="630">
          <!-- Texte écrit par le propriétaire dans blog/, converti en HTML au build (scripts-articles.mjs). -->
          <div class="corps" v-html="b.html" />
          <aside class="auteur" aria-label="À propos de l’auteur">
            <p class="titre nom-auteur">Jean Luc Houédanou</p>
            <p>Développeur web freelance à Abidjan. Je conçois, développe et héberge des sites et des applications web pour les entreprises de Côte d’Ivoire et d’ailleurs : Vue, Nuxt, Laravel, WordPress.</p>
            <p class="liens-auteur">
              <NuxtLink :to="{ path: '/', hash: '#projets' }">Voir mes projets</NuxtLink>
              <NuxtLink :to="{ path: '/', hash: '#services' }">Mes services</NuxtLink>
              <NuxtLink to="/creation-site-web/">Tarifs et devis</NuxtLink>
              <NuxtLink :to="{ path: '/', hash: '#contact' }">Parlons de votre projet</NuxtLink>
            </p>
          </aside>
        </div>
      </div>
    </article>

    <nav v-if="lies.length" class="enveloppe lies" aria-labelledby="lies-titre">
      <h2 id="lies-titre" class="etiquette repere">À lire aussi</h2>
      <ul>
        <li v-for="a in lies" :key="a.slug">
          <NuxtLink :to="'/blog/' + a.slug + '/'" class="lie">
            <span class="titre nom">{{ a.titre }}</span>
            <span class="resume">{{ a.description }}</span>
          </NuxtLink>
        </li>
      </ul>
      <NuxtLink to="/blog/" class="etiquette tous">Tous les billets du blog</NuxtLink>
    </nav>
    <Contact />
  </main>
</template>

<style scoped>
.tete { padding-top: calc(var(--etat) + clamp(96px, 11vw, 150px)); padding-bottom: clamp(24px, 3vw, 40px); max-width: 1180px; }
.ariane ol { display: flex; flex-wrap: wrap; gap: 6px 10px; margin: 0 0 clamp(20px, 3vw, 40px); padding: 0; color: var(--doux); }
.ariane li { display: flex; align-items: center; gap: 10px; min-height: 44px; }
.ariane li + li::before { content: "/"; opacity: .5; }
.ariane li[aria-current]::before { margin-right: 10px; }
.ariane li[aria-current] { max-width: 38ch; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: block; line-height: 44px; }
.ariane a:hover { color: var(--clair); }
.repere { flex-wrap: wrap; gap: 6px 8px; }
.repere a { color: var(--clair); }
.grand { font-size: clamp(36px, 5.4vw, 88px); line-height: 1.02; text-wrap: balance; }
.chapeau { margin-top: clamp(18px, 2.4vw, 32px); font: 300 clamp(20px, 1.9vw, 28px)/1.35 var(--titre); color: var(--doux); max-width: 46ch; }

/* Mise en page : texte à gauche, sommaire collant à droite sur grand écran ; sommaire repliable au-dessus sur mobile. */
.mise { display: grid; grid-template-columns: minmax(0, 68ch) minmax(220px, 300px); justify-content: space-between; gap: clamp(32px, 6vw, 96px); padding-top: clamp(16px, 2vw, 32px); }
.mise > div { grid-column: 1; grid-row: 1; }
.sommaire { grid-column: 2; grid-row: 1; align-self: start; position: sticky; top: calc(var(--etat) + 96px); padding-top: clamp(32px, 4vw, 56px); }
.sommaire summary { color: var(--doux); cursor: pointer; min-height: 44px; display: flex; align-items: center; }
.sommaire ol { list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 4px; counter-reset: s; }
.sommaire li a { display: block; padding: 6px 0; color: var(--doux); font-size: 15px; line-height: 1.35; }
.sommaire li a:hover { color: var(--cuivre-clair); }

.couverture { display: block; width: 100%; height: auto; border-radius: 12px; margin-top: clamp(24px, 3vw, 40px); }
.corps { padding-block: clamp(32px, 4vw, 56px); font-size: clamp(17px, 1.25vw, 19px); line-height: 1.7; color: var(--clair); }
.corps :deep(h2) { font: 400 clamp(26px, 2.4vw, 36px)/1.15 var(--titre); margin: 2em 0 .6em; scroll-margin-top: calc(var(--etat) + 90px); text-wrap: balance; }
.corps :deep(h3) { font-size: 1.1em; font-weight: 700; margin: 1.6em 0 .4em; scroll-margin-top: calc(var(--etat) + 90px); }
.corps :deep(p), .corps :deep(ul), .corps :deep(ol), .corps :deep(blockquote), .corps :deep(pre), .corps :deep(.tableau) { margin: 0 0 1.15em; }
.corps :deep(ul) { list-style: disc; padding-left: 1.3em; }
.corps :deep(ol) { list-style: decimal; padding-left: 1.5em; }
.corps :deep(li) { margin-bottom: .45em; padding-left: .2em; }
.corps :deep(li::marker) { color: var(--cuivre-clair); }
.corps :deep(strong) { font-weight: 700; }
.corps :deep(a) { color: var(--cuivre-clair); text-decoration: underline; text-underline-offset: 3px; }
.corps :deep(a:hover) { color: var(--clair); }
.corps :deep(img) { max-width: 100%; height: auto; border-radius: 10px; }
.corps :deep(blockquote) { padding: 4px 0 4px 1.1em; box-shadow: inset 3px 0 0 var(--cuivre); color: var(--doux); }
.corps :deep(:not(pre) > code) { padding: .1em .35em; border-radius: 5px; background: var(--papier); font-size: .9em; overflow-wrap: anywhere; }
.corps :deep(pre) { overflow-x: auto; padding: 16px 18px; border-radius: 10px; background: var(--papier); font-size: 15px; line-height: 1.55; }
.corps :deep(.tableau) { overflow-x: auto; }
.corps :deep(table) { width: 100%; border-collapse: collapse; font-size: .92em; }
.corps :deep(th), .corps :deep(td) { padding: 10px 12px; text-align: left; vertical-align: top; box-shadow: inset 0 -1px 0 var(--trait); }
.corps :deep(th) { font-weight: 700; color: var(--doux); }

.auteur { display: grid; gap: 10px; padding: clamp(20px, 2.4vw, 32px); border-radius: 14px; background: var(--papier); margin-bottom: clamp(48px, 7vw, 100px); }
.nom-auteur { font-size: clamp(24px, 2vw, 30px); }
.auteur p { color: var(--doux); }
.liens-auteur { display: flex; flex-wrap: wrap; gap: 4px 20px; }
.liens-auteur a { display: inline-flex; align-items: center; min-height: 44px; color: var(--cuivre-clair); font-weight: 700; }

.lies { padding-bottom: clamp(48px, 7vw, 110px); }
.lies ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(16px, 2.4vw, 36px); }
.lie { display: grid; gap: 10px; padding-top: 20px; box-shadow: inset 0 1px 0 var(--trait); color: var(--clair); }
.lie .nom { font-size: clamp(22px, 1.8vw, 28px); line-height: 1.15; }
.lie:hover .nom { color: var(--cuivre-clair); }
.resume { color: var(--doux); font-size: 16px; }
.tous { display: inline-flex; align-items: center; min-height: 44px; margin-top: clamp(20px, 3vw, 36px); color: var(--cuivre-clair); }

@media (max-width: 1000px) {
  .mise { grid-template-columns: minmax(0, 1fr); }
  .sommaire { grid-column: 1; grid-row: auto; position: static; padding-top: 0; }
  .mise > div { grid-row: auto; }
  .sommaire details { padding: 4px 16px 12px; border-radius: 12px; background: var(--papier); }
  .lies ul { grid-template-columns: 1fr; }
}
</style>
