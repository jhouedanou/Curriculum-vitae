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
  <div class="etat mono">
    <span class="etat-gauche">
      <span>Abidjan <b>{{ heure }}</b> GMT</span>
      <span class="dispo"><i aria-hidden="true" />{{ t('Disponible pour des missions', 'Available for projects') }}</span>
    </span>
    <span class="etat-droite">
      <span class="cache-mobile">5.36° N, 4.01° O</span>
      <button type="button" class="mono touche" :title="t('Ouvrir la palette de commandes', 'Open the command palette')" @click="palette = true">{{ tactile ? 'Menu' : (mac ? '⌘K' : 'Ctrl K') }}</button>
      <button type="button" class="mono" :title="t('Passer en anglais', 'Switch to French')" @click="basculer">
        <b :class="{ actif: langue === 'fr' }">FR</b> / <b :class="{ actif: langue === 'en' }">EN</b>
      </button>
    </span>
  </div>
</template>

<style scoped>
.etat { position: fixed; inset: 0 0 auto; z-index: 40; height: var(--etat); display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-inline: var(--bord); color: var(--doux); background: color-mix(in srgb, var(--nuit) 78%, transparent); backdrop-filter: blur(14px); border-bottom: 1px solid var(--trait); }
.etat-gauche, .etat-droite { display: flex; align-items: center; gap: clamp(12px, 2.4vw, 32px); white-space: nowrap; }
b { font-weight: 500; color: var(--clair); }
button b { color: var(--doux); }
button b.actif { color: var(--cuivre-clair); }
.touche { padding: 3px 8px; border: 1px solid var(--trait); border-radius: 5px; color: var(--clair); }
.touche:hover { border-color: var(--cuivre); }
.dispo { display: inline-flex; align-items: center; gap: 8px; }
.dispo i { position: relative; width: 7px; height: 7px; border-radius: 50%; background: #7bd88f; }
/* Le halo n'anime que transform et opacity : le navigateur n'a rien à redessiner. */
.dispo i::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: #7bd88f; animation: pouls 2.4s ease-out infinite; will-change: transform, opacity; }
@keyframes pouls { from { transform: scale(1); opacity: .6; } 70%, to { transform: scale(3); opacity: 0; } }
@media (max-width: 720px) { .cache-mobile { display: none; } .dispo { display: none; } }
</style>
