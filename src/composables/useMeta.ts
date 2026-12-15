import { sitio } from '@/data/portfolio'

interface Meta {
  titulo: string
  descripcion: string
  ruta: string
  imagen?: string
}

const fijar = (selector: string, atributo: string, valor: string) => {
  document.querySelector(selector)?.setAttribute(atributo, valor)
}

/** Actualiza título, descripción y Open Graph al cambiar de página. */
export function ponerMeta({ titulo, descripcion, ruta, imagen }: Meta) {
  document.title = titulo
  const base = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.dataset.base ?? ''
  const url = base ? base.replace(/\/$/, '') + ruta : location.href
  fijar('meta[name="description"]', 'content', descripcion)
  fijar('meta[property="og:title"]', 'content', titulo)
  fijar('meta[property="og:description"]', 'content', descripcion)
  fijar('meta[property="og:url"]', 'content', url)
  fijar('link[rel="canonical"]', 'href', url)
  if (imagen && base) fijar('meta[property="og:image"]', 'content', base.replace(/\/$/, '') + '/' + imagen)
  document.documentElement.lang = sitio.idioma
}
