<script setup lang="ts">
import { computed } from 'vue'
import ProyectoTarjeta from './ProyectoTarjeta.vue'
import { proyectosVisibles } from '@/data/proyectos'
import { seccionProyectos } from '@/data/portfolio'

const destacado = computed(() => proyectosVisibles.find((p) => p.destacado && p.grupo === 'principal'))
const resto = computed(() => proyectosVisibles.filter((p) => p.grupo === 'principal' && p !== destacado.value))
const publicados = computed(() => proyectosVisibles.filter((p) => p.grupo === 'publicado'))
</script>

<template>
  <section id="proyectos" class="proyectos" aria-labelledby="proyectos-titulo">
    <div class="contenedor">
      <header class="proyectos__cabeza">
        <h2 id="proyectos-titulo" class="titulo-seccion">{{ seccionProyectos.titulo }}</h2>
        <p class="proyectos__entradilla">{{ seccionProyectos.entradilla }}</p>
      </header>

      <div class="proyectos__lista">
        <ProyectoTarjeta v-if="destacado" :proyecto="destacado" variante="destacado" />
        <ProyectoTarjeta v-for="(p, i) in resto" :key="p.slug" :proyecto="p" :invertido="i % 2 === 0" />
      </div>

      <section v-if="publicados.length" class="proyectos__publicados" aria-labelledby="publicados-titulo">
        <h3 id="publicados-titulo" class="proyectos__subtitulo">{{ seccionProyectos.tituloPublicados }}</h3>
        <ProyectoTarjeta v-for="p in publicados" :key="p.slug" :proyecto="p" variante="breve" nivel="h4" />
      </section>
    </div>
  </section>
</template>

<style>
.proyectos {
  padding-block: var(--e-seccion);
  border-top: 1px solid var(--linea);
}

.proyectos__cabeza {
  display: grid;
  gap: var(--e-4);
  margin-bottom: var(--e-8);
}

.proyectos__entradilla {
  max-width: 34rem;
  font-family: var(--fuente-texto);
  font-size: var(--t-4);
  line-height: 1.5;
  color: var(--texto-suave);
}

.proyectos__lista {
  display: grid;
  gap: clamp(4rem, 2rem + 7vw, 9rem);
}

.proyectos__publicados {
  display: grid;
  gap: var(--e-6);
  margin-top: var(--e-seccion);
  padding-top: var(--e-6);
  border-top: 1px dashed var(--linea-fuerte);
}

.proyectos__subtitulo {
  font-size: var(--t-3);
  letter-spacing: -0.015em;
}

@media (min-width: 64rem) {
  .proyectos__cabeza {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--calle);
    align-items: end;
  }
  .proyectos__cabeza h2 {
    grid-column: 1 / span 6;
  }
  .proyectos__entradilla {
    grid-column: 9 / -1;
  }
}
</style>
