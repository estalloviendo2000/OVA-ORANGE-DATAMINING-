<!-- components/etapas/C2E2Conceptualizacion.vue -->
<template>
  <div class="conc-wrapper">
    <!-- Encabezado -->
    <div class="conc-header">
      <div class="conc-badge"><i class="bi bi-book-half me-2"></i>Conceptualización — Competencia 2 · Elemento 2</div>
      <h1 class="conc-title">Interpretar Nodos, Ramas y Hojas</h1>
      <p class="conc-subtitle">Descubre cómo leer y entender la estructura visual de un árbol de decisión generado en Orange Data Mining.</p>
    </div>

    <!-- Lista de Conceptos -->
    <div class="conc-cards">

      <!-- TARJETA 1 -->
      <div class="conc-card" style="border-left-color: #0d6efd;">
        <div class="conc-card-icon" style="background-color: #e7f1ff; color: #0d6efd;">
          <i class="bi bi-diagram-3"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">El árbol de decisión en Orange</h2>
          <p class="conc-card-text">
            En Orange Data Mining el widget <strong>Tree Viewer</strong> muestra el árbol construido. Cada caja del árbol es un <strong>nodo</strong>. Los nodos están conectados por líneas llamadas <strong>ramas</strong>. Las cajas del final sin conexiones hacia abajo son las <strong>hojas</strong>. En Orange los nodos se colorean: azul para la clase mayoritaria 'No' y naranja/rojo para la clase mayoritaria 'Sí'.
          </p>
          <div class="conc-visual">
            <svg width="240" height="180" viewBox="0 0 240 180" style="margin: 0 auto; display: block;">
              <!-- Lines -->
              <line x1="120" y1="30" x2="60" y2="90" stroke="#adb5bd" stroke-width="2"/>
              <line x1="120" y1="30" x2="180" y2="90" stroke="#adb5bd" stroke-width="2"/>
              <line x1="60" y1="90" x2="30" y2="150" stroke="#adb5bd" stroke-width="2"/>
              <line x1="60" y1="90" x2="90" y2="150" stroke="#adb5bd" stroke-width="2"/>
              <!-- Nodes -->
              <!-- Root -->
              <rect x="90" y="10" width="60" height="40" rx="4" fill="#0d6efd" opacity="0.8"/>
              <text x="120" y="35" font-size="10" fill="white" text-anchor="middle" font-weight="bold">Raíz</text>
              <!-- Internal Left -->
              <rect x="30" y="70" width="60" height="40" rx="4" fill="#dc3545" opacity="0.8"/>
              <text x="60" y="95" font-size="10" fill="white" text-anchor="middle" font-weight="bold">Interno</text>
              <!-- Internal Right -->
              <rect x="150" y="70" width="60" height="40" rx="4" fill="#0d6efd" opacity="0.8"/>
              <text x="180" y="95" font-size="10" fill="white" text-anchor="middle" font-weight="bold">Hoja (Azul)</text>
              <!-- Leaves Left -->
              <rect x="0" y="130" width="60" height="40" rx="4" fill="#0d6efd" opacity="0.8"/>
              <text x="30" y="155" font-size="10" fill="white" text-anchor="middle" font-weight="bold">Hoja (Azul)</text>
              <rect x="60" y="130" width="60" height="40" rx="4" fill="#fd7e14" opacity="0.9"/>
              <text x="90" y="155" font-size="10" fill="white" text-anchor="middle" font-weight="bold">Hoja (Roja)</text>
            </svg>
          </div>
        </div>
      </div>

      <!-- TARJETA 2 -->
      <div class="conc-card" style="border-left-color: #198754;">
        <div class="conc-card-icon" style="background-color: #d1e7dd; color: #198754;">
          <i class="bi bi-circle-fill"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">El Nodo Raíz</h2>
          <p class="conc-card-text">
            El nodo raíz es la primera caja del árbol, la que está arriba de todo. Contiene el atributo más importante para hacer la primera división. En Orange muestra: el nombre del atributo, el porcentaje de cada clase y el total de ejemplos. Ejemplo: <strong>'Sex — 61.6%, 549/891'</strong> significa que el 61.6% no sobrevivió y hay 891 ejemplos totales.
          </p>
          <div class="conc-visual">
            <div class="orange-node orange-node-blue">
              <div class="node-title fw-bold">Sex</div>
              <div class="node-divider"></div>
              <div class="node-stats">
                <div class="node-class fw-bold">No sobrevivió</div>
                <div class="node-percent">61.6%</div>
                <div class="node-count text-muted">549 / 891</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 3 -->
      <div class="conc-card" style="border-left-color: #fd7e14;">
        <div class="conc-card-icon" style="background-color: #ffe8d6; color: #fd7e14;">
          <i class="bi bi-node-plus"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">Los Nodos Internos</h2>
          <p class="conc-card-text">
            Los nodos internos son las cajas del medio del árbol. Cada uno hace una pregunta sobre un atributo. Tienen ramas que salen hacia abajo dividiendo los datos según la respuesta. Por ejemplo: <strong>'Age ≤ 26.25'</strong> divide los datos en dos grupos: los que tienen 26 años o menos y los que tienen más de 26.
          </p>
          <div class="conc-visual d-flex flex-column align-items-center">
            <div class="orange-node orange-node-blue mb-0">
              <div class="node-title fw-bold">Age</div>
              <div class="node-divider"></div>
              <div class="node-stats">
                <div class="node-class fw-bold">No sobrevivió</div>
                <div class="node-percent">81.1%</div>
                <div class="node-count text-muted">577 / 891</div>
              </div>
            </div>
            <svg width="200" height="60" viewBox="0 0 200 60">
              <line x1="100" y1="0" x2="50" y2="60" stroke="#adb5bd" stroke-width="2"/>
              <line x1="100" y1="0" x2="150" y2="60" stroke="#adb5bd" stroke-width="2"/>
              <text x="65" y="30" font-size="12" fill="#495057" font-weight="bold" text-anchor="end">≤ 26.25</text>
              <text x="135" y="30" font-size="12" fill="#495057" font-weight="bold" text-anchor="start">> 26.25</text>
            </svg>
          </div>
        </div>
      </div>

      <!-- TARJETA 4 -->
      <div class="conc-card" style="border-left-color: #6f42c1;">
        <div class="conc-card-icon" style="background-color: #f3e9ff; color: #6f42c1;">
          <i class="bi bi-bookmark-fill"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">Las Hojas</h2>
          <p class="conc-card-text">
            Las hojas son las cajas finales del árbol, las que están abajo de todo y no tienen más divisiones. Cada hoja contiene la predicción final del modelo. En Orange muestran el resultado con su porcentaje de confianza. Una hoja azul predice 'No' y una hoja roja/naranja predice 'Sí'.
          </p>
          <div class="conc-visual conc-visual-flex">
            <div class="orange-node orange-node-blue">
              <div class="node-title text-muted text-uppercase" style="font-size: 0.7rem;">Leaf</div>
              <div class="node-divider"></div>
              <div class="node-stats">
                <div class="node-class fw-bold">No sobrevivió</div>
                <div class="node-percent">89.5%</div>
                <div class="node-count text-muted">415 / 891</div>
              </div>
            </div>
            <div class="orange-node orange-node-orange">
              <div class="node-title text-muted text-uppercase" style="font-size: 0.7rem;">Leaf</div>
              <div class="node-divider"></div>
              <div class="node-stats">
                <div class="node-class fw-bold">Sí sobrevivió</div>
                <div class="node-percent">94.7%</div>
                <div class="node-count text-muted">170 / 891</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 5 -->
      <div class="conc-card" style="border-left-color: #0dcaf0;">
        <div class="conc-card-icon" style="background-color: #cff4fc; color: #0dcaf0;">
          <i class="bi bi-arrow-down-right"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">Las Ramas</h2>
          <p class="conc-card-text">
            Las ramas son las líneas que conectan los nodos. Cada rama tiene una condición escrita: para atributos numéricos usa ≤ o > (ejemplo: <strong>≤ 26.25 / > 26.25</strong>), para atributos categóricos usa el nombre de la categoría (ejemplo: <strong>female / male</strong>). Al seguir una rama sigues el camino lógico de la decisión.
          </p>
          <div class="conc-visual conc-visual-flex">
            <div class="visual-box">
              <div class="visual-box-title text-primary"><i class="bi bi-123 me-1"></i>Numérica</div>
              <svg width="100" height="70" viewBox="0 0 100 70">
                <line x1="50" y1="0" x2="20" y2="70" stroke="#adb5bd" stroke-width="2"/>
                <line x1="50" y1="0" x2="80" y2="70" stroke="#adb5bd" stroke-width="2"/>
                <text x="30" y="35" font-size="12" fill="#0d6efd" font-weight="bold" text-anchor="end">≤ 50</text>
                <text x="70" y="35" font-size="12" fill="#0d6efd" font-weight="bold" text-anchor="start">> 50</text>
              </svg>
            </div>
            <div class="visual-box">
              <div class="visual-box-title text-success"><i class="bi bi-tag-fill me-1"></i>Categórica</div>
              <svg width="100" height="70" viewBox="0 0 100 70">
                <line x1="50" y1="0" x2="20" y2="70" stroke="#adb5bd" stroke-width="2"/>
                <line x1="50" y1="0" x2="80" y2="70" stroke="#adb5bd" stroke-width="2"/>
                <text x="30" y="35" font-size="12" fill="#198754" font-weight="bold" text-anchor="end">female</text>
                <text x="70" y="35" font-size="12" fill="#198754" font-weight="bold" text-anchor="start">male</text>
              </svg>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Acciones -->
    <div class="conc-actions">
      <button class="conc-btn-finish" @click="finalizarConceptualizacion">
        <i class="bi bi-check-circle-fill me-2"></i>Entendido, ir a Aplicación
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'completar', p: { puntaje: number; respuestas: any[]; completado: boolean }): void }>()

function finalizarConceptualizacion() {
  emit('completar', {
    puntaje: 100,
    respuestas: [],
    completado: true
  })
}
</script>

<style scoped>
.conc-wrapper {
  max-width: 820px;
  margin: 0 auto;
  padding: 20px 0 40px;
  font-family: 'Inter', system-ui, sans-serif;
}

/* Encabezado */
.conc-header {
  text-align: center;
  margin-bottom: 40px;
}
.conc-badge {
  display: inline-flex;
  align-items: center;
  background: #e7f1ff;
  color: #0d6efd;
  padding: 6px 18px;
  border-radius: 50px;
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 16px;
  letter-spacing: 0.02em;
}
.conc-title {
  font-size: 1.8rem;
  font-weight: 800;
  color: #1a202c;
  margin-bottom: 14px;
}
.conc-subtitle {
  color: #495057;
  font-size: 1rem;
  max-width: 650px;
  margin: 0 auto;
  line-height: 1.6;
}

/* Tarjetas */
.conc-cards {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 40px;
}
.conc-card {
  display: flex;
  background: white;
  border-radius: 16px;
  border: 1px solid #e9ecef;
  border-left-width: 6px;
  border-left-style: solid;
  padding: 24px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  animation: slideUp 0.5s ease backwards;
}

/* Animación en cascada */
.conc-card:nth-child(1) { animation-delay: 0.1s; }
.conc-card:nth-child(2) { animation-delay: 0.2s; }
.conc-card:nth-child(3) { animation-delay: 0.3s; }
.conc-card:nth-child(4) { animation-delay: 0.4s; }
.conc-card:nth-child(5) { animation-delay: 0.5s; }

@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.conc-card-icon {
  width: 60px;
  height: 60px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  margin-right: 24px;
  flex-shrink: 0;
}
.conc-card-content {
  flex: 1;
}
.conc-card-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #212529;
  margin-bottom: 12px;
}
.conc-card-text {
  font-size: 0.95rem;
  color: #495057;
  line-height: 1.6;
  margin-bottom: 20px;
}

/* Elementos Visuales */
.conc-visual {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #e9ecef;
}
.conc-visual-flex {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

/* Orange Node Simulation */
.orange-node {
  background: white;
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 10px;
  width: 160px;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  position: relative;
  overflow: hidden;
}
.orange-node::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.15;
  z-index: 0;
}
.orange-node-blue::before { background-color: #0d6efd; }
.orange-node-blue { border-color: #b6d4fe; }
.orange-node-orange::before { background-color: #fd7e14; }
.orange-node-orange { border-color: #fbc2a7; }

.orange-node > * { position: relative; z-index: 1; }
.node-title { font-size: 0.95rem; color: #333; margin-bottom: 4px; }
.node-divider { height: 1px; background: rgba(0,0,0,0.1); margin: 6px 0; }
.node-class { font-size: 0.85rem; color: #212529; }
.node-percent { font-size: 1.1rem; font-weight: 800; color: #212529; margin: 2px 0; }
.node-count { font-size: 0.75rem; }

/* Visual Boxes */
.visual-box {
  background: white;
  border-radius: 10px;
  padding: 12px 16px;
  border: 1px solid #dee2e6;
  text-align: center;
  flex: 1;
  min-width: 150px;
  max-width: 200px;
}
.visual-box-title {
  font-size: 0.85rem;
  font-weight: 700;
  margin-bottom: 12px;
}

/* Acciones */
.conc-actions {
  text-align: center;
}
.conc-btn-finish {
  background: linear-gradient(135deg, #0d6efd, #0b5ed7);
  color: white;
  border: none;
  padding: 16px 40px;
  border-radius: 14px;
  font-weight: 700;
  font-size: 1.05rem;
  cursor: pointer;
  transition: all 0.25s;
  display: inline-flex;
  align-items: center;
  box-shadow: 0 8px 20px rgba(13, 110, 253, 0.3);
}
.conc-btn-finish:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 25px rgba(13, 110, 253, 0.4);
}

@media (max-width: 600px) {
  .conc-card {
    flex-direction: column;
  }
  .conc-card-icon {
    margin-bottom: 16px;
  }
}
</style>
