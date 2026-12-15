import { ref, onMounted } from 'vue'
import generado from '@/data/generado/actividad.json'

export interface Actividad {
  fecha: string
  mensaje: string
  url: string
}

const guardado = generado as Record<string, Actividad>
const CLAVE = 'portfolio:actividad'
const VIGENCIA = 30 * 60 * 1000

const leerCache = (): Record<string, { t: number; a: Actividad }> => {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE) ?? '{}')
  } catch {
    return {}
  }
}

/**
 * Último cambio publicado de un repositorio.
 * Empieza con el dato de la última publicación del portfolio y, en el navegador,
 * pregunta a GitHub por el más reciente. Si GitHub no responde, se queda el guardado.
 */
export function useActividad(repositorio?: string) {
  const actividad = ref<Actividad | undefined>(repositorio ? guardado[repositorio] : undefined)

  onMounted(async () => {
    if (!repositorio) return
    const cache = leerCache()
    const reciente = cache[repositorio]
    if (reciente && Date.now() - reciente.t < VIGENCIA) {
      actividad.value = reciente.a
      return
    }
    try {
      const r = await fetch(`https://api.github.com/repos/${repositorio}/commits?per_page=1`, {
        headers: { Accept: 'application/vnd.github+json' },
      })
      if (!r.ok) return
      const [ultimo] = await r.json()
      const nueva: Actividad = {
        fecha: ultimo.commit.committer.date,
        mensaje: String(ultimo.commit.message).split('\n')[0],
        url: ultimo.html_url,
      }
      actividad.value = nueva
      cache[repositorio] = { t: Date.now(), a: nueva }
      sessionStorage.setItem(CLAVE, JSON.stringify(cache))
    } catch {
      /* Sin conexión con GitHub: se mantiene el dato guardado. */
    }
  })

  return actividad
}

const relativo = new Intl.RelativeTimeFormat('es', { numeric: 'auto' })
const absoluto = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', year: 'numeric' })

/** «hoy», «hace 3 días», «hace 2 meses»… */
export function haceCuanto(iso: string) {
  const dias = Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000)
  if (dias > -1) return 'hoy'
  if (dias > -30) return relativo.format(dias, 'day')
  if (dias > -365) return relativo.format(Math.round(dias / 30), 'month')
  return relativo.format(Math.round(dias / 365), 'year')
}

export const fechaLarga = (iso: string) => absoluto.format(new Date(iso))
