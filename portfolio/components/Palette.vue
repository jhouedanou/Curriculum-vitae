<script setup lang="ts">
// Palette de commandes (Ctrl+K ou ⌘K) : aller à une rubrique, ouvrir un projet, changer de langue, copier l'e-mail.
import { projets } from '~/data/projets'

const ouverte = usePalette()
const { t, langue, accueil } = useLangue()
const choisir = useChoixLangue()
const recherche = ref('')
const choix = ref(0)
const champ = ref<HTMLInputElement | null>(null)
const copie = ref(false)
let avant: HTMLElement | null = null

interface Commande { nom: string; aide: string; faire: () => void }

const contact = useContact()
const cv = useCv()
const commandes = computed<Commande[]>(() => [
  { nom: t('Projets', 'Work'), aide: t('Rubrique', 'Section'), faire: () => navigateTo({ path: accueil.value, hash: '#projets' }) },
  { nom: t('Services', 'Services'), aide: t('Rubrique', 'Section'), faire: () => navigateTo({ path: accueil.value, hash: '#services' }) },
  { nom: t('Tarifs et devis', 'Pricing and quote'), aide: t('Page', 'Page'), faire: () => navigateTo('/creation-site-web/') },
  { nom: t('Contact', 'Contact'), aide: t('Rubrique', 'Section'), faire: () => navigateTo({ path: accueil.value, hash: '#contact' }) },
  ...LANGUES.filter(l => l.code !== langue.value).map(l => ({ nom: l.nom, aide: t('Langue', 'Language'), faire: () => { choisir(l.code) } })),
  { nom: copie.value ? t('Adresse copiée', 'Address copied') : t('Copier mon e-mail', 'Copy my email'), aide: 'jhouedanou@gmail.com', faire: copier },
  { nom: t('Écrire sur WhatsApp', 'Message on WhatsApp'), aide: contact.affiche, faire: () => window.open(contact.whatsapp.value, '_blank', 'noopener') },
  { nom: t('Appeler', 'Call'), aide: contact.affiche, faire: () => { window.location.href = contact.tel } },
  ...cv.value.map(c => ({ nom: t('Télécharger : ', 'Download: ') + c.nom, aide: 'PDF', faire: () => { window.location.href = c.adresse } })),
  { nom: 'GitHub', aide: t('Lien', 'Link'), faire: () => window.open('https://github.com/jhouedanou', '_blank', 'noopener') },
  ...projets.map(p => ({ nom: p.title, aide: t('Projet', 'Project'), faire: () => navigateTo('/projets/' + p.slug + '/') })),
])
const sansAccent = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const resultats = computed(() => {
  const q = sansAccent(recherche.value.trim())
  return (q ? commandes.value.filter(c => sansAccent(c.nom + ' ' + c.aide).includes(q)) : commandes.value).slice(0, 11)
})
watch(recherche, () => { choix.value = 0 })

async function copier() {
  try { await navigator.clipboard.writeText('jhouedanou@gmail.com'); copie.value = true; setTimeout(() => { copie.value = false }, 1800) } catch { /* presse-papiers refusé */ }
}
const lancer = (c?: Commande) => {
  if (!c) return
  if (c.faire === copier) return copier()
  // On ferme d'abord la palette, puis on agit : la page ne change pas pendant que la palette se retire.
  fermer()
  setTimeout(c.faire, 280)
}
const fermer = () => { ouverte.value = false }
const clavier = (e: KeyboardEvent) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ouverte.value = !ouverte.value; return }
  if (!ouverte.value) return
  if (e.key === 'Escape') fermer()
  if (e.key === 'ArrowDown') { e.preventDefault(); choix.value = (choix.value + 1) % resultats.value.length }
  if (e.key === 'ArrowUp') { e.preventDefault(); choix.value = (choix.value - 1 + resultats.value.length) % resultats.value.length }
  if (e.key === 'Enter') { e.preventDefault(); lancer(resultats.value[choix.value]) }
}
watch(ouverte, async v => {
  const { $lenis } = useNuxtApp()
  if (v) { avant = document.activeElement as HTMLElement; recherche.value = ''; $lenis?.stop(); await nextTick(); champ.value?.focus() }
  else { $lenis?.start(); avant?.focus() }
})
onMounted(() => window.addEventListener('keydown', clavier))
onBeforeUnmount(() => window.removeEventListener('keydown', clavier))
</script>

<template>
  <Transition name="palette">
    <div v-if="ouverte" class="voile" @click.self="fermer">
      <div class="palette" role="dialog" aria-modal="true" :aria-label="t('Palette de commandes', 'Command palette')">
        <input ref="champ" v-model="recherche" type="text" class="champ" :placeholder="t('Chercher une rubrique, un projet, une action…', 'Search a section, a project, an action…')" autocomplete="off" spellcheck="false">
        <ul class="liste" role="listbox">
          <li v-for="(c, i) in resultats" :key="c.nom + c.aide" role="option" :aria-selected="i === choix" :class="{ actif: i === choix }" @pointermove="choix = i" @click="lancer(c)">
            <span>{{ c.nom }}</span><span class="etiquette">{{ c.aide }}</span>
          </li>
          <li v-if="!resultats.length" class="vide">{{ t('Aucun résultat', 'No result') }}</li>
        </ul>
        <p class="etiquette aide"><span>↑ ↓ {{ t('choisir', 'select') }}</span><span>↵ {{ t('valider', 'run') }}</span><span>esc {{ t('fermer', 'close') }}</span></p>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.voile { position: fixed; inset: 0; z-index: 70; display: grid; place-items: start center; padding: 14vh 16px 0; background: rgba(6, 8, 15, .62); backdrop-filter: blur(10px); }
.palette { width: min(640px, 100%); background: var(--surface); border: 1px solid var(--trait); border-radius: 14px; overflow: hidden; box-shadow: 0 40px 120px rgba(0, 0, 0, .55); }
.champ { width: 100%; padding: 20px 22px; background: none; border: 0; border-bottom: 1px solid var(--trait); color: var(--clair); font: 400 19px/1.3 var(--texte); outline: none; }
.champ::placeholder { color: var(--doux); }
.liste { max-height: 46vh; overflow: auto; padding: 8px; }
.liste li { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 12px 14px; border-radius: 8px; cursor: pointer; }
.liste li.actif { background: var(--papier); }
.liste .etiquette { color: var(--doux); white-space: nowrap; }
.liste li.actif .etiquette { color: var(--cuivre-clair); }
.vide { color: var(--doux); cursor: default; }
.aide { display: flex; gap: 22px; padding: 12px 22px; border-top: 1px solid var(--trait); color: var(--doux); }
.palette-enter-active, .palette-leave-active { transition: opacity .25s; }
.palette-enter-active .palette, .palette-leave-active .palette { transition: transform .35s cubic-bezier(.2, .8, .2, 1); }
.palette-enter-from, .palette-leave-to { opacity: 0; }
.palette-enter-from .palette, .palette-leave-to .palette { transform: translateY(-14px) scale(.98); }
</style>
