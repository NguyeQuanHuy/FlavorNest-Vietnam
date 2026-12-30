// Step 1: find free photos on Wikimedia Commons for recipes without a hero image.
// Usage (from the repo root):  node scripts/hero-images/find.mjs [--limit 40] [--only slug1,slug2]
// Writes scripts/hero-images/candidates.json (resumable) and review.html.
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIR = path.join(ROOT, 'scripts/hero-images')
const API = process.env.COMMONS_API || 'https://commons.wikimedia.org/w/api.php'
const UA = 'FlavorNestVietnam/1.0 (https://flavor-nest-vietnam.vercel.app; hero image finder)'
const OUT = path.join(DIR, 'candidates.json')

const arg = (k) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : undefined }
const limit = Number(arg('--limit') || 1e9)
const only = arg('--only')?.split(',').map(s => s.trim()).filter(Boolean)

const missing = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/recipes-missing-hero.generated.json'), 'utf8'))
const seo = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/recipe-seo.generated.json'), 'utf8'))
const done = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {}

const hasVi = s => /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(s)
const sleep = ms => new Promise(r => setTimeout(r, ms))
const strip = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const OK_LICENSE = /^(cc0|public domain|pd|cc[ -]by(-sa)?( \d(\.\d)?)?)/i

function queries(slug) {
    const t = (seo[slug]?.title || slug.replace(/-/g, ' ')).replace(/\s*Recipe$/i, '')
    const head = t.split(/\s\(|\s[—–]\s/)[0].trim()
    const paren = (t.match(/\(([^)]+)\)/) || [])[1] || ''
    const vi = hasVi(head) ? head : hasVi(paren) ? paren : head
    const words = vi.split(/\s+/)
    const q = [{ q: vi, generic: false }]
    if (words.length > 2) q.push({ q: words.slice(0, 2).join(' '), generic: true })
    return q
}

async function search(q) {
    const u = new URL(API)
    Object.entries({
        action: 'query', format: 'json', generator: 'search', gsrsearch: `${q} filetype:bitmap`,
        gsrnamespace: '6', gsrlimit: '10', prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '400',
    }).forEach(([k, v]) => u.searchParams.set(k, v))
    for (let attempt = 0; attempt < 4; attempt++) {
        const res = await fetch(u, { headers: { 'User-Agent': UA } })
        if (res.status === 429 || res.status >= 500) { console.log(`  ${res.status}, waiting 30 s…`); await sleep(30000); continue }
        if (!res.ok) throw new Error(`Commons ${res.status}`)
        const j = await res.json()
        return Object.values(j.query?.pages || {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0))
    }
    return []
}

let n = 0
for (const slug of missing) {
    if (only && !only.includes(slug)) continue
    if (done[slug] && !only) continue
    if (n++ >= limit) break
    const found = []
    const seen = new Set()
    for (const { q, generic } of queries(slug)) {
        if (found.length >= 4) break
        const pages = await search(q)
        for (const p of pages) {
            const ii = p.imageinfo?.[0]
            if (!ii || seen.has(p.title)) continue
            const md = ii.extmetadata || {}
            const license = strip(md.LicenseShortName?.value)
            if (!/image\/(jpeg|png|webp)/.test(ii.mime) || ii.width < 800 || !OK_LICENSE.test(license) || /nc|nd/i.test(license.replace(/^cc0/i, ''))) continue
            seen.add(p.title)
            found.push({
                file: p.title, thumb: ii.thumburl, descUrl: ii.descriptionurl, width: ii.width, height: ii.height,
                license, artist: strip(md.Artist?.value) || 'unknown author', description: strip(md.ImageDescription?.value).slice(0, 160), query: q, generic,
            })
            if (found.length >= 4) break
        }
        await sleep(1500)
    }
    done[slug] = { title: seo[slug]?.title || slug, candidates: found }
    fs.writeFileSync(OUT, JSON.stringify(done, null, 1))
    console.log(`${slug}: ${found.length} candidate(s)`)
}

// ── review.html ────────────────────────────────────────────────────────────
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const rows = Object.entries(done).filter(([, v]) => v.candidates.length).map(([slug, v]) => `
<section data-slug="${esc(slug)}">
  <h2>${esc(v.title)} <a href="http://localhost:3000/recipes/${esc(slug)}" target="_blank">open page</a></h2>
  <div class="grid">
    <label class="card none"><input type="radio" name="${esc(slug)}" value="" checked><span>None of these<br><small>(wrong dish or not good enough)</small></span></label>
    ${v.candidates.map((c, i) => `
    <label class="card"><input type="radio" name="${esc(slug)}" value="${i}">
      <img src="${esc(c.thumb)}" loading="lazy" alt="">
      <span>${c.generic ? '<b class="warn">broader search – check it is really this dish</b><br>' : ''}${esc(c.file.replace(/^File:/, ''))}<br><small>${esc(c.license)} · ${esc(c.artist)} · ${c.width}px</small><br><small>${esc(c.description)}</small><br><a href="${esc(c.descUrl)}" target="_blank">Commons page</a></span>
    </label>`).join('')}
  </div>
</section>`).join('')

fs.writeFileSync(path.join(DIR, 'review.html'), `<!doctype html><meta charset="utf-8"><title>Hero image review</title>
<style>body{font:15px system-ui;margin:24px;background:#FAF7F2;color:#2D1A0E}h2{font-size:17px;margin:28px 0 8px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}.card{background:#fff;border:2px solid #e5dccf;border-radius:10px;padding:8px;cursor:pointer;display:block}
.card:has(input:checked){border-color:#D97706;background:#FEF3E2}.card img{width:100%;height:160px;object-fit:cover;border-radius:6px}.card input{float:right}.none{display:flex;align-items:center;justify-content:center;text-align:center}
.warn{color:#B45309}#bar{position:sticky;top:0;background:#2D1A0E;color:#fff;padding:12px 16px;border-radius:10px;display:flex;gap:16px;align-items:center;z-index:9}
button{font:600 15px system-ui;padding:8px 16px;border-radius:8px;border:0;background:#D97706;color:#fff;cursor:pointer}</style>
<div id="bar"><b>Pick ONLY photos that clearly show this exact dish.</b><span id="count"></span><button onclick="save()">Download choices.json</button></div>
${rows}
<script>
const DATA=${JSON.stringify(done)};
function picks(){const o={};document.querySelectorAll('input[type=radio]:checked').forEach(r=>{if(r.value!=='')o[r.name]=DATA[r.name].candidates[+r.value]});return o}
document.addEventListener('change',()=>{document.getElementById('count').textContent=Object.keys(picks()).length+' chosen'})
function save(){const b=new Blob([JSON.stringify(picks(),null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='choices.json';a.click()}
</script>`)
console.log(`\nDone. Open scripts/hero-images/review.html, pick photos, click "Download choices.json".`)
