<script setup lang="ts">
import type { Langue } from '~/composables/useLangue'
// Changement de page : la nouvelle page s'affiche tout de suite, en haut.
const entrer = (_el: Element, fini: () => void) => {
  const { $ScrollTrigger, $lenis } = useNuxtApp()
  $lenis?.scrollTo(0, { immediate: true })
  fini()
  $ScrollTrigger.refresh()
}

// Langue : <html lang> suit le choix. Le choix gardé est repris au retour ; sur /zh/ et /yue/, l'adresse décide et devient le choix gardé.
const { t, infos, regler } = useLangue()
useHead({ htmlAttrs: { lang: () => infos.value.html } })
onMounted(() => {
  const adresse = useRoute().path.match(/^\/(zh|yue)\/?$/)?.[1]
  try {
    if (adresse) return localStorage.setItem('langue', adresse)
    const garde = localStorage.getItem('langue')
    if (LANGUES.some(l => l.code === garde)) regler(garde as Langue)
  } catch { /* stockage refusé : français */ }
})
</script>

<template>
  <div>
    <a href="#contenu" class="evitement">{{ t('Aller au contenu', 'Skip to content') }}</a>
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
