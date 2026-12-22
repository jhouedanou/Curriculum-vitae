<script setup lang="ts">
// Projets choisis : un carrousel horizontal. Sur ordinateur, la section reste fixée et le défilement fait glisser
// les projets (GSAP ScrollTrigger) ; sur téléphone, on glisse au doigt. Flèches et clavier partout.
// Les projets bougent seulement quand le visiteur agit : rien ne défile tout seul.
// Sous le carrousel, la liste complète reste disponible, repliée.
import { projets as tous } from '~/data/projets'
import { ordonner, captures, enAvant } from '~/data/cas'

const projets = ordonner(tous)
const vedettes = projets.filter(p => enAvant.includes(p.slug))

const { t, langue } = useLangue()
const { alt } = useReferencement()
const base = useRuntimeConfig().app.baseURL
const image = (p: (typeof projets)[number]) => captures(p.slug)[0] || p.image || null
const texte = (p: (typeof projets)[number]) => (langue.value === 'en' && p.descriptionEn ? p.descriptionEn : p.description)

const section = ref<HTMLElement | null>(null)
const scene = ref<HTMLElement | null>(null)
const piste = ref<HTMLElement | null>(null)
const jauge = ref<HTMLElement | null>(null)
const actuel = ref(0)
useDefilement(section)
const fixe = ref(false)   // vrai quand la section est fixée et pilotée par le défilement (ordinateur)
let tween: gsap.core.Tween | null = null
let mm: gsap.MatchMedia | null = null

// Chaque carte rétrécit et s'assombrit en s'éloignant du centre ; l'image glisse un peu moins vite que la carte.
const maj = () => {
  const el = piste.value; if (!el) return
  const cartes = [...el.children] as HTMLElement[], cx = window.innerWidth / 2, calme = useCalme()
  let proche = 0, dmin = Infinity
  cartes.forEach((c, i) => {
    const r = c.getBoundingClientRect(), d = (r.left + r.width / 2 - cx) / r.width, a = Math.min(1, Math.abs(d))
    if (Math.abs(d) < dmin) { dmin = Math.abs(d); proche = i }
    if (!calme) {
      c.style.transform = `scale(${1 - a * .07})`
      const img = c.querySelector('img'); if (img) img.style.transform = `translateX(${(-d * 4).toFixed(2)}%)`
    }
    const voile = c.querySelector<HTMLElement>('.voile'); if (voile) voile.style.opacity = (a * .55).toFixed(3)
  })
  const p = tween ? tween.progress() : el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)
  if (tween) proche = Math.round(p * (cartes.length - 1))
  if (jauge.value) jauge.value.style.transform = `scaleX(${Math.max(.02, p)})`
  actuel.value = proche
}

const aller = (i: number) => {
  const n = vedettes.length; i = Math.max(0, Math.min(n - 1, i))
  const { $lenis } = useNuxtApp(), st = tween?.scrollTrigger
  if (st) {
    const y = st.start + (st.end - st.start) * (i / (n - 1))
    if ($lenis) $lenis.scrollTo(y, { duration: 1 }); else window.scrollTo({ top: y, behavior: useCalme() ? 'auto' : 'smooth' })
  } else if (piste.value) {
    const c = piste.value.children[i] as HTMLElement, premier = piste.value.children[0] as HTMLElement
    piste.value.scrollTo({ left: c.offsetLeft - premier.offsetLeft, behavior: useCalme() ? 'auto' : 'smooth' })
  }
}
const touche = (e: KeyboardEvent) => {
  if (e.key === 'ArrowRight') { e.preventDefault(); aller(actuel.value + 1) }
  if (e.key === 'ArrowLeft') { e.preventDefault(); aller(actuel.value - 1) }
}
const surDefilement = () => { if (!tween) requestAnimationFrame(maj) }

onMounted(() => {
  const { $gsap } = useNuxtApp()
  mm = $gsap.matchMedia()
  mm.add('(min-width: 901px)', () => {
    const el = piste.value!
    fixe.value = true
    const distance = () => Math.max(0, el.scrollWidth - window.innerWidth)
    tween = $gsap.to(el, {
      x: () => -distance(), ease: 'none',
      scrollTrigger: { trigger: section.value, pin: scene.value, refreshPriority: 1, start: 'top top', end: () => '+=' + distance(), scrub: .5, invalidateOnRefresh: true,
        snap: { snapTo: 1 / (vedettes.length - 1), inertia: false, duration: { min: .2, max: .5 }, delay: .08 }, onRefresh: maj },
    })
    $gsap.ticker.add(maj); maj()
    return () => { $gsap.ticker.remove(maj); tween = null; fixe.value = false; el.style.transform = '' }
  })
  mm.add('(max-width: 900px)', () => { maj() })
  window.addEventListener('resize', maj)
})
onBeforeUnmount(() => { mm?.revert(); window.removeEventListener('resize', maj) })
</script>

<template>
  <section id="projets" ref="section" class="galerie" :aria-label="t('Projets choisis', 'Selected work')" aria-roledescription="carrousel" @keydown="touche">
    <div ref="scene" class="scene">
      <div class="tete-galerie enveloppe">
        <div>
          <p class="etiquette repere">{{ t('Projets choisis', 'Selected work') }}</p>
          <h2 class="titre grand">{{ t('Des projets qui vivent en', 'Projects that live in') }} <em>production.</em></h2>
          <p class="intro">{{ t('Sites, applications et jeux développés pour CIPREL, Castel Afrique, Soboa, Dinor, Vodacom ou FeexPay. Chaque projet est en ligne : ouvrez-le pour voir le site.', 'Websites, apps and games built for CIPREL, Castel Afrique, Soboa, Dinor, Vodacom or FeexPay. Every project is live: open it to see the site.') }}</p>
        </div>
        <div class="commandes">
          <span class="etiquette compte" aria-live="polite">{{ actuel + 1 }} {{ t('sur', 'of') }} {{ vedettes.length }}</span>
          <button class="fleche" type="button" :aria-label="t('Projet précédent', 'Previous project')" :disabled="actuel === 0" @click="aller(actuel - 1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button class="fleche" type="button" :aria-label="t('Projet suivant', 'Next project')" :disabled="actuel === vedettes.length - 1" @click="aller(actuel + 1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <div ref="piste" class="piste" :class="{ natif: !fixe }" @scroll.passive="surDefilement">
        <article v-for="(p, i) in vedettes" :key="p.id" class="carte" data-voyage-groupe :aria-label="`${i + 1} ${t('sur', 'of')} ${vedettes.length} : ${p.title}`">
          <NuxtLink :to="'/projets/' + p.slug + '/'" class="capture" tabindex="-1" data-curseur="voir" data-voyage @click="partir">
            <img v-if="image(p)" :src="base + image(p)" :alt="alt(p.title)" width="1600" height="1000" :loading="i < 2 ? 'eager' : 'lazy'" decoding="async">
            <span class="voile" />
          </NuxtLink>
          <div class="legende">
            <h3 class="nom"><NuxtLink :to="'/projets/' + p.slug + '/'" @click="partir">{{ p.title }}</NuxtLink></h3>
            <a v-if="p.url" class="lien" :href="p.url" target="_blank" rel="noopener">{{ t('Voir le site', 'Visit the site') }}</a>
            <p>{{ texte(p) }}</p>
            <p class="tech">{{ p.technologies.slice(0, 3).join(', ') }}</p>
          </div>
        </article>
      </div>
      <div class="jauge" aria-hidden="true"><i ref="jauge" /></div>
    </div>
  </section>
  <div class="enveloppe tous">
    <details>
      <summary class="etiquette">{{ t('Voir les', 'See all') }} {{ projets.length }} {{ t('projets', 'projects') }}</summary>
      <ul>
        <li v-for="p in projets" :key="p.id"><NuxtLink :to="'/projets/' + p.slug + '/'">{{ p.title }}</NuxtLink></li>
      </ul>
    </details>
  </div>
</template>

<style scoped>
.galerie { position: relative; --cw: clamp(440px, calc((100svh - 580px) * 1.7), min(62vw, 980px)); }
.scene { min-height: 100svh; display: flex; flex-direction: column; justify-content: center; gap: clamp(18px, 3vh, 32px); padding-block: calc(var(--etat) + 76px) 104px; overflow: hidden; }
/* En bas, 104 px restent libres pour la barre WhatsApp flottante (ContactRapide.vue). */
.tete-galerie { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 32px; }
.tete-galerie .repere { margin-bottom: 14px; }
.grand { font-size: clamp(34px, 3.8vw, 60px); max-width: 22ch; margin-bottom: 12px; text-wrap: balance; }
.intro { max-width: 68ch; color: var(--doux); font-size: clamp(16px, 1.2vw, 19px); }
.commandes { display: flex; align-items: center; gap: 10px; }
.compte { color: var(--doux); margin-right: 6px; white-space: nowrap; }
.fleche { width: 48px; height: 48px; display: grid; place-items: center; border: 0; border-radius: 50%; background: rgba(243, 238, 229, .1); cursor: pointer; }
.fleche:hover { background: rgba(243, 238, 229, .18); }
.fleche:disabled { opacity: .35; cursor: default; }
.fleche svg { width: 20px; height: 20px; stroke: var(--clair); fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.piste { display: flex; gap: clamp(16px, 2vw, 28px); padding-inline: calc((100vw - var(--cw)) / 2); will-change: transform; }
.piste.natif { overflow-x: auto; scroll-snap-type: x mandatory; padding-inline: var(--bord); scroll-padding-inline: var(--bord); scrollbar-width: none; }
.piste.natif::-webkit-scrollbar { display: none; }
.carte { flex: 0 0 var(--cw); scroll-snap-align: start; transform-origin: 50% 50%; }
.capture { position: relative; display: block; aspect-ratio: 16 / 9.4; border-radius: 14px; overflow: hidden; background: var(--papier); }
.capture img { position: absolute; inset: 0 -6%; width: 112%; height: 100%; object-fit: cover; object-position: top; }
/* Survol : l'image fait un léger zoom et le nom passe en cuivre. `scale` ne touche pas au `transform` du défilement. */
.capture img { transition: scale .3s cubic-bezier(.2, .8, .2, 1); }
.nom a { transition: color .25s; }
@media (hover: hover) { .carte:hover .capture img { scale: 1.04; } .carte:hover .nom a { color: var(--cuivre-clair); } }
.voile { position: absolute; inset: 0; background: var(--nuit); opacity: 0; pointer-events: none; }
.legende { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 24px; align-items: start; padding-top: 14px; }
.nom { font: 300 clamp(24px, 2.4vw, 36px)/1.08 var(--titre); letter-spacing: -.02em; }
.nom a { display: inline-flex; min-height: 48px; align-items: center; }
.lien { grid-column: 2; grid-row: 1 / span 2; display: inline-flex; align-items: center; min-height: 48px; color: var(--cuivre-clair); font-weight: 700; white-space: nowrap; }
.lien:hover { text-decoration: underline; }
.legende p { grid-column: 1; color: var(--doux); font-size: 16px; }
.legende .tech { font-size: 14px; }
.legende p:not(.tech) { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
/* Écran bas (portable 720 à 800 px) : le carrousel doit tenir au-dessus de la barre flottante. */
@media (min-width: 901px) and (max-height: 820px) {
  .intro, .legende p:not(.tech) { display: none; }
  .scene { padding-block: calc(var(--etat) + 64px) 96px; }
}
.jauge { margin-inline: var(--bord); height: 2px; background: var(--trait); overflow: hidden; }
.jauge i { display: block; height: 100%; background: var(--cuivre); transform-origin: 0 50%; transform: scaleX(0); }
.tous { padding-block: 8px clamp(40px, 6vw, 80px); }
.tous summary { display: inline-flex; align-items: center; min-height: 44px; cursor: pointer; color: var(--cuivre-clair); }
.tous ul { list-style: none; padding: 0; margin: 16px 0 0; columns: 3 220px; column-gap: 32px; }
.tous li a { display: inline-flex; align-items: center; min-height: 44px; color: var(--clair); }
.tous li a:hover { color: var(--cuivre-clair); }
@media (max-width: 900px) {
  .galerie { --cw: 84vw; }
  .scene { min-height: 0; padding-block: clamp(72px, 12vw, 120px) 24px; }
  .legende { grid-template-columns: minmax(0, 1fr); }
  .lien { grid-column: 1; grid-row: auto; }
  .compte { display: none; }
}
</style>
