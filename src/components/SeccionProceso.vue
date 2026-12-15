<script setup lang="ts">
import { proceso } from '@/data/portfolio'
</script>

<template>
  <section id="proceso" class="proceso" aria-labelledby="proceso-titulo">
    <div class="contenedor">
      <header class="proceso__cabeza">
        <h2 id="proceso-titulo" class="titulo-seccion">{{ proceso.titulo }}</h2>
        <p class="proceso__entradilla">{{ proceso.entradilla }}</p>
      </header>

      <ol role="list" class="pasos">
        <li v-for="(p, i) in proceso.pasos" :key="p.titulo" class="paso">
          <span class="paso__numero" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="paso__titulo">{{ p.titulo }}</h3>
          <p class="paso__texto">{{ p.texto }}</p>
          <p v-if="p.ejemplo" class="paso__ejemplo nota">{{ p.ejemplo }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style>
.proceso {
  padding-block: var(--e-seccion);
}

.proceso__cabeza {
  display: grid;
  gap: var(--e-4);
  margin-bottom: var(--e-8);
}

.proceso__entradilla {
  max-width: 34rem;
  font-family: var(--fuente-texto);
  font-size: var(--t-4);
  line-height: 1.5;
  color: var(--texto-suave);
}

/* Una costura hilvanada recorre los pasos */
.pasos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  column-gap: var(--calle);
  row-gap: var(--e-7);
}

.paso {
  position: relative;
  display: grid;
  align-content: start;
  gap: var(--e-2);
  padding-top: var(--e-5);
  border-top: var(--grosor-hilo) dashed var(--hilo);
}

.paso::before {
  content: '';
  position: absolute;
  top: calc(-1 * var(--grosor-hilo) / 2 - 5px);
  left: 0;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--hilo);
}

.paso__numero {
  font-size: var(--t-apoyo);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--accion);
}

.paso__titulo {
  font-size: var(--t-3);
  letter-spacing: -0.02em;
}

.paso__texto {
  font-family: var(--fuente-texto);
  max-width: 30ch;
}

.paso__ejemplo {
  margin-top: var(--e-2);
  padding-left: var(--e-3);
  border-left: 1px solid var(--linea-fuerte);
  font-size: var(--t-apoyo);
  line-height: 1.5;
  max-width: 34ch;
}

@media (min-width: 64rem) {
  .proceso__cabeza {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--calle);
    align-items: end;
  }
  .proceso__cabeza h2 {
    grid-column: 1 / span 7;
  }
  .proceso__entradilla {
    grid-column: 9 / -1;
  }
  .pasos {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
