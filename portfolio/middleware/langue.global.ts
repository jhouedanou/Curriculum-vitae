// /zh/ et /yue/ : la langue est réglée avant l'affichage, au build comme dans le navigateur.
export default defineNuxtRouteMiddleware(async to => {
  const l = to.path.match(/^\/(zh|yue)\/?$/)?.[1] as 'zh' | 'yue' | undefined
  if (l) await useLangue().regler(l)
})
