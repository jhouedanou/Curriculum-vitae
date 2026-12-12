// Écrit data/articles.json : les billets du blog du portfolio, lus dans le dossier blog/ (un fichier .md par billet).
// Lancé avant chaque build (voir package.json). Mode d'emploi : blog/README.md.
// Un billet marqué « brouillon: oui » ou daté dans le futur n'est pas publié.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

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
    while (i < lignes.length && lignes[i].trim() && !/^(#{2,4}\s|```|>|\s*([-*]|\d+\.)\s)/.test(lignes[i])) p.push(lignes[i++])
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
    html: html(corps),
  }
}

const maintenant = Date.now()
const billets = readdirSync(DOSSIER).filter(n => n.endsWith('.md') && n !== 'README.md' && !n.startsWith('_')).map(lire)
const publies = billets.filter(b => !b.brouillon && b.titre && new Date(b.date).getTime() <= maintenant)
  .sort((a, b) => b.date.localeCompare(a.date)).map(({ brouillon, ...b }) => b)
writeFileSync(new URL('./data/articles.json', import.meta.url), JSON.stringify(publies, null, 1) + '\n')
console.log('articles :', publies.length, 'publiés,', billets.length - publies.length, 'en attente')
