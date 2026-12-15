<template>
  <div class="frag-sistema" data-proyecto="design-system">
    <span class="frag-sistema__boton">+ Crear orden</span>
    <span class="frag-sistema__fila">
      <span class="frag-sistema__switch" aria-hidden="true"><span></span></span>
      Solo vencidas
    </span>
    <span class="frag-sistema__fila">
      <span class="frag-sistema__badge">En curso</span>
      <span class="frag-sistema__badge" data-tono="hecho">Completada</span>
    </span>
  </div>
</template>

<style>
.frag-sistema {
  display: grid;
  align-content: center;
  justify-items: start;
  gap: 6cqi;
  height: 100%;
  padding: 8cqi;
  background: var(--p-fondo);
  color: var(--p-tinta);
  font-family: var(--p-fuente);
  font-size: clamp(0.5625rem, 5.4cqi, 0.8125rem);
  font-weight: 500;
  /* Retícula de 8 px: el sistema se ve en la estructura */
  background-image:
    linear-gradient(color-mix(in srgb, var(--p-acento) 9%, transparent) 1px, transparent 1px),
    linear-gradient(90deg, color-mix(in srgb, var(--p-acento) 9%, transparent) 1px, transparent 1px);
  background-size: 8px 8px;
}

.frag-sistema__boton {
  padding: 6px 12px;
  border-radius: 6px;
  background: var(--p-acento);
  color: #fff;
  font-weight: 650;
}

.frag-sistema__fila {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.frag-sistema__switch {
  display: inline-flex;
  justify-content: flex-end;
  width: 28px;
  height: 16px;
  padding: 2px;
  border-radius: 999px;
  background: var(--p-acento);
}

.frag-sistema__switch span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #fff;
}

.frag-sistema__badge {
  white-space: nowrap;
  padding: 1px 6px;
  border-radius: 4px;
  background: #dfeafb;
  color: #1d4690;
  font-weight: 600;
}

.frag-sistema__badge[data-tono='hecho'] {
  background: #d9f1e3;
  color: #17603a;
}
</style>
