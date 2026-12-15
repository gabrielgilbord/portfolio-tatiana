<script setup lang="ts">
const base = import.meta.env.BASE_URL
</script>

<template>
  <div class="frag-nara" data-proyecto="naras-craft">
    <img :src="`${base}marcas/naras-craft-logo.webp`" alt="" width="329" height="180" class="frag-nara__logo" />
    <p class="frag-nara__titular">Ropa de abrigo para libros</p>
  </div>
</template>

<style>
.frag-nara {
  display: grid;
  align-content: space-between;
  gap: var(--e-3);
  height: 100%;
  padding: 8cqi 8cqi calc(8cqi + 8px);
  background: var(--p-fondo);
  color: var(--p-tinta);
  /* Borde inferior cortado en zigzag, como un retal */
  --diente: 8px;
  mask:
    linear-gradient(#000 0 0) top / 100% calc(100% - var(--diente)) no-repeat,
    conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) bottom / calc(2 * var(--diente)) var(--diente) repeat-x;
}

.frag-nara__logo {
  width: 62%;
  height: auto;
}

.frag-nara__titular {
  font-family: var(--p-fuente);
  font-size: 10.5cqi;
  line-height: 1.05;
  max-width: 10ch;
}
</style>
