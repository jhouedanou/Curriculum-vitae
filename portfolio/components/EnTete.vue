<script setup lang="ts">
const { t, accueil } = useLangue()
const { whatsapp } = useContact()
const cache = ref(false)
let dernier = 0
const lire = () => { const y = window.scrollY; cache.value = y > 200 && y > dernier; dernier = y }
onMounted(() => window.addEventListener('scroll', lire, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', lire))
</script>

<template>
  <header class="tete" :class="{ cache }">
    <NuxtLink :to="accueil" class="marque" :title="t('Accueil', 'Home')"><Logo /><span>Jean Luc Houédanou</span></NuxtLink>
    <nav class="liens etiquette" :aria-label="t('Navigation principale', 'Main navigation')">
      <NuxtLink :to="{ path: accueil, hash: '#projets' }">{{ t('Projets', 'Work') }}</NuxtLink>
      <NuxtLink :to="{ path: accueil, hash: '#services' }">{{ t('Services', 'Services') }}</NuxtLink>
      <NuxtLink :to="{ path: accueil, hash: '#contact' }">{{ t('Contact', 'Contact') }}</NuxtLink>
    </nav>
    <span class="actions">
      <a :href="whatsapp" target="_blank" rel="noopener" class="direct etiquette">WhatsApp</a>
      <NuxtLink :to="{ path: accueil, hash: '#contact' }" class="appel etiquette">{{ t('Parlons de votre projet', 'Let’s talk') }}</NuxtLink>
    </span>
  </header>
</template>

<style scoped>
.tete { position: fixed; inset: var(--etat) 0 auto; z-index: 39; display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 18px var(--bord); mix-blend-mode: difference; pointer-events: none; transition: transform .6s cubic-bezier(.2, .8, .2, 1); }
.tete.cache { transform: translateY(-140%); }
.tete > * { pointer-events: auto; }
.marque { display: flex; align-items: center; justify-content: center; gap: 12px; min-height: 44px; min-width: 44px; font-size: 26px; }
.marque span { font: 700 15px/1 var(--texte); }
.liens { display: flex; gap: clamp(16px, 2.6vw, 36px); }
.actions { display: flex; align-items: center; gap: clamp(14px, 2vw, 28px); }
.liens a, .appel, .direct { position: relative; display: inline-flex; align-items: center; min-height: 44px; }
.liens a::after { content: ""; position: absolute; left: 0; right: 0; bottom: 10px; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform .45s cubic-bezier(.2, .8, .2, 1); }
.liens a:hover::after { transform: scaleX(1); transform-origin: left; }
.appel { padding: 0 16px; border: 1px solid currentColor; border-radius: 999px; }
/* Sur petit écran, WhatsApp et l'appel sont dans la barre du bas (ContactRapide.vue). */
@media (max-width: 900px) { .direct { display: none; } }
@media (max-width: 720px) { .liens { display: none; } .marque span { display: none; } }
</style>
