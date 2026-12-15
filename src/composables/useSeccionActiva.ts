import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Indica qué sección de la portada está a la vista, para marcarla en la navegación. */
export function useSeccionActiva(ids: string[]) {
  const activa = ref<string | null>(null)
  let observador: IntersectionObserver | undefined
  const visibles = new Map<string, number>()

  onMounted(() => {
    observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) visibles.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0)
        // La primera de la lista que esté a la vista gana.
        activa.value = ids.find((id) => (visibles.get(id) ?? 0) > 0) ?? null
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01] },
    )
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observador.observe(el)
    }
  })
  onBeforeUnmount(() => observador?.disconnect())

  return activa
}
