<script setup lang="ts">
// Écran de chargement : les deux barres du logo se remplissent, puis le rideau se lève.
const fini = useState('chargement-fini', () => false)
const racine = ref<HTMLElement | null>(null)
onMounted(async () => {
  // Sur petit écran, pas d'écran de chargement : le titre s'affiche tout de suite, sans attendre le JavaScript.
  if (useCalme() || window.innerWidth < 900) { fini.value = true; return }
  const { $gsap } = useNuxtApp()
  await document.fonts.ready
  $gsap.timeline({ onComplete: () => { fini.value = true } })
    .fromTo('.charge-barre', { scaleY: 0 }, { scaleY: 1, duration: .5, ease: 'power3.inOut', stagger: .1 })
    .to(racine.value, { yPercent: -100, duration: .7, ease: 'power4.inOut' }, '+=.05')
})
</script>

<template>
  <div v-if="!fini" ref="racine" class="charge" aria-hidden="true">
    <div class="charge-logo"><i class="charge-barre" /><i class="charge-barre" /></div>
  </div>
</template>

<style scoped>
.charge { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; background: var(--nuit); }
.charge-logo { display: flex; gap: 10px; height: 96px; }
.charge-barre { width: 22px; height: 100%; border-radius: 3px; background: var(--clair); transform-origin: bottom; }
.charge-barre:first-child { border-bottom-left-radius: 22px; }
@media (max-width: 899px) { .charge { display: none; } }
</style>
