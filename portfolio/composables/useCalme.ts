// Vrai si le visiteur a demandé « moins de mouvement » dans son système.
export const useCalme = () => import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches
