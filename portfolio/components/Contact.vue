<script setup lang="ts">
const { t, accueil, infos } = useLangue()
const { affiche, tel, whatsapp } = useContact()
const cv = useCv()
// Un clic sur « Copier » met l'adresse dans le presse-papiers et le dit pendant 2 s.
const racine = ref<HTMLElement | null>(null)
useDefilement(racine)
const copie = ref(false)
const copier = async (e: Event) => {
  const adresse = (e.currentTarget as HTMLElement).dataset.adresse || ''
  try { await navigator.clipboard.writeText(adresse); copie.value = true; setTimeout(() => { copie.value = false }, 2000) } catch { /* presse-papiers refusé : le lien mailto reste */ }
}
</script>

<template>
  <footer id="contact" :lang="infos.html" ref="racine" class="contact enveloppe">
    <p class="etiquette repere">{{ t('Contact', 'Contact') }}</p>
    <h2 class="titre enorme" data-parallaxe=".06">{{ t('Vous avez', 'Do you have') }} <em>{{ t('un projet ?', 'a project?') }}</em></h2>
    <div class="deux">
      <div>
        <p class="texte">{{ t('Dites-moi ce qu’il vous faut : un site, une application, une refonte. Je vous réponds avec des questions précises, puis un devis.', 'Tell me what you need: a website, an app, a redesign. I reply with specific questions, then a quote.') }}</p>
        <p class="ligne-courriel">
          <a class="courriel" href="mailto:jhouedanou@gmail.com" data-curseur="lien">jhouedanou@gmail.com <span aria-hidden="true">↗</span></a>
          <button type="button" class="etiquette copier" :class="{ fait: copie }" data-adresse="jhouedanou@gmail.com" @click="copier"><span aria-live="polite">{{ copie ? t('Copié', 'Copied') : t('Copier', 'Copy') }}</span></button>
        </p>
        <p class="etiquette tel"><a :href="tel">{{ affiche }}</a><a :href="whatsapp" target="_blank" rel="noopener">WhatsApp ↗</a></p>
        <p class="etiquette cv"><span>{{ t('Télécharger mon CV (PDF)', 'Download my résumé (PDF)') }}</span><a v-for="c in cv" :key="c.adresse" class="copier" :href="c.adresse" download>{{ c.nom }}</a></p>
      </div>
      <Formulaire />
    </div>
    <div class="pied etiquette">
      <span>© 2026 Jean Luc Houédanou</span>
      <span class="liens">
        <a href="https://github.com/jhouedanou" target="_blank" rel="noopener">GitHub</a>
        <a href="https://www.linkedin.com/in/jlhouedanou/" target="_blank" rel="noopener">LinkedIn</a>
        <a href="https://houedanou.com" target="_blank" rel="noopener">{{ t('Blog', 'Blog') }}</a>
      </span>
      <span class="liens">
        <NuxtLink :to="accueil">{{ t('Développeur web freelance à Abidjan', 'Freelance web developer in Abidjan') }}</NuxtLink>
        <NuxtLink to="/developpeur-web-freelance-abidjan/">{{ t('Engager un développeur freelance', 'Hire a freelance developer') }}</NuxtLink>
        <NuxtLink to="/creation-site-web/">{{ t('Création de site web : tarifs', 'Website creation: pricing') }}</NuxtLink>
      </span>
      <span class="liens">
        <a href="/portfolio-vr.html">VR</a>
      </span>
      <span>{{ t('Abidjan, Côte d’Ivoire', 'Abidjan, Côte d’Ivoire') }}</span>
    </div>
    <!-- Paragraphe pour le référencement : visible, en petit, uniquement des faits déjà présents sur le site. -->
    <p class="seo">{{ t(
      'Développeur web freelance à Abidjan, je crée des sites internet et des applications web pour les entreprises de Côte d’Ivoire. Création de site web, refonte, hébergement et maintenance : un seul interlocuteur, à Abidjan ou à distance.',
      'Freelance web developer in Abidjan, I build websites and web applications for businesses in Côte d’Ivoire. Website creation, redesign, hosting and maintenance: one point of contact, in Abidjan or remotely.'
    ) }}</p>
  </footer>
</template>

<style scoped>
.contact { padding-block: clamp(72px, 12vw, 180px) 28px; background: radial-gradient(ellipse 70% 60% at 50% 110%, rgba(194, 122, 91, .22), transparent 70%); }
.enorme { font-size: clamp(44px, 9vw, 168px); max-width: 12ch; text-wrap: balance; }
.deux { display: grid; grid-template-columns: 1fr 1.1fr; gap: clamp(32px, 6vw, 96px); margin-top: clamp(40px, 6vw, 88px); align-items: start; }
.texte { color: var(--doux); max-width: 34ch; font-size: clamp(16px, 1.35vw, 21px); }
.tel { display: flex; flex-wrap: wrap; gap: 8px 24px; margin-top: 18px; color: var(--doux); }
.tel a { display: inline-flex; align-items: center; min-height: 44px; }
.tel a:hover { color: var(--clair); }
@media (max-width: 900px) { .deux { grid-template-columns: 1fr; } }
.courriel { display: inline-flex; align-items: center; min-height: 44px; gap: 14px; margin-top: 28px; font: 300 clamp(20px, 2.2vw, 34px)/1.1 var(--titre); border-bottom: 1px solid var(--cuivre); padding-bottom: 6px; color: var(--cuivre-clair); }
.cv { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-top: 18px; color: var(--doux); }
.cv span { width: 100%; }
.ligne-courriel { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; margin-top: 28px; }
.ligne-courriel .courriel { margin-top: 0; }
.courriel span { transition: translate .2s; }
.courriel:hover span { translate: 3px -3px; }
.copier { min-height: 44px; padding: 0 16px; border-radius: 999px; background: rgba(243, 238, 229, .1); color: var(--doux); transition: background .25s, color .25s, scale .15s; }
.copier:hover { color: var(--clair); }
.cv .copier { display: inline-flex; align-items: center; color: var(--clair); }
.cv .copier:hover { background: rgba(243, 238, 229, .18); }
.copier.fait { background: var(--cuivre-clair); color: var(--nuit); }
.pied { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; margin-top: clamp(72px, 10vw, 160px); padding-top: 20px; border-top: 1px solid var(--trait); color: var(--doux); }
.liens { display: flex; flex-wrap: wrap; gap: 0 24px; }
.liens a { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; min-width: 44px; }
.liens a:hover { color: var(--clair); }
.seo { margin-top: 12px; max-width: 110ch; font-size: 13px; line-height: 1.6; color: var(--doux); opacity: .85; }
</style>
