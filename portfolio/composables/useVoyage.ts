// Changement de page : l'image cliquée « voyage » vers la grande capture de la page projet (API View Transitions).
// Au clic, l'élément marqué `data-voyage` (dans le lien, ou dans son groupe `data-voyage-groupe`) reçoit le nom
// partagé « capture ». Un seul élément porte ce nom à la fois : sinon le navigateur annule la transition.
let dernier: HTMLElement | null = null
export const partir = (e: Event) => {
  const lien = e.currentTarget as HTMLElement
  const groupe = lien.closest<HTMLElement>('[data-voyage-groupe]') || lien
  const el = groupe.querySelector<HTMLElement>('[data-voyage]') || lien
  if (dernier) dernier.style.viewTransitionName = ''
  document.querySelectorAll('.voyage').forEach(v => v.classList.remove('voyage'))
  el.style.viewTransitionName = 'capture'
  dernier = el
}
