<script setup lang="ts">
// Liste des projets. Au survol d'une ligne, l'aperçu du projet suit le curseur.
import { projets as tous } from '~/data/projets'
import { ordonner, captures } from '~/data/cas'

// Les projets mis en avant passent en premier.
const projets = ordonner(tous)

const { t, langue } = useLangue()
const base = useRuntimeConfig().app.baseURL
const actif = ref<number | null>(null)
const vus = reactive(new Set<number>())   // lignes déjà survolées : leurs images restent en mémoire
watch(actif, i => { if (i !== null) vus.add(i) })
const apercu = ref<HTMLElement | null>(null)
const section = ref<HTMLElement | null>(null)
let versX: (v: number) => void = () => {}, versY: (v: number) => void = () => {}
let contexte: { revert: () => void } | null = null

// Miniature d'une ligne : l'image du projet, sinon sa grande capture s'il en a une.
const vignette = (p: (typeof projets)[number]) => p.image || captures(p.slug)[0] || null
const numero = (i: number) => String(i + 1).padStart(2, '0')
const role = (p: (typeof projets)[number]) => (langue.value === 'en' && p.roleEn ? p.roleEn : p.role)

const suivre = (e: PointerEvent) => { versX(e.clientX); versY(e.clientY) }

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  if (apercu.value) {
    versX = $gsap.quickTo(apercu.value, 'x', { duration: .6, ease: 'power3' })
    versY = $gsap.quickTo(apercu.value, 'y', { duration: .6, ease: 'power3' })
  }
  if (useCalme()) return
  // Les lignes entrent une à une quand la liste arrive à l'écran.
  // fromTo fixe le départ et l'arrivée : le résultat ne dépend pas de l'état de la page au montage.
  // gsap.context regroupe les animations du composant : revert() les retire toutes quand on quitte la page.
  contexte = $gsap.context(() => {
    $gsap.fromTo('.liste > li', { opacity: 0, y: 28 }, {
      opacity: 1, y: 0, duration: .7, ease: 'power3.out', stagger: .035,
      scrollTrigger: { trigger: section.value, start: 'top 72%' },
    })
  }, section.value!)
  $ScrollTrigger.refresh()
})
onBeforeUnmount(() => contexte?.revert())
</script>

<template>
  <section id="projets" ref="section" class="section enveloppe" @pointermove="suivre">
    <p class="mono repere">{{ t('Projets choisis', 'Selected work') }} <span class="compte">({{ projets.length }})</span></p>
    <h2 class="titre grand">{{ t('Des projets qui vivent en', 'Projects that live in') }} <em>production.</em></h2>
    <ol class="liste">
      <li v-for="(p, i) in projets" :key="p.id">
        <NuxtLink :to="'/projets/' + p.slug" class="ligne" :class="{ estompe: actif !== null && actif !== i }"
           @pointerenter="actif = i" @pointerleave="actif = null" @focus="actif = i" @blur="actif = null">
          <!-- Miniature : visible sur petit écran seulement, où l'aperçu au survol n'existe pas. -->
          <span class="vignette" aria-hidden="true">
            <img v-if="vignette(p)" :src="base + vignette(p)" alt="" width="88" height="55" loading="lazy" decoding="async">
            <Logo v-else />
          </span>
          <span class="mono num">{{ numero(i) }}</span>
          <span class="nom">{{ p.title }}</span>
          <span class="mono role">{{ role(p) }}</span>
          <span class="mono pile">{{ p.technologies.slice(0, 2).join(' · ') }}</span>
          <span class="fleche" aria-hidden="true">→</span>
        </NuxtLink>
      </li>
    </ol>
    <!-- Aperçu flottant : une image par projet, celle de la ligne survolée devient visible. -->
    <div ref="apercu" class="apercu" :class="{ visible: actif !== null && projets[actif]?.image }" aria-hidden="true">
      <template v-for="(p, i) in projets" :key="p.id">
        <img v-if="p.image && vus.has(i)" :src="base + p.image" alt="" :class="{ montre: actif === i }">
      </template>
    </div>
  </section>
</template>

<style scoped>
.grand { font-size: clamp(38px, 6.4vw, 108px); max-width: 14ch; margin-bottom: clamp(32px, 6vw, 88px); text-wrap: balance; }
.compte { color: var(--cuivre-clair); }
.liste { border-top: 1px solid var(--trait); }
.ligne { display: grid; grid-template-columns: 56px minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, .9fr) 24px; align-items: baseline; gap: 16px; padding-block: clamp(14px, 1.7vw, 24px); border-bottom: 1px solid var(--trait); transition: opacity .35s, padding .45s cubic-bezier(.2, .8, .2, 1); }
.ligne.estompe { opacity: .32; }
.ligne:hover, .ligne:focus-visible { padding-inline: 14px; }
.num, .role, .pile { color: var(--doux); }
.nom { font: 300 clamp(22px, 2.7vw, 44px)/1.08 var(--titre); letter-spacing: -.02em; }
.vignette { display: none; }
.fleche { justify-self: end; color: var(--cuivre-clair); transform: translate(-8px, 8px); opacity: 0; transition: transform .45s cubic-bezier(.2, .8, .2, 1), opacity .3s; }
.ligne:hover .fleche, .ligne:focus-visible .fleche { transform: none; opacity: 1; }
.apercu { position: fixed; left: 0; top: 0; z-index: 30; width: clamp(260px, 26vw, 440px); aspect-ratio: 8 / 5; margin: -14% 0 0 28px; overflow: hidden; border-radius: 6px; pointer-events: none; clip-path: inset(50% 0 50% 0); transition: clip-path .5s cubic-bezier(.2, .8, .2, 1); }
.apercu.visible { clip-path: inset(0); }
.apercu img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top; opacity: 0; transform: scale(1.12); transition: opacity .35s, transform .9s cubic-bezier(.2, .8, .2, 1); }
.apercu img.montre { opacity: 1; transform: none; }
@media (max-width: 900px) {
  .ligne { grid-template-columns: 88px minmax(0, 1fr) 20px; grid-template-areas: "vignette num fleche" "vignette nom fleche"; align-items: center; column-gap: 16px; row-gap: 4px; }
  .vignette { grid-area: vignette; display: grid; place-items: center; width: 88px; aspect-ratio: 8 / 5; overflow: hidden; border-radius: 6px; background: var(--papier); color: var(--doux); }
  .vignette img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
  .vignette :deep(svg) { width: 20px; height: 20px; }
  .num { grid-area: num; align-self: end; }
  .nom { grid-area: nom; align-self: start; }
  .fleche { grid-area: fleche; }
  .role, .pile { display: none; }
  .fleche { opacity: 1; transform: none; }
}
@media (pointer: coarse) { .apercu { display: none; } }
</style>
