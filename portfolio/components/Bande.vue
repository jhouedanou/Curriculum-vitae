<script setup lang="ts">
// Deux lignes géantes qui glissent de côté en suivant le défilement, en sens inverse (idée de mag28.com).
// Elles ne bougent jamais seules. Décoratives : cachées aux lecteurs d'écran, le h1 porte le sens.
const { t } = useLangue()
const bande = ref<HTMLElement | null>(null)
const lignes = ref<HTMLElement[]>([])
let mm: gsap.MatchMedia | null = null

const haut = computed(() => t('Abidjan · Sites web · Applications · Jeux de marque · ', 'Abidjan · Websites · Apps · Branded games · '))
const bas = 'Vue · Nuxt · Laravel · Figma · Supabase · Three.js · '

onMounted(() => {
  const { $gsap } = useNuxtApp()
  mm = $gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    lignes.value.forEach((l, i) => {
      $gsap.fromTo(l, { xPercent: i ? -28 : 0 }, {
        xPercent: i ? 0 : -28, ease: 'none',
        scrollTrigger: { trigger: bande.value, start: 'top bottom', end: 'bottom top', scrub: .4 },
      })
    })
  })
})
onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <div ref="bande" class="bande" aria-hidden="true">
    <p :ref="el => { if (el) lignes[0] = el as HTMLElement }" class="ligne titre">{{ haut.repeat(4) }}</p>
    <p :ref="el => { if (el) lignes[1] = el as HTMLElement }" class="ligne titre basse">{{ bas.repeat(4) }}</p>
  </div>
</template>

<style scoped>
.bande { overflow: hidden; padding-block: clamp(32px, 6vw, 96px); }
.ligne { margin: 0; white-space: nowrap; font-size: clamp(56px, 10vw, 168px); line-height: 1.02; letter-spacing: -.03em; will-change: transform; }
/* Le fond passe par-dessus la moitié intérieure du trait : les parties qui se croisent dans une lettre ne se voient pas. */
.basse { color: var(--nuit); -webkit-text-stroke: 2px var(--cuivre-clair); paint-order: stroke fill; font-style: italic; }
</style>
