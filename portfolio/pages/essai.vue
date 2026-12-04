<script setup lang="ts">
// Page d'essai : un template Scrolltide gratuit (« Drop a Line ») porté en Vue, pour comparer avec le site actuel.
// Hors du menu et du sitemap, et non indexée.
useHead({ title: 'Essai Scrolltide', meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <main>
    <ContactLumiere />
  </main>
</template>
