<!-- components/etapas/C2E3Aplicacion.vue -->
<template>
  <div class="apl-wrapper">
    <!-- Header -->
    <div class="apl-header">
      <div class="apl-badge"><i class="bi bi-laptop me-2"></i>Aplicación — Competencia 2 · Elemento 3</div>
      <h1 class="apl-title">Trazando Rutas de Decisión</h1>
      <p class="apl-subtitle">
        Sigue el camino lógico de cada pasajero haciendo clic en los nodos correspondientes, desde la raíz hasta la hoja.
      </p>
    </div>

    <div class="apl-layout" v-if="!activityCompleted">
      
      <!-- Panel Lateral (Caso Actual) -->
      <div class="apl-side-panel">
        <div class="apl-case-badge">Caso {{ currentCaseIndex + 1 }} de 3</div>
        <h2 class="apl-case-title">Ficha del Pasajero</h2>
        
        <div class="passenger-card mb-4">
          <div class="passenger-icon">
            <i :class="currentCase.icon" :style="{ color: currentCase.color }"></i>
          </div>
          <div class="passenger-details">
            <div class="detail-row">
              <span class="detail-label">Sexo:</span>
              <span class="detail-value fw-bold">{{ currentCase.sex }}</span>
            </div>
            <div class="detail-row" v-if="currentCase.pclass">
              <span class="detail-label">Clase:</span>
              <span class="detail-value fw-bold">{{ currentCase.pclass }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Edad:</span>
              <span class="detail-value fw-bold">{{ currentCase.age }}</span>
            </div>
          </div>
        </div>

        <div class="instruction-box mb-3" :class="{ 'box-success': currentCaseCompleted }">
          <i class="bi" :class="currentCaseCompleted ? 'bi-check-circle-fill text-success' : 'bi-info-circle-fill text-primary'"></i>
          <p class="m-0 mt-2">{{ currentInstruction }}</p>
        </div>

        <transition name="fade">
          <div v-if="currentCaseCompleted" class="prediction-reveal text-center">
            <h4 class="text-success fw-bold mb-2">¡Ruta Completada!</h4>
            <p class="mb-3">Predicción: <strong>{{ currentCase.prediction }}</strong></p>
            <button class="btn btn-primary w-100 fw-bold" @click="nextCase">Siguiente Caso <i class="bi bi-arrow-right ms-2"></i></button>
          </div>
        </transition>
      </div>

      <!-- Contenedor del Árbol (SVG + HTML) -->
      <div class="tree-container">
        
        <!-- SVG Lines for Branches -->
        <svg class="tree-svg" preserveAspectRatio="xMidYMid meet">
          <!-- Root to Level 1 -->
          <!-- Center to Left (Sex -> Class) -->
          <line x1="50%" y1="60" x2="25%" y2="200" stroke="#adb5bd" stroke-width="3" />
          <!-- Center to Right (Sex -> Age) -->
          <line x1="50%" y1="60" x2="75%" y2="200" stroke="#adb5bd" stroke-width="3" />
          
          <!-- Level 1 Left to Level 2 (Class -> Leaves) -->
          <!-- Class -> 1st/2nd -->
          <line x1="25%" y1="260" x2="12.5%" y2="400" stroke="#adb5bd" stroke-width="3" />
          <!-- Class -> 3rd -->
          <line x1="25%" y1="260" x2="37.5%" y2="400" stroke="#adb5bd" stroke-width="3" />

          <!-- Level 1 Right to Level 2 (Age -> Leaves) -->
          <!-- Age -> <=26.25 -->
          <line x1="75%" y1="260" x2="62.5%" y2="400" stroke="#adb5bd" stroke-width="3" />
          <!-- Age -> >26.25 -->
          <line x1="75%" y1="260" x2="87.5%" y2="400" stroke="#adb5bd" stroke-width="3" />
        </svg>

        <!-- Labels de Ramas -->
        <div class="branch-labels">
          <div class="branch-label" style="top: 130px; left: 37.5%; transform: translateX(-120%);">female</div>
          <div class="branch-label" style="top: 130px; left: 62.5%; transform: translateX(20%);">male</div>
          <div class="branch-label" style="top: 330px; left: 18.75%; transform: translateX(-110%);">1st or 2da</div>
          <div class="branch-label" style="top: 330px; left: 31.25%; transform: translateX(10%);">3ra</div>
          <div class="branch-label" style="top: 330px; left: 68.75%; transform: translateX(-110%);">≤ 26.25</div>
          <div class="branch-label" style="top: 330px; left: 81.25%; transform: translateX(10%);">> 26.25</div>
        </div>

        <!-- Nodos HTML -->
        <div class="tree-nodes" :class="{ 'disabled-tree': currentCaseCompleted }">
          
          <!-- NIVEL 0: ROOT -->
          <div class="tree-level" style="top: 0;">
            <div 
              class="tree-node node-blue" 
              :class="getNodeClass('root')"
              @click="handleNodeClick('root')"
            >
              <div class="node-title">Sex</div>
              <div class="node-divider"></div>
              <div class="node-stats">
                <div class="node-class fw-bold text-dark">No sobrevivió</div>
                <div class="node-percent">61.6%</div>
                <div class="node-count text-muted">891 ejemplos</div>
              </div>
            </div>
          </div>

          <!-- NIVEL 1: INTERNAL -->
          <div class="tree-level" style="top: 200px;">
            <!-- Left: Class (orange) -->
            <div 
              class="tree-node node-orange" style="margin-right: 15%;"
              :class="getNodeClass('class')"
              @click="handleNodeClick('class')"
            >
              <div class="node-title">Passenger Class</div>
              <div class="node-divider"></div>
              <div class="node-stats">
                <div class="node-class fw-bold text-dark">Sí sobrevivió</div>
                <div class="node-percent">74.2%</div>
                <div class="node-count text-muted">314 ejemplos</div>
              </div>
            </div>

            <!-- Right: Age (blue) -->
            <div 
              class="tree-node node-blue" style="margin-left: 15%;"
              :class="getNodeClass('age')"
              @click="handleNodeClick('age')"
            >
              <div class="node-title">Age</div>
              <div class="node-divider"></div>
              <div class="node-stats">
                <div class="node-class fw-bold text-dark">No sobrevivió</div>
                <div class="node-percent">81.1%</div>
                <div class="node-count text-muted">577 ejemplos</div>
              </div>
            </div>
          </div>

          <!-- NIVEL 2: LEAVES -->
          <div class="tree-level" style="top: 400px; justify-content: space-around; width: 100%;">
            
            <!-- Leaf 1 (Class -> 1st) -->
            <div 
              class="tree-node node-orange-dark"
              :class="getNodeClass('leaf1')"
              @click="handleNodeClick('leaf1')"
            >
              <div class="node-title text-muted" style="font-size:0.7rem;">Leaf</div>
              <div class="node-divider"></div>
              <div class="node-stats">
                <div class="node-class fw-bold text-dark">Sí sobrevivió</div>
                <div class="node-percent">94.7%</div>
                <div class="node-count text-white-50">170 ejemplos</div>
              </div>
            </div>

            <!-- Leaf 2 (Class -> 3rd) -->
            <div 
              class="tree-node node-blue-light"
              :class="getNodeClass('leaf2')"
              @click="handleNodeClick('leaf2')"
            >
              <div class="node-title text-muted" style="font-size:0.7rem;">Leaf</div>
              <div class="node-divider"></div>
              <div class="node-stats">
                <div class="node-class fw-bold text-dark">No sobrevivió</div>
                <div class="node-percent">50.0%</div>
                <div class="node-count text-muted">144 ejemplos</div>
              </div>
            </div>

            <!-- Leaf 3 (Age -> <=26) -->
            <div 
              class="tree-node node-blue-dark"
              :class="getNodeClass('leaf3')"
              @click="handleNodeClick('leaf3')"
            >
              <div class="node-title text-muted" style="font-size:0.7rem;">Leaf</div>
              <div class="node-divider"></div>
              <div class="node-stats">
                <div class="node-class fw-bold text-dark">No sobrevivió</div>
                <div class="node-percent">87.0%</div>
                <div class="node-count text-white-50">415 ejemplos</div>
              </div>
            </div>

            <!-- Leaf 4 (Age -> >26) -->
            <div 
              class="tree-node node-blue-medium"
              :class="getNodeClass('leaf4')"
              @click="handleNodeClick('leaf4')"
            >
              <div class="node-title text-muted" style="font-size:0.7rem;">Leaf</div>
              <div class="node-divider"></div>
              <div class="node-stats">
                <div class="node-class fw-bold text-dark">No sobrevivió</div>
                <div class="node-percent">66.0%</div>
                <div class="node-count text-white-50">162 ejemplos</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>

    <!-- Resultados Finales -->
    <transition name="fade">
      <div v-if="activityCompleted" class="apl-results text-center mt-5">
        <h3 class="mb-3 text-success"><i class="bi bi-star-fill me-2"></i>¡Excelente trabajo!</h3>
        <p class="text-muted mb-4">Has trazado correctamente las rutas de los 3 pasajeros.</p>
        <button class="btn btn-success btn-lg px-5 shadow rounded-pill" @click="continuarSintesis">
          Continuar a Síntesis <i class="bi bi-arrow-right ms-2"></i>
        </button>
      </div>
    </transition>

  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'completar', p: { puntaje: number; respuestas: any[]; completado: boolean }): void }>()

// Definición de Casos
const cases = [
  {
    sex: 'female', pclass: '1st', age: '22 años',
    icon: 'bi-person-standing-dress', color: '#198754',
    correctRoute: ['root', 'class', 'leaf1'],
    prediction: 'Sí sobrevivió'
  },
  {
    sex: 'male', pclass: '', age: '30 años',
    icon: 'bi-person-standing', color: '#0d6efd',
    correctRoute: ['root', 'age', 'leaf4'],
    prediction: 'No sobrevivió'
  },
  {
    sex: 'male', pclass: '', age: '20 años',
    icon: 'bi-person-standing', color: '#6f42c1',
    correctRoute: ['root', 'age', 'leaf3'],
    prediction: 'No sobrevivió'
  }
]

// Estados del juego
const currentCaseIndex = ref(0)
const currentStepIndex = ref(0) // en qué paso de la ruta va
const activityCompleted = ref(false)
const mistakes = ref(0)

const clickedNodes = ref<string[]>([]) // almacena los nodos cliqueados correctamente en el caso actual
const errorNode = ref<string | null>(null) // nodo que se cliqueó mal para animar

const currentCase = computed(() => cases[currentCaseIndex.value])
const currentCaseCompleted = computed(() => currentStepIndex.value >= currentCase.value.correctRoute.length)

const currentInstruction = computed(() => {
  if (currentCaseCompleted.value) return "¡Has trazado la ruta correctamente!"
  if (currentStepIndex.value === 0) return "Haz clic en el nodo RAÍZ para iniciar la ruta de este pasajero."
  const nextTarget = currentCase.value.correctRoute[currentStepIndex.value]
  if (nextTarget === 'class' || nextTarget === 'age') return "Haz clic en el siguiente NODO INTERNO según su género."
  return "Haz clic en la HOJA FINAL correspondiente."
})

function handleNodeClick(nodeId: string) {
  if (currentCaseCompleted.value || activityCompleted.value) return
  if (errorNode.value) return // Evitar clics mientras hay error animándose

  const expectedNode = currentCase.value.correctRoute[currentStepIndex.value]
  
  if (nodeId === expectedNode) {
    // Acierto
    clickedNodes.value.push(nodeId)
    currentStepIndex.value++
  } else if (!clickedNodes.value.includes(nodeId)) {
    // Error en un nodo nuevo
    mistakes.value++
    errorNode.value = nodeId
    setTimeout(() => {
      errorNode.value = null
    }, 600)
  }
}

function getNodeClass(nodeId: string) {
  if (errorNode.value === nodeId) return 'node-pulse-error'
  if (clickedNodes.value.includes(nodeId)) return 'node-selected-success'
  return ''
}

function nextCase() {
  if (currentCaseIndex.value < cases.length - 1) {
    currentCaseIndex.value++
    currentStepIndex.value = 0
    clickedNodes.value = []
  } else {
    activityCompleted.value = true
  }
}

function continuarSintesis() {
  const score = Math.max(40, 100 - (mistakes.value * 5))
  
  emit('completar', {
    puntaje: score,
    respuestas: [],
    completado: true
  })
}
</script>

<style scoped>
.apl-wrapper {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px 0 40px;
  font-family: 'Inter', system-ui, sans-serif;
}

/* Header */
.apl-header { text-align: center; margin-bottom: 30px; }
.apl-badge { display: inline-flex; align-items: center; background: #e2e3e5; color: #383d41; padding: 6px 18px; border-radius: 50px; font-size: 0.8rem; font-weight: 700; margin-bottom: 16px; letter-spacing: 0.02em; }
.apl-title { font-size: 1.8rem; font-weight: 800; color: #1a202c; margin-bottom: 14px; }
.apl-subtitle { color: #495057; font-size: 0.95rem; max-width: 600px; margin: 0 auto; line-height: 1.6; }

/* Layout */
.apl-layout {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}
@media (max-width: 850px) {
  .apl-layout { flex-direction: column; }
}

/* Panel Lateral */
.apl-side-panel {
  flex: 0 0 320px;
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.06);
  border: 1px solid #e9ecef;
  width: 100%;
}
.apl-case-badge {
  display: inline-block;
  background: #0d6efd;
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 50px;
  margin-bottom: 12px;
  text-transform: uppercase;
}
.apl-case-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: #212529;
  margin-bottom: 16px;
}

/* Passenger Card */
.passenger-card {
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.passenger-icon {
  font-size: 3rem;
  line-height: 1;
}
.passenger-details {
  flex: 1;
}
.detail-row {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px dashed #dee2e6;
  padding-bottom: 4px;
  margin-bottom: 4px;
  font-size: 0.9rem;
}
.detail-row:last-child { border: none; margin: 0; padding: 0; }
.detail-label { color: #6c757d; }
.detail-value { color: #212529; }

/* Instructions */
.instruction-box {
  background: #e7f1ff;
  border-left: 4px solid #0d6efd;
  padding: 12px 16px;
  border-radius: 4px;
  font-size: 0.9rem;
  color: #052c65;
}
.instruction-box.box-success {
  background: #d1e7dd;
  border-color: #198754;
  color: #0f5132;
}

/* Tree Container */
.tree-container {
  flex: 1;
  position: relative;
  width: 100%;
  height: 520px;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 20px;
  overflow: hidden;
  user-select: none;
}
.tree-svg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

/* Branch Labels */
.branch-labels {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  pointer-events: none;
}
.branch-label {
  position: absolute;
  background: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #495057;
  border: 1px solid #dee2e6;
}

/* Tree Nodes */
.tree-nodes {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 3;
}
.disabled-tree {
  pointer-events: none;
}
.tree-level {
  position: absolute;
  width: 100%;
  display: flex;
  justify-content: center;
}

/* Orange Node Simulation */
.tree-node {
  background: white;
  border: 2px solid #ccc;
  border-radius: 8px;
  padding: 10px;
  width: 150px;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0,0,0,0.08);
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}
.tree-node:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
}
.tree-node::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.2;
  z-index: 0;
}

/* Node Colors */
.node-blue { border-color: #b6d4fe; }
.node-blue::before { background-color: #0d6efd; }
.node-blue-medium { border-color: #8bb9fe; background-color: #eaf1ff; }
.node-blue-medium::before { background-color: #0d6efd; opacity: 0.4; }
.node-blue-dark { border-color: #0b5ed7; background-color: #0d6efd; color: white !important; }
.node-blue-dark .node-class { color: white !important; }
.node-blue-dark .node-percent { color: white !important; }

.node-blue-light { border-color: #cce5ff; }
.node-blue-light::before { background-color: #0d6efd; opacity: 0.1; }

.node-orange { border-color: #fbc2a7; }
.node-orange::before { background-color: #fd7e14; }
.node-orange-dark { border-color: #fd7e14; background-color: #fd7e14; color: white !important; }
.node-orange-dark .node-class { color: white !important; }
.node-orange-dark .node-percent { color: white !important; }

/* Inner Content */
.tree-node > * { position: relative; z-index: 1; }
.node-title { font-size: 0.9rem; font-weight: 700; color: #333; margin-bottom: 4px; }
.node-divider { height: 1px; background: rgba(0,0,0,0.15); margin: 6px 0; }
.node-class { font-size: 0.8rem; }
.node-percent { font-size: 1.15rem; font-weight: 800; color: #212529; margin: 2px 0; }
.node-count { font-size: 0.7rem; }

/* Animations */
.node-selected-success {
  border-color: #198754 !important;
  box-shadow: 0 0 0 4px rgba(25, 135, 84, 0.4) !important;
  transform: scale(1.05);
  z-index: 10;
}
.node-pulse-error {
  animation: pulseError 0.5s;
  border-color: #dc3545 !important;
  box-shadow: 0 0 0 4px rgba(220, 53, 69, 0.4) !important;
  z-index: 10;
}

@keyframes pulseError {
  0% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  75% { transform: translateX(-5px); }
  100% { transform: translateX(0); }
}

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
