<script setup lang="ts">
import { computed } from 'vue'
import { useActividad, haceCuanto, fechaLarga } from '@/composables/useActividad'

const props = defineProps<{ repositorio?: string; detallado?: boolean }>()
const actividad = useActividad(props.repositorio)
const cuando = computed(() => (actividad.value ? haceCuanto(actividad.value.fecha) : ''))
</script>

<template>
  <p v-if="actividad" class="actividad">
    <span class="actividad__punto" aria-hidden="true"></span>
    <span>
      Último cambio publicado
      <time :datetime="actividad.fecha" :title="fechaLarga(actividad.fecha)">{{ cuando }}</time><template v-if="detallado">:
        <a :href="actividad.url" class="actividad__mensaje" target="_blank" rel="noopener">«{{ actividad.mensaje }}»<span class="solo-lectores"> (se abre en GitHub)</span></a></template>
    </span>
  </p>
</template>

<style>
.actividad {
  display: flex;
  align-items: baseline;
  gap: var(--e-2);
  font-size: var(--t-mini);
  color: var(--texto-suave);
  line-height: 1.45;
}

.actividad__punto {
  flex: none;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: var(--accion);
  transform: translateY(-0.05em);
}

.actividad__mensaje {
  color: inherit;
  text-decoration-color: var(--linea-fuerte);
}
</style>
