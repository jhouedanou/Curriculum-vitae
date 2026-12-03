// État partagé de la palette de commandes (ouverte ou fermée).
export const usePalette = () => useState('palette-ouverte', () => false)
