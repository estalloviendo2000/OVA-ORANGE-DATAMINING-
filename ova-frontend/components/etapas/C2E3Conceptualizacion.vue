<!-- components/etapas/C2E3Conceptualizacion.vue -->
<template>
  <div class="conc-wrapper">
    <!-- Encabezado -->
    <div class="conc-header">
      <div class="conc-badge"><i class="bi bi-book-half me-2"></i>Conceptualización — Competencia 2 · Elemento 3</div>
      <h1 class="conc-title">Rutas de Decisión en el Árbol</h1>
      <p class="conc-subtitle">Descubre cómo los datos viajan a través de los nodos y ramas para obtener una predicción en Orange Data Mining.</p>
    </div>

    <!-- Lista de Conceptos -->
    <div class="conc-cards">

      <!-- TARJETA 1 -->
      <div class="conc-card" style="border-left-color: #0d6efd;">
        <div class="conc-card-icon" style="background-color: #e7f1ff; color: #0d6efd;">
          <i class="bi bi-signpost-2"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">¿Qué es una ruta de decisión?</h2>
          <p class="conc-card-text">
            Una ruta de decisión es el camino completo que recorre un dato desde el <strong>nodo raíz</strong> hasta llegar a una <strong>hoja</strong> con la predicción. Cada vez que el árbol hace una pregunta y el dato cumple una condición, sigue por esa rama. Al llegar a una hoja obtiene su predicción. Por eso se llama árbol de DECISIÓN: toma decisiones en cada nodo.
          </p>
          <div class="conc-visual conc-visual-animated">
            <svg width="240" height="180" viewBox="0 0 240 180" style="margin: 0 auto; display: block;">
              <!-- Lines -->
              <line x1="120" y1="30" x2="60" y2="90" stroke="#dee2e6" stroke-width="3"/>
              <line x1="120" y1="30" x2="180" y2="90" stroke="#dee2e6" stroke-width="3"/>
              <line x1="60" y1="90" x2="30" y2="150" stroke="#dee2e6" stroke-width="3"/>
              <line x1="60" y1="90" x2="90" y2="150" stroke="#dee2e6" stroke-width="3"/>
              
              <!-- Route Highlight -->
              <path class="route-anim" d="M120,30 L60,90 L90,150" fill="none" stroke="#0d6efd" stroke-width="4" stroke-dasharray="250" stroke-dashoffset="250" />
              
              <!-- Data point traveling -->
              <circle class="data-point" cx="120" cy="30" r="6" fill="#ffc107" stroke="#fff" stroke-width="2" />
              
              <!-- Nodes -->
              <!-- Root -->
              <circle cx="120" cy="30" r="14" fill="#0d6efd" />
              <!-- Internal Left -->
              <circle cx="60" cy="90" r="14" fill="#fd7e14" />
              <!-- Internal Right -->
              <circle cx="180" cy="90" r="14" fill="#6c757d" opacity="0.5"/>
              <!-- Leaves Left -->
              <rect x="15" y="140" width="30" height="20" rx="4" fill="#6c757d" opacity="0.5"/>
              <!-- Target Leaf -->
              <rect class="target-leaf" x="75" y="140" width="30" height="20" rx="4" fill="#0dcaf0" />
            </svg>
            <div class="text-center mt-2 small text-primary fw-bold">Animación de un dato recorriendo su ruta</div>
          </div>
        </div>
      </div>

      <!-- TARJETA 2 -->
      <div class="conc-card" style="border-left-color: #198754;">
        <div class="conc-card-icon" style="background-color: #d1e7dd; color: #198754;">
          <i class="bi bi-map"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">Cómo leer una ruta</h2>
          <p class="conc-card-text">
            Para leer una ruta se empieza siempre desde el nodo raíz y se siguen las condiciones. Ejemplo con el árbol del Titanic: Si el pasajero es <strong>'female'</strong> → va por la rama izquierda. Si su clase es <strong>'1st or 2da'</strong> → va por esa rama. Llega a la hoja: <strong>'Sí sobrevivió 94.7%'</strong>.
            <br><br>La ruta es: <code>Sex=female → Passenger Class=1st or 2da → Predicción: Sí sobrevivió</code>.
          </p>
          <div class="conc-visual">
            <div class="route-highlight-box">
              <div class="route-step root-step">
                <i class="bi bi-circle-fill"></i> Sex
              </div>
              <div class="route-arrow text-success">
                <i class="bi bi-arrow-right fw-bold"></i> <span class="badge bg-success">female</span>
              </div>
              <div class="route-step internal-step">
                <i class="bi bi-node-plus"></i> Passenger Class
              </div>
              <div class="route-arrow text-success">
                <i class="bi bi-arrow-right fw-bold"></i> <span class="badge bg-success">1st or 2da</span>
              </div>
              <div class="route-step leaf-step">
                <i class="bi bi-bookmark-fill"></i> Sí sobrevivió
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 3 -->
      <div class="conc-card" style="border-left-color: #fd7e14;">
        <div class="conc-card-icon" style="background-color: #ffe8d6; color: #fd7e14;">
          <i class="bi bi-people"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">Una ruta por cada caso</h2>
          <p class="conc-card-text">
            Cada pasajero o dato nuevo sigue su propia ruta según sus valores. Un hombre joven sigue una ruta distinta a una mujer de primera clase. Por eso el árbol puede hacer predicciones diferentes para cada persona. Hay <strong>tantas rutas posibles como hojas tenga el árbol</strong>.
          </p>
          <div class="conc-visual">
            <div class="table-responsive">
              <table class="table table-bordered mb-0 route-table">
                <thead>
                  <tr class="table-light">
                    <th>Pasajero</th>
                    <th>Perfil</th>
                    <th>Ruta en el árbol</th>
                    <th>Predicción</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="text-center"><i class="bi bi-person-standing-dress fs-3 text-success"></i></td>
                    <td>Mujer, 1ra Clase</td>
                    <td class="text-success fw-medium">Sex(female) → Class(1st)</td>
                    <td><span class="badge bg-success">Sí sobrevivió</span></td>
                  </tr>
                  <tr>
                    <td class="text-center"><i class="bi bi-person-standing fs-3 text-primary"></i></td>
                    <td>Hombre, 20 años</td>
                    <td class="text-primary fw-medium">Sex(male) → Age(≤ 26.25)</td>
                    <td><span class="badge bg-danger">No sobrevivió</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 4 -->
      <div class="conc-card" style="border-left-color: #6f42c1;">
        <div class="conc-card-icon" style="background-color: #f3e9ff; color: #6f42c1;">
          <i class="bi bi-cursor-fill"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">Rutas en Orange Data Mining</h2>
          <p class="conc-card-text">
            En Orange Data Mining, cuando usas el <strong>Tree Viewer</strong> puedes hacer clic en cualquier nodo del árbol para ver cuántos ejemplos pasaron por esa ruta. Los nodos se iluminan al seleccionarlos mostrando el subconjunto de datos que llegó hasta ese punto. Esto te permite entender qué parte del árbol aplica a cada grupo de datos.
          </p>
          <div class="conc-visual text-center">
            <div class="orange-hint-box">
              <i class="bi bi-info-circle-fill text-purple me-2"></i>
              <strong>Tip:</strong> Seleccionar un nodo en Orange filtra automáticamente los datos, permitiéndote enviarlos a otros widgets como un <em>Data Table</em> o <em>Scatter Plot</em>.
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

/* Animaciones SVG */
.route-anim {
  animation: drawRoute 3s infinite;
}
.data-point {
  animation: travelRoute 3s infinite;
}
.target-leaf {
  animation: pulseLeaf 3s infinite;
}

@keyframes drawRoute {
  0% { stroke-dashoffset: 250; }
  30% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: 0; }
}

@keyframes travelRoute {
  0% { cx: 120; cy: 30; opacity: 1; }
  15% { cx: 60; cy: 90; opacity: 1; }
  30% { cx: 90; cy: 150; opacity: 1; }
  35% { cx: 90; cy: 150; opacity: 0; }
  100% { cx: 90; cy: 150; opacity: 0; }
}

@keyframes pulseLeaf {
  0%, 25% { transform: scale(1); transform-origin: 90px 150px; }
  32% { transform: scale(1.2); transform-origin: 90px 150px; fill: #198754; }
  45%, 100% { transform: scale(1); transform-origin: 90px 150px; fill: #0dcaf0; }
}

/* Route Highlight Box */
.route-highlight-box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 10px;
}
.route-step {
  background: white;
  border: 1px solid #ccc;
  padding: 6px 14px;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.9rem;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}
.root-step { border-color: #0d6efd; color: #0d6efd; }
.internal-step { border-color: #fd7e14; color: #fd7e14; }
.leaf-step { border-color: #20c997; color: white; background: #20c997; }
.route-arrow {
  display: flex;
  align-items: center;
  gap: 8px;
}
.route-table td { vertical-align: middle; }

/* Tips */
.text-purple { color: #6f42c1; }
.orange-hint-box {
  background: #f3e9ff;
  border-left: 4px solid #6f42c1;
  padding: 12px 16px;
  border-radius: 4px;
  text-align: left;
  font-size: 0.9rem;
  color: #495057;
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
  .route-highlight-box {
    flex-direction: column;
    align-items: center;
  }
  .route-arrow {
    transform: rotate(90deg);
  }
}
</style>
