<script setup lang="ts">
import type { Langue } from '~/composables/useLangue'
// Barre d'état : heure d'Abidjan en direct, disponibilité, langue.
const { t, langue } = useLangue()
const choisir = useChoixLangue()
const surChoix = (e: Event) => choisir((e.target as HTMLSelectElement).value as Langue)
const palette = usePalette()
const mac = ref(false)
const tactile = ref(false)   // sur écran tactile, la palette sert de menu
const heure = ref('--:--')
let minuterie: ReturnType<typeof setInterval> | undefined
const lire = () => {
  heure.value = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Abidjan', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date())
}
onMounted(() => { lire(); minuterie = setInterval(lire, 1000); mac.value = /Mac|iPhone|iPad/.test(navigator.platform); tactile.value = window.matchMedia('(pointer: coarse)').matches })
onBeforeUnmount(() => clearInterval(minuterie))
</script>

<template>
  <div class="etat etiquette">
    <span class="etat-gauche">
      <span>{{ t('Abidjan', 'Abidjan') }} <b>{{ heure }}</b> GMT</span>
      <span class="dispo"><i aria-hidden="true" />{{ t('Disponible pour des missions freelance', 'Available for freelance work') }}</span>
    </span>
    <span class="etat-droite">
      <span class="cache-mobile">5.36° N, 4.01° O</span>
      <button type="button" class="etiquette touche" :title="t('Ouvrir la palette de commandes', 'Open the command palette')" @click="palette = true">{{ tactile ? t('Menu', 'Menu') : (mac ? '⌘K' : 'Ctrl K') }}</button>
      <select class="etiquette langues" :value="langue" :aria-label="t('Choisir la langue', 'Choose the language')" @change="surChoix">
        <option v-for="l in LANGUES" :key="l.code" :value="l.code" :lang="l.html">{{ l.nom }}</option>
      </select>
    </span>
  </div>
</template>

<style scoped>
.etat { position: fixed; inset: 0 0 auto; z-index: 40; height: var(--etat); display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-inline: var(--bord); color: var(--doux); background: color-mix(in srgb, var(--nuit) 78%, transparent); backdrop-filter: blur(14px); border-bottom: 1px solid var(--trait); }
.etat-gauche, .etat-droite { display: flex; align-items: center; gap: clamp(12px, 2.4vw, 32px); white-space: nowrap; }
b { font-weight: 700; color: var(--clair); }
.langues { height: 44px; margin-block: -5px; padding: 0 2px; border: 0; background: transparent; color: var(--cuivre-clair); font-weight: 700; cursor: pointer; }
.langues option { background: var(--papier); color: var(--clair); font-weight: 400; }
.touche { padding: 3px 8px; border: 1px solid var(--trait); border-radius: 5px; color: var(--clair); }
.touche:hover { border-color: var(--cuivre); }
.dispo { display: inline-flex; align-items: center; gap: 8px; }
.dispo i { width: 7px; height: 7px; border-radius: 50%; background: var(--cuivre-clair); }
/* La barre fait 34 px : une zone invisible porte la cible tactile des boutons à 44 px de haut. */
.etat-droite button { position: relative; }
.etat-droite button::after { content: ""; position: absolute; left: -6px; right: -6px; top: 50%; height: 44px; transform: translateY(-50%); }
@media (max-width: 720px) { .cache-mobile { display: none; } .dispo { display: none; } }
</style>
