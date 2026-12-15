/**
 * Genera la imagen para compartir en redes (public/og.png, 1200 × 630)
 * con las tipografías y colores reales del portfolio.
 *   node scripts/og.mjs
 */
import { chromium } from 'playwright'
import sharp from 'sharp'
import { readFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const fuente = async (ruta) =>
  'data:font/woff2;base64,' + (await readFile(join(raiz, 'node_modules', ruta))).toString('base64')

const bricolage = await fuente('@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2')
const newsreader = await fuente('@fontsource-variable/newsreader/files/newsreader-latin-opsz-italic.woff2')

const html = `<!doctype html><html><head><style>
@font-face{font-family:B;src:url(${bricolage});font-weight:200 800}
@font-face{font-family:N;src:url(${newsreader});font-style:italic}
body{margin:0;width:1200px;height:630px;background:#eef0e8;color:#1a2a2c;font-family:B;position:relative;overflow:hidden}
.n{position:absolute;left:80px;top:72px;font:italic 34px N;color:#4b5b5c}
h1{position:absolute;left:76px;top:132px;margin:0;font-size:92px;line-height:.96;letter-spacing:-.035em;font-weight:760;font-variation-settings:'opsz' 96}
p{position:absolute;left:80px;bottom:64px;margin:0;font-size:26px;font-weight:600}
svg{position:absolute;inset:0}
</style></head><body>
<div class="n">Tatiana Ortega González</div>
<h1>Diseño cosas útiles.<br>Cuido los detalles.<br>Sigo aprendiendo.</h1>
<svg width="1200" height="630"><path d="M890 352 C 960 380, 1010 300, 1060 360 S 1120 520, 1210 470" fill="none" stroke="#2b3cc4" stroke-width="4" stroke-linecap="round"/><circle cx="890" cy="352" r="8" fill="#2b3cc4"/></svg>
<p>Portfolio de diseño digital y frontend</p>
</body></html>`

const b = await chromium.launch()
const pag = await b.newPage({ viewport: { width: 1200, height: 630 } })
await pag.setContent(html)
await pag.waitForTimeout(300)
const png = await pag.screenshot()
await b.close()
await sharp(png).png({ compressionLevel: 9 }).toFile(join(raiz, 'public', 'og.png'))
await sharp(Buffer.from(await readFile(join(raiz, 'public', 'favicon.svg')))).resize(180, 180).png().toFile(join(raiz, 'public', 'apple-touch-icon.png'))
console.log('og.png y apple-touch-icon.png listos')
