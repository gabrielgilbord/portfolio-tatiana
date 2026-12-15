<script setup lang="ts">
/**
 * El estado se cose: borde continuo (costura) si está publicado,
 * discontinuo (hilván) si es una demostración, un prototipo o está en desarrollo.
 */
import type { TipoEstado } from '@/data/tipos'

defineProps<{ tipo: TipoEstado }>()

const nombres: Record<TipoEstado, string> = {
  publicado: 'Publicado',
  demostracion: 'Demostración',
  prototipo: 'Prototipo',
  'en-desarrollo': 'En desarrollo',
}
</script>

<template>
  <span class="estado" :data-tipo="tipo">
    <span class="estado__nudo" aria-hidden="true"></span>
    {{ nombres[tipo] }}
  </span>
</template>

<style>
.estado {
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
  padding: 0.2em 0.65em 0.22em;
  border: 1.5px solid currentColor;
  border-radius: var(--radio-control);
  font-family: var(--fuente);
  font-size: var(--t-mini);
  font-weight: 650;
  line-height: 1.3;
  white-space: nowrap;
}

.estado:not([data-tipo='publicado']) {
  border-style: dashed;
}

.estado__nudo {
  width: 0.45em;
  height: 0.45em;
  border-radius: 50%;
  background: currentColor;
}

.estado:not([data-tipo='publicado']) .estado__nudo {
  background: transparent;
  box-shadow: inset 0 0 0 1.5px currentColor;
}
</style>
