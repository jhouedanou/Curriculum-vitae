<script setup lang="ts">
// Carte Abidjan → monde (idée de mag28.com et copingwithcapitalism.com). Les tracés viennent de data/carte.json,
// calculé au build par scripts-carte.mjs : pas de d3 dans le navigateur. Les arcs se dessinent en suivant
// le défilement, jamais seuls. En mode « moins de mouvement », la carte est déjà dessinée.
import carte from '~/data/carte.json'
import { projets } from '~/data/projets'

const { t, langue } = useLangue()
const section = ref<HTMLElement | null>(null)
const svg = ref<SVGSVGElement | null>(null)
let mm: gsap.MatchMedia | null = null
useDefilement(section)

const pays = computed(() => carte.clients.map(c => ({
  ...c,
  nomAffiche: c.nom[langue.value === 'en' ? 1 : 0],
  liste: c.projets.map(s => projets.find(p => p.slug === s)).filter((p): p is (typeof projets)[number] => !!p),
})))

onMounted(() => {
  const { $gsap } = useNuxtApp()
  mm = $gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const arcs = svg.value!.querySelectorAll<SVGPathElement>('.arc')
    const clients = svg.value!.querySelectorAll<SVGPathElement>('.client')
    const villes = svg.value!.querySelectorAll<SVGCircleElement>('.ville')
    const tl = $gsap.timeline({ scrollTrigger: { trigger: section.value, start: 'top 75%', end: 'center center', scrub: .5 } })
    tl.from(clients, { fillOpacity: 0, stagger: .1, duration: .4 }, 0)
      .fromTo(arcs, { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: .15, duration: .6, ease: 'none' }, .2)
      .from(villes, { scale: 0, transformOrigin: '50% 50%', stagger: .15, duration: .2 }, .5)
  })
})
onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <section id="carte" ref="section" class="section enveloppe carte">
    <div class="texte">
      <p class="etiquette repere">{{ t('Depuis Abidjan', 'From Abidjan') }}</p>
      <h2 class="titre grand">{{ t('À Abidjan,', 'In Abidjan,') }} <em>{{ t('avec des clients ailleurs aussi.', 'with clients elsewhere too.') }}</em></h2>
      <p class="intro">{{ t('J’ai des clients en Côte d’Ivoire, en Afrique centrale, en Afrique du Sud et en France. On échange sur WhatsApp ou en visio, et vous voyez le site avancer sur une adresse de test.', 'I have clients in Côte d’Ivoire, Central Africa, South Africa and France. We talk on WhatsApp or by video call, and you watch the site progress on a test address.') }}</p>
      <ul class="pays">
        <li v-for="c in pays" :key="c.id">
          <span class="nom">{{ c.nomAffiche }}</span>
          <span class="projets">
            <NuxtLink v-for="p in c.liste" :key="p.slug" :to="'/projets/' + p.slug + '/'">{{ p.title }}</NuxtLink>
          </span>
        </li>
      </ul>
    </div>
    <svg ref="svg" class="dessin" data-parallaxe=".05" :viewBox="`0 0 ${carte.largeur} ${carte.hauteur}`" role="img" :aria-label="t('Carte de l’Afrique et de l’Europe : des arcs partent d’Abidjan vers les pays des clients.', 'Map of Africa and Europe: arcs leave Abidjan towards the clients’ countries.')">
      <path class="fond" :d="carte.fond" />
      <path v-for="c in carte.clients" :key="c.id" class="client" :d="c.trace" />
      <path v-for="c in carte.clients.filter(c => c.arc)" :key="'a' + c.id" class="arc" pathLength="1" :d="c.arc" />
      <circle v-for="c in carte.clients.filter(c => c.arc)" :key="'v' + c.id" class="ville" :cx="c.x" :cy="c.y" r="7" />
      <circle class="abidjan" :cx="carte.abidjan[0]" :cy="carte.abidjan[1]" r="10" />
      <text class="etiquette-carte" :x="carte.abidjan[0] - 18" :y="carte.abidjan[1] + 6" text-anchor="end">Abidjan</text>
    </svg>
  </section>
</template>

<style scoped>
.carte { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: clamp(24px, 4vw, 72px); align-items: center; }
.grand { font-size: clamp(38px, 5vw, 84px); max-width: 12ch; margin-bottom: 20px; text-wrap: balance; }
.intro { max-width: 46ch; color: var(--doux); margin-bottom: 28px; }
.pays { list-style: none; padding: 0; margin: 0; display: grid; gap: 14px; }
.pays li { display: grid; gap: 2px; }
.pays .nom { font-weight: 700; color: var(--cuivre-clair); }
.pays .projets { display: flex; flex-wrap: wrap; column-gap: 20px; font-size: 16px; }
.pays a { display: inline-flex; align-items: center; min-height: 44px; color: var(--clair); }
.pays a:hover { color: var(--cuivre-clair); }
.dessin { width: 100%; height: auto; max-height: 86svh; }
.fond { fill: var(--papier); stroke: var(--nuit); stroke-width: 1; }
.client { fill: var(--cuivre); fill-opacity: .55; stroke: var(--nuit); stroke-width: 1; }
.arc { fill: none; stroke: var(--cuivre-clair); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 0; }
.ville { fill: var(--cuivre-clair); }
.abidjan { fill: var(--clair); stroke: var(--cuivre); stroke-width: 4; }
.etiquette-carte { fill: var(--clair); font: 700 26px var(--texte); }
@media (max-width: 900px) { .carte { grid-template-columns: 1fr; } }
</style>
