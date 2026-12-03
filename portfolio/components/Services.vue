<script setup lang="ts">
const { t } = useLangue()
const section = ref<HTMLElement | null>(null)
let contexte: { revert: () => void } | null = null
const services = computed(() => [
  { nom: t('Développement web', 'Web development'), texte: t('Applications et sites avec Vue, Nuxt, Laravel et PHP. Du prototype à la mise en production.', 'Apps and sites with Vue, Nuxt, Laravel and PHP. From prototype to production.'), outils: 'Vue · Nuxt · Laravel · Supabase' },
  { nom: t('Design d’interface', 'Interface design'), texte: t('Maquettes Figma, design systems, puis intégration fidèle au pixel près.', 'Figma mockups, design systems, then pixel-faithful integration.'), outils: 'Figma · Adobe XD · UI/UX' },
  { nom: t('Mise en ligne et serveurs', 'Shipping and servers'), texte: t('Hébergement, déploiement continu, sécurité et suivi des serveurs Linux.', 'Hosting, continuous deployment, security and Linux server monitoring.'), outils: 'Docker · GitLab CI/CD · Linux' },
])
onMounted(() => {
  if (useCalme()) return
  const { $gsap } = useNuxtApp()
  contexte = $gsap.context(() => {
    $gsap.fromTo('.service', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .12, scrollTrigger: { trigger: section.value, start: 'top 70%' } })
  }, section.value!)
})
onBeforeUnmount(() => contexte?.revert())
</script>

<template>
  <section id="services" ref="section" class="section enveloppe">
    <p class="mono repere">{{ t('Ce que je fais', 'What I do') }}</p>
    <h2 class="titre grand">{{ t('Du premier pixel au dernier', 'From first pixel to last') }} <em>{{ t('serveur.', 'server.') }}</em></h2>
    <div class="grille">
      <article v-for="s in services" :key="s.nom" class="service">
        <h3 class="titre">{{ s.nom }}</h3>
        <p>{{ s.texte }}</p>
        <p class="mono">{{ s.outils }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.grand { font-size: clamp(38px, 6.4vw, 108px); max-width: 13ch; margin-bottom: clamp(32px, 6vw, 88px); text-wrap: balance; }
.grille { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(20px, 3vw, 48px); }
.service { display: grid; gap: 16px; align-content: start; padding-top: 24px; border-top: 1px solid var(--trait); }
.service h3 { font-size: clamp(24px, 2.3vw, 36px); }
.service p { color: var(--doux); }
.service .mono { color: var(--cuivre-clair); }
@media (max-width: 900px) { .grille { grid-template-columns: 1fr; } }
</style>
