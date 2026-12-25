// Les seules classes de Three.js dont le site a besoin.
// Importer par nom (et non toute la bibliothèque) permet au build de retirer le reste (tree-shaking).
export { WebGLRenderer, WebGLRenderTarget, Scene, Group, PerspectiveCamera, Mesh, IcosahedronGeometry, PlaneGeometry, ExtrudeGeometry, Shape, ShaderMaterial, Color, Vector2, Vector3, Vector4, Quaternion, TextureLoader, LinearFilter } from 'three'
export type { Texture } from 'three'
