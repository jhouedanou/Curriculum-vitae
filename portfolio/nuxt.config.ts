// Portfolio de Jean Luc Houédanou : Nuxt 3, généré en fichiers statiques (nuxt generate).
import { cpSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import billets from './data/articles.json'
import { scriptLangue } from './scripts-langue'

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
      { name: 'Figtree', provider: 'google', weights: [400, 700], styles: ['normal'], subsets: ['latin'], global: true },
    ],
    defaults: { preload: true },
    // Dossier sans « _ » au début : GitHub Pages ignore les dossiers qui commencent par un tiret bas.
    assets: { prefix: '/polices/' },
  },
  // GitHub Pages (Jekyll) ignore les dossiers et fichiers qui commencent par « _ » : on les évite.
  experimental: { payloadExtraction: false, viewTransition: true },
  nitro: { prerender: { crawlLinks: true, failOnError: false, routes: ['/', '/zh/', '/yue/', '/essai', '/developpeur-web-freelance-abidjan', '/projets/soboafoot-pronostics-can-2025', '/blog/', '/creation-site-web/', ...billets.map(b => `/blog/${b.slug}/`)] } },
  // Ancienne adresse du projet SoboaFoot : redirigée vers la nouvelle.
  routeRules: { '/projets/soboafoot-pronostics-can-2025': { redirect: { to: '/projets/soboafoot-coupe-du-monde-2026', statusCode: 301 } } },   // /essai : page d'essai, sans lien depuis le site. /blog : sans lien dans le menu, listé dans le sitemap.
  app: {
    // Le site est d'abord publié sous /next/ ; la variable NUXT_APP_BASE_URL fixe le chemin.
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    buildAssetsDir: 'actifs/',
    head: {
      htmlAttrs: { lang: 'fr' },
      title: 'Développeur web freelance à Abidjan | Jean Luc Houédanou',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Développeur web freelance à Abidjan : sites, applications web et mobiles en Vue, Nuxt et Laravel. Projets pour CIPREL, Castel Afrique, Soboa. Écrivez-moi sur WhatsApp.' },
        { name: 'theme-color', content: '#0b0e18' },
        // Aperçu quand le lien est partagé (LinkedIn, WhatsApp, etc.).
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Jean Luc Houédanou' },
        { property: 'og:title', content: 'Développeur web freelance à Abidjan | Jean Luc Houédanou' },
        { property: 'og:description', content: 'Développeur web freelance à Abidjan : sites, applications web et mobiles en Vue, Nuxt et Laravel. Projets pour CIPREL, Castel Afrique, Soboa. Écrivez-moi sur WhatsApp.' },
        { property: 'og:locale', content: 'fr_CI' },
        { property: 'og:image', content: SITE + 'partage.jpg' },
        { property: 'og:url', content: SITE },
        { name: 'twitter:card', content: 'summary_large_image' },
        // L'aperçu sous /next/ ne doit pas être référencé par les moteurs de recherche.
        ...(process.env.NUXT_APP_BASE_URL ? [{ name: 'robots', content: 'noindex' }] : []),
      ],
      script: [{
        // Données structurées : la personne, et le service qu'elle propose à Abidjan (le numéro est déjà affiché sur le site).
        type: 'application/ld+json',
        innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': [
          { '@type': 'WebSite', '@id': SITE + '#site', name: 'Jean Luc Houédanou', url: SITE, inLanguage: 'fr', publisher: { '@id': SITE + '#moi' } },
          { '@type': 'Person', '@id': SITE + '#moi', name: 'Jean Luc Houédanou', jobTitle: 'Développeur web freelance', url: SITE, image: SITE + 'partage.jpg', address: { '@type': 'PostalAddress', addressLocality: 'Abidjan', addressCountry: 'CI' }, knowsAbout: ['Vue.js', 'Nuxt', 'Laravel', 'PHP', 'WordPress', 'Figma', 'Docker', 'Linux'], sameAs: ['https://github.com/jhouedanou', 'https://www.linkedin.com/in/jlhouedanou/', 'https://houedanou.com'] },
          { '@type': 'ProfessionalService', '@id': SITE + '#activite', name: 'Jean Luc Houédanou, développeur web freelance à Abidjan', url: SITE, image: SITE + 'partage.jpg', telephone: '+2250748348221', founder: { '@id': SITE + '#moi' }, address: { '@type': 'PostalAddress', addressLocality: 'Abidjan', addressCountry: 'CI' }, areaServed: [{ '@type': 'City', name: 'Abidjan' }, { '@type': 'Country', name: 'Côte d’Ivoire' }], serviceType: ['Création de site web', 'Développement d’applications web', 'Design d’interface', 'Hébergement et maintenance'] },
        ] }),
      }, {
        // Langue de départ : choix du visiteur, sinon son navigateur (scripts-langue.ts).
        innerHTML: scriptLangue(process.env.NUXT_APP_BASE_URL || '/'),
        tagPosition: 'head',
      }, {
        // Exécuté avant l'affichage : ?sans3d coupe la forme 3D (tests de performance).
        innerHTML: "window.__sans3d=/[?&]sans3d/.test(location.search)",
        tagPosition: 'head',
      }, {
        // Ouverture du logo (Ouverture.vue) : seulement à l'arrivée sur l'accueil, une fois par visite, et jamais
        // avec « moins de mouvement ». ?ouverture la force, ?sansouverture la coupe (tests).
        innerHTML: `(function(){try{var b=${JSON.stringify(process.env.NUXT_APP_BASE_URL || '/')},p=location.pathname,q=location.search;`
          + `var accueil=p===b||p===b+'index.html',vu=sessionStorage.getItem('ouverture-jl');`
          + `if(/[?&]sansouverture/.test(q)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;`
          + `if(/[?&]ouverture/.test(q)||(accueil&&!vu))document.documentElement.classList.add('ouv')}catch(e){}})()`,
        tagPosition: 'head',
      }],
      style: [{ innerHTML: 'html.langue-attente body{visibility:hidden}' }],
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
