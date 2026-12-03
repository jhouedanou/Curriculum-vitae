<script setup lang="ts">
// Page d'un projet. Le contenu vient de projects-data.js ; les projets mis en avant ont en plus de grandes captures.
import { projets as tous } from '~/data/projets'
import { cas } from '~/data/cas'

const projets = [...tous.filter(p => cas[p.slug]), ...tous.filter(p => !cas[p.slug])]
const route = useRoute()
const { t, langue } = useLangue()
const base = useRuntimeConfig().app.baseURL

const rang = projets.findIndex(p => p.slug === route.params.slug)
if (rang < 0) throw createError({ statusCode: 404, statusMessage: 'Projet introuvable', fatal: true })
const p = projets[rang]
const suivant = projets[(rang + 1) % projets.length]
const grandes = cas[p.slug]?.images || []
const images = (grandes.length ? grandes : (p.image ? [p.image] : [])).map(i => base + i)
const en = computed(() => langue.value === 'en')
const lire = (fr?: string, anglais?: string) => (en.value && anglais ? anglais : fr) || ''
const lien = p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')

useHead({ title: `${p.title} : Jean Luc Houédanou`, meta: [{ name: 'description', content: p.description }] })

const page = ref<HTMLElement | null>(null)
let contexte: { revert: () => void } | null = null
onMounted(() => {
  if (useCalme()) return
  const { $gsap, $SplitText } = useNuxtApp()
  contexte = $gsap.context(() => {
    const s = $SplitText.create('.cas-titre', { type: 'lines', mask: 'lines' })
    $gsap.fromTo(s.lines, { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: .08, delay: .25 })
    $gsap.fromTo('.cas-entree', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .8, ease: 'power3.out', stagger: .07, delay: .55 })
    // Les images se dévoilent de bas en haut, et glissent un peu moins vite que la page (parallaxe).
    $gsap.utils.toArray<HTMLElement>('.cas-image').forEach(bloc => {
      $gsap.fromTo(bloc, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power4.inOut', scrollTrigger: { trigger: bloc, start: 'top 88%' } })
      $gsap.fromTo(bloc.querySelector('img'), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: bloc, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
    $gsap.utils.toArray<HTMLElement>('.cas-bloc').forEach(bloc => {
      $gsap.fromTo(bloc, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: bloc, start: 'top 82%' } })
    })
  }, page.value!)
})
onBeforeUnmount(() => contexte?.revert())
</script>

<template>
  <main ref="page" class="cas">
    <header class="cas-tete enveloppe">
      <NuxtLink :to="{ path: '/', hash: '#projets' }" class="mono retour cas-entree">← {{ t('Tous les projets', 'All projects') }}</NuxtLink>
      <p class="mono repere cas-entree">{{ String(rang + 1).padStart(2, '0') }} / {{ projets.length }} · {{ lire(p.role, p.roleEn) }}</p>
      <h1 class="titre cas-titre">{{ p.title }}</h1>
      <div class="cas-meta">
        <p class="chapeau cas-entree">{{ lire(p.description, p.descriptionEn) }}</p>
        <dl class="fiche cas-entree">
          <div><dt class="mono">{{ t('Rôle', 'Role') }}</dt><dd>{{ lire(p.role, p.roleEn) }}</dd></div>
          <div><dt class="mono">{{ t('Technologies', 'Stack') }}</dt><dd>{{ p.technologies.join(', ') }}</dd></div>
          <div><dt class="mono">{{ t('En ligne', 'Live') }}</dt><dd><a :href="p.url" target="_blank" rel="noopener" class="lien">{{ lien }} ↗</a></dd></div>
        </dl>
      </div>
    </header>

    <figure v-if="images[0]" class="cas-image enveloppe"><div><img :src="images[0]" :alt="t('Capture du site ', 'Screenshot of ') + p.title" width="1600" height="1000"></div></figure>

    <section class="cas-corps enveloppe">
      <article class="cas-bloc"><h2 class="mono">{{ t('Le projet', 'The project') }}</h2><p>{{ lire(p.fullDescription, p.fullDescriptionEn) || lire(p.description, p.descriptionEn) }}</p></article>
      <article v-if="p.challenges" class="cas-bloc"><h2 class="mono">{{ t('Les défis', 'Challenges') }}</h2><p>{{ lire(p.challenges, p.challengesEn) }}</p></article>
      <article v-if="p.results" class="cas-bloc"><h2 class="mono">{{ t('Le résultat', 'Outcome') }}</h2><p>{{ lire(p.results, p.resultsEn) }}</p></article>
    </section>

    <figure v-if="images[1]" class="cas-image enveloppe"><div><img :src="images[1]" :alt="t('Autre vue du site ', 'Another view of ') + p.title" width="1600" height="1000" loading="lazy"></div></figure>

    <NuxtLink :to="'/projets/' + suivant.slug" class="suivant enveloppe">
      <span class="mono">{{ t('Projet suivant', 'Next project') }}</span>
      <span class="titre">{{ suivant.title }} <em aria-hidden="true">→</em></span>
    </NuxtLink>
    <Contact />
  </main>
</template>

<style scoped>
.cas-tete { padding-top: calc(var(--etat) + clamp(110px, 14vw, 190px)); padding-bottom: clamp(36px, 5vw, 72px); }
.retour { display: inline-block; color: var(--doux); margin-bottom: clamp(28px, 4vw, 56px); }
.retour:hover { color: var(--clair); }
.cas-titre { font-size: clamp(46px, 9.4vw, 168px); max-width: 14ch; text-wrap: balance; }
.cas-meta { display: grid; grid-template-columns: 1.1fr 1fr; gap: clamp(28px, 6vw, 96px); margin-top: clamp(32px, 5vw, 72px); padding-top: clamp(20px, 2.4vw, 32px); border-top: 1px solid var(--trait); }
.chapeau { font: 300 clamp(22px, 2.5vw, 38px)/1.22 var(--titre); letter-spacing: -.01em; max-width: 24ch; }
.fiche { display: grid; gap: 18px; margin: 0; align-content: start; }
.fiche div { display: grid; grid-template-columns: 130px 1fr; gap: 16px; padding-bottom: 16px; border-bottom: 1px solid var(--trait); }
.fiche dt { color: var(--doux); padding-top: 4px; }
.fiche dd { margin: 0; }
.lien { color: var(--cuivre-clair); }
.cas-image { margin: 0; padding-block: clamp(20px, 3vw, 40px); }
.cas-image div { overflow: hidden; border-radius: 10px; aspect-ratio: 16 / 10; background: var(--surface); }
.cas-image img { width: 100%; height: 112%; object-fit: cover; object-position: top; }
.cas-corps { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(24px, 4vw, 64px); padding-block: clamp(56px, 9vw, 140px); }
.cas-bloc { display: grid; gap: 18px; align-content: start; padding-top: 22px; border-top: 1px solid var(--trait); }
.cas-bloc h2 { color: var(--cuivre-clair); }
.cas-bloc p { color: var(--clair); font-size: clamp(17px, 1.3vw, 20px); }
.suivant { display: grid; gap: 18px; padding-block: clamp(56px, 9vw, 140px); border-top: 1px solid var(--trait); }
.suivant .mono { color: var(--doux); }
.suivant .titre { font-size: clamp(40px, 8vw, 140px); transition: color .4s; }
.suivant em { display: inline-block; transition: transform .6s cubic-bezier(.2, .8, .2, 1); }
.suivant:hover .titre { color: var(--cuivre-clair); }
.suivant:hover em { transform: translateX(.2em); }
@media (max-width: 900px) { .cas-meta, .cas-corps { grid-template-columns: 1fr; } .fiche div { grid-template-columns: 110px 1fr; } }
</style>
