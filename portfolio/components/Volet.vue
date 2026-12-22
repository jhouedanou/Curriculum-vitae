<script setup lang="ts">
// Fenêtre de l'accueil : les captures des projets choisis se remplacent par un volet qui monte (idée de mag28.com).
// Seul effet qui bouge sans action du visiteur, donc : bouton Pause, arrêt au survol et au focus,
// arrêt hors de l'écran, et rien du tout en mode « moins de mouvement » (première image seule).
import { projets as tous } from '~/data/projets'
import { captures, enAvant } from '~/data/cas'

const { t } = useLangue()
const { alt } = useReferencement()
const base = useRuntimeConfig().app.baseURL
const vues = enAvant
  .map(s => tous.find(p => p.slug === s))
  .filter((p): p is (typeof tous)[number] => !!p)
  .map(p => ({ slug: p.slug, titre: p.title, image: base + (captures(p.slug)[0] || p.image || '').replace(/^\//, ''), alt: alt(p.title) }))

const actuel = ref(0)        // image visible
const suivante = ref(-1)     // image qui monte par le volet, -1 quand rien ne bouge
const pause = ref(false)
const survol = ref(false)
const visible = ref(false)
const calme = ref(false)    // lu au montage : le rendu serveur ne connaît pas le réglage du visiteur
const boite = ref<HTMLElement | null>(null)
let minuterie: ReturnType<typeof setInterval> | null = null
let veille: IntersectionObserver | null = null

const avancer = () => {
  if (suivante.value !== -1) return
  suivante.value = (actuel.value + 1) % vues.length
  // Le volet dure 800 ms (transition CSS), puis l'image du dessus devient l'image de fond.
  setTimeout(() => { actuel.value = suivante.value; suivante.value = -1 }, 820)
}
const regler = () => {
  const tourne = visible.value && !pause.value && !survol.value && !calme.value
  if (tourne && !minuterie) minuterie = setInterval(avancer, 3500)
  if (!tourne && minuterie) { clearInterval(minuterie); minuterie = null }
}
watch([visible, pause, survol, calme], regler)

onMounted(() => {
  calme.value = useCalme()
  // Précharge l'image suivante pour que le volet ne monte jamais sur du vide.
  vues.forEach((v, i) => { if (i) setTimeout(() => { new Image().src = v.image }, 1200 + i * 300) })
  veille = new IntersectionObserver(([e]) => { visible.value = e.isIntersecting })
  if (boite.value) veille.observe(boite.value)
})
onBeforeUnmount(() => { veille?.disconnect(); if (minuterie) clearInterval(minuterie) })
</script>

<template>
  <figure ref="boite" class="volet" data-voyage-groupe @mouseenter="survol = true" @mouseleave="survol = false" @focusin="survol = true" @focusout="survol = false">
    <div class="cadre">
      <span class="points" aria-hidden="true"><i /><i /><i /></span>
      <NuxtLink :to="'/projets/' + vues[actuel].slug + '/'" class="vue" tabindex="-1" data-curseur="voir" data-voyage @click="partir">
        <img :src="vues[actuel].image" :alt="vues[actuel].alt" width="800" height="470">
        <img v-if="suivante !== -1" :key="suivante" class="monte" :src="vues[suivante].image" alt="" width="800" height="470">
      </NuxtLink>
    </div>
    <figcaption>
      <NuxtLink :to="'/projets/' + vues[actuel].slug + '/'" class="nom" @click="partir">{{ vues[actuel].titre }}</NuxtLink>
      <button v-if="!calme" type="button" class="pause" :aria-pressed="pause" @click="pause = !pause">{{ pause ? t('Lecture', 'Play') : t('Pause', 'Pause') }}</button>
    </figcaption>
  </figure>
</template>

<style scoped>
.volet { margin: 0; width: min(340px, 100%); }
.cadre { border-radius: 12px; overflow: hidden; background: var(--papier); }
.points { display: flex; gap: 6px; padding: 9px 12px; }
.points i { width: 8px; height: 8px; border-radius: 50%; background: rgba(243, 238, 229, .22); }
.vue { display: block; position: relative; aspect-ratio: 16 / 9.4; overflow: hidden; }
.vue img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top; }
.monte { animation: volet .8s cubic-bezier(.65, 0, .35, 1) both; }
@keyframes volet { from { clip-path: inset(100% 0 0 0); transform: scale(1.06); } to { clip-path: inset(0); transform: none; } }
figcaption { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.nom { display: inline-flex; align-items: center; min-height: 44px; color: var(--clair); font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.nom:hover { color: var(--cuivre-clair); }
.pause { min-height: 44px; min-width: 44px; padding: 0 14px; border: 0; border-radius: 999px; background: rgba(243, 238, 229, .1); color: var(--doux); font: 400 14px/1 var(--texte); cursor: pointer; }
.pause:hover { color: var(--clair); }
</style>
