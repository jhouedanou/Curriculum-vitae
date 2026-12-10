// Écrit data/carte.json : la carte Afrique-Europe en tracés SVG et les arcs d'Abidjan vers les pays des clients.
// Lancé avant chaque build (voir package.json). d3 sert seulement ici : rien n'est chargé dans le navigateur.
import { readFileSync, writeFileSync } from 'node:fs'
import { geoMercator, geoPath, geoCentroid } from 'd3-geo'
import { feature } from 'topojson-client'

const monde = JSON.parse(readFileSync(new URL('./node_modules/world-atlas/countries-110m.json', import.meta.url), 'utf8'))
const pays = feature(monde, monde.objects.countries).features

// Pays des clients, seulement quand la fiche du projet le dit (projects-data.js).
const CLIENTS = [
  { id: '384', nom: ['Côte d’Ivoire', 'Côte d’Ivoire'], projets: ['friesland-bonnet-rouge-crm-terrain', 'parc-des-expositions-d-abidjan', 'brikelec-la-centrale-du-futur-ciprel', 'bigfive-solutions'] },
  { id: '710', nom: ['Afrique du Sud', 'South Africa'], projets: ['txtengage-landing-page-vodacom'] },
  { id: '180', nom: ['RD Congo', 'DR Congo'], projets: ['bracongo-stages'] },
  { id: '250', nom: ['France', 'France'], projets: ['eat-is-family'] },
]
const ABIDJAN = [-4.0083, 5.36]

const L = 1000, H = 1000
// Cadre : de l'Atlantique à l'océan Indien, du Cap à la Manche.
const cadre = { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[-22, 52], [56, -36]] } }
const projection = geoMercator().fitExtent([[20, 20], [L - 20, H - 20]], cadre)
const trace = geoPath(projection).digits(1)

const visible = pays.filter(p => {
  const [[x0, y0], [x1, y1]] = trace.bounds(p)
  return x1 > 0 && x0 < L && y1 > 0 && y0 < H && p.id !== '010'
})
const [ax, ay] = projection(ABIDJAN).map(v => Math.round(v * 10) / 10)

const clients = CLIENTS.map(c => {
  const f = pays.find(p => p.id === c.id)
  const [x, y] = projection(c.id === '250' ? [2.3, 46.5] : geoCentroid(f)).map(v => Math.round(v * 10) / 10)
  // Arc : courbe de Bézier qui monte à mi-chemin, d'autant plus haut que le trajet est long.
  const mx = (ax + x) / 2, my = (ay + y) / 2, d = Math.hypot(x - ax, y - ay)
  const nx = -(y - ay) / (d || 1), ny = (x - ax) / (d || 1)
  const s = nx * 0 + ny < 0 ? 1 : -1
  const arc = c.id === '384' ? '' : `M${ax} ${ay}Q${Math.round(mx + nx * d * .28 * s)} ${Math.round(my + ny * d * .28 * s)} ${x} ${y}`
  return { ...c, trace: trace(f), x, y, arc }
})

writeFileSync(new URL('./data/carte.json', import.meta.url), JSON.stringify({
  largeur: L, hauteur: H,
  fond: visible.filter(p => !CLIENTS.some(c => c.id === p.id)).map(p => trace(p)).join(''),
  abidjan: [ax, ay],
  clients,
}))
console.log('carte :', visible.length, 'pays,', clients.length, 'pays clients')
