<script setup lang="ts">
const { t } = useLangue()
const { affiche, tel, whatsapp } = useContact()
</script>

<template>
  <footer id="contact" class="contact enveloppe">
    <p class="etiquette repere">Contact</p>
    <h2 class="titre enorme">{{ t('On construit quelque chose', 'Shall we build something') }} <em>{{ t('ensemble ?', 'together?') }}</em></h2>
    <div class="deux">
      <div>
        <p class="texte">{{ t('Un site, une application, une refonte ? Raconte-moi. Je travaille en freelance depuis Abidjan, sur place ou à distance, et je réponds vite, avec des mots simples et des pistes concrètes.', 'A website, an app, a rebuild? Tell me. I work freelance from Abidjan, on site or remotely, and I answer quickly, with plain words and concrete ideas.') }}</p>
        <a class="courriel" href="mailto:jhouedanou@gmail.com">jhouedanou@gmail.com <span aria-hidden="true">↗</span></a>
        <p class="etiquette tel"><a :href="tel">{{ affiche }}</a><a :href="whatsapp" target="_blank" rel="noopener">WhatsApp ↗</a></p>
      </div>
      <Formulaire />
    </div>
    <div class="pied etiquette">
      <span>© 2026 Jean Luc Houédanou</span>
      <span class="liens">
        <a href="https://github.com/jhouedanou" target="_blank" rel="noopener">GitHub</a>
        <a href="https://www.linkedin.com/in/jlhouedanou/" target="_blank" rel="noopener">LinkedIn</a>
        <a href="https://houedanou.com" target="_blank" rel="noopener">Blog</a>
      </span>
      <span class="liens">
        <a href="/classique.html">{{ t('Version classique', 'Classic version') }}</a>
        <a href="/galerie.html">{{ t('Galerie', 'Gallery') }}</a>
        <a href="/portfolio-vr.html">VR</a>
      </span>
      <span>Abidjan, Côte d’Ivoire</span>
    </div>
    <!-- Paragraphe pour le référencement : visible, en petit, uniquement des faits déjà présents sur le site. -->
    <p class="seo">{{ t(
      'Jean Luc Houédanou, développeur web freelance à Abidjan, Côte d’Ivoire. Je crée des sites web, des sites vitrines et des applications web et mobiles sur mesure en Vue, Nuxt et Laravel, et j’assure l’hébergement, la maintenance et le dépannage de sites WordPress. J’ai travaillé pour CIPREL, Castel Afrique et Soboa, et j’accompagne les entreprises d’Abidjan et d’ailleurs, sur place ou à distance.',
      'Jean Luc Houédanou, freelance web developer in Abidjan, Côte d’Ivoire. I build websites, showcase sites and custom web and mobile apps with Vue, Nuxt and Laravel, and I handle hosting, maintenance and WordPress troubleshooting. I have worked for CIPREL, Castel Afrique and Soboa, and I support businesses in Abidjan and beyond, on site or remotely.'
    ) }}</p>
  </footer>
</template>

<style scoped>
.contact { padding-block: clamp(72px, 12vw, 180px) 28px; background: radial-gradient(ellipse 70% 60% at 50% 110%, rgba(194, 122, 91, .22), transparent 70%); }
.enorme { font-size: clamp(44px, 9vw, 168px); max-width: 12ch; text-wrap: balance; }
.deux { display: grid; grid-template-columns: 1fr 1.1fr; gap: clamp(32px, 6vw, 96px); margin-top: clamp(40px, 6vw, 88px); align-items: start; }
.texte { color: var(--doux); max-width: 34ch; font-size: clamp(16px, 1.35vw, 21px); }
.tel { display: flex; flex-wrap: wrap; gap: 8px 24px; margin-top: 18px; color: var(--doux); }
.tel a { display: inline-flex; align-items: center; min-height: 44px; }
.tel a:hover { color: var(--clair); }
@media (max-width: 900px) { .deux { grid-template-columns: 1fr; } }
.courriel { display: inline-flex; align-items: center; min-height: 44px; gap: 14px; margin-top: 28px; font: 300 clamp(20px, 2.2vw, 34px)/1.1 var(--titre); border-bottom: 1px solid var(--cuivre); padding-bottom: 6px; color: var(--cuivre-clair); }
.pied { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; margin-top: clamp(72px, 10vw, 160px); padding-top: 20px; border-top: 1px solid var(--trait); color: var(--doux); }
.liens { display: flex; flex-wrap: wrap; gap: 0 24px; }
.liens a { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; min-width: 44px; }
.liens a:hover { color: var(--clair); }
.seo { margin-top: 12px; max-width: 110ch; font-size: 13px; line-height: 1.6; color: var(--doux); opacity: .85; }
</style>
