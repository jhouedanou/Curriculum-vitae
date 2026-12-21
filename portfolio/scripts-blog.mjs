// Écrit data/blog.json : les derniers articles de houedanou.com, lus dans son flux RSS.
// Lancé avant chaque build (voir package.json). Si le flux ne répond pas, le fichier précédent est gardé.
import { writeFileSync } from 'node:fs'

const FLUX = 'https://houedanou.com/feed.xml'
const NOMBRE = 8

const entites = { amp: '&', lt: '<', gt: '>', quot: '"', apos: '’' }
const texte = s => (s || '')
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(parseInt(e[1] === 'x' ? e.slice(2) : e.slice(1), e[1] === 'x' ? 16 : 10)) : (entites[e] ?? m))
  .replace(/'/g, '’').replace(/<[^>]+>/g, '').trim()
const balise = (bloc, nom) => texte((bloc.match(new RegExp(`<${nom}[^>]*>([\\s\\S]*?)</${nom}>`)) || [])[1])

try {
  // Cloudflare refuse parfois les robots sans en-têtes (code 403 depuis GitHub Actions) : on se présente comme un lecteur de flux.
  const reponse = await fetch(FLUX, { signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'Mozilla/5.0 (compatible; lecteur-de-flux-portfolio)', Accept: 'application/rss+xml, application/xml;q=0.9, */*;q=0.8' } })
  if (!reponse.ok) throw new Error('code ' + reponse.status)
  const xml = await reponse.text()
  const articles = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, NOMBRE).map(([, b]) => ({
    titre: balise(b, 'title'),
    lien: balise(b, 'link'),
    resume: balise(b, 'description'),
    date: new Date(balise(b, 'pubDate')).toISOString(),
    image: (b.match(/<enclosure[^>]*url="([^"]+)"/) || [])[1] || '',
  })).filter(a => a.titre && a.lien.startsWith('https://houedanou.com/'))
  if (!articles.length) throw new Error('aucun article')
  writeFileSync(new URL('./data/blog.json', import.meta.url), JSON.stringify(articles, null, 1) + '\n')
  console.log('blog :', articles.length, 'articles')
} catch (e) {
  // Dans GitHub Actions, l'avertissement s'affiche sur la page de l'exécution.
  if (process.env.GITHUB_ACTIONS) console.log('::warning title=Blog::Flux de houedanou.com illisible (' + e.message + ') : la liste des articles n’a pas été mise à jour.')
  console.warn('blog : flux illisible (' + e.message + '), data/blog.json gardé tel quel')
}
