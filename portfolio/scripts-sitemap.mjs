// Écrit public/sitemap.xml à partir de projects-data.js et des billets du blog (data/articles.json). Lancé avant chaque build (voir package.json).
import { readFileSync, writeFileSync } from 'node:fs'

const SITE = 'https://portfolio.houedanou.com/'
const fenetre = {}
new Function('window', readFileSync(new URL('../projects-data.js', import.meta.url), 'utf8'))(fenetre)

const slug = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const billets = JSON.parse(readFileSync(new URL('./data/articles.json', import.meta.url), 'utf8'))
const adresses = [SITE, ...fenetre.PORTFOLIO_PROJECTS.map(p => SITE + 'projets/' + slug(p.title) + '/'),
  SITE + 'blog/', ...billets.map(b => SITE + 'blog/' + b.slug + '/')]

writeFileSync(new URL('./public/sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${adresses.map(a => `  <url><loc>${a}</loc></url>`).join('\n')}\n</urlset>\n`)
console.log('sitemap :', adresses.length, 'adresses')
