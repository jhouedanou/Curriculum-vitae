// Forme d'un fichier de traduction (zh.ts, yue.ts).
// Projet : rôle, description, texte complet, défi, résultat.
export interface Traduction {
  textes: Record<string, string>
  projets: Record<number, [string, string, string, string, string]>
}
