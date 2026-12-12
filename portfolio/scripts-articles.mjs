// Écrit data/articles.json : les billets du blog du portfolio, lus dans le dossier blog/ (un fichier .md par billet).
// Lancé avant chaque build (voir package.json). Mode d'emploi : blog/README.md.
// Un billet marqué « brouillon: oui » ou daté dans le futur n'est pas publié.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const DOSSIER = new URL('./blog/', import.meta.url)
const echapper = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const slug = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Mise en forme dans une ligne : image, lien, gras, italique, code.
const ligne = s => echapper(s)
  .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy">')
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => `<a href="${u}"${/^https?:/.test(u) && !u.includes('portfolio.houedanou.com') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`)
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
  .replace(/`([^`]+)`/g, '<code>$1</code>')

// Markdown simple : titres ##, ###, paragraphes, listes, citations, blocs de code.
const html = md => {
  const sortie = []; const lignes = md.replace(/\r/g, '').split('\n')
  let i = 0
  while (i < lignes.length) {
    const l = lignes[i]
    if (!l.trim()) { i++; continue }
    if (l.startsWith('```')) {
      const bloc = []; i++
      while (i < lignes.length && !lignes[i].startsWith('```')) bloc.push(lignes[i++])
      i++; sortie.push(`<pre><code>${echapper(bloc.join('\n'))}</code></pre>`); continue
    }
    if (/^\|.*\|\s*$/.test(l) && /^\|[\s:|-]+\|\s*$/.test(lignes[i + 1] || '')) {
      const cellules = x => x.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim())
      const entete = cellules(l); i += 2; const rangs = []
      while (i < lignes.length && /^\|.*\|\s*$/.test(lignes[i])) rangs.push(cellules(lignes[i++]))
      sortie.push(`<div class="tableau"><table><thead><tr>${entete.map(c => `<th scope="col">${ligne(c)}</th>`).join('')}</tr></thead><tbody>${rangs.map(r => `<tr>${r.map(c => `<td>${ligne(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)
      continue
    }
    const titre = l.match(/^(#{2,4})\s+(.*)/)
    if (titre) { const n = titre[1].length; sortie.push(`<h${n} id="${slug(titre[2])}">${ligne(titre[2])}</h${n}>`); i++; continue }
    if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
      const ordonnee = /^\s*\d+\./.test(l); const items = []
      while (i < lignes.length && /^\s*([-*]|\d+\.)\s+/.test(lignes[i])) items.push(lignes[i++].replace(/^\s*([-*]|\d+\.)\s+/, ''))
      const b = ordonnee ? 'ol' : 'ul'; sortie.push(`<${b}>${items.map(x => `<li>${ligne(x)}</li>`).join('')}</${b}>`); continue
    }
    if (l.startsWith('>')) {
      const c = []; while (i < lignes.length && lignes[i].startsWith('>')) c.push(lignes[i++].replace(/^>\s?/, ''))
      sortie.push(`<blockquote><p>${ligne(c.join(' '))}</p></blockquote>`); continue
    }
    const p = []
    while (i < lignes.length && lignes[i].trim() && !/^(#{2,4}\s|```|>|\||\s*([-*]|\d+\.)\s)/.test(lignes[i])) p.push(lignes[i++])
    sortie.push(`<p>${ligne(p.join(' '))}</p>`)
  }
  return sortie.join('\n')
}

// En-tête du fichier, entre deux lignes « --- » : « cle: valeur ».
const lire = nom => {
  const brut = readFileSync(new URL(nom, DOSSIER), 'utf8')
  const m = brut.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!m) throw new Error(nom + ' : en-tête --- manquant')
  const meta = Object.fromEntries(m[1].split('\n').filter(x => x.includes(':')).map(x => {
    const k = x.indexOf(':'); return [x.slice(0, k).trim(), x.slice(k + 1).trim().replace(/^["']|["']$/g, '')]
  }))
  const corps = m[2]
  return {
    slug: meta.slug || slug(nom.replace(/\.md$/, '')),
    titre: meta.titre, description: meta.description, date: new Date(meta.date || Date.now()).toISOString(),
    maj: meta.maj ? new Date(meta.maj).toISOString() : undefined,
    image: meta.image || '', motscles: (meta.motscles || '').split(',').map(x => x.trim()).filter(Boolean),
    brouillon: /^(oui|true|yes)$/i.test(meta.brouillon || ''),
    mots: corps.split(/\s+/).filter(Boolean).length,
    // Sommaire : les intertitres ## du billet, pour la table des matières et les ancres.
    sommaire: [...corps.matchAll(/^##\s+(.+)$/gm)].map(([, t]) => ({ id: slug(t), texte: t.replace(/[*`]/g, '') })),
    html: html(corps),
  }
}

const maintenant = Date.now()
const billets = readdirSync(DOSSIER).filter(n => n.endsWith('.md') && n !== 'README.md' && !n.startsWith('_')).map(lire)
const publies = billets.filter(b => !b.brouillon && b.titre && new Date(b.date).getTime() <= maintenant)
  .sort((a, b) => b.date.localeCompare(a.date)).map(({ brouillon, ...b }) => b)
// data/articles.json : la liste sans le texte (page /blog, billets liés, sitemap, flux RSS).
// data/billets/<slug>.json : un billet complet. Chaque page ne charge ainsi que son propre texte.
writeFileSync(new URL('./data/articles.json', import.meta.url), JSON.stringify(publies.map(({ html, ...b }) => b), null, 1) + '\n')
const BILLETS = new URL('./data/billets/', import.meta.url)
rmSync(BILLETS, { recursive: true, force: true }); mkdirSync(BILLETS)
for (const b of publies) writeFileSync(new URL(b.slug + '.json', BILLETS), JSON.stringify(b) + '\n')

// Flux RSS du blog du portfolio, servi à /blog/rss.xml.
const SITE = 'https://portfolio.houedanou.com/'
const x = s => echapper(s || '')
mkdirSync(new URL('./public/blog/', import.meta.url), { recursive: true })
writeFileSync(new URL('./public/blog/rss.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Blog de Jean Luc Houédanou, développeur web freelance à Abidjan</title>
<link>${SITE}blog/</link>
<description>Création de site web, hébergement, WordPress, Nuxt et référencement : le blog d’un développeur web freelance à Abidjan.</description>
<language>fr</language>
<atom:link href="${SITE}blog/rss.xml" rel="self" type="application/rss+xml"/>
${publies.map(b => `<item><title>${x(b.titre)}</title><link>${SITE}blog/${b.slug}/</link><guid>${SITE}blog/${b.slug}/</guid><pubDate>${new Date(b.date).toUTCString()}</pubDate><description>${x(b.description)}</description></item>`).join('\n')}
</channel>
</rss>
`)
console.log('articles :', publies.length, 'publiés,', billets.length - publies.length, 'en attente')
