<script setup lang="ts">
// Barre de contact direct, présente dès l'ouverture, sans animation.
// Ordinateur : barre flottante qui prépare le message WhatsApp (type de projet, délai).
// Téléphone et tablette : WhatsApp et appel en bas de l'écran.
// Sur ordinateur, elle se cache quand la section contact est à l'écran : le formulaire y est déjà.
const { t } = useLangue()
const { tel, numero } = useContact()

const types = [
  ['un site vitrine', 'a showcase website'],
  ['une application web', 'a web app'],
  ['une application mobile', 'a mobile app'],
  ['un jeu ou un quiz de marque', 'a branded game or quiz'],
]
const delais = [
  ['ce mois-ci', 'this month'],
  ['dans 2 à 3 mois', 'in 2 to 3 months'],
  ['sans date fixée', 'with no set date'],
]
const type = ref(0)
const delai = ref(0)
const enFrancais = computed(() => `Bonjour Jean Luc, j’ai vu votre portfolio. Je voudrais ${types[type.value][0]}, ${delais[delai.value][0]}.`)
const lien = computed(() => 'https://wa.me/' + numero + '?text=' + encodeURIComponent(t(
  enFrancais.value,
  `Hello Jean Luc, I saw your portfolio. I would like ${types[type.value][1]}, ${delais[delai.value][1]}.`,
  // En chinois, la version française suit : je peux lire la demande.
  `您好 Jean Luc，我看了您的作品集。我想做${t(types[type.value][0], '')}，时间：${t(delais[delai.value][0], '')}。\n\n(${enFrancais.value})`,
  `你好 Jean Luc，我睇咗你嘅作品集。我想整${t(types[type.value][0], '')}，時間：${t(delais[delai.value][0], '')}。\n\n(${enFrancais.value})`,
)))

const cachee = ref(false)
let veille: IntersectionObserver | null = null
onMounted(() => {
  const contact = document.getElementById('contact')
  if (!contact) return
  veille = new IntersectionObserver(([e]) => { cachee.value = e.isIntersecting })
  veille.observe(contact)
})
onBeforeUnmount(() => veille?.disconnect())
</script>

<template>
  <form class="flottante" :class="{ cachee }" :aria-label="t('Préparer un message WhatsApp', 'Prepare a WhatsApp message')" @submit.prevent>
    <label>{{ t('Votre projet', 'Your project') }}
      <select v-model="type"><option v-for="(o, i) in types" :key="i" :value="i">{{ t(o[0], o[1]) }}</option></select>
    </label>
    <label>{{ t('Pour quand', 'When') }}
      <select v-model="delai"><option v-for="(o, i) in delais" :key="i" :value="i">{{ t(o[0], o[1]) }}</option></select>
    </label>
    <a class="envoyer-wa presse" data-curseur="aimant" :href="lien" target="_blank" rel="noopener">{{ t('Écrire sur WhatsApp', 'Message on WhatsApp') }}</a>
  </form>
  <nav class="rapide" :aria-label="t('Contact direct', 'Direct contact')">
    <a class="whatsapp" :href="lien" target="_blank" rel="noopener">WhatsApp</a>
    <a :href="tel">{{ t('Appeler', 'Call') }}</a>
  </nav>
</template>

<style scoped>
.flottante { position: fixed; z-index: 105; left: 50%; bottom: 20px; transform: translateX(-50%); display: flex; align-items: center; gap: 4px; padding: 6px 6px 6px 24px; border-radius: 999px; background: var(--clair); color: var(--nuit); width: min(760px, calc(100% - 2 * var(--bord))); }
.flottante.cachee { visibility: hidden; }
.flottante label { flex: 1; display: flex; flex-direction: column; justify-content: center; min-height: 48px; font-size: 14px; font-weight: 700; line-height: 1.2; }
.flottante label + label { padding-left: 16px; box-shadow: inset 1px 0 0 rgba(11, 14, 24, .15); }
.flottante select { font: 400 16px/1.3 var(--texte); color: var(--papier); background: transparent; border: 0; padding: 2px 0; cursor: pointer; width: 100%; }
.envoyer-wa { display: inline-flex; align-items: center; min-height: 52px; padding: 0 26px; border-radius: 999px; background: var(--cuivre); color: var(--nuit); font-weight: 700; white-space: nowrap; transition: background .25s, translate .2s, scale .15s; }
.envoyer-wa:hover { background: var(--cuivre-clair); }
.rapide { display: none; }
@media (max-width: 900px) {
  .flottante { display: none; }
  .rapide { position: fixed; inset: auto 0 0; z-index: 105; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 10px var(--bord) calc(10px + env(safe-area-inset-bottom)); background: var(--nuit); border-top: 1px solid var(--trait); }
  .rapide a { display: grid; place-items: center; min-height: 48px; border-radius: 999px; background: var(--papier); color: var(--clair); font-weight: 700; }
  .rapide .whatsapp { background: var(--cuivre-clair); color: var(--nuit); }
}
</style>
