<script setup lang="ts">
// Page d'un projet. Le texte vient de projects-data.js ; l'image est une grande capture (public/cas) si elle existe.
import { projets as tous } from '~/data/projets'
import { captures, ordonner } from '~/data/cas'

const projets = ordonner(tous)
const route = useRoute()
const { t, tp, accueil, chinois } = useLangue()
const base = useRuntimeConfig().app.baseURL
const { alt } = useReferencement()

const rang = projets.findIndex(p => p.slug === route.params.slug)
if (rang < 0) throw createError({ statusCode: 404, statusMessage: 'Projet introuvable', fatal: true })
const p = projets[rang]
const suivant = projets[(rang + 1) % projets.length]
const grandes = captures(p.slug)
// Une grande capture remplit la largeur. Une simple miniature (800 px) reste à sa taille : agrandie, elle serait floue.
const nette = grandes.length > 0
const images = (nette ? grandes : (p.image ? [p.image] : [])).map(i => base + i)
const imageSuivant = (captures(suivant.slug)[0] || suivant.image)
const point = computed(() => (chinois.value ? '。' : '.'))
const domaine = p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')

const blocs = computed(() => [
  { titre: t('Le projet', 'The project'), texte: tp(p, 'fullDescription') || tp(p, 'description') },
  { titre: t('Le défi', 'The challenge'), texte: tp(p, 'challenges') },
  { titre: t('Le résultat', 'The outcome'), texte: tp(p, 'results') },
].filter(b => b.texte))

// Mouvements liés au défilement : barre de lecture, première capture qui s'élargit, seconde qui s'ouvre.
const page = ref<HTMLElement | null>(null)
const premiere = ref<HTMLElement | null>(null)
const seconde = ref<HTMLElement | null>(null)
const barre = ref<HTMLElement | null>(null)
useDefilement(page)
let mm: gsap.MatchMedia | null = null
onMounted(() => {
  const { $gsap } = useNuxtApp()
  mm = $gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    $gsap.fromTo(barre.value, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: page.value, start: 'top top', end: 'bottom bottom', scrub: true } })
    if (nette && premiere.value) $gsap.fromTo(premiere.value, { scale: .9 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: premiere.value, start: 'top bottom', end: 'top 22%', scrub: true } })
    if (seconde.value) $gsap.fromTo(seconde.value, { clipPath: 'inset(6% 10% 6% 10% round 12px)' }, { clipPath: 'inset(0% 0% 0% 0% round 12px)', ease: 'none', scrollTrigger: { trigger: seconde.value, start: 'top bottom', end: 'top 30%', scrub: true } })
  })
})
onBeforeUnmount(() => mm?.revert())

// Référencement : chaque fiche parle de son projet. « Développeur web freelance à Abidjan » est réservé à l'accueil.
const SITE = 'https://portfolio.houedanou.com/'
const ADRESSE = `${SITE}projets/${p.slug}/`
const titre = `${p.title} : ${p.role} | Jean Luc Houédanou`
const apercu = grandes[0] || p.image
useHead({
  title: () => t(titre, titre, `${p.title}：${tp(p, 'role')} | Jean Luc Houédanou`, `${p.title}：${tp(p, 'role')} | Jean Luc Houédanou`),
  meta: [
    { name: 'description', content: p.description },
    { property: 'og:title', content: titre },
    { property: 'og:description', content: p.description },
    { property: 'og:url', content: ADRESSE },
    ...(apercu ? [{ property: 'og:image', content: SITE + apercu }] : []),
  ],
  link: [{ rel: 'canonical', href: ADRESSE }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE },
    { '@type': 'ListItem', position: 2, name: p.title, item: ADRESSE },
  ] }) }],
})
</script>

<template>
  <main ref="page" class="cas">
    <div class="lecture" aria-hidden="true"><i ref="barre" /></div>
    <header class="cas-tete enveloppe" :class="{ 'sans-image': !images[0], scene: nette }">
      <!-- Le titre à gauche ; à droite, la capture dans une fenêtre de navigateur (le motif de la forme 3D de l'accueil). -->
      <div class="cas-haut">
        <div>
          <NuxtLink :to="{ path: accueil, hash: '#projets' }" class="etiquette retour">← {{ t('Tous les projets', 'All projects') }}</NuxtLink>
          <p class="etiquette repere">{{ String(rang + 1).padStart(2, '0') }} / {{ projets.length }} · {{ tp(p, 'role') }}</p>
          <h1 class="titre cas-titre">{{ p.title }}</h1>
        </div>
        <figure v-if="images[0]" ref="premiere" class="fenetre">
          <figcaption class="fenetre-barre"><i /><i /><i /><span class="etiquette">{{ domaine }}</span></figcaption>
          <img class="voyage" :src="images[0]" :alt="alt(p.title)" :width="nette ? 1600 : 800" :height="nette ? 1000 : 500">
        </figure>
      </div>
      <div class="cas-meta">
        <p class="chapeau">{{ tp(p, 'description') }}{{ point }}</p>
        <dl class="fiche">
          <div><dt class="etiquette">{{ t('Rôle', 'Role') }}</dt><dd>{{ tp(p, 'role') }}</dd></div>
          <div><dt class="etiquette">{{ t('Technologies', 'Stack') }}</dt><dd>{{ p.technologies.join(', ') }}</dd></div>
          <div v-if="!p.horsLigne"><dt class="etiquette">{{ t('En ligne', 'Live') }}</dt><dd><a :href="p.url" target="_blank" rel="noopener" class="lien">{{ domaine }} ↗</a></dd></div>
        </dl>
      </div>
    </header>

    <section class="cas-recit enveloppe">
      <article v-for="(b, i) in blocs" :key="b.titre" class="cas-bloc">
        <h2 class="etiquette"><span>{{ String(i + 1).padStart(2, '0') }}</span>{{ b.titre }}</h2>
        <p>{{ b.texte }}{{ /[.!?。]$/.test(b.texte) ? '' : point }}</p>
      </article>
      <a v-if="!p.horsLigne" :href="p.url" target="_blank" rel="noopener" class="etiquette visiter cas-bloc">{{ t('Visiter le site', 'Visit the site') }} <span aria-hidden="true">↗</span></a>
    </section>

    <figure v-if="images[1]" ref="seconde" class="fenetre seule enveloppe-fenetre">
      <figcaption class="fenetre-barre"><i /><i /><i /><span class="etiquette">{{ domaine }}</span></figcaption>
      <span class="cadre"><img :src="images[1]" :alt="t('Autre vue du projet ', 'Another view of ') + p.title" width="1600" height="1000" loading="lazy" data-parallaxe=".05"></span>
    </figure>

    <NuxtLink :to="'/projets/' + suivant.slug + '/'" class="suivant enveloppe" data-curseur="voir" @click="partir">
      <span class="suivant-texte">
        <span class="etiquette">{{ t('Projet suivant', 'Next project') }}</span>
        <span class="titre">{{ suivant.title }}</span>
      </span>
      <img v-if="imageSuivant" :src="base + imageSuivant" :alt="alt(suivant.title)" aria-hidden="true" loading="lazy" width="800" height="500" data-voyage>
    </NuxtLink>
    <Contact />
  </main>
</template>

<style scoped>
.cas-tete { padding-top: calc(var(--etat) + clamp(96px, 11vw, 150px)); padding-bottom: clamp(32px, 4vw, 56px); }
.cas-haut { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, .92fr); gap: clamp(28px, 5vw, 80px); align-items: center; }
.cas-tete.sans-image .cas-haut { grid-template-columns: 1fr; }
/* Grande capture : elle passe sous le titre, sur toute la largeur, comme l'événement principal de la page. */
.cas-tete.scene .cas-haut { grid-template-columns: 1fr; align-items: start; }
.cas-tete.scene .cas-titre { font-size: clamp(46px, 9.4vw, 168px); }
.cas-tete.scene .fenetre { transform-origin: 50% 0; will-change: transform; }
/* Barre de lecture, sous la barre d'état : elle se remplit avec le défilement. */
.lecture { position: fixed; inset: var(--etat) 0 auto; z-index: 41; height: 2px; pointer-events: none; }
.lecture i { display: block; height: 100%; background: var(--cuivre-clair); transform-origin: 0 50%; transform: scaleX(0); }
.seule .cadre { display: block; overflow: hidden; }
.seule .cadre img { scale: 1.12; }
.retour { display: inline-flex; align-items: center; min-height: 44px; color: var(--doux); margin-bottom: clamp(16px, 3vw, 44px); }
.retour:hover { color: var(--clair); }
.cas-titre { font-size: clamp(44px, 7.2vw, 132px); text-wrap: balance; }
.cas-tete.sans-image .cas-titre { font-size: clamp(46px, 9.4vw, 168px); max-width: 14ch; }
.cas-meta { display: grid; grid-template-columns: 1.1fr 1fr; gap: clamp(28px, 6vw, 96px); margin-top: clamp(32px, 5vw, 72px); padding-top: clamp(20px, 2.4vw, 32px); border-top: 1px solid var(--trait); }
.chapeau { font: 300 clamp(22px, 2.5vw, 38px)/1.22 var(--titre); letter-spacing: -.01em; max-width: 24ch; }
.fiche { display: grid; gap: 18px; margin: 0; align-content: start; }
.fiche div { display: grid; grid-template-columns: 130px 1fr; gap: 16px; padding-bottom: 16px; border-bottom: 1px solid var(--trait); }
.fiche dt { color: var(--doux); padding-top: 4px; }
.fiche dd { margin: 0; }
.lien { display: inline-flex; align-items: center; min-height: 44px; color: var(--cuivre-clair); }

/* Récit : trois blocs côte à côte, puis le bouton vers le site. */
.cas-recit { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(28px, 4vw, 64px); padding-block: clamp(40px, 6vw, 96px) clamp(64px, 9vw, 140px); }
.cas-bloc { padding-top: 22px; border-top: 1px solid var(--trait); }
.visiter.cas-bloc { padding: 16px 24px; border-top: 0; grid-column: 1 / -1; }
.fenetre { margin: 0; border-radius: 12px; overflow: hidden; background: var(--papier); box-shadow: 0 40px 120px rgba(0, 0, 0, .45), 0 0 0 1px var(--trait); }
.fenetre-barre { display: flex; align-items: center; gap: 7px; padding: 11px 14px; background: var(--papier); }
.fenetre-barre i { width: 9px; height: 9px; border-radius: 50%; background: var(--cuivre); }
.fenetre-barre i:nth-child(2) { background: var(--doux); }
.fenetre-barre i:nth-child(3) { background: var(--lavande); }
.fenetre-barre span { margin-left: 10px; color: var(--doux); text-transform: none; letter-spacing: 0; }
.fenetre img { display: block; width: 100%; height: auto; }
.fenetre.seule { margin: 0 var(--bord) clamp(64px, 9vw, 140px); }
.cas-bloc h2 { display: flex; gap: 14px; color: var(--cuivre-clair); margin-bottom: 14px; }
.cas-bloc h2 span { color: var(--doux); }
.cas-bloc p { font: 300 clamp(20px, 1.7vw, 27px)/1.3 var(--titre); letter-spacing: -.01em; }
.visiter { justify-self: start; display: inline-flex; gap: 10px; padding: 16px 24px; border-radius: 999px; background: var(--cuivre); color: var(--nuit); transition: background .3s; }
.visiter:hover { background: var(--cuivre-clair); }

.suivant { display: flex; align-items: center; justify-content: space-between; gap: clamp(24px, 5vw, 80px); padding-block: clamp(48px, 7vw, 110px); border-top: 1px solid var(--trait); }
.suivant-texte { display: grid; gap: 18px; }
.suivant .etiquette { color: var(--doux); }
.suivant .titre { font-size: clamp(36px, 6.6vw, 116px); transition: color .4s; }
.suivant img { width: clamp(180px, 24vw, 380px); height: auto; aspect-ratio: 8 / 5; object-fit: cover; object-position: top; border-radius: 10px; flex: none; transition: transform .8s cubic-bezier(.2, .8, .2, 1); }
.suivant:hover .titre { color: var(--cuivre-clair); }
.suivant:hover img { transform: scale(1.04) rotate(-1.5deg); }
@media (max-width: 900px) {
  .cas-haut, .cas-meta, .cas-recit { grid-template-columns: 1fr; }
  .fiche div { grid-template-columns: 110px 1fr; }
  .suivant { flex-direction: column; align-items: flex-start; }
  .suivant img { width: 100%; }
}
</style>
