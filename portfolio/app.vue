<script setup lang="ts">
import type { Langue } from '~/composables/useLangue'
// Changement de page : la nouvelle page s'affiche tout de suite, en haut.
const entrer = (_el: Element, fini: () => void) => {
  const { $ScrollTrigger, $lenis } = useNuxtApp()
  $lenis?.scrollTo(0, { immediate: true })
  fini()
  $ScrollTrigger.refresh()
}

// Langue : <html lang> suit le choix. Au chargement, la langue vient de scripts-langue.ts (choix gardé, sinon navigateur) ; sur /zh/ et /yue/, l'adresse décide pour toute la visite.
const { t, infos, regler } = useLangue()
useHead({ htmlAttrs: { lang: () => infos.value.html } })
const appliquer = async () => {
  const adresse = useRoute().path.match(/^\/(zh|yue)\/?$/)?.[1]
  if (adresse) {
    try { sessionStorage.setItem('langue', adresse) } catch { /* stockage refusé : la langue vaut pour cette page */ }
    return
  }
  const l = (window as { __langue?: string }).__langue
  if (LANGUES.some(x => x.code === l)) await regler(l as Langue).catch(() => {})
  await nextTick()
  document.documentElement.classList.remove('langue-attente')
}
// Une fois la page entière prête (elle se prépare après ce composant) : changer la langue avant créerait un écart
// entre le HTML du build et la page affichée.
if (import.meta.client) useNuxtApp().hooks.hookOnce('app:suspense:resolve', appliquer)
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
