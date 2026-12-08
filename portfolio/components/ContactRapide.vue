<script setup lang="ts">
// Barre de contact direct, sur téléphone et tablette : WhatsApp et appel, visibles dès l'ouverture.
// Aucune animation : elle est dans le HTML dès le départ.
const { t } = useLangue()
const { tel, whatsapp } = useContact()
</script>

<template>
  <nav class="rapide" :aria-label="t('Contact direct', 'Direct contact')">
    <a class="whatsapp" :href="whatsapp" target="_blank" rel="noopener">WhatsApp</a>
    <a :href="tel">{{ t('Appeler', 'Call') }}</a>
  </nav>
</template>

<style scoped>
.rapide { display: none; }
@media (max-width: 900px) {
  .rapide { position: fixed; inset: auto 0 0; z-index: 105; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 10px var(--bord) calc(10px + env(safe-area-inset-bottom)); background: var(--nuit); border-top: 1px solid var(--trait); }
  .rapide a { display: grid; place-items: center; min-height: 48px; border-radius: 999px; background: var(--papier); color: var(--clair); font-weight: 700; }
  .rapide .whatsapp { background: var(--cuivre-clair); color: var(--nuit); }
}
</style>
