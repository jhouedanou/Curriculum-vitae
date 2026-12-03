<script setup lang="ts">
// Page d'erreur (adresse inconnue, projet introuvable).
defineProps<{ error: { statusCode?: number } }>()
const retour = () => clearError({ redirect: '/' })
</script>

<template>
  <main class="erreur enveloppe">
    <p class="mono">Erreur {{ error?.statusCode || 404 }}</p>
    <h1 class="titre">Cette page n'existe <em>pas.</em></h1>
    <button type="button" class="mono" @click="retour">← Retour à l'accueil</button>
  </main>
</template>

<style scoped>
.erreur { min-height: 100svh; display: grid; align-content: center; gap: 28px; }
.erreur .mono { color: var(--doux); }
.erreur h1 { font-size: clamp(48px, 9vw, 150px); max-width: 12ch; }
.erreur button { justify-self: start; color: var(--cuivre-clair); }
</style>
