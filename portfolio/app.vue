<script setup lang="ts">
// Changement de page : la nouvelle page s'affiche tout de suite, en haut.
const entrer = (_el: Element, fini: () => void) => {
  const { $ScrollTrigger, $lenis } = useNuxtApp()
  $lenis?.scrollTo(0, { immediate: true })
  fini()
  $ScrollTrigger.refresh()
}
// Une fois la page entière prête : changer la langue avant créerait un écart avec le HTML du build.
const { reprendre } = useLangue()
if (import.meta.client) useNuxtApp().hooks.hookOnce('app:suspense:resolve', reprendre)
</script>

<template>
  <div>
    <a href="#contenu" class="evitement">Aller au contenu</a>
    <BarreEtat />
    <EnTete />
    <!-- La page a son propre conteneur : rien d'autre n'y entre ni n'en sort pendant une transition. -->
    <div id="contenu"><NuxtPage :transition="{ mode: 'out-in', css: false, onEnter: entrer }" /></div>
    <Palette />
    <Curseur />
    <ContactRapide />
  </div>
</template>

<style>
.evitement { position: fixed; left: 12px; top: -80px; z-index: 110; padding: 10px 14px; border-radius: 6px; background: var(--clair); color: var(--nuit); font-weight: 700; }
.evitement:focus { top: 44px; }
</style>
