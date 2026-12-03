// Portfolio de Jean Luc Houédanou : Nuxt 3, généré en fichiers statiques (nuxt generate).
import { cpSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const DEPOT = resolve(__dirname, '..')

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  ssr: true,
  devtools: { enabled: false },
  css: ['~/assets/css/base.css'],
  // GitHub Pages (Jekyll) ignore les dossiers et fichiers qui commencent par « _ » : on les évite.
  experimental: { payloadExtraction: false },
  nitro: { prerender: { crawlLinks: true, failOnError: false } },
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
        // L'aperçu sous /next/ ne doit pas être référencé par les moteurs de recherche.
        ...(process.env.NUXT_APP_BASE_URL ? [{ name: 'robots', content: 'noindex' }] : []),
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: (process.env.NUXT_APP_BASE_URL || '/') + 'logo.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..600&family=Figtree:wght@400;500;700&family=JetBrains+Mono:wght@400;500&display=swap' },
      ],
    },
  },
  // projects-data.js (à la racine du dépôt) reste la source unique des projets.
  vite: { server: { fs: { allow: [DEPOT] } } },
  hooks: {
    // Les miniatures vivent dans assets/projets à la racine du dépôt : on les copie avant chaque build.
    'build:before': () => {
      const source = resolve(DEPOT, 'assets/projets')
      if (existsSync(source)) cpSync(source, resolve(__dirname, 'public/projets'), { recursive: true })
    },
  },
})
