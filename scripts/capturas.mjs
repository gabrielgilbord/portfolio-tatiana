/**
 * CAPTURAS AUTOMÁTICAS
 *
 * Abre cada proyecto publicado en un navegador, hace capturas reales y las
 * guarda optimizadas en public/capturas/<proyecto>/.
 * También escribe src/data/generado/capturas.json con las medidas y la fecha.
 *
 *   npm run capturas                 → todos los proyectos
 *   npm run capturas -- naras-craft  → solo uno
 *
 * Se ejecuta en GitHub Actions antes de cada publicación, así las capturas
 * siempre muestran la versión actual de cada proyecto.
 * Si una captura falla, se conserva la anterior.
 */
import { chromium } from 'playwright'
import sharp from 'sharp'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const carpeta = join(raiz, 'public', 'capturas')
const manifiestoRuta = join(raiz, 'src', 'data', 'generado', 'capturas.json')

const ESCRITORIO = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, anchos: [720, 1440] }
const MOVIL = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, anchos: [390, 780] }

const espera = (p, ms) => p.waitForTimeout(ms)

/** Pasos que se repiten */
const ir = (url, ms = 1800) => async (p) => {
  await p.goto(url, { waitUntil: 'networkidle', timeout: 60_000 })
  await espera(p, ms)
}
const bajarA = (texto, ajuste = -90) => async (p) => {
  const el = p.getByText(texto, { exact: false }).locator('visible=true').first()
  await el.evaluate((n, y) => window.scrollTo(0, n.getBoundingClientRect().top + window.scrollY + y), ajuste)
  await espera(p, 900)
}

const NARA = 'https://gabrielgilbord.github.io/naras-craft'
const FACT = 'https://gabrielgilbord.github.io/la-aldea-facturacion/'
const TRACK = 'https://gabrielgilbord.github.io/tracking-envios'
const ESC = 'https://gabrielgilbord.github.io/escuadra/'
const MAIS = 'https://maisnails.vercel.app/'

/** Carga los datos ficticios que trae la propia aplicación de facturación. */
const datosFicticiosFacturas = async (p) => {
  await p.goto(FACT, { waitUntil: 'networkidle' })
  const boton = p.getByRole('button', { name: /datos ficticios/i })
  if (await boton.count()) {
    await boton.first().click()
    await espera(p, 1500)
  }
}

export const proyectos = {
  'naras-craft': [
    { nombre: 'portada', ...ESCRITORIO, pasos: [ir(`${NARA}/`)] },
    { nombre: 'tienda', ...ESCRITORIO, pasos: [ir(`${NARA}/tienda`)] },
    { nombre: 'producto', ...ESCRITORIO, pasos: [ir(`${NARA}/tienda/funda-tela-lector`)] },
    { nombre: 'creadora', ...ESCRITORIO, pasos: [ir(`${NARA}/sobre-la-creadora`)] },
    { nombre: 'movil-portada', ...MOVIL, pasos: [ir(`${NARA}/`)] },
    { nombre: 'movil-producto', ...MOVIL, pasos: [ir(`${NARA}/tienda/funda-crochet-libro`)] },
  ],
  'gestor-facturacion': [
    { nombre: 'portada', ...ESCRITORIO, pasos: [ir(FACT)] },
    { nombre: 'facturas', ...ESCRITORIO, pasos: [datosFicticiosFacturas, ir(`${FACT}#/facturas`, 2600)] },
    { nombre: 'editor', ...ESCRITORIO, pasos: [datosFicticiosFacturas, ir(`${FACT}#/factura/nueva`)] },
    {
      nombre: 'detalle', ...ESCRITORIO,
      pasos: [
        datosFicticiosFacturas,
        ir(`${FACT}#/facturas`, 2600),
        async (p) => {
          const enlaces = await p.$$eval('a[href*="#/factura/"]', (as) => as.map((a) => a.getAttribute('href')))
          const detalle = enlaces.find((h) => h && !/nueva|editar/.test(h))
          if (detalle) await ir(new URL(detalle, FACT).href, 2200)(p)
        },
      ],
    },
    { nombre: 'clientes', ...ESCRITORIO, pasos: [datosFicticiosFacturas, ir(`${FACT}#/clientes`)] },
    { nombre: 'movil-facturas', ...MOVIL, pasos: [datosFicticiosFacturas, ir(`${FACT}#/facturas`, 2600)] },
  ],
  'tracking-envios': [
    { nombre: 'transito', ...ESCRITORIO, pasos: [ir(`${TRACK}/tracking/ENV-28491`, 4200)] },
    { nombre: 'retraso', ...ESCRITORIO, pasos: [ir(`${TRACK}/tracking/ENV-28493`, 4200)] },
    { nombre: 'incidencia', ...ESCRITORIO, pasos: [ir(`${TRACK}/tracking/ENV-28494`, 4200)] },
    { nombre: 'entregado', ...ESCRITORIO, pasos: [ir(`${TRACK}/tracking/ENV-28495`, 4200)] },
    { nombre: 'buscador', ...ESCRITORIO, pasos: [ir(`${TRACK}/`)] },
    { nombre: 'movil-retraso', ...MOVIL, pasos: [ir(`${TRACK}/tracking/ENV-28493`, 4200)] },
    { nombre: 'movil-incidencia', ...MOVIL, pasos: [ir(`${TRACK}/tracking/ENV-28494`, 4200)] },
  ],
  'design-system': [
    { nombre: 'operaciones', ...ESCRITORIO, pasos: [ir(`${ESC}#/operaciones`, 2200)] },
    {
      nombre: 'operaciones-oscuro', ...ESCRITORIO, colorScheme: 'dark',
      pasos: [ir(`${ESC}#/operaciones`, 2200)],
    },
    { nombre: 'laboratorio', ...ESCRITORIO, pasos: [ir(ESC, 2200)] },
    { nombre: 'storybook', ...ESCRITORIO, pasos: [ir(`${ESC}storybook/?path=/docs/componentes-button--docs`, 5000)] },
    { nombre: 'movil-operaciones', ...MOVIL, pasos: [ir(`${ESC}#/operaciones`, 2200)] },
  ],
  'mais-style': [
    { nombre: 'portada', ...ESCRITORIO, pasos: [ir(MAIS, 2500)] },
    { nombre: 'trabajos', ...ESCRITORIO, pasos: [ir(MAIS, 2500), bajarA('La manicura habla sola', -150), (p) => espera(p, 3500)] },
    { nombre: 'reserva', ...ESCRITORIO, pasos: [ir(MAIS, 2500), bajarA('Agenda tu cita', -120), (p) => espera(p, 2500)] },
    { nombre: 'movil-portada', ...MOVIL, pasos: [ir(MAIS, 2500)] },
  ],
}

async function leerManifiesto() {
  if (!existsSync(manifiestoRuta)) return {}
  return JSON.parse(await readFile(manifiestoRuta, 'utf8'))
}

async function capturar() {
  const solo = process.argv[2]
  const manifiesto = await leerManifiesto()
  const navegador = await chromium.launch()
  let fallos = 0

  for (const [proyecto, tomas] of Object.entries(proyectos)) {
    if (solo && solo !== proyecto) continue
    await mkdir(join(carpeta, proyecto), { recursive: true })

    for (const toma of tomas) {
      const clave = `${proyecto}/${toma.nombre}`
      const contexto = await navegador.newContext({
        viewport: toma.viewport,
        deviceScaleFactor: toma.deviceScaleFactor,
        isMobile: toma.isMobile ?? false,
        hasTouch: toma.hasTouch ?? false,
        colorScheme: toma.colorScheme ?? 'light',
        reducedMotion: 'no-preference',
        locale: 'es-ES',
        timezoneId: 'Europe/Madrid',
      })
      const pagina = await contexto.newPage()
      try {
        for (const paso of toma.pasos) await paso(pagina)
        const png = await pagina.screenshot({ type: 'png' })
        const { width, height } = await sharp(png).metadata()
        for (const ancho of toma.anchos) {
          await sharp(png)
            .resize({ width: ancho })
            .webp({ quality: 78, effort: 5 })
            .toFile(join(carpeta, proyecto, `${toma.nombre}-${ancho}.webp`))
        }
        manifiesto[clave] = {
          ancho: width,
          alto: height,
          anchos: toma.anchos,
          tipo: toma.isMobile ? 'movil' : 'escritorio',
          fecha: new Date().toISOString(),
        }
        console.log('✓', clave)
      } catch (error) {
        fallos++
        console.warn('✗', clave, '(se mantiene la captura anterior):', error.message.split('\n')[0])
      } finally {
        await contexto.close()
      }
    }
  }

  await navegador.close()
  await mkdir(dirname(manifiestoRuta), { recursive: true })
  await writeFile(manifiestoRuta, JSON.stringify(manifiesto, null, 2) + '\n')
  console.log(fallos ? `Terminado con ${fallos} fallos.` : 'Todas las capturas al día.')
}

capturar()
