// scripts/gen-recipe-seo.mjs
// Runs before every build (see package.json "build").
// 1. Reads every src/app/recipes/<slug>/page.tsx → title / subtitle / heroImage
// 2. Adds shortDescription from src/data/recipes.ts when available
// 3. Writes src/data/recipe-seo.generated.json
// 4. Creates a tiny layout.tsx (metadata only) in any recipe folder that has none
//    → every recipe gets its own <title>, description, canonical and OG image.
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const RECIPES_DIR = path.join(ROOT, 'src/app/recipes')
const OUT = path.join(ROOT, 'src/data/recipe-seo.generated.json')
const LISTING = new Set(['north', 'central', 'south', 'drinks', 'desserts', 'breakfast', 'main-dishes', 'street-food'])

const str = key => new RegExp(`\\b${key}:\\s*(?:'((?:[^'\\\\]|\\\\.)*)'|"((?:[^"\\\\]|\\\\.)*)"|\`((?:[^\`\\\\]|\\\\.)*)\`)`, 's')
const pick = (src, key) => {
    const m = src.match(str(key))
    if (!m) return ''
    return (m[1] ?? m[2] ?? m[3] ?? '').replace(/\\(['"`\\])/g, '$1').replace(/\\n/g, ' ').replace(/\s+/g, ' ').trim()
}
const hasVi = s => /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(s)
const clip = (s, n = 155) => {
    if (s.length <= n) return s
    const cut = s.slice(0, n)
    return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—–-]$/, '').trim() + '…'
}

// shortDescription per slug from src/data/recipes.ts
const shortDesc = {}
try {
    const data = fs.readFileSync(path.join(ROOT, 'src/data/recipes.ts'), 'utf8')
    const re = /slug:\s*['"]([a-z0-9-]+)['"][\s\S]*?shortDescription:\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`)/g
    let m
    while ((m = re.exec(data))) {
        if (!(m[1] in shortDesc)) shortDesc[m[1]] = (m[2] ?? m[3] ?? m[4] ?? '').replace(/\\(['"`\\])/g, '$1').trim()
    }
} catch { /* optional */ }

const seo = {}
const missingHero = []
// facets for the /recipes filters: total minutes and "supermarket-friendly"
const facets = {}
const usedTitles = new Set()
const HARD = /(mắm tôm|mam tom|shrimp paste|rau răm|vietnamese coriander|lá lốt|la lot|betel|blood|huyết|frog|ếch|tripe|offal|intestine|snail|jellyfish|sứa|lá dứa|galangal|riềng|mắc khén|mac khen|mắc mật|canarium|gấc|gac fruit|banana lea|lá chuối|lá dong|dong lea|sugarcane|blood cockle|sò huyết|fermented fish|mắm cá|bitter melon|khổ qua|lotus|duck egg embryo|balut|fish mint|diếp cá)/i
const minutes = t => {
    const s = String(t || '').toLowerCase()
    let m = 0
    for (const [, n, u] of s.matchAll(/(\d+(?:[.,]\d+)?)\s*(days?|d\b|hours?|hrs?|h\b|minutes?|mins?|m\b)/g)) {
        const v = parseFloat(n.replace(',', '.'))
        m += /^d/.test(u) ? v * 1440 : /^h/.test(u) ? v * 60 : v
    }
    if (/overnight/.test(s)) m += 480
    return Math.round(m) || null
}
let created = 0
for (const slug of fs.readdirSync(RECIPES_DIR).sort()) {
    if (slug.startsWith('[') || slug.startsWith('_') || LISTING.has(slug)) continue
    const dir = path.join(RECIPES_DIR, slug)
    const pagePath = path.join(dir, 'page.tsx')
    if (!fs.existsSync(pagePath)) continue
    const src = fs.readFileSync(pagePath, 'utf8')

    let title = pick(src, 'title')
    const subtitle = pick(src, 'subtitle')
    const image = pick(src, 'heroImage')
    if (!title) continue

    // add the Vietnamese name when the English title lacks it ("Bánh Canh Chả Cá — …" → "(Bánh Canh Chả Cá)")
    if (!hasVi(title)) {
        const head = subtitle.split(/\s[—–-]\s/)[0].trim()
        if (head && head !== subtitle && hasVi(head) && head.length <= 40) title = `${title} (${head})`
    }
    // Google shows ~60 characters: shorten long titles, keeping the Vietnamese name and a short English hint
    const fullTitle = title
    if (title.length > 53) {
        const m = title.match(/^(.*?)\s*\((.*)\)\s*$/) || title.match(/^(.*?)\s+[—–]\s+(.*)$/)
        if (m) {
            const head = m[1].trim(), hint = m[2].split(/\s+[—–-]\s+|[,;:]/)[0].trim()
            const withHint = `${head} (${hint})`
            title = withHint.length <= 53 ? withHint : head
        }
    }
    if (title !== fullTitle && usedTitles.has(title)) title = fullTitle // never make two pages share a title
    usedTitles.add(title)
    if (!/recipe/i.test(title)) title += ' Recipe'

    const sd = shortDesc[slug] ?? ''
    // page subtitle is the curated one-liner; recipes.ts shortDescription is often step 1 → fallback only
    const description = clip(subtitle.length >= 60 ? subtitle : sd.length >= 60 ? sd : subtitle || sd || `How to make ${title} — authentic Vietnamese home cooking.`)

    // only advertise a hero image (OG tags, JSON-LD) when the file really exists in /public
    const imageOk = image && (/^https?:/.test(image) || fs.existsSync(path.join(ROOT, 'public', image)))
    if (image && !imageOk) missingHero.push(slug)
    seo[slug] = { title, description, ...(imageOk ? { image } : {}) }
    const names = [...src.matchAll(/\bname:\s*['"`]([^'"`]+)['"`]/g)].map(m => m[1]).join(' | ')
    facets[slug] = { min: minutes(pick(src, 'totalTime')), easy: /\bswaps\s*:/.test(src) || !HARD.test(names) }

    const layoutPath = path.join(dir, 'layout.tsx')
    if (!fs.existsSync(layoutPath)) {
        fs.writeFileSync(layoutPath,
            `import { recipeMetadata } from '../_lib/recipe-seo';\n\n` +
            `export const metadata = recipeMetadata('${slug}');\n\n` +
            `export default function Layout({ children }: { children: React.ReactNode }) {\n    return children;\n}\n`)
        created++
    }
}

fs.writeFileSync(OUT, JSON.stringify(seo, null, 1) + '\n')
// slugs that have a real page → recipes.ts hides cards of recipes without one
fs.writeFileSync(path.join(ROOT, 'src/data/recipe-pages.generated.json'), JSON.stringify(Object.keys(seo)) + '\n')
fs.writeFileSync(path.join(ROOT, 'src/data/recipes-missing-hero.generated.json'), JSON.stringify(missingHero) + '\n')
// cards in recipes.ts whose own image file is missing → never suggested under "You May Also Love"
const cardData = fs.readFileSync(path.join(ROOT, 'src/data/recipes.ts'), 'utf8')
const noCardPhoto = new Set()
for (const block of cardData.split(/(?=\bslug:\s*['"`])/).slice(1)) {
    const slug = pick(block, 'slug'), image = pick(block, 'image')
    if (slug && (!image || (image.startsWith('/') && !fs.existsSync(path.join(ROOT, 'public', image))))) noCardPhoto.add(slug)
}
fs.writeFileSync(path.join(ROOT, 'src/data/recipes-missing-card-photo.generated.json'), JSON.stringify([...noCardPhoto].sort()) + '\n')
fs.writeFileSync(path.join(ROOT, 'src/data/recipe-facets.generated.json'), JSON.stringify(facets) + '\n')
console.log(`[recipe-seo] ${Object.keys(seo).length} recipes → ${path.relative(ROOT, OUT)} · ${created} layout(s) created · ${missingHero.length} without hero photo`)
