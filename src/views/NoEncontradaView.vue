<script setup lang="ts">
import { onMounted } from 'vue'
import Boton from '@/components/Boton.vue'
import { persona } from '@/data/portfolio'

onMounted(() => (document.title = `Página no encontrada — ${persona.nombre}`))
</script>

<template>
  <section class="perdida contenedor" aria-labelledby="perdida-titulo">
    <h1 id="perdida-titulo" tabindex="-1">Aquí se soltó el hilo.</h1>
    <p class="prosa">Esta dirección no existe o ha cambiado. Los proyectos siguen en la portada.</p>
    <Boton :to="{ path: '/', hash: '#proyectos' }">Ver los proyectos</Boton>
  </section>
</template>

<style>
.perdida {
  display: grid;
  justify-items: start;
  gap: var(--e-5);
  padding-block: var(--e-10);
  min-height: 60dvh;
}

.perdida h1 {
  font-size: var(--t-1);
  outline: none;
}
</style>
