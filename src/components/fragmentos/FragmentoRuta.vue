<template>
  <div class="frag-ruta" data-proyecto="tracking-envios">
    <span class="frag-ruta__placa">En tránsito</span>
    <svg viewBox="0 0 200 120" class="frag-ruta__mapa" aria-hidden="true">
      <!-- Tramo pendiente: blanco y discontinuo -->
      <path d="M128 44 L150 44 L176 18" class="frag-ruta__pendiente" />
      <!-- Tramo recorrido: azul macizo, a 45° -->
      <path d="M24 104 L62 66 L62 54 L72 44 L128 44" class="frag-ruta__hecho" />
      <circle cx="24" cy="104" r="5" class="frag-ruta__parada" />
      <circle cx="66" cy="50" r="5" class="frag-ruta__parada" />
      <circle cx="176" cy="18" r="6" class="frag-ruta__destino" />
      <rect x="124" y="38" width="22" height="12" rx="2" class="frag-ruta__camion" />
      <text x="34" y="112">Sevilla</text>
      <text x="76" y="64">Madrid</text>
      <text x="148" y="40" text-anchor="end">Barcelona</text>
    </svg>
  </div>
</template>

<style>
.frag-ruta {
  position: relative;
  display: grid;
  align-content: space-between;
  height: 100%;
  padding: 6cqi;
  background: var(--p-fondo);
  color: var(--p-tinta);
  font-family: var(--p-fuente);
}

.frag-ruta__placa {
  justify-self: start;
  padding: 3px 8px;
  border-radius: 4px;
  background: var(--p-acento);
  color: #fff;
  font-size: clamp(0.5625rem, 5.4cqi, 0.8125rem);
  font-weight: 800;
  box-shadow: inset 0 0 0 2px var(--p-acento), inset 0 0 0 3px #fff;
}

.frag-ruta__mapa {
  width: 100%;
  height: auto;
  overflow: visible;
}

.frag-ruta__mapa text {
  font-size: 10px;
  font-weight: 800;
  fill: var(--p-tinta);
}

.frag-ruta__hecho,
.frag-ruta__pendiente {
  fill: none;
  stroke-width: 7;
  stroke-linejoin: round;
  stroke-linecap: round;
}

.frag-ruta__hecho {
  stroke: var(--p-acento);
}

.frag-ruta__pendiente {
  stroke: #fff;
  stroke-dasharray: 6 5;
}

.frag-ruta__parada {
  fill: var(--p-acento);
  stroke: #fff;
  stroke-width: 2;
}

.frag-ruta__destino {
  fill: #fff;
  stroke: var(--p-acento);
  stroke-width: 2.5;
}

.frag-ruta__camion {
  fill: #e8452c;
  stroke: #fff;
  stroke-width: 1.5;
}
</style>
