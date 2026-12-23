// Langue de départ. Ce code est écrit dans le <head> et s'exécute avant l'affichage (voir nuxt.config.ts). Ordre :
// 1. la langue choisie pendant cette visite (sessionStorage) ; 2. le français ou l'anglais choisi avant (localStorage) ;
// 3. la première langue de son navigateur, si elle est chinoise ;
// 4. son fuseau horaire (Chine, Hong Kong, Macao), sauf si son navigateur est en français.
// Accueil : on va à /zh/ ou /yue/, déjà écrits en chinois. Autres pages : elles attendent la traduction, 3 s au plus.
const depart = (base: string) => {
  const chemin = location.pathname
  if (/^(zh|yue)(\/|$)/.test(chemin.slice(base.length))) return
  const lire = (s: 'localStorage' | 'sessionStorage') => { try { return window[s].getItem('langue-choisie') } catch { return null } }
  let l = lire('sessionStorage') || lire('localStorage')
  if (!l) {
    const n = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase()
    let zone = ''
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '' } catch { /* fuseau inconnu */ }
    if (/^yue|^zh(-hant)?-(hk|mo)/.test(n)) l = 'yue'
    else if (/^zh/.test(n)) l = 'zh'
    else if (!/^fr/.test(n) && /^Asia\/(Hong_Kong|Macau|Macao)$/.test(zone)) l = 'yue'
    else if (!/^fr/.test(n) && /^Asia\/(Shanghai|Urumqi|Chongqing|Chungking|Harbin|Kashgar)$/.test(zone)) l = 'zh'
  }
  if (!l) return
  ;(window as { __langue?: string }).__langue = l
  if (l !== 'zh' && l !== 'yue') return
  if (chemin === base || chemin === base + 'index.html') return location.replace(base + l + '/' + location.search + location.hash)
  const html = document.documentElement
  html.classList.add('langue-attente')
  setTimeout(() => html.classList.remove('langue-attente'), 3000)
}
export const scriptLangue = (base: string) => `(${depart.toString()})(${JSON.stringify(base)})`
