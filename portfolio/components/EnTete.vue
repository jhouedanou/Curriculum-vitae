<script setup lang="ts">
const { t } = useLangue()
const cache = ref(false)
let dernier = 0
const lire = () => { const y = window.scrollY; cache.value = y > 200 && y > dernier; dernier = y }
onMounted(() => window.addEventListener('scroll', lire, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', lire))
</script>

<template>
  <header class="tete" :class="{ cache }">
    <NuxtLink to="/" class="marque" aria-label="Jean Luc Houédanou, accueil"><Logo /><span>Jean Luc Houédanou</span></NuxtLink>
    <nav class="liens mono" :aria-label="t('Navigation principale', 'Main navigation')">
      <NuxtLink :to="{ path: '/', hash: '#projets' }">{{ t('Projets', 'Work') }}</NuxtLink>
      <NuxtLink :to="{ path: '/', hash: '#services' }">{{ t('Services', 'Services') }}</NuxtLink>
      <NuxtLink :to="{ path: '/', hash: '#contact' }">Contact</NuxtLink>
    </nav>
    <NuxtLink :to="{ path: '/', hash: '#contact' }" class="appel mono">{{ t('Parlons de ton projet', 'Let’s talk') }}<span aria-hidden="true">↗</span></NuxtLink>
  </header>
</template>

<style scoped>
.tete { position: fixed; inset: var(--etat) 0 auto; z-index: 39; display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 18px var(--bord); mix-blend-mode: difference; pointer-events: none; transition: transform .6s cubic-bezier(.2, .8, .2, 1); }
.tete.cache { transform: translateY(-140%); }
.tete > * { pointer-events: auto; }
.marque { display: flex; align-items: center; gap: 12px; font-size: 26px; }
.marque span { font: 500 15px/1 var(--texte); }
.liens { display: flex; gap: clamp(16px, 2.6vw, 36px); }
.liens a, .appel { position: relative; padding-block: 6px; }
.liens a::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform .45s cubic-bezier(.2, .8, .2, 1); }
.liens a:hover::after { transform: scaleX(1); transform-origin: left; }
.appel { display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border: 1px solid currentColor; border-radius: 999px; }
@media (max-width: 720px) { .liens { display: none; } .marque span { display: none; } }
</style>
