<script setup lang="ts">
// Adresse de référence de l'accueil pour les moteurs de recherche.
useHead({ link: [{ rel: 'canonical', href: 'https://portfolio.houedanou.com/' }] })
</script>

<template>
  <main>
    <Ouverture />
    <Accroche />
    <Bande />
    <ListeProjets />
    <Services />
    <LazyCarte />
    <Blog />
    <Contact />
  </main>
</template>
