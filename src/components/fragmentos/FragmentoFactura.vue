<script setup lang="ts">
// Las mismas cifras ficticias que trae la factura de muestra del gestor.
const lineas = [
  ['Albarán 761/762', '152,40'],
  ['Albarán 0801', '18,50'],
  ['Albarán 0827', '31,65'],
  ['Albarán 0833', '21,90'],
]
</script>

<template>
  <div class="frag-factura" data-proyecto="gestor-facturacion">
    <div class="frag-factura__cabeza">
      <span class="frag-factura__titulo">Factura</span>
      <span class="frag-factura__num">n.º 0111</span>
    </div>
    <dl class="frag-factura__lineas">
      <div v-for="[c, v] in lineas" :key="c">
        <dt>{{ c }}</dt>
        <dd>{{ v }} €</dd>
      </div>
    </dl>
    <div class="frag-factura__total">
      <span>Total</span>
      <span>224,45 €</span>
    </div>
  </div>
</template>

<style>
.frag-factura {
  display: grid;
  align-content: start;
  gap: 4cqi;
  height: 100%;
  padding: 7cqi 7cqi 8cqi;
  background: #fff;
  color: var(--p-tinta);
  border-left: 4cqi solid var(--p-fondo);
  font-size: clamp(0.5rem, 4.6cqi, 0.75rem);
  font-variant-numeric: tabular-nums;
}

.frag-factura__cabeza {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding-bottom: var(--e-2);
  border-bottom: 1px solid var(--p-tinta);
}

.frag-factura__titulo {
  font-family: var(--p-fuente);
  font-size: 1.55em;
}

.frag-factura__num {
  font-weight: 600;
}

.frag-factura__lineas {
  display: grid;
  gap: 3px;
}

.frag-factura__lineas div,
.frag-factura__total {
  display: flex;
  justify-content: space-between;
  gap: var(--e-2);
}

.frag-factura__lineas dt {
  color: color-mix(in srgb, var(--p-tinta) 70%, #fff);
}

.frag-factura__total {
  margin-top: var(--e-1);
  padding: 4px 6px;
  background: var(--p-fondo);
  font-weight: 700;
}
</style>
