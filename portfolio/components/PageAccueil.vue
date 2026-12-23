<script setup lang="ts">
// Contenu de l'accueil, commun à / (français, anglais), /zh/ (mandarin) et /yue/ (cantonais).
import type { Langue } from '~/composables/useLangue'
const props = defineProps<{ version: Langue }>()
const SITE = 'https://portfolio.houedanou.com'

// Titre et description des versions chinoises ; ceux du français sont dans nuxt.config.ts.
const chinois = {
  zh: ['阿比让自由网站开发者 | Jean Luc Houédanou', '科特迪瓦阿比让的自由网站开发者：用 Vue、Nuxt 和 Laravel 制作网站、网页应用和手机应用。客户包括 CIPREL、Castel Afrique 和 Soboa。', 'zh_CN'],
  yue: ['阿比讓自由身網站開發者 | Jean Luc Houédanou', '科特迪瓦阿比讓嘅自由身網站開發者：用 Vue、Nuxt 同 Laravel 整網站、網頁應用程式同手機應用程式。客戶包括 CIPREL、Castel Afrique 同 Soboa。', 'zh_HK'],
}
const page = props.version === 'zh' || props.version === 'yue' ? chinois[props.version] : null
const adresse = SITE + LANGUES.find(l => l.code === props.version)!.accueil

useHead({
  ...(page ? { title: page[0] } : {}),
  meta: page ? [
    { name: 'description', content: page[1] },
    { property: 'og:title', content: page[0] },
    { property: 'og:description', content: page[1] },
    { property: 'og:locale', content: page[2] },
    { property: 'og:url', content: adresse },
  ] : [],
  link: [
    { rel: 'canonical', href: adresse },
    { rel: 'alternate', hreflang: 'fr', href: SITE + '/' },
    { rel: 'alternate', hreflang: 'zh-Hans', href: SITE + '/zh/' },
    { rel: 'alternate', hreflang: 'yue-Hant', href: SITE + '/yue/' },
    { rel: 'alternate', hreflang: 'x-default', href: SITE + '/' },
  ],
})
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
