<script setup lang="ts">
// Forme 3D du haut de page (Three.js). Chargée seulement dans le navigateur.
// Au survol, la goutte de verre devient une fenêtre de navigateur qui affiche un de tes sites.
import { sommets, fragments, FENETRE } from '~/shaders/forme'
import { projets } from '~/data/projets'

const emit = defineEmits<{ site: [site: { titre: string, slug: string } | null], prete: [] }>()
// Vrai tant que la souris est sur la forme : le curseur s'en sert (Curseur.vue).
const surLaForme = useState('sur-forme', () => false)
// Vrai dès que le visiteur a survolé ou touché la forme : l'invite n'a plus lieu d'être (Accroche.vue).
const touchee = useState('forme-touchee', () => false)
const toile = ref<HTMLCanvasElement | null>(null)
// ?sans3d dans l'adresse retire la toile 3D : utile pour mesurer le reste de la page.
// L'adresse est lue dès le chargement (script en tête de page), avant que le routeur ne la réécrive.
const active = !(window as any).__sans3d
let nettoyer = () => {}

onMounted(async () => {
  if (!active) return
  // Pendant l'ouverture du logo (Ouverture.vue), la 3D attend : son démarrage bloque le navigateur et ferait sauter l'animation.
  const html = document.documentElement
  if (html.classList.contains('ouv')) await new Promise<void>(fin => {
    const veille = new MutationObserver(() => { if (!html.classList.contains('ouv')) { veille.disconnect(); fin() } })
    veille.observe(html, { attributes: true, attributeFilter: ['class'] })
  })
  // La 3D attend que le navigateur soit au repos : le texte de la page passe d'abord.
  await new Promise<void>(pret => ('requestIdleCallback' in window ? requestIdleCallback(() => pret(), { timeout: 1500 }) : setTimeout(pret, 300)))
  const THREE = await import('~/lib/trois')
  const calme = useCalme()
  const base = useRuntimeConfig().app.baseURL
  const el = toile.value!
  let rendu: InstanceType<typeof THREE.WebGLRenderer>
  try { rendu = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }) } catch { return }
  rendu.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 720 ? 1.5 : 2))
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(35, 1, .1, 50)
  camera.position.z = 5.2

  // Les sites montrés dans la fenêtre : les projets qui ont une capture. Un nouveau à chaque survol.
  const sites = projets.filter(p => p.image).slice(0, 8)
  const chargeur = new THREE.TextureLoader()
  const textures = new Map<number, THREE.Texture>()
  const texture = (i: number) => {
    if (!textures.has(i)) {
      const t = chargeur.load(base + sites[i].image!)
      t.minFilter = THREE.LinearFilter; t.generateMipmaps = false
      textures.set(i, t)
    }
    return textures.get(i)!
  }
  let rang = 0, courant = 0

  const uniformes = {
    uTemps: { value: 0 }, uForce: { value: .26 }, uMorph: { value: 0 }, uSouris: { value: new THREE.Vector2() },
    uBoite: { value: new THREE.Vector3(FENETRE.l, FENETRE.h, FENETRE.e) }, uSite: { value: texture(0) },
    uNuit: { value: new THREE.Color('#232c56') }, uSurface: { value: new THREE.Color('#192236') },
    uCuivre: { value: new THREE.Color('#c27a5b') }, uLavande: { value: new THREE.Color('#8994e4') }, uClair: { value: new THREE.Color('#f3eee5') },
  }
  const forme = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.25, window.innerWidth < 720 ? 40 : 96),
    new THREE.ShaderMaterial({ vertexShader: sommets, fragmentShader: fragments, uniforms: uniformes, transparent: true, premultipliedAlpha: true }),
  )
  scene.add(forme)

  let large = true
  const taille = () => {
    const { clientWidth: l, clientHeight: h } = el.parentElement!
    rendu.setSize(l, h, false); camera.aspect = l / h; camera.updateProjectionMatrix()
    large = l > 900
    // Sur écran large, la forme se place à droite du titre ; sur mobile, elle reste centrée, en haut.
    forme.position.x = large ? 1.5 : 0
    forme.scale.setScalar(large ? .92 : .62)
  }
  taille(); window.addEventListener('resize', taille)

  // Survol : la souris est-elle sur la forme ? On compare sa position au centre de la forme, à l'écran.
  const souris = new THREE.Vector2(), cible = new THREE.Vector2()
  const centre = new THREE.Vector3()
  let dessus = false
  const surForme = (x: number, y: number) => {
    const r = el.getBoundingClientRect()
    centre.copy(forme.position).project(camera)
    const cx = r.left + (centre.x * .5 + .5) * r.width, cy = r.top + (-centre.y * .5 + .5) * r.height
    return Math.hypot(x - cx, y - cy) < r.height * (large ? .38 : .3)
  }
  const changer = (etat: boolean) => {
    if (etat === dessus) return
    dessus = etat
    if (etat) { courant = rang; uniformes.uSite.value = texture(rang); emit('site', { titre: sites[rang].title, slug: sites[rang].slug }); rang = (rang + 1) % sites.length; texture(rang) }
    else emit('site', null)
  }
  // Le visiteur agit lui-même : la démonstration s'arrête et l'invite disparaît pour la session.
  let demo: ReturnType<typeof setTimeout>[] = []
  const agir = (etat: boolean) => {
    if (etat && !touchee.value) { touchee.value = true; try { sessionStorage.setItem('forme-touchee', '1') } catch {} }
    if (etat) { demo.forEach(clearTimeout); demo = [] }
    changer(etat)
  }
  const bouger = (e: PointerEvent) => {
    cible.set(e.clientX / window.innerWidth - .5, e.clientY / window.innerHeight - .5)
    if (e.pointerType !== 'mouse') return
    const sur = surForme(e.clientX, e.clientY)
    surLaForme.value = sur
    if (sur || !demo.length) agir(sur)
  }
  // Au doigt : un appui sur la forme la transforme, un second la ramène.
  const appuyer = (e: PointerEvent) => { if (e.pointerType !== 'mouse' && surForme(e.clientX, e.clientY)) agir(!dessus) }
  // À la souris : un clic sur la fenêtre ouvre la page du projet affiché.
  const cliquer = (e: MouseEvent) => {
    if ((e as PointerEvent).pointerType !== 'mouse' || e.button !== 0 || !dessus || !surForme(e.clientX, e.clientY)) return
    if ((e.target as HTMLElement).closest('a, button, input, textarea')) return
    surLaForme.value = false
    navigateTo('/projets/' + sites[courant].slug + '/')
  }
  window.addEventListener('pointermove', bouger); window.addEventListener('pointerdown', appuyer); window.addEventListener('click', cliquer)

  let visible = true
  const veilleur = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); veilleur.observe(el)

  const depart = performance.now()
  let image = 0, avant = depart
  const dessiner = () => {
    image = requestAnimationFrame(dessiner)
    if (!visible || document.hidden) return   // rien à dessiner si la forme est hors écran ou l'onglet caché
    const maintenant = performance.now()
    const t = (maintenant - depart) / 1000
    const dt = Math.min((maintenant - avant) / 1000, .1); avant = maintenant
    souris.lerp(cible, .05)
    const u = uniformes
    u.uTemps.value = t; u.uSouris.value.copy(souris)
    // Lissage indépendant du nombre d'images par seconde : même durée sur un écran rapide ou lent.
    u.uMorph.value += ((dessus ? 1 : 0) - u.uMorph.value) * (1 - Math.exp(-dt * 5.5))
    const m = u.uMorph.value
    // La goutte se creuse quand on fait défiler la page ; la fenêtre, elle, reste nette.
    const defile = Math.min(window.scrollY / window.innerHeight, 1)
    u.uForce.value = .26 + defile * .3 + Math.hypot(souris.x, souris.y) * .16
    // Goutte : rotation libre. Fenêtre : face à nous, à peine inclinée vers la souris.
    forme.rotation.set(
      (souris.y * .6 + t * .05) * (1 - m) + souris.y * .35 * m,
      (souris.x * .8 + t * .08) * (1 - m) + (souris.x * .5 - .18) * m, 0)
    forme.position.y = defile * 1.1 + (large ? 0 : .95)
    rendu.render(scene, camera)
  }
  if (calme) rendu.render(scene, camera); else dessiner()
  el.classList.add('pret')
  if (!calme) {
    emit('prete')
    try { touchee.value = sessionStorage.getItem('forme-touchee') === '1' } catch {}
    // Démonstration, une seule fois : après le chargement, la forme devient fenêtre un instant, puis revient.
    const montrer = () => { if (touchee.value || dessus) return; demo = [setTimeout(() => changer(true), 1400), setTimeout(() => { demo = []; changer(false) }, 3000)] }
    montrer()
  }

  nettoyer = () => {
    cancelAnimationFrame(image); veilleur.disconnect()
    window.removeEventListener('resize', taille); window.removeEventListener('pointermove', bouger); window.removeEventListener('pointerdown', appuyer); window.removeEventListener('click', cliquer)
    demo.forEach(clearTimeout); surLaForme.value = false
    textures.forEach(t => t.dispose())
    forme.geometry.dispose(); (forme.material as InstanceType<typeof THREE.ShaderMaterial>).dispose(); rendu.dispose()
  }
})
onBeforeUnmount(() => nettoyer())
</script>

<template><canvas v-if="active" ref="toile" class="forme" aria-hidden="true" /></template>

<style scoped>
.forme { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 1.4s ease .3s; }
.forme.pret { opacity: 1; }
</style>
