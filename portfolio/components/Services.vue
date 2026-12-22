<script setup lang="ts">
// Services en spirale 3D (idée de mag28.com). Sur ordinateur, la section reste fixée et le défilement fait tourner
// une hélice de cartes ; la carte de face est nette, les autres s'assombrissent. Flèches et clavier aussi.
// Rien ne tourne seul. Sur téléphone et en mode « moins de mouvement » : les cartes à plat, en liste.
// Le texte est dans le HTML dès le départ, quelle que soit la mise en page.
const { t } = useLangue()
const services = computed(() => [
  { nom: t('Sites et applications web', 'Websites and web apps'), texte: t('Je fais des sites d’entreprise et des outils de travail : gestion RH, CRM pour les commerciaux, plateforme par abonnement. J’utilise surtout Vue, Nuxt et Laravel.', 'I build company websites and work tools: HR management, a CRM for sales teams, a subscription platform. I mostly use Vue, Nuxt and Laravel.'), outils: 'Vue · Nuxt · Laravel · Supabase' },
  { nom: t('Applications mobiles et jeux de marque', 'Mobile apps and branded games'), texte: t('J’ai fait les applications Dinor et TimeoRH, et des jeux et des quiz pour CIPREL, Soboa et Azito Energie, sur leurs stands ou pendant leurs campagnes.', 'I made the Dinor and TimeoRH apps, and games and quizzes for CIPREL, Soboa and Azito Energie, at their booths or during their campaigns.'), outils: 'Flutter · PWA · Nuxt · JavaScript' },
  { nom: t('Design d’interface (UI/UX)', 'Interface design (UI/UX)'), texte: t('Je dessine les écrans sur Figma. Vous les corrigez avant que je commence à coder.', 'I draw the screens in Figma. You correct them before I start coding.'), outils: 'Figma · Adobe XD · UI/UX' },
  { nom: t('Hébergement et maintenance', 'Hosting and maintenance'), texte: t('Je mets le site en ligne et je peux m’occuper du serveur ensuite : mises à jour, sauvegardes, sécurité.', 'I put the site online and can look after the server afterwards: updates, backups, security.'), outils: 'Docker · GitLab CI/CD · Linux' },
])
const n = 4
const PAS = 45          // degrés entre deux cartes sur l'hélice
const MONTEE = 150      // pixels de montée entre deux cartes

const section = ref<HTMLElement | null>(null)
const scene = ref<HTMLElement | null>(null)
useDefilement(section)
const helice = ref<HTMLElement | null>(null)
const actuel = ref(0)
const spirale = ref(false)   // vrai sur ordinateur sans « moins de mouvement »
let tween: gsap.core.Tween | null = null
let mm: gsap.MatchMedia | null = null

// Chaque carte s'assombrit selon l'angle qui la sépare de la face.
const maj = () => {
  if (!tween || !helice.value) return
  const p = tween.progress()
  actuel.value = Math.round(p * (n - 1))
  ;[...helice.value.children].forEach((c, i) => {
    const a = (i - p * (n - 1)) * PAS * Math.PI / 180
    ;(c as HTMLElement).style.setProperty('--voile', (Math.min(1, Math.abs(Math.sin(a / 2)) * 1.4) * .7).toFixed(3))
  })
}

const aller = (i: number) => {
  i = Math.max(0, Math.min(n - 1, i))
  const st = tween?.scrollTrigger
  if (!st) return
  const y = st.start + (st.end - st.start) * (i / (n - 1))
  const { $lenis } = useNuxtApp()
  if ($lenis) $lenis.scrollTo(y, { duration: 1 }); else window.scrollTo({ top: y, behavior: 'smooth' })
}
const touche = (e: KeyboardEvent) => {
  if (!spirale.value) return
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); aller(actuel.value + 1) }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); aller(actuel.value - 1) }
}

onMounted(() => {
  const { $gsap } = useNuxtApp()
  mm = $gsap.matchMedia()
  mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
    spirale.value = true
    const distance = () => window.innerHeight * 2.4
    // L'hélice recule de son rayon : la carte de face reste à sa taille, les autres partent en profondeur.
    const rayon = () => Math.min(560, window.innerWidth * .42)
    nextTick(() => {
      tween = $gsap.fromTo(helice.value, { rotateY: 0, y: 0, z: () => -rayon() }, {
        rotateY: -(n - 1) * PAS, y: -(n - 1) * MONTEE, z: () => -rayon(), ease: 'none',
        scrollTrigger: { trigger: section.value, pin: scene.value, refreshPriority: 1, start: 'top top', end: () => '+=' + distance(), scrub: .6, invalidateOnRefresh: true,
          snap: { snapTo: 1 / (n - 1), inertia: false, duration: { min: .2, max: .6 }, delay: .08 } },
      })
      $gsap.ticker.add(maj); maj()
    })
    return () => { $gsap.ticker.remove(maj); tween = null; spirale.value = false }
  })
})
onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <section id="services" ref="section" class="services" :class="{ spirale }" @keydown="touche">
    <div ref="scene" class="scene enveloppe">
      <div class="tete">
        <div>
          <p class="etiquette repere">{{ t('Services de développement web', 'Web development services') }}</p>
          <h2 class="titre grand">{{ t('Ce que je peux faire', 'What I can do') }} <em>{{ t('pour vous.', 'for you.') }}</em></h2>
          <NuxtLink to="/creation-site-web/" class="voir-tarifs">{{ t('Voir les tarifs', 'See the prices') }}</NuxtLink>
        </div>
        <div v-if="spirale" class="commandes">
          <span class="etiquette compte" aria-live="polite">{{ actuel + 1 }} / {{ n }}</span>
          <button class="fleche" type="button" :aria-label="t('Service précédent', 'Previous service')" :disabled="actuel === 0" @click="aller(actuel - 1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button class="fleche" type="button" :aria-label="t('Service suivant', 'Next service')" :disabled="actuel === n - 1" @click="aller(actuel + 1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <div class="espace">
        <div ref="helice" class="helice">
          <article v-for="(s, i) in services" :key="i" class="service" :style="{ '--i': i }">
            <span class="numero titre" aria-hidden="true">0{{ i + 1 }}</span>
            <h3 class="titre">{{ s.nom }}</h3>
            <p>{{ s.texte }}</p>
            <p class="etiquette outils">{{ s.outils }}</p>
          </article>
        </div>
      </div>
    </div>
    <p class="enveloppe suite"><NuxtLink to="/developpeur-web-freelance-abidjan/" class="etiquette second">{{ t('Engager un développeur freelance', 'Hire a freelance developer') }} →</NuxtLink></p>
  </section>
</template>

<style scoped>
.services { padding-block: clamp(72px, 10vw, 160px); }
.suite { position: relative; z-index: 2; margin-top: clamp(24px, 3vw, 40px); }
.second { display: inline-flex; align-items: center; min-height: 44px; color: var(--cuivre-clair); }
.second:hover { color: var(--clair); }
.voir-tarifs { display: inline-flex; align-items: center; min-height: 52px; padding: 0 28px; border-radius: 999px; background: var(--cuivre); color: var(--nuit); font-weight: 700; margin-bottom: clamp(32px, 5vw, 72px); transition: background .25s; }
.voir-tarifs:hover { background: var(--cuivre-clair); }
.grand { font-size: clamp(38px, 5.4vw, 92px); max-width: 16ch; text-wrap: balance; margin-bottom: clamp(20px, 2vw, 28px); }
.tete { position: relative; z-index: 2; display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 32px; }
.helice { display: grid; grid-template-columns: repeat(2, 1fr); gap: clamp(16px, 2.4vw, 32px); }
.service { display: grid; gap: 14px; align-content: start; padding: clamp(22px, 2.6vw, 36px); border-radius: 16px; background: var(--papier); }
.numero { color: var(--cuivre-clair); font-size: clamp(28px, 2.4vw, 40px); font-style: italic; }
.service h3 { font-size: clamp(24px, 2.2vw, 34px); }
.service p { color: var(--doux); }
.service .outils { color: var(--cuivre-clair); }
.commandes { display: flex; align-items: center; gap: 10px; margin-bottom: clamp(32px, 5vw, 72px); }
.compte { color: var(--doux); margin-right: 6px; }
.fleche { width: 48px; height: 48px; display: grid; place-items: center; border: 0; border-radius: 50%; background: rgba(243, 238, 229, .1); cursor: pointer; }
.fleche:hover { background: rgba(243, 238, 229, .18); }
.fleche:disabled { opacity: .35; cursor: default; }
.fleche svg { width: 20px; height: 20px; stroke: var(--clair); fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

/* Spirale (ordinateur) : l'hélice tourne autour d'un axe vertical, chaque carte est posée à 45° et 150 px de la précédente. */
.spirale { padding-block: 0; }
.spirale .scene { min-height: 100svh; display: flex; flex-direction: column; justify-content: center; padding-block: calc(var(--etat) + 76px) 104px; overflow: hidden; }
.spirale .voir-tarifs, .spirale .commandes { margin-bottom: 0; }
.spirale .espace { flex: 1; min-height: 420px; perspective: 1600px; display: grid; place-items: center; }
.spirale .helice { position: relative; display: block; width: min(460px, 36vw); height: 340px; transform-style: preserve-3d; }
.spirale .service { position: absolute; inset: 0; backface-visibility: hidden;
  transform: translateY(calc(var(--i) * 150px)) rotateY(calc(var(--i) * 45deg)) translateZ(min(560px, 42vw)); }
.spirale .service::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: var(--nuit); opacity: var(--voile, 0); pointer-events: none; }
@media (max-width: 900px) { .helice { grid-template-columns: 1fr; } }
</style>
