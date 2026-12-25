<script setup lang="ts">
// Scène 3D du haut de page (Three.js), chargée seulement dans le navigateur.
// Derrière : un ordinateur portable qui montre les vrais sites. Devant : une goutte de verre qui suit le curseur.
// Chaque clic dans l'accroche envoie une onde sur la goutte et ouvre le site suivant à l'écran.
import { sommets, fragments, sommetsObjet, metal, ecran } from '~/shaders/forme'
import { projets } from '~/data/projets'

const emit = defineEmits<{ site: [site: { titre: string, slug: string }], prete: [] }>()
// Vrai dès le premier clic : l'invite n'a plus lieu d'être (Accroche.vue).
const touchee = useState('forme-touchee', () => false)
const toile = ref<HTMLCanvasElement | null>(null)
// ?sans3d dans l'adresse retire la toile 3D : utile pour mesurer le reste de la page.
// L'adresse est lue dès le chargement (script en tête de page), avant que le routeur ne la réécrive.
const active = !(window as any).__sans3d
let nettoyer = () => {}
let quitte = false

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
  if (quitte || !toile.value) return   // le visiteur a déjà changé de page
  const calme = useCalme()
  const base = useRuntimeConfig().app.baseURL
  const el = toile.value
  const zone = el.closest<HTMLElement>('.accroche')!
  const petit = window.innerWidth < 720
  let rendu: InstanceType<typeof THREE.WebGLRenderer>
  try { rendu = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }) } catch { return }
  rendu.setPixelRatio(Math.min(window.devicePixelRatio, petit ? 1.5 : 2))
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(35, 1, .1, 50)
  camera.position.z = 5.2
  const DEMI = Math.tan(35 * Math.PI / 360) * 5.2   // demi-hauteur visible au niveau z = 0

  // ── Les sites montrés à l'écran ──
  const sites = projets.filter(p => p.image).slice(0, 8)
  const chargeur = new THREE.TextureLoader()
  const textures = new Map<number, Promise<import('~/lib/trois').Texture>>()
  const texture = (i: number) => {
    if (!textures.has(i)) textures.set(i, chargeur.loadAsync(base + sites[i].image!).then(t => { t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return t }))
    return textures.get(i)!
  }

  const couleurs = {
    uNuit: { value: new THREE.Color('#232c56') }, uCuivre: { value: new THREE.Color('#c27a5b') },
    uLavande: { value: new THREE.Color('#8994e4') }, uClair: { value: new THREE.Color('#f3eee5') },
  }

  // ── L'ordinateur : socle, clavier, capot articulé, écran ──
  const L = 2, H = 1.3, P = 1.29
  const plaque = (l: number, h: number, e: number) => {
    const r = .07, x = l / 2, y = h / 2, s = new THREE.Shape()
    s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y)
    s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y)
    return new THREE.ExtrudeGeometry(s, { depth: e, bevelThickness: .008, bevelSize: .008, bevelSegments: 2, curveSegments: 8 })
  }
  const matiere = (touches: number) => new THREE.ShaderMaterial({ vertexShader: sommetsObjet, fragmentShader: metal, uniforms: { ...couleurs, uTouches: { value: touches } } })
  const coque = matiere(0), clavier = matiere(1)
  const premiere = await texture(0).catch(() => null)
  if (quitte) { rendu.dispose(); return }
  const vitre = new THREE.ShaderMaterial({ vertexShader: sommetsObjet, fragmentShader: ecran, uniforms: { ...couleurs, uAvant: { value: premiere }, uApres: { value: premiere }, uPasse: { value: 1 }, uCentre: { value: new THREE.Vector2(.5, .5) }, uJour: { value: 1 } } })
  const ordi = new THREE.Group(), capot = new THREE.Group()
  const socle = new THREE.Mesh(plaque(L, P, .05), coque)
  socle.rotation.x = -Math.PI / 2; socle.position.set(0, -.06, P / 2)
  const touches = new THREE.Mesh(new THREE.PlaneGeometry(L - .06, P - .06), clavier)
  touches.rotation.x = -Math.PI / 2; touches.position.set(0, .004, P / 2)
  const dos = new THREE.Mesh(plaque(L, H, .025), coque)
  dos.position.set(0, H / 2, -.03)
  const dalle = new THREE.Mesh(new THREE.PlaneGeometry(L - .1, (L - .1) / 1.6), vitre)
  dalle.position.set(0, H / 2, .006)
  capot.add(dos, dalle); capot.position.y = .02
  ordi.add(socle, touches, capot)
  scene.add(ordi)

  // ── La goutte ──
  const fond = new THREE.WebGLRenderTarget(2, 2, { samples: 2 })   // image de l'ordinateur, relue à travers le verre
  const ondes = [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 1, -1))
  const u = {
    ...couleurs, uTemps: { value: 0 }, uForce: { value: .16 }, uElan: { value: new THREE.Vector3() }, uOndes: { value: ondes },
    uFond: { value: fond.texture }, uEcran: { value: new THREE.Vector2(1, 1) }, uPage: { value: new THREE.Color().setRGB(.05, .06, .105) },
  }
  const goutte = new THREE.Mesh(new THREE.IcosahedronGeometry(1, petit ? 32 : 64), new THREE.ShaderMaterial({ vertexShader: sommets, fragmentShader: fragments, uniforms: u }))
  goutte.frustumCulled = false
  scene.add(goutte)

  // ── Mise en place, selon la taille de l'écran ──
  const Z = .95                              // la goutte flotte devant l'ordinateur
  const place = new THREE.Vector3(), repos = new THREE.Vector3(), cible = new THREE.Vector3()
  let demiL = 1, echelle = 1, rayon = .6, large = true, suivi = false
  const taille = () => {
    const l = el.clientWidth, h = el.clientHeight
    rendu.setSize(l, h, false); camera.aspect = l / h; camera.updateProjectionMatrix()
    rendu.getDrawingBufferSize(u.uEcran.value); fond.setSize(u.uEcran.value.x, u.uEcran.value.y)
    large = window.innerWidth > 900; demiL = DEMI * camera.aspect
    echelle = large ? Math.min(1.05, Math.max(.6, demiL / 2.45)) : Math.min(1.15, demiL / 1.42)
    rayon = (large ? .56 : .4) * echelle
    // Sur ordinateur : à droite du titre. Sur téléphone : au-dessus du titre.
    const milieu = large ? Math.min(window.innerHeight, h) * .47 : h * .5
    place.set(large ? demiL - 1.22 * echelle : 0, DEMI * (1 - 2 * milieu / h), 0)
    repos.set(place.x + (large ? -.62 : -.55) * echelle, place.y - .42 * echelle, Z)
    if (!suivi) { cible.copy(repos); goutte.position.copy(repos) }
    if (calme) peindre()
  }

  // ── Le visiteur ──
  const souris = new THREE.Vector2(), vise = new THREE.Vector2()   // de -0,5 à 0,5
  const versScene = (x: number, y: number) => {
    const r = el.getBoundingClientRect(), k = (5.2 - Z) / 5.2     // la goutte est plus près de la caméra
    return new THREE.Vector3(((x - r.left) / r.width * 2 - 1) * demiL * k, (1 - (y - r.top) / r.height * 2) * DEMI * k, Z)
  }
  const suivre = (x: number, y: number) => {
    vise.set(x / window.innerWidth - .5, y / window.innerHeight - .5)
    const p = versScene(x, y)
    // La goutte reste autour de l'ordinateur : elle ne passe pas sous le début du titre.
    const l = (large ? .95 : .8) * echelle, haut = (large ? .04 : .4) * echelle, bas = .75 * echelle
    cible.set(Math.min(place.x + l, Math.max(place.x - l, p.x)), Math.min(place.y + haut, Math.max(place.y - bas, p.y)), Z)
    suivi = true
  }
  const bouger = (e: PointerEvent) => { if (e.pointerType === 'mouse') suivre(e.clientX, e.clientY) }

  let courant = 0, tour = 0, demande = 0, bond = 0, choc = 0
  const annoncer = () => emit('site', { titre: sites[courant].title, slug: sites[courant].slug })
  const suivant = async (cx: number, cy: number) => {
    courant = (courant + 1) % sites.length; annoncer()
    const moi = ++demande
    const t = await texture(courant).catch(() => null)
    if (quitte || !t || moi !== demande) return                   // un clic plus récent a pris la place
    const v = vitre.uniforms
    v.uAvant.value = v.uApres.value; v.uApres.value = t; v.uCentre.value.set(cx, cy); v.uPasse.value = calme ? 1 : 0
    if (calme) peindre()
    texture((courant + 1) % sites.length).catch(() => {})         // le prochain est prêt d'avance
  }
  const inverse = new THREE.Quaternion()
  const cliquer = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest('a, button, input, select, textarea, .accroche-volet') || String(window.getSelection())) return
    if (!touchee.value) { touchee.value = true; try { sessionStorage.setItem('forme-touchee', '1') } catch {} }
    const p = versScene(e.clientX, e.clientY)
    if (!calme) {
      suivre(e.clientX, e.clientY)
      // Point touché sur la sphère, vu de face ; un clic à côté part du bord le plus proche.
      const d = new THREE.Vector2(p.x - goutte.position.x, p.y - goutte.position.y).divideScalar(rayon)
      if (d.length() > .95) d.setLength(.95)
      const dir = new THREE.Vector3(d.x, d.y, Math.sqrt(1 - d.lengthSq())).applyQuaternion(inverse.copy(goutte.quaternion).invert())
      ondes[tour].set(dir.x, dir.y, dir.z, 0); tour = (tour + 1) % 4
      bond = -2.6; choc = 1
    }
    const cx = (p.x - place.x) / (1.9 * echelle) + .5, cy = (p.y - place.y) / (1.2 * echelle) + .4
    suivant(Math.min(1, Math.max(0, cx)), Math.min(1, Math.max(0, cy)))
  }

  let visible = true
  const veilleur = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); veilleur.observe(el)

  function peindre() {
    const defile = Math.min(window.scrollY / window.innerHeight, 1)
    // L'ordinateur s'incline vers la souris ; son capot se referme quand la page défile.
    ordi.scale.setScalar(echelle)
    ordi.rotation.set(.3 + souris.y * .22 + choc * .05, (large ? -.36 : -.3) + souris.x * .5, 0)
    ordi.position.set(place.x, place.y - .5 * echelle + defile * .5, -.35)
    const ferme = Math.min(1, Math.max(0, defile * 1.5 - .12))
    capot.rotation.x = -.2 + ferme * (Math.PI / 2 + .2)
    vitre.uniforms.uJour.value = 1 - ferme * .8
    goutte.visible = false
    rendu.setRenderTarget(fond); rendu.clear(); rendu.render(scene, camera)
    goutte.visible = true
    rendu.setRenderTarget(null); rendu.render(scene, camera)
  }

  const vitesse = new THREE.Vector3(), voulu = new THREE.Vector3(), force = new THREE.Vector3()
  let lentes = 0, images = 0
  let gonfle = 1, image = 0, avant = performance.now(), t = 0
  const dessiner = () => {
    image = requestAnimationFrame(dessiner)
    const maintenant = performance.now()
    const dt = Math.min((maintenant - avant) / 1000, .1); avant = maintenant
    if (!visible || document.hidden) return   // rien à dessiner si la scène est hors écran ou l'onglet caché
    t += dt
    // Appareil trop lent : une image moins fine, mais un mouvement fluide.
    if (images < 60 && ++images > 10 && dt > .03 && ++lentes === 20 && rendu.getPixelRatio() > 1) { rendu.setPixelRatio(1); taille() }
    souris.lerp(vise, 1 - Math.exp(-dt * 4))
    // Ressorts calculés par petits pas : même mouvement sur un écran rapide ou lent.
    voulu.copy(cible); voulu.x += Math.sin(t * .5) * .05; voulu.y += Math.sin(t * .8) * .05
    const pas = Math.ceil(dt / .012), h = dt / pas
    for (let i = 0; i < pas; i++) {
      force.copy(voulu).sub(goutte.position).multiplyScalar(26).addScaledVector(vitesse, -7)
      vitesse.addScaledVector(force, h); goutte.position.addScaledVector(vitesse, h)
      bond += ((1 - gonfle) * 130 - bond * 7) * h; gonfle += bond * h
    }
    choc *= Math.exp(-dt * 5)
    goutte.rotation.set(t * .06 + souris.y * .7, t * .09 + souris.x * .9, 0)
    goutte.scale.setScalar(rayon * gonfle)
    u.uElan.value.copy(vitesse).multiplyScalar(.11).clampLength(0, .32).applyQuaternion(inverse.copy(goutte.quaternion).invert())
    u.uTemps.value = t
    for (const o of ondes) if (o.w >= 0) { o.w += dt; if (o.w > 3) o.w = -1 }
    const v = vitre.uniforms
    if (v.uPasse.value < 1) v.uPasse.value = Math.min(1, v.uPasse.value + dt / .8)
    peindre()
  }
  goutte.scale.setScalar(rayon)
  try { touchee.value = sessionStorage.getItem('forme-touchee') === '1' } catch {}
  taille(); goutte.scale.setScalar(rayon)
  if (calme) peindre(); else dessiner()
  const mesure = new ResizeObserver(taille); mesure.observe(el)
  if (!calme) window.addEventListener('pointermove', bouger, { passive: true })
  zone.addEventListener('click', cliquer)
  el.classList.add('pret'); annoncer(); emit('prete')
  texture(1).catch(() => {})

  nettoyer = () => {
    cancelAnimationFrame(image); veilleur.disconnect(); mesure.disconnect()
    window.removeEventListener('pointermove', bouger); zone.removeEventListener('click', cliquer)
    textures.forEach(p => p.then(x => x.dispose(), () => {}))
    for (const m of [socle, touches, dos, dalle, goutte]) m.geometry.dispose()
    for (const m of [coque, clavier, vitre, goutte.material as InstanceType<typeof THREE.ShaderMaterial>]) m.dispose()
    fond.dispose(); rendu.dispose()
  }
})
onBeforeUnmount(() => { quitte = true; nettoyer() })
</script>

<template><canvas v-if="active" ref="toile" class="forme" aria-hidden="true" /></template>

<style scoped>
.forme { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 1.4s ease .3s; }
.forme.pret { opacity: 1; }
/* Sur téléphone, la scène occupe le haut de l'accroche, au-dessus du titre (place réservée dans Accroche.vue). */
@media (max-width: 900px) { .forme { top: calc(var(--etat) + 76px); height: 300px; } }
</style>
