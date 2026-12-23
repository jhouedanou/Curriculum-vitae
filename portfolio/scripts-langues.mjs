// Cherche les textes sans traduction chinoise (data/langues/zh.ts et yue.ts). Lancer : node scripts-langues.mjs
// Les pages de service, le blog et la page d'essai ne sont pas traduits : ils s'affichent en anglais ou en français.
import { readdirSync, readFileSync } from 'node:fs'

const lire = f => readFileSync(new URL(f, import.meta.url), 'utf8')
const charger = l => new Function(lire(`./data/langues/${l}.ts`).replace(/^import .*$/gm, '').replace(': Traduction', '').replace('export default', 'return'))()
const fenetre = {}
new Function('window', lire('../projects-data.js'))(fenetre)
const sources = [...readdirSync(new URL('./components/', import.meta.url)).filter(f => f.endsWith('.vue') && f !== 'ContactLumiere.vue').map(f => './components/' + f),
  './composables/useCv.ts', './pages/projets/[slug].vue', './app.vue']
const cles = new Set()
for (const f of sources) for (const m of lire(f).matchAll(/\bt\(\s*'([^']*)'\s*,\s*'[^']*'\s*\)/g)) cles.add(m[1])
for (const m of lire('./components/ContactRapide.vue').matchAll(/^ {2}\['([^']*)', '[^']*'\],$/gm)) cles.add(m[1])
for (const m of lire('./scripts-carte.mjs').matchAll(/nom: \['([^']*)'/g)) cles.add(m[1])

let oublis = 0
for (const l of ['zh', 'yue']) {
  const { textes, projets } = charger(l)
  for (const c of cles) if (!textes[c] && !c.endsWith('.pdf')) { oublis++; console.log(l, 'manque :', c) }
  for (const c of Object.keys(textes)) if (!cles.has(c)) console.log(l, 'inutile :', c)
  for (const p of fenetre.PORTFOLIO_PROJECTS) if (projets[p.id]?.filter(Boolean).length !== 5) { oublis++; console.log(l, 'projet :', p.id, p.title) }
}
console.log('langues :', cles.size, 'textes,', oublis, 'oublis')
