<script setup lang="ts">
// Page d'un projet. Le texte vient de projects-data.js ; l'image est une grande capture (public/cas) si elle existe.
import { projets as tous } from '~/data/projets'
import { captures, ordonner } from '~/data/cas'

const projets = ordonner(tous)
const route = useRoute()
const { t, langue } = useLangue()
const base = useRuntimeConfig().app.baseURL

const rang = projets.findIndex(p => p.slug === route.params.slug)
if (rang < 0) throw createError({ statusCode: 404, statusMessage: 'Projet introuvable', fatal: true })
const p = projets[rang]
const suivant = projets[(rang + 1) % projets.length]
const grandes = captures(p.slug)
// Une grande capture remplit la largeur. Une simple miniature (800 px) reste à sa taille : agrandie, elle serait floue.
const nette = grandes.length > 0
const images = (nette ? grandes : (p.image ? [p.image] : [])).map(i => base + i)
const imageSuivant = (captures(suivant.slug)[0] || suivant.image)
const lire = (fr?: string, anglais?: string) => (langue.value === 'en' && anglais ? anglais : fr) || ''
const domaine = p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')

const blocs = computed(() => [
  { titre: t('Le projet', 'The project'), texte: lire(p.fullDescription, p.fullDescriptionEn) || lire(p.description, p.descriptionEn) },
  { titre: t('Le défi', 'The challenge'), texte: lire(p.challenges, p.challengesEn) },
  { titre: t('Le résultat', 'The outcome'), texte: lire(p.results, p.resultsEn) },
].filter(b => b.texte))

useHead({ title: `${p.title} : Jean Luc Houédanou`, meta: [{ name: 'description', content: p.description }] })

const page = ref<HTMLElement | null>(null)
let contexte: { revert: () => void } | null = null
onMounted(() => {
  if (useCalme()) return
  const { $gsap, $SplitText } = useNuxtApp()
  contexte = $gsap.context(() => {
    const s = $SplitText.create('.cas-titre', { type: 'lines', mask: 'lines' })
    $gsap.fromTo(s.lines, { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: .08, delay: .25 })
    $gsap.fromTo('.cas-entree', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .8, ease: 'power3.out', stagger: .07, delay: .55 })
    // La fenêtre se dévoile de bas en haut ; les blocs de texte montent un à un.
    $gsap.utils.toArray<HTMLElement>('.fenetre').forEach(bloc => {
      $gsap.fromTo(bloc, { clipPath: 'inset(100% 0 0 0 round 12px)' }, { clipPath: 'inset(0% 0 0 0 round 12px)', duration: 1.2, ease: 'power4.inOut', scrollTrigger: { trigger: bloc, start: 'top 90%' } })
    })
    $gsap.fromTo('.cas-bloc', { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .12, scrollTrigger: { trigger: '.cas-recit', start: 'top 80%' } })
  }, page.value!)
})
onBeforeUnmount(() => contexte?.revert())
</script>

<template>
  <main ref="page" class="cas">
    <header class="cas-tete enveloppe">
      <NuxtLink :to="{ path: '/', hash: '#projets' }" class="mono retour cas-entree">← {{ t('Tous les projets', 'All projects') }}</NuxtLink>
      <p class="mono repere cas-entree">{{ String(rang + 1).padStart(2, '0') }} / {{ projets.length }} · {{ lire(p.role, p.roleEn) }}</p>
      <h1 class="titre cas-titre">{{ p.title }}</h1>
      <div class="cas-meta">
        <p class="chapeau cas-entree">{{ lire(p.description, p.descriptionEn) }}.</p>
        <dl class="fiche cas-entree">
          <div><dt class="mono">{{ t('Rôle', 'Role') }}</dt><dd>{{ lire(p.role, p.roleEn) }}</dd></div>
          <div><dt class="mono">{{ t('Technologies', 'Stack') }}</dt><dd>{{ p.technologies.join(', ') }}</dd></div>
          <div><dt class="mono">{{ t('En ligne', 'Live') }}</dt><dd><a :href="p.url" target="_blank" rel="noopener" class="lien">{{ domaine }} ↗</a></dd></div>
        </dl>
      </div>
    </header>

    <!-- L'image dans une fenêtre de navigateur (le même motif que la forme 3D de l'accueil), à côté du récit. -->
    <section class="cas-recit enveloppe" :class="{ large: nette, 'sans-image': !images[0] }">
      <figure v-if="images[0]" class="fenetre">
        <figcaption class="fenetre-barre"><i /><i /><i /><span class="mono">{{ domaine }}</span></figcaption>
        <img :src="images[0]" :alt="t('Capture du site ', 'Screenshot of ') + p.title" :width="nette ? 1600 : 800" :height="nette ? 1000 : 500">
      </figure>
      <div class="blocs">
        <article v-for="(b, i) in blocs" :key="b.titre" class="cas-bloc">
          <h2 class="mono"><span>{{ String(i + 1).padStart(2, '0') }}</span>{{ b.titre }}</h2>
          <p>{{ b.texte }}{{ /[.!?]$/.test(b.texte) ? '' : '.' }}</p>
        </article>
        <a :href="p.url" target="_blank" rel="noopener" class="mono visiter cas-bloc">{{ t('Visiter le site', 'Visit the site') }} <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <figure v-if="images[1]" class="fenetre seule enveloppe-fenetre">
      <figcaption class="fenetre-barre"><i /><i /><i /><span class="mono">{{ domaine }}</span></figcaption>
      <img :src="images[1]" :alt="t('Autre vue du site ', 'Another view of ') + p.title" width="1600" height="1000" loading="lazy">
    </figure>

    <NuxtLink :to="'/projets/' + suivant.slug" class="suivant enveloppe">
      <span class="suivant-texte">
        <span class="mono">{{ t('Projet suivant', 'Next project') }}</span>
        <span class="titre">{{ suivant.title }} <em aria-hidden="true">→</em></span>
      </span>
      <img v-if="imageSuivant" :src="base + imageSuivant" alt="" loading="lazy" width="800" height="500">
    </NuxtLink>
    <Contact />
  </main>
</template>

<style scoped>
.cas-tete { padding-top: calc(var(--etat) + clamp(110px, 13vw, 180px)); padding-bottom: clamp(32px, 4vw, 56px); }
.retour { display: inline-block; color: var(--doux); margin-bottom: clamp(28px, 4vw, 56px); }
.retour:hover { color: var(--clair); }
.cas-titre { font-size: clamp(46px, 9.4vw, 168px); max-width: 14ch; text-wrap: balance; }
.cas-meta { display: grid; grid-template-columns: 1.1fr 1fr; gap: clamp(28px, 6vw, 96px); margin-top: clamp(32px, 5vw, 72px); padding-top: clamp(20px, 2.4vw, 32px); border-top: 1px solid var(--trait); }
.chapeau { font: 300 clamp(22px, 2.5vw, 38px)/1.22 var(--titre); letter-spacing: -.01em; max-width: 24ch; }
.fiche { display: grid; gap: 18px; margin: 0; align-content: start; }
.fiche div { display: grid; grid-template-columns: 130px 1fr; gap: 16px; padding-bottom: 16px; border-bottom: 1px solid var(--trait); }
.fiche dt { color: var(--doux); padding-top: 4px; }
.fiche dd { margin: 0; }
.lien { color: var(--cuivre-clair); }

/* Récit : l'image à gauche, les trois blocs de texte à droite, qui restent en vue pendant le défilement. */
.cas-recit { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: clamp(28px, 5vw, 88px); align-items: start; padding-block: clamp(32px, 5vw, 72px) clamp(64px, 9vw, 140px); }
.cas-recit.large { grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); }
.cas-recit.sans-image { grid-template-columns: 1fr; }
.cas-recit.sans-image .blocs { grid-template-columns: repeat(3, 1fr); gap: clamp(24px, 4vw, 64px); }
.fenetre { margin: 0; border-radius: 12px; overflow: hidden; background: var(--papier); box-shadow: 0 40px 120px rgba(0, 0, 0, .45), 0 0 0 1px var(--trait); }
.fenetre-barre { display: flex; align-items: center; gap: 7px; padding: 11px 14px; background: var(--papier); }
.fenetre-barre i { width: 9px; height: 9px; border-radius: 50%; background: var(--cuivre); }
.fenetre-barre i:nth-child(2) { background: var(--doux); }
.fenetre-barre i:nth-child(3) { background: var(--lavande); }
.fenetre-barre span { margin-left: 10px; color: var(--doux); text-transform: none; letter-spacing: 0; }
.fenetre img { display: block; width: 100%; height: auto; }
.fenetre.seule { margin: 0 var(--bord) clamp(64px, 9vw, 140px); }
.blocs { display: grid; gap: clamp(28px, 3.4vw, 48px); position: sticky; top: calc(var(--etat) + 96px); }
.cas-bloc h2 { display: flex; gap: 14px; color: var(--cuivre-clair); margin-bottom: 14px; }
.cas-bloc h2 span { color: var(--doux); }
.cas-bloc p { font: 300 clamp(20px, 1.9vw, 30px)/1.28 var(--titre); letter-spacing: -.01em; }
.visiter { justify-self: start; display: inline-flex; gap: 10px; padding: 16px 24px; border-radius: 999px; background: var(--cuivre); color: var(--nuit); transition: background .3s; }
.visiter:hover { background: var(--cuivre-clair); }

.suivant { display: flex; align-items: center; justify-content: space-between; gap: clamp(24px, 5vw, 80px); padding-block: clamp(48px, 7vw, 110px); border-top: 1px solid var(--trait); }
.suivant-texte { display: grid; gap: 18px; }
.suivant .mono { color: var(--doux); }
.suivant .titre { font-size: clamp(36px, 6.6vw, 116px); transition: color .4s; }
.suivant em { display: inline-block; transition: transform .6s cubic-bezier(.2, .8, .2, 1); }
.suivant img { width: clamp(180px, 24vw, 380px); height: auto; aspect-ratio: 8 / 5; object-fit: cover; object-position: top; border-radius: 10px; flex: none; transition: transform .8s cubic-bezier(.2, .8, .2, 1); }
.suivant:hover .titre { color: var(--cuivre-clair); }
.suivant:hover em { transform: translateX(.2em); }
.suivant:hover img { transform: scale(1.04) rotate(-1.5deg); }
@media (max-width: 900px) {
  .cas-meta, .cas-recit, .cas-recit.large { grid-template-columns: 1fr; }
  .cas-recit.sans-image .blocs { grid-template-columns: 1fr; }
  .fiche div { grid-template-columns: 110px 1fr; }
  .blocs { position: static; }
  .suivant { flex-direction: column; align-items: flex-start; }
  .suivant img { width: 100%; }
}
</style>
