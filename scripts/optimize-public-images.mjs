// Re-encode heavy images in /public in place (same path, same format) so pages load faster.
// Images are served unoptimized (see next.config.ts), so the files themselves must be small.
//   node scripts/optimize-public-images.mjs [--dry]
// Rules: photos max 1600 px on the long side (1280 px wide for wide photos), JPEG q78 mozjpeg, WebP q78;
// *-icon.png max 192 px. A file is only replaced when the new one is at least 10 % smaller.
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.join(process.cwd(), 'public')
const dry = process.argv.includes('--dry')
const MIN_BYTES = 120_000
let before = 0, after = 0, changed = 0

function* walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name)
        if (e.isDirectory()) yield* walk(p)
        else if (/\.(jpe?g|png|webp)$/i.test(e.name)) yield p
    }
}

for (const file of walk(ROOT)) {
    const size = fs.statSync(file).size
    const isIcon = /-icon\.png$/i.test(file)
    if (size < MIN_BYTES && !isIcon) continue
    if (/(^|\/)(favicon|apple-icon|icon|web-app-manifest|logo)[^/]*$/i.test(file)) continue
    const input = fs.readFileSync(file)
    let img = sharp(input, { failOn: 'none' }).rotate()
    const meta = await img.metadata()
    const max = isIcon ? 192 : 1600
    const wide = (meta.width || 0) >= (meta.height || 0)
    img = img.resize(isIcon ? { width: max, height: max, fit: 'inside', withoutEnlargement: true }
        : wide ? { width: 1280, withoutEnlargement: true } : { height: max, withoutEnlargement: true })
    const ext = path.extname(file).toLowerCase()
    const out = ext === '.png'
        ? await img.png({ compressionLevel: 9, palette: true, quality: 85 }).toBuffer()
        : ext === '.webp'
            ? await img.webp({ quality: 78 }).toBuffer()
            : await img.jpeg({ quality: 78, mozjpeg: true }).toBuffer()
    before += size
    if (out.length < size * 0.9) {
        after += out.length; changed++
        if (!dry) fs.writeFileSync(file, out)
    } else after += size
}
console.log(`${changed} file(s) re-encoded: ${(before / 1e6).toFixed(1)} MB → ${(after / 1e6).toFixed(1)} MB${dry ? ' (dry run)' : ''}`)
