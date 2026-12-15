/**
 * DESPUÉS DE COMPILAR
 * - Crea una página HTML por proyecto con su título, descripción e imagen para redes.
 *   Así cada enlace compartido muestra su proyecto y las direcciones funcionan al recargar.
 * - Crea 404.html para que GitHub Pages sirva la web en cualquier dirección.
 * - Crea sitemap.xml y robots.txt.
 *
 * SITE_URL es la dirección pública con barra final, por ejemplo
 * https://usuario.github.io/portfolio/. El flujo de GitHub la calcula solo.
 */
import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(raiz, 'dist')
const { proyectosVisibles } = await import('../src/data/proyectos.ts')
const { persona } = await import('../src/data/portfolio.ts')

const sitio = (process.env.SITE_URL ?? '').replace(/\/?$/, process.env.SITE_URL ? '/' : '')
const base = await readFile(join(dist, 'index.html'), 'utf8')

const escapar = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function pagina({ titulo, descripcion, ruta, imagen }) {
  let html = base
    .replace(/<title>.*?<\/title>/, `<title>${escapar(titulo)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${escapar(descripcion)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${escapar(titulo)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${escapar(descripcion)}`)
  if (sitio) {
    html = html
      .replace(/(<link rel="canonical" href=")__SITE_URL__/, `$1${sitio}${ruta}`)
      .replace(/(<meta property="og:url" content=")__SITE_URL__/, `$1${sitio}${ruta}`)
      .replace(/(<meta property="og:image" content=")__SITE_URL__og\.png/, `$1${sitio}${imagen}`)
      .replaceAll('__SITE_URL__', sitio)
  } else {
    // Sin dirección pública no se pueden poner URLs absolutas: se quitan.
    html = html.replace(/\s*<(link|meta)[^>]*__SITE_URL__[^>]*>/g, '')
  }
  return html
}

// Portada
await writeFile(join(dist, 'index.html'), pagina({
  titulo: `${persona.nombre} — Portfolio`,
  descripcion: base.match(/<meta name="description" content="([^"]*)/)[1],
  ruta: '',
  imagen: 'og.png',
}))

// Una página por proyecto, con su imagen para redes
await mkdir(join(dist, 'og'), { recursive: true })
for (const p of proyectosVisibles) {
  const ruta = `proyectos/${p.slug}/`
  await mkdir(join(dist, ruta), { recursive: true })
  const captura = join(raiz, 'public', `${p.imagenes.principal.src}-1440.webp`)
  if (existsSync(captura)) {
    await sharp(captura).resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 82 }).toFile(join(dist, 'og', `${p.slug}.jpg`))
  }
  await writeFile(
    join(dist, ruta, 'index.html'),
    pagina({
      titulo: `${p.nombre} — ${persona.nombre}`,
      descripcion: `${p.lema}. ${p.resumen}`,
      ruta,
      imagen: existsSync(captura) ? `og/${p.slug}.jpg` : 'og.png',
    }),
  )
}

// Cualquier otra dirección: la aplicación decide (incluida la página de error)
await copyFile(join(dist, 'index.html'), join(dist, '404.html'))

if (sitio) {
  const hoy = new Date().toISOString().slice(0, 10)
  const urls = ['', ...proyectosVisibles.map((p) => `proyectos/${p.slug}/`)]
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${sitio}${u}</loc><lastmod>${hoy}</lastmod></url>`)
      .join('\n')}\n</urlset>\n`,
  )
  await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${sitio}sitemap.xml\n`)
}

console.log(`Páginas por proyecto: ${proyectosVisibles.length}. ${sitio ? `Sitemap para ${sitio}` : 'Sin SITE_URL: sin sitemap ni URLs absolutas.'}`)
