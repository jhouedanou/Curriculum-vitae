<script setup lang="ts">
// Transition entre les pages : quatre bandes (le motif du logo) montent, la page change, les bandes repartent.
const rideau = ref<HTMLElement | null>(null)
const bandes = () => rideau.value!.querySelectorAll('i')

const sortir = (_el: Element, fini: () => void) => {
  if (useCalme()) return fini()
  const { $gsap } = useNuxtApp()
  $gsap.set(bandes(), { transformOrigin: 'bottom' })
  $gsap.to(bandes(), { scaleY: 1, duration: .5, ease: 'power3.inOut', stagger: .06, onComplete: fini })
}
const entrer = (_el: Element, fini: () => void) => {
  const { $gsap, $ScrollTrigger, $lenis } = useNuxtApp()
  $lenis?.scrollTo(0, { immediate: true })
  if (useCalme()) return fini()
  $gsap.set(bandes(), { transformOrigin: 'top' })
  $gsap.to(bandes(), { scaleY: 0, duration: .6, ease: 'power3.inOut', stagger: .06, delay: .05, onComplete: () => { fini(); $ScrollTrigger.refresh() } })
}
</script>

<template>
  <div>
    <a href="#contenu" class="evitement">Aller au contenu</a>
    <Chargement />
    <BarreEtat />
    <EnTete />
    <!-- La page a son propre conteneur : rien d'autre n'y entre ni n'en sort pendant une transition. -->
    <div id="contenu"><NuxtPage :transition="{ mode: 'out-in', css: false, onLeave: sortir, onEnter: entrer }" /></div>
    <Palette />
    <Curseur />
    <div ref="rideau" class="rideau" aria-hidden="true"><i /><i /><i /><i /></div>
  </div>
</template>

<style>
.evitement { position: fixed; left: 12px; top: -80px; z-index: 110; padding: 10px 14px; border-radius: 6px; background: var(--clair); color: var(--nuit); font-weight: 700; }
.evitement:focus { top: 44px; }
.rideau { position: fixed; inset: 0; z-index: 80; display: grid; grid-template-columns: repeat(4, 1fr); pointer-events: none; }
.rideau i { background: var(--cuivre); transform: scaleY(0); }
.rideau i:nth-child(even) { background: var(--papier); }
</style>
