<script setup lang="ts">
// Curseur personnalisé : un point qui suit la souris, et grossit sur les liens.
const point = ref<HTMLElement | null>(null)
onMounted(() => {
  if (useCalme() || !window.matchMedia('(pointer: fine)').matches) return
  const { $gsap } = useNuxtApp()
  const x = $gsap.quickTo(point.value, 'x', { duration: .35, ease: 'power3' })
  const y = $gsap.quickTo(point.value, 'y', { duration: .35, ease: 'power3' })
  window.addEventListener('pointermove', e => { x(e.clientX); y(e.clientY); point.value!.style.opacity = '1' })
  document.addEventListener('pointerover', e => {
    const cible = (e.target as HTMLElement).closest('a, button, [data-curseur]')
    point.value!.classList.toggle('grand', !!cible)
  })
})
</script>

<template><div ref="point" class="curseur" aria-hidden="true" /></template>

<style scoped>
.curseur { position: fixed; left: 0; top: 0; z-index: 90; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: var(--clair); mix-blend-mode: difference; pointer-events: none; opacity: 0; transition: width .3s, height .3s, margin .3s; }
.curseur.grand { width: 44px; height: 44px; margin: -22px 0 0 -22px; }
@media (pointer: coarse) { .curseur { display: none; } }
</style>
