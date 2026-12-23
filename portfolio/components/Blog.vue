<script setup lang="ts">
// Derniers articles de houedanou.com, en galerie à glisser (idée de copingwithcapitalism.com).
// Les articles viennent de data/blog.json, écrit au build par scripts-blog.mjs depuis le flux RSS.
// Une action GitHub reconstruit le site chaque jour : la liste se rafraîchit seule.
// Défilement natif (doigt, molette de côté), glisser à la souris, flèches et compteur. Rien ne bouge seul.
import articles from '~/data/blog.json'

const { t, infos } = useLangue()
const piste = ref<HTMLElement | null>(null)
const racine = ref<HTMLElement | null>(null)
useDefilement(racine)
const actuel = ref(0)
const n = articles.length

const DATES = { fr: 'fr-FR', en: 'en-GB', zh: 'zh-CN', yue: 'zh-HK' }
const date = (d: string) => new Date(d).toLocaleDateString(DATES[infos.value.code], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Abidjan' })
const deux = (v: number) => String(v).padStart(2, '0')

const surDefilement = () => {
  const el = piste.value; if (!el) return
  const c = el.children[0] as HTMLElement | undefined; if (!c) return
  const pas = c.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0')
  actuel.value = Math.min(n - 1, Math.round(el.scrollLeft / pas))
}
const aller = (i: number) => {
  const el = piste.value; if (!el) return
  i = Math.max(0, Math.min(n - 1, i))
  const c = el.children[i] as HTMLElement, premier = el.children[0] as HTMLElement
  el.scrollTo({ left: c.offsetLeft - premier.offsetLeft, behavior: useCalme() ? 'auto' : 'smooth' })
}

// Glisser à la souris (le doigt et le pavé tactile font déjà défiler la piste).
let depart: { x: number, gauche: number } | null = null
let glisse = false
const presser = (e: PointerEvent) => {
  if (e.pointerType !== 'mouse' || !piste.value) return
  depart = { x: e.clientX, gauche: piste.value.scrollLeft }; glisse = false
}
const bouger = (e: PointerEvent) => {
  if (!depart || !piste.value) return
  const dx = e.clientX - depart.x
  if (Math.abs(dx) > 6) { glisse = true; piste.value.classList.add('saisie') }
  if (glisse) piste.value.scrollLeft = depart.gauche - dx
}
const lacher = () => {
  if (!depart) return
  depart = null; piste.value?.classList.remove('saisie')
  if (glisse) aller(actuel.value)
}
// Un glisser ne doit pas ouvrir l'article sous la souris.
const clic = (e: MouseEvent) => { if (glisse) { e.preventDefault(); glisse = false } }

useHead({
  link: [{ rel: 'alternate', type: 'application/rss+xml', title: 'Blog de Jean Luc Houédanou', href: 'https://houedanou.com/feed.xml' }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Derniers articles du blog',
    itemListElement: articles.map((a, i) => ({ '@type': 'ListItem', position: i + 1,
      item: { '@type': 'BlogPosting', headline: a.titre, url: a.lien, datePublished: a.date, image: a.image || undefined, author: { '@type': 'Person', name: 'Jean Luc Houédanou' } } })),
  }) }],
})
</script>

<template>
  <section id="blog" ref="racine" class="section blog" :aria-label="t('Derniers articles du blog', 'Latest blog posts')">
    <div class="tete enveloppe">
      <div>
        <p class="etiquette repere">{{ t('Blog', 'Blog') }}</p>
        <h2 class="titre grand">{{ t('J’écris aussi,', 'I also write,') }} <em>{{ t('depuis Abidjan.', 'from Abidjan.') }}</em></h2>
      </div>
      <div class="commandes">
        <span class="etiquette compte" aria-live="polite">{{ deux(actuel + 1) }} / {{ deux(n) }}</span>
        <button class="fleche" type="button" :aria-label="t('Article précédent', 'Previous post')" :disabled="actuel === 0" @click="aller(actuel - 1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button class="fleche" type="button" :aria-label="t('Article suivant', 'Next post')" :disabled="actuel === n - 1" @click="aller(actuel + 1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
    <ol ref="piste" class="piste" data-curseur="glisser" @scroll.passive="surDefilement" @pointerdown="presser" @pointermove="bouger" @pointerup="lacher" @pointerleave="lacher" @click.capture="clic">
      <li v-for="(a, i) in articles" :key="a.lien" class="article">
        <a :href="a.lien" target="_blank" rel="noopener" draggable="false">
          <span class="image">
            <img v-if="a.image" :src="a.image" alt="" width="800" height="500" loading="lazy" decoding="async" draggable="false">
          </span>
          <span class="meta etiquette"><span>{{ deux(i + 1) }}</span><time :datetime="a.date">{{ date(a.date) }}</time></span>
          <span class="titre-article titre">{{ a.titre }}</span>
          <span class="resume">{{ a.resume }}</span>
        </a>
      </li>
    </ol>
    <p class="enveloppe tous"><NuxtLink to="/blog/">{{ t('Le blog : conseils web à Abidjan', 'The blog: web tips from Abidjan') }} →</NuxtLink> <a href="https://houedanou.com" target="_blank" rel="noopener">{{ t('Tous les articles sur houedanou.com', 'All posts on houedanou.com') }} ↗</a></p>
  </section>
</template>

<style scoped>
.tete { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 32px; margin-bottom: clamp(28px, 4vw, 56px); }
.grand { font-size: clamp(38px, 5vw, 84px); max-width: 14ch; text-wrap: balance; }
.commandes { display: flex; align-items: center; gap: 10px; }
.compte { color: var(--doux); margin-right: 6px; }
.fleche { width: 48px; height: 48px; display: grid; place-items: center; border: 0; border-radius: 50%; background: rgba(243, 238, 229, .1); cursor: pointer; }
.fleche:hover { background: rgba(243, 238, 229, .18); }
.fleche:disabled { opacity: .35; cursor: default; }
.fleche svg { width: 20px; height: 20px; stroke: var(--clair); fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.piste { list-style: none; margin: 0; display: flex; gap: clamp(16px, 2vw, 28px); overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 var(--bord) 8px; scroll-padding-inline: var(--bord); scrollbar-width: none; cursor: grab; }
.piste::-webkit-scrollbar { display: none; }
.piste.saisie { cursor: grabbing; scroll-snap-type: none; user-select: none; }
.article { flex: 0 0 clamp(280px, 30vw, 440px); scroll-snap-align: start; }
.article a { display: grid; gap: 12px; color: var(--clair); }
.image { display: block; aspect-ratio: 8 / 5; border-radius: 14px; overflow: hidden; background: var(--papier); }
.image img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s cubic-bezier(.2, .8, .2, 1); }
.article a:hover img { transform: scale(1.04); }
.meta { display: flex; justify-content: space-between; gap: 12px; color: var(--doux); }
.meta span { color: var(--cuivre-clair); }
.titre-article { font-size: clamp(22px, 1.8vw, 28px); line-height: 1.15; }
.article a:hover .titre-article { color: var(--cuivre-clair); }
.resume { color: var(--doux); font-size: 16px; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; }
.tous { margin-top: clamp(24px, 3vw, 40px); display: flex; flex-wrap: wrap; gap: 4px 28px; }
.tous a { display: inline-flex; align-items: center; min-height: 44px; color: var(--cuivre-clair); font-weight: 700; }
.tous a:hover { text-decoration: underline; }
</style>
