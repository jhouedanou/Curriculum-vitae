<script setup lang="ts">
// Relais entre deux sections : celle-ci reste en place pendant que la suivante monte par-dessus.
// Elle rétrécit un peu et s'assombrit, selon le défilement. La section qui arrive porte la classe « releve ».
// Ordinateur seulement ; rien en mode « moins de mouvement » : les sections se suivent alors normalement.
defineProps<{ releve?: boolean }>()   // vrai si cette section recouvre aussi la précédente
const racine = ref<HTMLElement | null>(null)
const fixe = ref<HTMLElement | null>(null)
const fond = ref<HTMLElement | null>(null)
let mm: gsap.MatchMedia | null = null
onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  mm = $gsap.matchMedia()
  mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
    $gsap.fromTo(fond.value, { scale: 1, '--ombre': 0 }, {
      scale: .94, '--ombre': .45, ease: 'none',
      scrollTrigger: { trigger: racine.value, start: 'bottom bottom', end: () => '+=' + window.innerHeight, pin: fixe.value, pinSpacing: false, scrub: true, invalidateOnRefresh: true },
    })
    // Les sections fixées qui ajoutent de la hauteur (projets, services) ont `refreshPriority: 1` : elles sont calculées avant.
    // Le contenu peut changer de hauteur après coup (carte chargée plus tard) : on recalcule les repères.
    let hauteur = racine.value!.offsetHeight, attente = 0
    const veille = new ResizeObserver(() => {
      const h = racine.value?.offsetHeight || 0
      if (Math.abs(h - hauteur) < 2) return
      hauteur = h; clearTimeout(attente); attente = window.setTimeout(() => $ScrollTrigger.refresh(), 200)
    })
    veille.observe(racine.value!)
    return () => { veille.disconnect(); clearTimeout(attente) }
  })
})
onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <div ref="racine" class="relais" :class="{ releve }"><div ref="fixe" class="relais-fixe"><div ref="fond" class="relais-fond" :class="{ 'releve-fond arrondi': releve }"><slot /></div></div></div>
</template>

<style scoped>
.relais { position: relative; z-index: 0; }
.relais.releve { z-index: 1; }
.relais-fond { position: relative; transform-origin: 50% 100%; }
.relais-fond::after { content: ""; position: absolute; inset: 0; background: var(--nuit); opacity: var(--ombre, 0); pointer-events: none; }
</style>
