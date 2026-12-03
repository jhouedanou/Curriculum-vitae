<script setup lang="ts">
// Haut de page : très grand titre, forme 3D, phrase d'accroche.
const { t, langue } = useLangue()
const fini = useState('chargement-fini', () => false)
const titre = ref<HTMLElement | null>(null)
const site = ref<string | null>(null)   // nom du site affiché dans la fenêtre 3D
let decoupe: { revert: () => void } | null = null

const animer = async () => {
  // Sur petit écran, le titre est déjà affiché par le HTML : on ne le masque pas pour le réanimer.
  if (useCalme() || !titre.value || window.innerWidth < 900) return
  const { $gsap, $SplitText } = useNuxtApp()
  await nextTick()
  decoupe?.revert()
  // SplitText découpe le titre en lignes ; chaque ligne monte depuis son masque.
  const s = $SplitText.create(titre.value, { type: 'lines', mask: 'lines' })
  decoupe = s
  $gsap.fromTo(s.lines, { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: 'power4.out', stagger: .09 })
  $gsap.fromTo('.accroche-bas > *', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .08, delay: .5 })
}
watch(fini, v => v && animer(), { immediate: true })
watch(langue, () => animer())
onMounted(() => { if (fini.value) animer() })
</script>

<template>
  <section id="haut" class="accroche enveloppe">
    <div class="accroche-fond"><ClientOnly><Forme @site="site = $event" /></ClientOnly></div>
    <p class="mono accroche-site" :class="{ visible: site }" aria-hidden="true">{{ t('Idée devenue site', 'Idea turned website') }} : <b>{{ site }}</b></p>
    <p class="mono accroche-repere">{{ t('Développeur web full stack indépendant', 'Independent full-stack web developer') }} · Abidjan</p>
    <h1 ref="titre" class="titre accroche-titre" :key="langue">
      <template v-if="langue === 'fr'">Je transforme des idées en produits <em>vivants.</em></template>
      <template v-else>I turn ideas into <em>living</em> products.</template>
    </h1>
    <div class="accroche-bas">
      <p>{{ t('Je conçois, je développe et je mets en ligne des sites et des applications web, du premier pixel au dernier serveur.', 'I design, build and ship websites and web apps, from the first pixel to the last server.') }}</p>
      <a href="#projets" class="mono defiler">{{ t('Voir les projets', 'See the work') }} <span aria-hidden="true">↓</span></a>
    </div>
  </section>
</template>

<style scoped>
.accroche { position: relative; min-height: 100svh; display: flex; flex-direction: column; justify-content: flex-end; gap: clamp(20px, 3vw, 40px); padding-top: calc(var(--etat) + 96px); padding-bottom: clamp(28px, 5vw, 64px); overflow: hidden; }
.accroche-fond { position: absolute; inset: 0; background: radial-gradient(ellipse 60% 55% at 72% 42%, rgba(137, 148, 228, .16), transparent 70%), radial-gradient(ellipse 45% 40% at 30% 80%, rgba(194, 122, 91, .12), transparent 70%); }
.accroche-repere, .accroche-titre, .accroche-bas { position: relative; }
.accroche-repere { color: var(--doux); }
.accroche-site { position: absolute; right: var(--bord); top: calc(var(--etat) + 96px); color: var(--doux); opacity: 0; transform: translateY(8px); transition: opacity .4s, transform .4s; }
.accroche-site.visible { opacity: 1; transform: none; }
.accroche-site b { color: var(--cuivre-clair); font-weight: 500; }
@media (max-width: 900px) { .accroche-site { display: none; } }
.accroche-titre { font-size: clamp(52px, 11.4vw, 196px); max-width: 11ch; text-wrap: balance; }
.accroche-bas { display: flex; align-items: flex-end; justify-content: space-between; gap: 32px; flex-wrap: wrap; padding-top: clamp(16px, 2vw, 28px); border-top: 1px solid var(--trait); }
.accroche-bas p { max-width: 38ch; color: var(--doux); font-size: clamp(16px, 1.35vw, 21px); }
.defiler { display: inline-flex; gap: 10px; color: var(--clair); }
@media (max-width: 900px) { .accroche-titre { max-width: none; } }
</style>
