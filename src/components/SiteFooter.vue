<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { persona } from '@/data/portfolio'
import { ultimaCaptura } from '@/composables/imagenes'
import { fechaLarga } from '@/composables/useActividad'

const anio = new Date().getFullYear()
</script>

<template>
  <footer class="pie">
    <div class="contenedor pie__fila">
      <p class="pie__firma">
        <span class="pie__hilo" aria-hidden="true"></span>
        © {{ anio }} {{ persona.nombre }}
      </p>
      <p v-if="ultimaCaptura" class="pie__dato">
        Capturas de los proyectos tomadas de sus webs publicadas el
        <time :datetime="ultimaCaptura">{{ fechaLarga(ultimaCaptura) }}</time>.
      </p>
      <RouterLink :to="{ path: '/', hash: '#proyectos' }" class="pie__enlace">Ver los proyectos</RouterLink>
    </div>
  </footer>
</template>

<style>
.pie {
  padding-block: var(--e-6);
  background: var(--tinta);
  color: color-mix(in srgb, var(--papel) 74%, var(--tinta));
  font-size: var(--t-mini);
  border-top: 1px solid color-mix(in srgb, var(--papel) 14%, transparent);
  --foco: #aeb8ff;
}

.pie__fila {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--e-3) var(--e-6);
}

.pie__firma {
  display: inline-flex;
  align-items: center;
  gap: var(--e-3);
  color: var(--papel);
}

/* El hilo termina en un nudo */
.pie__hilo {
  position: relative;
  width: 2.5rem;
  height: 2px;
  background: #aeb8ff;
}
.pie__hilo::after {
  content: '';
  position: absolute;
  right: -4px;
  top: -3px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #aeb8ff;
}

.pie__enlace {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--papel);
}
</style>
