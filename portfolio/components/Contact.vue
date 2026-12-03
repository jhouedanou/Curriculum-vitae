<script setup lang="ts">
const { t } = useLangue()
</script>

<template>
  <footer id="contact" class="contact enveloppe">
    <p class="mono repere">Contact</p>
    <h2 class="titre enorme">{{ t('On construit quelque chose', 'Shall we build something') }} <em>{{ t('ensemble ?', 'together?') }}</em></h2>
    <a class="courriel" href="mailto:jhouedanou@gmail.com">jhouedanou@gmail.com <span aria-hidden="true">↗</span></a>
    <div class="pied mono">
      <span>© 2026 Jean Luc Houédanou</span>
      <span class="liens">
        <a href="https://github.com/jhouedanou" target="_blank" rel="noopener">GitHub</a>
        <a href="https://www.linkedin.com/in/jlhouedanou/" target="_blank" rel="noopener">LinkedIn</a>
        <a href="https://houedanou.com" target="_blank" rel="noopener">Blog</a>
      </span>
      <span>Abidjan, Côte d’Ivoire</span>
    </div>
  </footer>
</template>

<style scoped>
.contact { padding-block: clamp(72px, 12vw, 180px) 28px; background: radial-gradient(ellipse 70% 60% at 50% 110%, rgba(194, 122, 91, .22), transparent 70%); }
.enorme { font-size: clamp(44px, 9vw, 168px); max-width: 12ch; text-wrap: balance; }
.courriel { display: inline-flex; gap: 14px; margin-top: clamp(28px, 4vw, 56px); font: 300 clamp(22px, 3.2vw, 52px)/1.1 var(--titre); border-bottom: 1px solid var(--cuivre); padding-bottom: 6px; color: var(--cuivre-clair); }
.pied { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; margin-top: clamp(72px, 10vw, 160px); padding-top: 20px; border-top: 1px solid var(--trait); color: var(--doux); }
.liens { display: flex; gap: 24px; }
.liens a:hover { color: var(--clair); }
</style>
