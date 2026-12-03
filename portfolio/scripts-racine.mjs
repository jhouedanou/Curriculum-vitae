// Copie le site construit (.output/public) à la racine du dépôt : c'est ce que GitHub Pages sert.
// Lancé par « npm run racine ». Les anciens fichiers construits sont d'abord retirés.
import { cpSync, rmSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const construit = fileURLToPath(new URL('./.output/public/', import.meta.url))
const racine = fileURLToPath(new URL('../', import.meta.url))

// Dossiers entièrement produits par le build : on les remplace.
for (const dossier of ['actifs', 'projets', 'cas']) rmSync(racine + dossier, { recursive: true, force: true })
for (const nom of readdirSync(construit)) cpSync(construit + nom, racine + nom, { recursive: true })
// Garde-fou : GitHub Pages peut ignorer les fichiers qui commencent par « _ ».
const interdits = readdirSync(racine + 'actifs').filter(n => n.startsWith('_'))
if (interdits.length) { console.error('Fichiers commençant par « _ » dans actifs/ :', interdits.join(', ')); process.exit(1) }
console.log('racine :', readdirSync(construit).join(', '))
