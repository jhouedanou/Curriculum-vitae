// Position de défilement après un changement de page : en haut, ou sur l'ancre demandée (#projets…).
// On attend la fin de la transition de page pour que l'ancre existe déjà.
import type { RouterConfig } from '@nuxt/schema'

export default <RouterConfig>{
  scrollBehavior(vers, depuis) {
    if (vers.path === depuis.path && vers.hash) return { el: vers.hash, top: 90 }
    const nuxt = useNuxtApp()
    return new Promise(resolve => {
      nuxt.hooks.hookOnce('page:transition:finish', () => resolve(vers.hash ? { el: vers.hash, top: 90 } : { top: 0 }))
    })
  },
}
