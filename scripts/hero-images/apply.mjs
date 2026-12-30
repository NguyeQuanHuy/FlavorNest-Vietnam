// Step 2: download the chosen photos, resize to 1280 px (jpg + webp) at each page's heroImage path,
// record the credit line in src/data/image-credits.json and refresh the SEO data.
// Usage:  node scripts/hero-images/apply.mjs [path/to/choices.json] [--force]
import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'
import sharp from 'sharp'

const ROOT = process.cwd()
const FILEPATH = process.env.COMMONS_FILEPATH || 'https://commons.wikimedia.org/w/index.php?title=Special:FilePath'
const UA = 'FlavorNestVietnam/1.0 (https://flavor-nest-vietnam.vercel.app; hero image finder)'
const args = process.argv.slice(2)
const force = args.includes('--force')
const choicesPath = args.find(a => !a.startsWith('--')) || path.join(ROOT, 'scripts/hero-images/choices.json')
const choices = JSON.parse(fs.readFileSync(choicesPath, 'utf8'))
const creditsPath = path.join(ROOT, 'src/data/image-credits.json')
const credits = fs.existsSync(creditsPath) ? JSON.parse(fs.readFileSync(creditsPath, 'utf8')) : {}
const sleep = ms => new Promise(r => setTimeout(r, ms))

let ok = 0
for (const [slug, c] of Object.entries(choices)) {
    const page = path.join(ROOT, 'src/app/recipes', slug, 'page.tsx')
    if (!fs.existsSync(page)) { console.log(`skip ${slug}: no page`); continue }
    const m = fs.readFileSync(page, 'utf8').match(/heroImage\s*:\s*['"`]([^'"`]+)['"`]/)
    if (!m || /^https?:/.test(m[1])) { console.log(`skip ${slug}: no local heroImage`); continue }
    const target = path.join(ROOT, 'public', m[1])
    if (fs.existsSync(target) && !force) { console.log(`skip ${slug}: ${m[1]} already exists (use --force)`); continue }

    const name = c.file.replace(/^File:/, '')
    const url = `${FILEPATH}&file=${encodeURIComponent(name)}&width=1600`
    let buf
    for (let attempt = 0; attempt < 4 && !buf; attempt++) {
        const res = await fetch(url, { headers: { 'User-Agent': UA } })
        if (res.ok) buf = Buffer.from(await res.arrayBuffer())
        else { console.log(`  ${slug}: HTTP ${res.status}, waiting 20 s…`); await sleep(20000) }
    }
    if (!buf) { console.log(`FAILED ${slug}`); continue }

    fs.mkdirSync(path.dirname(target), { recursive: true })
    const img = sharp(buf).rotate().resize({ width: 1280, withoutEnlargement: true })
    const ext = path.extname(target).toLowerCase()
    if (ext === '.webp') await img.clone().webp({ quality: 80 }).toFile(target)
    else if (ext === '.png') await img.clone().png({ compressionLevel: 9 }).toFile(target)
    else await img.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(target)
    if (ext === '.jpg' || ext === '.jpeg') await img.clone().webp({ quality: 80 }).toFile(target.replace(/\.jpe?g$/i, '.webp'))

    const title = name.replace(/\.[a-z0-9]+$/i, '').replace(/_/g, ' ')
    credits[slug] = `Photo: “${title}” by ${c.artist}, ${c.license}, via Wikimedia Commons`
    fs.appendFileSync(path.join(ROOT, 'scripts/hero-images/CREDITS.tsv'), [slug, m[1], c.file, c.license, c.artist, c.descUrl].join('\t') + '\n')
    console.log(`OK ${slug} → ${m[1]}`)
    ok++
    await sleep(1500)
}

const sorted = Object.fromEntries(Object.entries(credits).sort(([a], [b]) => a.localeCompare(b)))
fs.writeFileSync(creditsPath, JSON.stringify(sorted, null, 1) + '\n')
execSync('node scripts/gen-recipe-seo.mjs', { stdio: 'inherit' })
console.log(`\n${ok} photo(s) added. Check a few pages in npm run dev, then commit.`)
