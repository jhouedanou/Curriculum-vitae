// Portfolio de Jean Luc Houédanou : Nuxt 3, généré en fichiers statiques (nuxt generate).
import { cpSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const DEPOT = resolve(__dirname, '..')
const SITE = 'https://portfolio.houedanou.com/'

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  ssr: true,
  devtools: { enabled: false },
  // Fraunces vient du paquet Fontsource : il contient l'axe « taille optique » (opsz), qui donne les titres fins et contrastés.
  css: ['@fontsource-variable/fraunces/opsz.css', '@fontsource-variable/fraunces/opsz-italic.css', '~/assets/css/base.css'],
  // @nuxt/fonts télécharge les polices au build et les sert avec le site : pas d'appel à Google chez le visiteur.
  modules: ['@nuxt/fonts'],
  fonts: {
    families: [
      { name: 'Figtree', provider: 'google', weights: [400, 500, 700], styles: ['normal'], subsets: ['latin'], global: true },
      { name: 'JetBrains Mono', provider: 'google', weights: [400, 500], styles: ['normal'], subsets: ['latin'], global: true },
    ],
    defaults: { preload: true },
    // Dossier sans « _ » au début : GitHub Pages ignore les dossiers qui commencent par un tiret bas.
    assets: { prefix: '/polices/' },
  },
  // GitHub Pages (Jekyll) ignore les dossiers et fichiers qui commencent par « _ » : on les évite.
  experimental: { payloadExtraction: false },
  nitro: { prerender: { crawlLinks: true, failOnError: false, routes: ['/', '/essai'] } },   // /essai : page d'essai, sans lien depuis le site
  app: {
    // Le site est d'abord publié sous /next/ ; la variable NUXT_APP_BASE_URL fixe le chemin.
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    buildAssetsDir: 'actifs/',
    head: {
      htmlAttrs: { lang: 'fr' },
      title: 'Jean Luc Houédanou : développeur web full stack indépendant',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Jean Luc Houédanou, développeur web full stack indépendant à Abidjan. Je conçois, développe et mets en ligne des produits web.' },
        { name: 'theme-color', content: '#0b0e18' },
        // Aperçu quand le lien est partagé (LinkedIn, WhatsApp, etc.).
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Jean Luc Houédanou' },
        { property: 'og:title', content: 'Jean Luc Houédanou : développeur web full stack indépendant' },
        { property: 'og:description', content: 'Je conçois, développe et mets en ligne des produits web. Vue, Nuxt, Laravel. Abidjan.' },
        { property: 'og:image', content: SITE + 'partage.jpg' },
        { property: 'og:url', content: SITE },
        { name: 'twitter:card', content: 'summary_large_image' },
        // L'aperçu sous /next/ ne doit pas être référencé par les moteurs de recherche.
        ...(process.env.NUXT_APP_BASE_URL ? [{ name: 'robots', content: 'noindex' }] : []),
      ],
      script: [{
        // Données structurées : dit aux moteurs de recherche qui est la personne derrière le site.
        type: 'application/ld+json',
        innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Jean Luc Houédanou', jobTitle: 'Développeur web full stack indépendant', url: SITE, address: { '@type': 'PostalAddress', addressLocality: 'Abidjan', addressCountry: 'CI' }, sameAs: ['https://github.com/jhouedanou', 'https://www.linkedin.com/in/jlhouedanou/', 'https://houedanou.com'] }),
      }, {
        // Exécuté avant l'affichage : marque la page quand les polices sont prêtes.
        innerHTML: "window.__sans3d=/[?&]sans3d/.test(location.search);document.documentElement.classList.add('js');var f=function(){document.documentElement.classList.add('polices')};document.fonts&&document.fonts.ready?document.fonts.ready.then(f):f();setTimeout(f,1500)",
        tagPosition: 'head',
      }],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: (process.env.NUXT_APP_BASE_URL || '/') + 'logo.svg' },
      ],
    },
  },
  // projects-data.js (à la racine du dépôt) reste la source unique des projets.
  vite: {
    server: { fs: { allow: [DEPOT] } },
    // Noms de fichiers sans le nom de la page : la page « [slug] » donnait « _slug_.css », et GitHub Pages
    // ignore les fichiers qui commencent par « _ ». La page projet perdait alors son style une fois sur deux.
    build: { rollupOptions: { output: { assetFileNames: 'actifs/f-[hash][extname]' } } },
  },
  hooks: {
    // Les miniatures vivent dans assets/projets à la racine du dépôt : on les copie avant chaque build.
    'build:before': () => {
      const source = resolve(DEPOT, 'assets/projets')
      if (existsSync(source)) cpSync(source, resolve(__dirname, 'public/projets'), { recursive: true })
    },
  },
})
