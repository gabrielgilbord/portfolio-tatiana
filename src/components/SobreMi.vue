<script setup lang="ts">
import { computed } from 'vue'
import Retrato from './Retrato.vue'
import { persona, sobreMi } from '@/data/portfolio'

const datos = computed(() => [
  ...(persona.mostrarEdad ? [{ termino: 'Edad', texto: `${persona.edad} años` }] : []),
  ...sobreMi.enPocasPalabras.filter((d) => d.texto),
])
</script>

<template>
  <section id="sobre-mi" class="sobre-mi" aria-labelledby="sobre-mi-titulo">
    <div class="contenedor sobre-mi__rejilla">
      <aside class="sobre-mi__lateral" aria-label="En pocas palabras">
        <Retrato />
        <dl class="sobre-mi__datos">
          <div v-for="d in datos" :key="d.termino">
            <dt>{{ d.termino }}</dt>
            <dd>{{ d.texto }}</dd>
          </div>
        </dl>
      </aside>

      <div class="sobre-mi__principal">
        <h2 id="sobre-mi-titulo" class="sobre-mi__titulo">{{ sobreMi.titulo }}</h2>
        <div class="prosa sobre-mi__prosa">
          <p v-for="(p, i) in sobreMi.parrafos" :key="i">{{ p }}</p>
        </div>

        <h3 class="sobre-mi__subtitulo">{{ sobreMi.tituloPrincipios }}</h3>
        <ul role="list" class="principios">
          <li v-for="(p, i) in sobreMi.principios" :key="i">{{ p }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style>
.sobre-mi {
  padding-block: var(--e-seccion);
  background: var(--superficie);
}

.sobre-mi__rejilla {
  display: grid;
  gap: var(--e-7);
}

.sobre-mi__lateral {
  display: grid;
  gap: var(--e-5);
  align-content: start;
  max-width: 22rem;
}

.sobre-mi__datos {
  display: grid;
  gap: var(--e-3);
  font-size: var(--t-apoyo);
}

.sobre-mi__datos div {
  display: grid;
  gap: 2px;
  padding-top: var(--e-3);
  border-top: 1px solid var(--linea);
}

.sobre-mi__datos dt {
  color: var(--texto-suave);
}

.sobre-mi__datos dd {
  font-weight: 600;
}

.sobre-mi__titulo {
  font-size: var(--t-2);
  max-width: 20ch;
}

.sobre-mi__prosa {
  margin-top: var(--e-6);
}

.sobre-mi__subtitulo {
  margin-top: var(--e-8);
  font-size: var(--t-3);
  letter-spacing: -0.015em;
}

/* Los principios, como puntadas a lo largo de una costura */
.principios {
  display: grid;
  margin-top: var(--e-4);
  border-left: var(--grosor-hilo) dashed var(--hilo);
}

.principios li {
  position: relative;
  padding: var(--e-3) 0 var(--e-3) var(--e-5);
  font-size: var(--t-4);
  font-weight: 550;
  letter-spacing: -0.01em;
  line-height: 1.3;
}

.principios li::before {
  content: '';
  position: absolute;
  left: calc(-1 * var(--grosor-hilo) / 2 - 4px);
  top: calc(var(--e-3) + 0.55em);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--superficie);
  box-shadow: inset 0 0 0 2px var(--hilo);
}

@media (min-width: 64rem) {
  .sobre-mi__rejilla {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: var(--calle);
  }
  .sobre-mi__lateral {
    grid-column: 1 / span 4;
    position: sticky;
    top: calc(var(--alto-cabecera) + var(--e-6));
    align-self: start;
  }
  .sobre-mi__principal {
    grid-column: 6 / -1;
  }
}
</style>
