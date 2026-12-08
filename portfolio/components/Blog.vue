<script setup lang="ts">
// Encart vers le blog : le pendant de l'encart « Portfolio » de houedanou.com.
const { t } = useLangue()
</script>

<template>
  <aside id="blog" class="section enveloppe blog" :aria-label="t('Blog', 'Blog')">
    <div class="blog-haut">
      <p class="etiquette repere">Blog</p>
      <p class="blog-texte titre">{{ t('J’écris aussi, entre deux projets. Tech, culture numérique et réflexions depuis Abidjan : mes billets sont réunis sur mon blog.', 'I also write, between two projects. Tech, digital culture and thoughts from Abidjan: my posts live on my blog.') }}</p>
    </div>
    <a class="blog-lien titre" href="https://houedanou.com" target="_blank" rel="noopener">
      <span>{{ t('Lire mon blog', 'Read my blog') }}</span>
      <span class="blog-fleche" aria-hidden="true">↗</span>
    </a>
  </aside>
</template>

<style scoped>
.blog-haut { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr); gap: clamp(20px, 3vw, 48px); align-items: start; margin-bottom: clamp(32px, 5vw, 72px); }
.blog-haut .repere { margin-bottom: 0; }
.blog-texte { max-width: 30ch; color: var(--doux); font-size: clamp(22px, 2.5vw, 38px); line-height: 1.22; }
.blog-lien { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding-block: clamp(20px, 2.6vw, 40px); border-block: 1px solid var(--trait); color: var(--clair); font-size: clamp(44px, 8.6vw, 148px); line-height: 1; transition: color .35s, padding .45s cubic-bezier(.2, .8, .2, 1); }
.blog-fleche { font-family: var(--texte); font-size: .5em; transition: transform .45s cubic-bezier(.2, .8, .2, 1); }
.blog-lien:hover, .blog-lien:focus-visible { color: var(--cuivre-clair); padding-inline: 14px; }
.blog-lien:hover .blog-fleche, .blog-lien:focus-visible .blog-fleche { transform: translate(6px, -6px); }
@media (max-width: 900px) { .blog-haut { grid-template-columns: 1fr; } }
</style>
