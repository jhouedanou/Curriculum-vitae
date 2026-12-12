// Mouvements liés au défilement, pour les éléments d'un composant :
// - `data-parallaxe="0.08"` : l'élément glisse de quelques pour cent de sa hauteur (8 % au plus), pour donner de la profondeur ;
// - `h2.titre em` : un trait cuivre se trace sous le mot en italique, selon la progression.
// Rien ne bouge en mode « moins de mouvement » : le trait est alors déjà tracé (voir base.css).
export const useDefilement = (racine: Ref<HTMLElement | null>) => {
  let mm: gsap.MatchMedia | null = null
  onMounted(() => {
    const { $gsap } = useNuxtApp()
    mm = $gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const r = racine.value; if (!r) return
      r.querySelectorAll<HTMLElement>('[data-parallaxe]').forEach(el => {
        const f = Math.min(.08, Math.abs(parseFloat(el.dataset.parallaxe || '.05'))) * 100
        $gsap.fromTo(el, { yPercent: -f }, { yPercent: f, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      r.querySelectorAll<HTMLElement>('h2.titre em').forEach(em => {
        $gsap.fromTo(em, { '--trace': 0 }, { '--trace': 1, ease: 'none', scrollTrigger: { trigger: em, start: 'top 88%', end: 'top 48%', scrub: true } })
      })
    })
  })
  onBeforeUnmount(() => mm?.revert())
}
