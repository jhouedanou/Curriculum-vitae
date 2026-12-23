// Cherche les textes sans traduction chinoise (data/langues/zh.ts et yue.ts). Lancer : node scripts-langues.mjs
// Le blog et la page d'essai ne sont pas traduits. Les phrases avec un prix ont leur chinois dans la page même (3e et 4e textes de t).
import { readdirSync, readFileSync } from 'node:fs'

const lire = f => readFileSync(new URL(f, import.meta.url), 'utf8')
const charger = l => new Function(lire(`./data/langues/${l}.ts`).replace(/^import .*$/gm, '').replace(': Traduction', '').replace('export default', 'return'))()
const fenetre = {}
new Function('window', lire('../projects-data.js'))(fenetre)
const sources = [...readdirSync(new URL('./components/', import.meta.url)).filter(f => f.endsWith('.vue') && f !== 'ContactLumiere.vue').map(f => './components/' + f),
  './composables/useCv.ts', './pages/projets/[slug].vue', './pages/creation-site-web.vue', './pages/developpeur-web-freelance-abidjan.vue', './app.vue']
const cles = new Set()
for (const f of sources) for (const m of lire(f).matchAll(/\bt\(\s*'([^']*)'\s*,\s*'[^']*'\s*\)/g)) cles.add(m[1])
// Paires ['français', 'anglais'] et lignes du devis : ajouter(prix, 'français', 'anglais').
for (const f of ['./components/ContactRapide.vue', './pages/developpeur-web-freelance-abidjan.vue', './pages/creation-site-web.vue'])
  for (const m of lire(f).matchAll(/(?:\[|ajouter\([^,']*, )'([^']*)', '[^']*'[\])]/g)) cles.add(m[1])
for (const m of lire('./scripts-carte.mjs').matchAll(/nom: \['([^']*)'/g)) cles.add(m[1])

let oublis = 0
for (const l of ['zh', 'yue']) {
  const { textes, projets } = charger(l)
  for (const c of cles) if (!textes[c] && !c.endsWith('.pdf')) { oublis++; console.log(l, 'manque :', c) }
  for (const c of Object.keys(textes)) if (!cles.has(c)) console.log(l, 'inutile :', c)
  for (const p of fenetre.PORTFOLIO_PROJECTS) if (projets[p.id]?.filter(Boolean).length !== 5) { oublis++; console.log(l, 'projet :', p.id, p.title) }
}
console.log('langues :', cles.size, 'textes,', oublis, 'oublis')
