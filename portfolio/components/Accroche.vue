<script setup lang="ts">
// Haut de page : très grand titre, forme 3D, phrase d'accroche.
const { t, langue } = useLangue()
const site = ref<{ titre: string, slug: string } | null>(null)   // site affiché dans la fenêtre 3D
const prete = ref(false)                                          // la forme 3D tourne et réagit
const touchee = useState('forme-touchee', () => false)
// Au repos, tant que le visiteur n'a pas essayé : une invite dit que la forme réagit.
const racine = ref<HTMLElement | null>(null)
useDefilement(racine)
const invite = computed(() => prete.value && !touchee.value && !site.value)
</script>

<template>
  <section id="haut" ref="racine" class="accroche enveloppe">
    <div class="accroche-fond"><div class="halo" data-parallaxe=".08" /><ClientOnly><Forme @site="site = $event" @prete="prete = true" /></ClientOnly></div>
    <p class="etiquette accroche-site" :class="{ visible: site || invite }" aria-hidden="true">
      <template v-if="site">{{ t('Idée devenue site', 'Idea turned website') }} : <NuxtLink :to="'/projets/' + site.slug + '/'" tabindex="-1"><b>{{ site.titre }}</b></NuxtLink></template>
      <b v-else-if="invite" class="invite"><span class="souris">{{ t('Survolez la forme', 'Hover the shape') }}</span><span class="doigt">{{ t('Touchez la forme', 'Tap the shape') }}</span></b>
    </p>
    <h1 class="etiquette accroche-repere">{{ t('Développeur web freelance à Abidjan', 'Freelance web developer in Abidjan') }}</h1>
    <p class="titre accroche-titre">
      <template v-if="langue === 'fr'">Je transforme des idées en produits <em>vivants.</em></template>
      <template v-else-if="langue === 'zh'">我把想法变成<em>有生命力的</em>产品。</template>
      <template v-else-if="langue === 'yue'">我將諗法變成<em>有生命力嘅</em>產品。</template>
      <template v-else>I turn ideas into <em>living</em> products.</template>
    </p>
    <div class="accroche-bas">
      <p>{{ t('Je travaille à Abidjan. Je dessine, je code et j’héberge des sites et des applications web, pour des entreprises de Côte d’Ivoire et d’ailleurs.', 'I work in Abidjan. I design, code and host websites and web apps for companies in Côte d’Ivoire and elsewhere.') }}</p>
      <Volet class="accroche-volet" />
      <a href="#projets" class="etiquette defiler">{{ t('Voir les projets', 'See the work') }}</a>
    </div>
  </section>
</template>

<style scoped>
.accroche { position: relative; min-height: 100svh; display: flex; flex-direction: column; justify-content: flex-end; gap: clamp(20px, 3vw, 40px); padding-top: calc(var(--etat) + 96px); padding-bottom: clamp(28px, 5vw, 64px); overflow: hidden; }
.accroche-fond { position: absolute; inset: 0; }
/* Les halos glissent un peu moins vite que le texte : une profondeur légère. */
.halo { position: absolute; inset: -8% 0; background: radial-gradient(ellipse 60% 55% at 72% 42%, rgba(137, 148, 228, .16), transparent 70%), radial-gradient(ellipse 45% 40% at 30% 80%, rgba(194, 122, 91, .12), transparent 70%); }
.accroche-repere, .accroche-titre, .accroche-bas { position: relative; }
.accroche-repere { color: var(--doux); }
.accroche-site { position: absolute; right: var(--bord); top: calc(var(--etat) + 96px); color: var(--doux); opacity: 0; transform: translateY(8px); transition: opacity .4s, transform .4s; }
.accroche-site.visible { opacity: 1; transform: none; }
.accroche-site b { color: var(--cuivre-clair); font-weight: 700; }
.accroche-site a { color: inherit; }
.accroche-site .doigt { display: none; }
@media (pointer: coarse) { .accroche-site .souris { display: none; } .accroche-site .doigt { display: inline; } }
/* Sur mobile, l'étiquette prend place dans le texte, juste au-dessus du repère. */
.accroche-site .invite { display: inline-block; padding: 10px 16px; border-radius: 999px; background: rgba(11, 14, 24, .78); color: var(--clair); }
@media (max-width: 900px) { .accroche-site { position: relative; right: auto; top: auto; } }
.accroche-titre { font-size: clamp(52px, 11.4vw, 196px); max-width: 11ch; text-wrap: balance; }
.accroche-bas { display: flex; align-items: flex-end; justify-content: space-between; gap: 32px; flex-wrap: wrap; padding-top: clamp(16px, 2vw, 28px); border-top: 1px solid var(--trait); }
.accroche-bas p { max-width: 38ch; color: var(--doux); font-size: clamp(16px, 1.35vw, 21px); }
.accroche-volet { margin-left: auto; width: 280px; }
/* Sur ordinateur, le bas de l'accroche laisse la place à la barre WhatsApp flottante (ContactRapide.vue). */
@media (min-width: 901px) { .accroche { padding-bottom: 108px; } }
@media (max-width: 900px) { .accroche-volet { margin-left: 0; width: 100%; } }
.defiler { display: inline-flex; align-items: center; min-height: 44px; color: var(--clair); }
@media (max-width: 900px) { .accroche-titre { max-width: none; } }
</style>
