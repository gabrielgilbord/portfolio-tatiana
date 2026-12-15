<script setup lang="ts">
import { aprendizaje } from '@/data/portfolio'
</script>

<template>
  <section id="aprendizaje" class="aprendizaje" aria-labelledby="aprendizaje-titulo">
    <div class="contenedor">
      <h2 id="aprendizaje-titulo" class="titulo-seccion">{{ aprendizaje.titulo }}</h2>
      <div class="aprendizaje__grupos">
        <section v-for="(g, i) in aprendizaje.grupos" :key="g.titulo" class="grupo" :data-grupo="i">
          <h3 class="grupo__titulo">{{ g.titulo }}</h3>
          <p class="grupo__nota nota">{{ g.nota }}</p>
          <ul role="list" class="grupo__lista">
            <li v-for="e in g.elementos" :key="e.nombre">
              <span class="grupo__nombre">{{ e.nombre }}</span>
              <span class="grupo__en">{{ e.en }}</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </section>
</template>

<style>
.aprendizaje {
  padding-block: var(--e-seccion);
  border-top: 1px solid var(--linea);
}

.aprendizaje__grupos {
  display: grid;
  gap: var(--e-7) var(--calle);
  margin-top: var(--e-7);
}

/* Tres grados de una misma costura: cosida, hilvanada y marcada con tiza */
.grupo {
  padding-top: var(--e-4);
  border-top: var(--grosor-hilo) solid var(--tinta);
}
.grupo[data-grupo='1'] {
  border-top-style: dashed;
}
.grupo[data-grupo='2'] {
  border-top: var(--grosor-hilo) dotted var(--tinta-suave);
}

.grupo__titulo {
  font-size: var(--t-3);
  letter-spacing: -0.015em;
}

.grupo__nota {
  margin-top: var(--e-2);
  font-size: var(--t-apoyo);
}

.grupo__lista {
  display: grid;
  margin-top: var(--e-5);
}

.grupo__lista li {
  display: grid;
  gap: 1px;
  padding-block: var(--e-3);
  border-bottom: 1px solid var(--linea);
}

.grupo__nombre {
  font-weight: 600;
  line-height: 1.35;
}

.grupo__en {
  font-size: var(--t-mini);
  color: var(--texto-suave);
}

@media (min-width: 56rem) {
  .aprendizaje__grupos {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
