<script setup lang="ts">
// Formulaire de contact : envoi vers Basin, sans quitter la page, avec un jeton reCAPTCHA v3.
// Le script de Google n'est chargé qu'au premier clic dans le formulaire.
const { t, chinois } = useLangue()
const CLE = '6Les66kUAAAAANyLrgkl7iuN4JUpNlB5upaMovI4' // clé de site reCAPTCHA fournie par Basin
// Texte prérempli par le calculateur de devis (pages/creation-site-web.vue).
const message = useState('message-projet', () => '')
const etat = ref<'' | 'envoi' | 'ok' | 'erreur'>('')
let charge = false

const chargerRecaptcha = () => {
  if (charge) return
  charge = true
  const s = document.createElement('script')
  // google.com est bloqué en Chine : recaptcha.net est l'adresse que Google prévoit pour ce cas.
  s.src = `https://${chinois.value ? 'www.recaptcha.net' : 'www.google.com'}/recaptcha/api.js?render=${CLE}&badge=bottomleft`; s.async = true
  document.head.appendChild(s)
}
const jeton = () => new Promise<string>(resolve => {
  const g = (window as any).grecaptcha
  if (!g?.ready) return resolve('')
  const limite = setTimeout(() => resolve(''), 8000)
  g.ready(() => g.execute(CLE, { action: 'submit' }).then((j: string) => { clearTimeout(limite); resolve(j) }).catch(() => { clearTimeout(limite); resolve('') }))
})
const envoyer = async (e: Event) => {
  const form = e.target as HTMLFormElement
  if (etat.value === 'envoi') return
  etat.value = 'envoi'
  try {
    const donnees = new FormData(form)
    const j = await jeton()
    if (j) { donnees.set('g-recaptcha-response', j); donnees.set('g-recaptcha-version', 'v3') }
    const r = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: donnees })
    if (!r.ok) throw new Error('HTTP ' + r.status)
    form.reset(); message.value = ''; etat.value = 'ok'
  } catch { etat.value = 'erreur' }
}
</script>

<template>
  <form class="formulaire" action="https://usebasin.com/f/92bbd2d1503a" method="POST" @submit.prevent="envoyer" @focusin="chargerRecaptcha">
    <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" hidden>
    <label><span class="etiquette">{{ t('Nom', 'Name') }}</span><input type="text" name="name" required autocomplete="name"></label>
    <label><span class="etiquette">{{ t('Email', 'Email') }}</span><input type="email" name="email" required autocomplete="email"></label>
    <label class="large"><span class="etiquette">{{ t('Votre projet', 'Your project') }}</span><textarea v-model="message" name="message" rows="4" required /></label>
    <input type="hidden" name="subject" value="Portfolio : nouveau message">
    <div class="large bas">
      <button type="submit" class="etiquette envoyer" :class="etat" :disabled="etat === 'envoi'">
        <svg v-if="etat === 'ok'" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        {{ etat === 'envoi' ? t('Envoi…', 'Sending…') : etat === 'ok' ? t('Message envoyé', 'Message sent') : t('Envoyer le message', 'Send message') }}
      </button>
      <p v-if="etat === 'ok'" role="status">{{ t('Je vous réponds vite.', 'I will reply soon.') }}</p>
      <p v-if="etat === 'erreur'" role="status" class="erreur">{{ t('Envoi impossible. Écrivez-moi à jhouedanou@gmail.com.', 'Could not send. Please email jhouedanou@gmail.com.') }}</p>
    </div>
  </form>
</template>

<style scoped>
.formulaire { display: grid; grid-template-columns: 1fr 1fr; gap: 28px 32px; }
.large { grid-column: 1 / -1; }
label { display: grid; gap: 10px; }
label span { color: var(--doux); transition: color .25s; }
/* Le libellé du champ actif passe en cuivre. */
label:focus-within span { color: var(--cuivre-clair); }
input, textarea { width: 100%; padding: 10px 0 12px; background: none; border: 0; border-bottom: 1px solid var(--trait); color: var(--clair); font: 300 clamp(20px, 2vw, 28px)/1.3 var(--titre); outline: none; resize: vertical; transition: border-color .3s; }
input:focus, textarea:focus { border-color: var(--cuivre-clair); }
.bas { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; }
.envoyer { display: inline-flex; align-items: center; gap: 10px; padding: 16px 24px; border-radius: 999px; background: var(--cuivre); color: var(--nuit); transition: background .3s, scale .15s; }
.envoyer:hover { background: var(--cuivre-clair); }
/* Après l'envoi : une coche se trace dans le bouton. */
.envoyer svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 24; animation: coche .28s ease-out both; }
@keyframes coche { from { stroke-dashoffset: 24; } }
.envoyer.ok { background: var(--lavande-claire); }
.envoyer[disabled] { opacity: .6; cursor: not-allowed; }
.erreur { color: var(--cuivre-clair); }
@media (max-width: 720px) { .formulaire { grid-template-columns: 1fr; } }
</style>
