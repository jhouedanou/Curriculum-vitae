<script setup lang="ts">
// Forme 3D du haut de page (Three.js). Chargée seulement dans le navigateur, et seulement quand elle est visible.
import { sommets, fragments } from '~/shaders/forme'

const toile = ref<HTMLCanvasElement | null>(null)
let nettoyer = () => {}

onMounted(async () => {
  const THREE = await import('three')
  const calme = useCalme()
  const el = toile.value!
  let rendu: InstanceType<typeof THREE.WebGLRenderer>
  try { rendu = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true, powerPreference: 'high-performance' }) } catch { return }
  rendu.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(35, 1, .1, 50)
  camera.position.z = 5.2

  const uniformes = {
    uTemps: { value: 0 }, uForce: { value: .3 }, uSouris: { value: new THREE.Vector2() },
    uNuit: { value: new THREE.Color('#1b2340') }, uCuivre: { value: new THREE.Color('#c27a5b') },
    uLavande: { value: new THREE.Color('#8994e4') }, uClair: { value: new THREE.Color('#f3eee5') },
  }
  const forme = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.25, window.innerWidth < 720 ? 48 : 96),
    new THREE.ShaderMaterial({ vertexShader: sommets, fragmentShader: fragments, uniforms: uniformes }),
  )
  scene.add(forme)

  const taille = () => {
    const { clientWidth: l, clientHeight: h } = el.parentElement!
    rendu.setSize(l, h, false); camera.aspect = l / h; camera.updateProjectionMatrix()
    // Sur écran large, la forme se place à droite du titre ; sur mobile, elle reste centrée.
    forme.position.x = l > 900 ? 1.5 : 0
    forme.scale.setScalar(l > 900 ? .92 : .7)
  }
  taille(); window.addEventListener('resize', taille)

  const souris = new THREE.Vector2(), cible = new THREE.Vector2()
  const bouger = (e: PointerEvent) => cible.set(e.clientX / window.innerWidth - .5, e.clientY / window.innerHeight - .5)
  window.addEventListener('pointermove', bouger)

  let visible = true
  const veilleur = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); veilleur.observe(el)

  const depart = performance.now()
  let image = 0
  const dessiner = () => {
    image = requestAnimationFrame(dessiner)
    if (!visible) return
    const t = (performance.now() - depart) / 1000
    souris.lerp(cible, .05)
    uniformes.uTemps.value = t
    uniformes.uSouris.value.copy(souris)
    // La forme se creuse davantage quand on fait défiler la page.
    const defile = Math.min(window.scrollY / window.innerHeight, 1)
    uniformes.uForce.value = .3 + defile * .35 + Math.hypot(souris.x, souris.y) * .18
    forme.rotation.set(souris.y * .6 + t * .05, souris.x * .8 + t * .08, 0)
    forme.position.y = defile * 1.1
    rendu.render(scene, camera)
  }
  if (calme) rendu.render(scene, camera); else dessiner()
  el.classList.add('pret')

  nettoyer = () => {
    cancelAnimationFrame(image); veilleur.disconnect()
    window.removeEventListener('resize', taille); window.removeEventListener('pointermove', bouger)
    forme.geometry.dispose(); (forme.material as InstanceType<typeof THREE.ShaderMaterial>).dispose(); rendu.dispose()
  }
})
onBeforeUnmount(() => nettoyer())
</script>

<template><canvas ref="toile" class="forme" aria-hidden="true" /></template>

<style scoped>
.forme { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 1.4s ease .3s; }
.forme.pret { opacity: 1; }
</style>
