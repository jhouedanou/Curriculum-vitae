<script setup lang="ts">
// Bandeau de contact « lumière » : une colonne de texte à côté d'un panneau de brume en mouvement.
// Essai d'après le template gratuit « Drop a Line » de Scrolltide, porté en Vue et mis aux couleurs du portfolio.
import { Brume } from '~/lib/brume'

const { t, langue } = useLangue({ traduite: false })
const COURRIEL = 'jhouedanou@gmail.com'
const toile = ref<HTMLCanvasElement | null>(null)
const panneau = ref<HTMLElement | null>(null)
const mot = ref<SVGSVGElement | null>(null)
const copie = ref(false)
let brume: Brume | null = null

const lignes = computed(() => (langue.value === 'en' ? ['Drop', 'a line.'] : ['Écris', 'moi.']))

// Le grand mot est un SVG : on mesure son texte, puis on cadre le SVG dessus.
// Il remplit ainsi la place qui reste, quelle que soit la taille de la fenêtre.
const cadrer = async () => {
  await nextTick()
  await document.fonts?.ready
  const svg = mot.value, texte = svg?.querySelector('text')
  if (!svg || !texte) return
  const b = texte.getBBox()
  if (b.width && b.height) svg.setAttribute('viewBox', `${b.x} ${b.y} ${b.width} ${b.height}`)
}
watch(langue, cadrer)

const bouger = (e: PointerEvent) => brume?.pointer(e.clientX, e.clientY, true)
const sortir = (e: PointerEvent) => brume?.pointer(e.clientX, e.clientY, false)
const copier = async () => {
  try { await navigator.clipboard.writeText(COURRIEL); copie.value = true; setTimeout(() => (copie.value = false), 1800) } catch {}
}

onMounted(() => {
  if (toile.value) brume = new Brume(toile.value, useCalme())
  if (brume?.active) panneau.value?.classList.add('brume-active')
  cadrer()
})
onBeforeUnmount(() => brume?.arreter())
</script>

<template>
  <section class="lumiere">
    <div class="colonne">
      <div class="haut">
        <p class="etiquette disponible"><span class="point" />{{ t('Disponible pour des missions', 'Available for work') }}</p>
        <h1 class="titre">{{ t('On construit quelque chose', 'Shall we build something') }} <em>{{ t('ensemble ?', 'together?') }}</em></h1>
        <p class="texte">{{ t('Dites-moi ce qu’il vous faut : un site, une application, une refonte. Je vous réponds avec des questions précises, puis un devis.', 'Tell me what you need: a website, an app, a redesign. I reply with specific questions, then a quote.') }}</p>
        <a class="bouton" :href="'mailto:' + COURRIEL">{{ t('Parlons de votre projet', 'Let’s talk about your project') }} <span aria-hidden="true">↗</span></a>
      </div>
      <div class="bas etiquette">
        <span class="liens">
          <a href="https://github.com/jhouedanou" target="_blank" rel="noopener">GitHub</a>
          <a href="https://www.linkedin.com/in/jlhouedanou/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://houedanou.com" target="_blank" rel="noopener">Blog</a>
        </span>
        <span>© 2026 Jean Luc Houédanou · Abidjan</span>
      </div>
    </div>

    <div ref="panneau" class="panneau" @pointermove="bouger" @pointerleave="sortir">
      <canvas ref="toile" class="brume" aria-hidden="true" />
      <div class="carte etiquette">
        <span>( {{ t('Écris-moi', 'Write to me') }} )</span>
        <a :href="'mailto:' + COURRIEL">{{ COURRIEL }}</a>
        <button type="button" @click="copier">{{ copie ? t('Copié', 'Copied') : t('Copier', 'Copy') }}</button>
      </div>
      <a class="mot" :href="'mailto:' + COURRIEL" :aria-label="t('Écris-moi', 'Drop a line')">
        <svg ref="mot" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
          <text><tspan x="0" dy="0">{{ lignes[0] }}</tspan><tspan x="0" dy=".92em">{{ lignes[1] }}</tspan></text>
        </svg>
      </a>
    </div>
  </section>
</template>

<style scoped>
.lumiere { display: grid; grid-template-columns: clamp(320px, 34vw, 600px) minmax(0, 1fr); gap: clamp(16px, 2vw, 32px); min-height: 100svh; padding: clamp(16px, 2vw, 32px); padding-top: calc(var(--etat) + 88px); }   /* place de la barre d'état et de l'en-tête, fixes */
.colonne { display: flex; flex-direction: column; justify-content: space-between; gap: 40px; padding: clamp(8px, 1.4vw, 24px); }
.haut { display: grid; gap: clamp(18px, 2vw, 28px); justify-items: start; }
.disponible { display: inline-flex; align-items: center; gap: 10px; padding: 9px 14px; border-radius: 999px; background: var(--papier); color: var(--clair); }
.point { width: 7px; height: 7px; border-radius: 50%; background: var(--cuivre-clair); }
.haut h1 { font-size: clamp(34px, 3.6vw, 64px); line-height: 1.04; text-wrap: balance; }
.texte { color: var(--doux); max-width: 34ch; font-size: clamp(16px, 1.2vw, 19px); }
.bouton { display: inline-flex; gap: 12px; padding: 16px 24px; border-radius: 999px; background: var(--clair); color: var(--nuit); font-weight: 700; transition: background .3s; }
.bouton:hover, .bouton:focus-visible { background: var(--cuivre-clair); }
.bas { display: grid; gap: 14px; color: var(--doux); }
.liens { display: flex; gap: 0 24px; }
.liens a { display: inline-flex; align-items: center; min-height: 44px; }
.liens a:hover { color: var(--clair); }

/* Le dégradé CSS reste visible tant que la brume WebGL n'a rien dessiné (ou si WebGL manque). */
.panneau { position: relative; display: flex; flex-direction: column; overflow: hidden; border-radius: clamp(20px, 2.4vw, 40px); padding: clamp(18px, 2.2vw, 36px); background: radial-gradient(ellipse 60% 50% at 30% 15%, rgba(224, 160, 131, .75), transparent 70%), radial-gradient(ellipse 55% 55% at 85% 80%, rgba(137, 148, 228, .7), transparent 70%), var(--nuit); }
/* La toile dépasse du panneau : le flou ne ramène pas de bord sombre. */
.brume { position: absolute; inset: -48px; width: calc(100% + 96px); height: calc(100% + 96px); filter: blur(24px); opacity: 0; transition: opacity .8s; }
.brume-active .brume { opacity: 1; }
.carte { position: relative; align-self: flex-start; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 18px; padding: 12px 16px; border-radius: 16px; background: rgba(11, 14, 24, .42); backdrop-filter: blur(14px); color: var(--clair); }
.carte a { display: inline-flex; align-items: center; min-height: 44px; text-transform: none; letter-spacing: 0; font-size: 14px; }
.carte button { min-height: 44px; padding: 0 16px; border-radius: 999px; background: rgba(243, 238, 229, .16); color: var(--clair); }
.carte button:hover { background: rgba(243, 238, 229, .28); }
.mot { position: relative; flex: 1; min-height: 0; display: block; margin-top: clamp(16px, 2vw, 32px); }
.mot svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.mot text { font: 300 200px/1 var(--titre); letter-spacing: -.03em; fill: rgba(243, 238, 229, .9); transition: fill .4s; }
.mot:hover text, .mot:focus-visible text { fill: var(--clair); }

@media (max-width: 820px), (max-aspect-ratio: 23/20) {
  .lumiere { grid-template-columns: 1fr; min-height: 0; }
  .panneau { height: clamp(480px, 78svh, 860px); }
}
</style>
