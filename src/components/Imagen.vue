<script setup lang="ts">
import { computed } from 'vue'
import type { Imagen } from '@/data/tipos'
import { datosImagen } from '@/composables/imagenes'

const props = withDefaults(
  defineProps<{
    imagen: Imagen
    /** Ancho con el que se muestra, para que el navegador elija el tamaño justo. */
    sizes?: string
    /** true en la primera pantalla: se carga sin esperar. */
    prioridad?: boolean
  }>(),
  { sizes: '(min-width: 1100px) 60vw, 100vw' },
)

const d = computed(() => datosImagen(props.imagen))
</script>

<template>
  <img
    :src="d.src"
    :srcset="d.srcset"
    :sizes="d.srcset ? sizes : undefined"
    :width="d.ancho"
    :height="d.alto"
    :alt="imagen.alt"
    :loading="prioridad ? 'eager' : 'lazy'"
    :fetchpriority="prioridad ? 'high' : undefined"
    decoding="async"
    class="imagen"
    :data-tipo="d.tipo"
  />
</template>

<style>
.imagen {
  width: 100%;
  height: auto;
  background: var(--papel-hondo);
}
</style>
