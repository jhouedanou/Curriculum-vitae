<script setup lang="ts">
// Barre d'état : heure d'Abidjan en direct, disponibilité, langue.
const { t, langue, basculer } = useLangue()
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
      <span>Abidjan <b>{{ heure }}</b> GMT</span>
      <span class="dispo"><i aria-hidden="true" />{{ t('Disponible pour des missions freelance', 'Available for freelance work') }}</span>
    </span>
    <span class="etat-droite">
      <span class="cache-mobile">5.36° N, 4.01° O</span>
      <button type="button" class="etiquette touche" :title="t('Ouvrir la palette de commandes', 'Open the command palette')" @click="palette = true">{{ tactile ? 'Menu' : (mac ? '⌘K' : 'Ctrl K') }}</button>
      <button type="button" class="etiquette langues" :class="langue" :title="t('Passer en anglais', 'Switch to French')" @click="basculer">
        <b :class="{ actif: langue === 'fr' }">FR</b> / <b :class="{ actif: langue === 'en' }">EN</b>
      </button>
    </span>
  </div>
</template>

<style scoped>
.etat { position: fixed; inset: 0 0 auto; z-index: 40; height: var(--etat); display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-inline: var(--bord); color: var(--doux); background: color-mix(in srgb, var(--nuit) 78%, transparent); backdrop-filter: blur(14px); border-bottom: 1px solid var(--trait); }
.etat-gauche, .etat-droite { display: flex; align-items: center; gap: clamp(12px, 2.4vw, 32px); white-space: nowrap; }
b { font-weight: 700; color: var(--clair); }
button b { color: var(--doux); }
button b.actif { color: var(--cuivre-clair); }
button b { transition: color .25s; }
/* Un trait glisse sous la langue active. */
.langues::before { content: ""; position: absolute; left: 0; bottom: -3px; width: 1.25em; height: 1px; background: var(--cuivre-clair); transition: translate .25s; }
.langues.en::before { translate: 2.05em 0; }
.touche { padding: 3px 8px; border: 1px solid var(--trait); border-radius: 5px; color: var(--clair); }
.touche:hover { border-color: var(--cuivre); }
.dispo { display: inline-flex; align-items: center; gap: 8px; }
.dispo i { width: 7px; height: 7px; border-radius: 50%; background: var(--cuivre-clair); }
/* La barre fait 34 px : une zone invisible porte la cible tactile des boutons à 44 px de haut. */
.etat-droite button { position: relative; }
.etat-droite button::after { content: ""; position: absolute; left: -6px; right: -6px; top: 50%; height: 44px; transform: translateY(-50%); }
@media (max-width: 720px) { .cache-mobile { display: none; } .dispo { display: none; } }
</style>
