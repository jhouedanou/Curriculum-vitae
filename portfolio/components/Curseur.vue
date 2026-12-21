<script setup lang="ts">
// Curseur personnalisé : un point qui suit la souris et change selon ce qu'il survole.
// La cible dit ce qu'elle attend avec `data-curseur` : « voir » (capture de projet), « glisser » (galerie),
// « lien » (lien externe), « aimant » (bouton WhatsApp, qui vient vers la souris de 6 px au plus).
// Sur un champ ou un paragraphe, le point se cache. Le curseur natif reste toujours visible.
const point = ref<HTMLElement | null>(null)
const { t } = useLangue()
const surLaForme = useState('sur-forme', () => false)   // la souris est sur la forme 3D (Forme.client.vue)
const etat = ref('')
const mode = computed(() => (surLaForme.value ? 'voir' : etat.value))
const mots = computed<Record<string, string>>(() => ({ voir: t('Voir', 'View'), glisser: t('Glisser', 'Drag'), lien: '↗', aimant: '↗' }))

const lire = (el: Element | null) => {
  if (!el?.closest) return ''
  const marque = el.closest<HTMLElement>('[data-curseur]')
  if (marque) return marque.dataset.curseur || 'grand'
  if (el.closest('input, textarea, select, label')) return 'cache'
  const action = el.closest('a, button, summary')
  if (action) return action.matches('a[target="_blank"]') ? 'lien' : 'grand'
  return el.closest('p, li, dd') ? 'cache' : ''
}

onMounted(() => {
  if (useCalme() || !window.matchMedia('(pointer: fine)').matches) return
  const { $gsap } = useNuxtApp()
  const x = $gsap.quickTo(point.value, 'x', { duration: .35, ease: 'power3' })
  const y = $gsap.quickTo(point.value, 'y', { duration: .35, ease: 'power3' })
  let aimant: HTMLElement | null = null
  const lacher = () => { if (aimant) { aimant.style.translate = ''; aimant = null } }
  window.addEventListener('pointermove', e => {
    x(e.clientX); y(e.clientY); point.value!.style.opacity = '1'
    if (aimant) {
      const r = aimant.getBoundingClientRect()
      const dx = Math.max(-6, Math.min(6, (e.clientX - r.left - r.width / 2) * .2))
      const dy = Math.max(-6, Math.min(6, (e.clientY - r.top - r.height / 2) * .2))
      aimant.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`
    }
  }, { passive: true })
  document.addEventListener('pointerover', e => {
    const cible = e.target as Element
    etat.value = lire(cible)
    const a = etat.value === 'aimant' ? cible.closest<HTMLElement>('[data-curseur="aimant"]') : null
    if (a !== aimant) { lacher(); aimant = a }
  })
  document.documentElement.addEventListener('pointerleave', () => { lacher(); point.value!.style.opacity = '0' })
})
</script>

<template><div ref="point" class="curseur" :class="mode" :data-etat="mode" aria-hidden="true"><span>{{ mots[mode] || '' }}</span></div></template>

<style scoped>
.curseur { position: fixed; left: 0; top: 0; z-index: 120; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: var(--clair); mix-blend-mode: difference; pointer-events: none; opacity: 0; transition: width .25s, height .25s, margin .25s, background .25s, scale .25s; }
.curseur.grand { width: 44px; height: 44px; margin: -22px 0 0 -22px; }
.curseur.cache { scale: 0; }
.curseur.voir, .curseur.glisser { width: 76px; height: 76px; margin: -38px 0 0 -38px; mix-blend-mode: normal; background: var(--cuivre-clair); }
.curseur.glisser { background: var(--lavande-claire); }
/* Lien externe et bouton WhatsApp : le cercle se place à côté de la souris, pour ne pas couvrir le texte. */
.curseur.lien, .curseur.aimant { width: 36px; height: 36px; margin: 10px 0 0 10px; mix-blend-mode: normal; background: var(--clair); }
.curseur.aimant { background: var(--nuit); }
.curseur span { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 4px; font-size: 13px; font-weight: 700; color: var(--nuit); opacity: 0; transition: opacity .2s; }
.curseur.aimant span { color: var(--cuivre-clair); }
.curseur.voir span, .curseur.glisser span, .curseur.lien span, .curseur.aimant span { opacity: 1; }
.curseur.glisser span::before { content: "‹"; }
.curseur.glisser span::after { content: "›"; }
@media (pointer: coarse) { .curseur { display: none; } }
</style>
