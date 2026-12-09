<script setup lang="ts">
// Ouverture de l'accueil : le logo JL se dessine, devient une fenêtre, puis on zoome à travers jusqu'au site.
// Idée reprise de l'ouverture de residenceleauvive.com. Elle se joue une fois par visite, seulement à l'arrivée
// sur l'accueil, et jamais si le visiteur a demandé « moins de mouvement ».
// Le script de nuxt.config.ts (app.head) pose la classe « ouv » sur <html> avant l'affichage : sans elle, rien n'apparaît.
// Le trou est un masque CSS (et non un masque SVG, que Chrome n'affiche pas quand la forme 3D WebGL tourne).
const { t } = useLangue()
const fond = ref<HTMLElement | null>(null)
const dessin = ref<SVGSVGElement | null>(null)
let tl: gsap.core.Timeline | null = null

// Tracé du logo, le même que Logo.vue. La boîte (16 -1 90 90) est centrée sur la barre du L : le zoom part de là.
const J = 'M34 13h14a2 2 0 0 1 2 2v45a14 14 0 0 1-14 14h-3a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h1a2 2 0 0 0 2-2V15a2 2 0 0 1 2-2z'
const BOITE = '16 -1 90 90'
const masque = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${BOITE}'><path d='${J}'/><rect x='54' y='13' width='14' height='61' rx='2'/></svg>`)}")`

const finir = () => {
  tl?.kill(); tl = null
  document.documentElement.classList.remove('ouv')
  const { $lenis, $ScrollTrigger } = useNuxtApp()
  $lenis?.start()
  $ScrollTrigger.refresh()
}

onMounted(() => {
  if (!document.documentElement.classList.contains('ouv')) return
  try { sessionStorage.setItem('ouverture-jl', '1') } catch {}
  const { $gsap, $lenis } = useNuxtApp()
  $lenis?.stop()
  window.scrollTo(0, 0)
  const taille = 0.4 * Math.min(window.innerWidth, window.innerHeight)
  const traits = [...(dessin.value?.children || [])]
  tl = $gsap.timeline({ onComplete: finir })
    .to(traits, { strokeDashoffset: 0, duration: .65, ease: 'power1.inOut', stagger: .2 }, .1)
    .set(fond.value, { '--s': taille + 'px' }, 1)
    .to(dessin.value, { opacity: 0, duration: .25 }, 1)
    .to(fond.value, { '--s': taille * 120 + 'px', duration: 1.3, ease: 'power3.inOut' }, 1.3)
})
onBeforeUnmount(() => { if (tl) finir() })
</script>

<template>
  <div class="ouverture" aria-hidden="true">
    <div ref="fond" class="fond" :style="{ '--masque': masque }" />
    <svg ref="dessin" class="trait" :viewBox="BOITE"><path pathLength="1" :d="J" /><rect pathLength="1" x="54" y="13" width="14" height="61" rx="2" /></svg>
    <button type="button" class="passer" aria-hidden="false" @click="finir">{{ t('Passer', 'Skip') }}</button>
  </div>
</template>

<style>
/* Règles globales : la classe « ouv » est posée sur <html> par le script de nuxt.config.ts. */
.ouverture { display: none; }
html.ouv .ouverture { display: block; position: fixed; inset: 0; z-index: 120; }
html.ouv body { overflow: hidden; }
</style>

<style scoped>
/* Fond plein, percé par le logo : la 1re couche est le logo, la 2e tout l'écran, et « exclude » garde la différence. */
.fond { --s: 0px; position: absolute; inset: 0; background: var(--nuit);
  -webkit-mask: var(--masque) center / var(--s) var(--s) no-repeat, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: var(--masque) center / var(--s) var(--s) no-repeat exclude, linear-gradient(#000 0 0); }
.trait { position: absolute; left: 50%; top: 50%; width: 40vmin; height: 40vmin; transform: translate(-50%, -50%); fill: none; stroke: var(--cuivre-clair); stroke-width: .7; stroke-linejoin: round; }
.trait > * { stroke-dasharray: 1; stroke-dashoffset: 1; }
.passer { position: fixed; right: var(--bord); bottom: calc(24px + env(safe-area-inset-bottom)); display: inline-flex; align-items: center; min-height: 48px; padding: 0 22px; border: 0; border-radius: 999px; background: rgba(243, 238, 229, .12); color: var(--clair); font: 700 16px/1 var(--texte); cursor: pointer; }
.passer:hover { background: rgba(243, 238, 229, .2); }
</style>
