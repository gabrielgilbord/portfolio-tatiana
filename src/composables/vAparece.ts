import type { Directive } from 'vue'

/**
 * v-aparece: marca un elemento con data-visible="true" la primera vez que entra
 * en pantalla. El CSS de cada componente decide qué hacer con ello.
 */
let observador: IntersectionObserver | undefined

const obtener = () =>
  (observador ??= new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue
        ;(e.target as HTMLElement).dataset.visible = 'true'
        observador?.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  ))

export const vAparece: Directive<HTMLElement> = {
  mounted(el) {
    el.dataset.visible = 'false'
    obtener().observe(el)
  },
  unmounted(el) {
    observador?.unobserve(el)
  },
}
