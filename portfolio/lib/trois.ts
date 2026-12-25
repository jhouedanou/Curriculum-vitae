// Les seules classes de Three.js dont le site a besoin.
// Importer par nom (et non toute la bibliothèque) permet au build de retirer le reste (tree-shaking).
export { WebGLRenderer, Scene, PerspectiveCamera, Mesh, IcosahedronGeometry, ShaderMaterial, Color, Vector2, Vector3, TextureLoader, LinearFilter } from 'three'
export type { Texture } from 'three'
