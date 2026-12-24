<script setup lang="ts">
// Adresse de référence de l'accueil pour les moteurs de recherche.
useHead({ link: [{ rel: 'canonical', href: 'https://portfolio.houedanou.com/' }] })
</script>

<template>
  <main>
    <Ouverture />
    <!-- Relais : l'accroche reste en place, la bande et les projets montent par-dessus. Même jeu en bas de page. -->
    <Relais><Accroche /></Relais>
    <div class="releve releve-fond arrondi"><Bande /></div>
    <div class="releve releve-fond"><ListeProjets /></div>
    <Services />
    <Relais><LazyCarte /></Relais>
    <Relais releve><Blog /></Relais>
    <div class="releve releve-fond arrondi"><Contact /></div>
  </main>
</template>
