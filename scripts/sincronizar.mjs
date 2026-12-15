/**
 * ACTIVIDAD DE LOS PROYECTOS
 *
 * Pregunta a GitHub por el último cambio publicado de cada repositorio y lo
 * guarda en src/data/generado/actividad.json. La web enseña este dato al
 * cargar y, si puede, lo vuelve a pedir a GitHub en el navegador del visitante.
 *
 *   npm run sincronizar
 *
 * Con la variable GITHUB_TOKEN (GitHub Actions la pone sola) no hay límite
 * práctico de peticiones. Sin ella también funciona.
 * Si GitHub no responde, se conserva el dato anterior.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const destino = join(raiz, 'src', 'data', 'generado', 'actividad.json')

// Se leen los repositorios desde los datos de los proyectos para no repetirlos.
const fuente = await readFile(join(raiz, 'src', 'data', 'proyectos.ts'), 'utf8')
const repositorios = [...new Set([...fuente.matchAll(/repositorio:\s*'([\w.-]+\/[\w.-]+)'/g)].map((m) => m[1]))]

const cabeceras = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-sync' }
if (process.env.GITHUB_TOKEN) cabeceras.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

const anterior = existsSync(destino) ? JSON.parse(await readFile(destino, 'utf8')) : {}
const resultado = { ...anterior }

for (const repo of repositorios) {
  try {
    const respuesta = await fetch(`https://api.github.com/repos/${repo}/commits?per_page=1`, { headers: cabeceras })
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
    const [ultimo] = await respuesta.json()
    resultado[repo] = {
      fecha: ultimo.commit.committer.date,
      mensaje: ultimo.commit.message.split('\n')[0],
      url: ultimo.html_url,
    }
    console.log('✓', repo, resultado[repo].fecha)
  } catch (error) {
    console.warn('✗', repo, '(se mantiene el dato anterior):', error.message)
  }
}

await mkdir(dirname(destino), { recursive: true })
await writeFile(destino, JSON.stringify(resultado, null, 2) + '\n')
