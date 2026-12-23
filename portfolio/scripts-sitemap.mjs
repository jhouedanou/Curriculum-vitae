// Écrit public/sitemap.xml à partir de projects-data.js et des billets du blog (data/articles.json). Lancé avant chaque build (voir package.json).
import { readFileSync, writeFileSync } from 'node:fs'

const SITE = 'https://portfolio.houedanou.com/'
const fenetre = {}
new Function('window', readFileSync(new URL('../projects-data.js', import.meta.url), 'utf8'))(fenetre)

const slug = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const billets = JSON.parse(readFileSync(new URL('./data/articles.json', import.meta.url), 'utf8'))
// Les billets portent leur date de mise à jour (lastmod) : Google repasse plus vite sur ce qui change.
const jour = d => d.slice(0, 10)
const recent = billets.map(b => b.maj || b.date).sort().pop()
const adresses = [{ loc: SITE }, { loc: SITE + 'zh/' }, { loc: SITE + 'yue/' }, { loc: SITE + 'creation-site-web/' }, { loc: SITE + 'developpeur-web-freelance-abidjan/' }, ...fenetre.PORTFOLIO_PROJECTS.map(p => ({ loc: SITE + 'projets/' + slug(p.title) + '/' })),
  { loc: SITE + 'blog/', lastmod: recent && jour(recent) }, ...billets.map(b => ({ loc: SITE + 'blog/' + b.slug + '/', lastmod: jour(b.maj || b.date) }))]

writeFileSync(new URL('./public/sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${adresses.map(a => `  <url><loc>${a.loc}</loc>${a.lastmod ? `<lastmod>${a.lastmod}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`)
console.log('sitemap :', adresses.length, 'adresses')
