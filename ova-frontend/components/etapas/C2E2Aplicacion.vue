<!-- components/etapas/C2E2Aplicacion.vue -->
<template>
  <div class="apl-wrapper">
    <!-- Header -->
    <div class="apl-header">
      <div class="apl-badge"><i class="bi bi-laptop me-2"></i>Aplicación — Competencia 2 · Elemento 2</div>
      <h1 class="apl-title">Interpretar el Árbol de Decisión</h1>
      <p class="apl-subtitle">
        Pon a prueba tus conocimientos. Interactúa con este modelo predictivo simplificado del Titanic.
      </p>
    </div>

    <!-- Panel de Instrucciones -->
    <div class="apl-instruction-panel">
      <div class="apl-round-badge">Ronda {{ currentRound }} de 3</div>
      <h2 class="apl-instruction-text">{{ currentInstruction }}</h2>
      
      <!-- Feedback de click -->
      <transition name="fade">
        <div v-if="clickFeedback" class="apl-click-feedback" :class="clickFeedback.correct ? 'feedback-success' : 'feedback-error'">
          <i class="bi" :class="clickFeedback.correct ? 'bi-check-circle-fill' : 'bi-x-circle-fill'"></i>
          {{ clickFeedback.message }}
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
        <!-- Sex -> Class (female) -->
        <div class="branch-label" style="top: 130px; left: 37.5%; transform: translateX(-120%);">female</div>
        <!-- Sex -> Age (male) -->
        <div class="branch-label" style="top: 130px; left: 62.5%; transform: translateX(20%);">male</div>
        
        <!-- Class -> 1st/2nd -->
        <div class="branch-label" style="top: 330px; left: 18.75%; transform: translateX(-110%);">1st or 2da</div>
        <!-- Class -> 3rd -->
        <div class="branch-label" style="top: 330px; left: 31.25%; transform: translateX(10%);">3ra</div>
        
        <!-- Age -> <=26.25 -->
        <div class="branch-label" style="top: 330px; left: 68.75%; transform: translateX(-110%);">≤ 26.25</div>
        <!-- Age -> >26.25 -->
        <div class="branch-label" style="top: 330px; left: 81.25%; transform: translateX(10%);">> 26.25</div>
      </div>

      <!-- Nodos HTML -->
      <div class="tree-nodes">
        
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

    <!-- Resultados y Continuar -->
    <transition name="fade">
      <div v-if="activityCompleted" class="apl-results text-center mt-5">
        <h3 class="mb-3">¡Excelente trabajo!</h3>
        <p class="text-muted mb-4">Has identificado correctamente todas las partes del árbol.</p>
        <button class="btn btn-primary btn-lg px-5 shadow rounded-pill" @click="continuarSintesis">
          Continuar a Síntesis <i class="bi bi-arrow-right ms-2"></i>
        </button>
      </div>
    </transition>

  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'completar', p: { puntaje: number; respuestas: any[]; completado: boolean }): void }>()

// Estados del juego
const currentRound = ref(1)
const activityCompleted = ref(false)
const mistakes = ref(0)
const animatingNode = ref<string | null>(null)
const animatingState = ref<'correct' | 'error' | null>(null)
const clickFeedback = ref<{correct: boolean, message: string} | null>(null)

// Instrucciones por ronda
const instructions = [
  "Haz clic en el NODO RAÍZ del árbol",
  "Haz clic en una HOJA del árbol (cualquiera)",
  "Haz clic en el nodo que divide por EDAD (Age)"
]
const currentInstruction = computed(() => instructions[currentRound.value - 1] || "Actividad Completada")

// Lógica de respuesta correcta
function isCorrectTarget(nodeId: string) {
  if (currentRound.value === 1) return nodeId === 'root'
  if (currentRound.value === 2) return nodeId.startsWith('leaf')
  if (currentRound.value === 3) return nodeId === 'age'
  return false
}

// Handler de click
function handleNodeClick(nodeId: string) {
  if (activityCompleted.value) return
  if (animatingNode.value) return // Evitar multiclicks durante animación

  const isCorrect = isCorrectTarget(nodeId)
  
  // Animar nodo
  animatingNode.value = nodeId
  animatingState.value = isCorrect ? 'correct' : 'error'

  // Mostrar mensaje
  clickFeedback.value = {
    correct: isCorrect,
    message: isCorrect ? "¡Correcto!" : "Ese no es el nodo correcto. Inténtalo de nuevo."
  }

  if (!isCorrect) {
    mistakes.value++
  }

  // Limpiar animación después de un tiempo
  setTimeout(() => {
    animatingNode.value = null
    animatingState.value = null
    clickFeedback.value = null

    if (isCorrect) {
      if (currentRound.value < 3) {
        currentRound.value++
      } else {
        activityCompleted.value = true
      }
    }
  }, 1200)
}

function getNodeClass(nodeId: string) {
  if (animatingNode.value === nodeId) {
    return animatingState.value === 'correct' ? 'node-pulse-success' : 'node-pulse-error'
  }
  return ''
}

function continuarSintesis() {
  // Calculo simple de puntaje: base 100, -10 por cada error (min 40)
  const score = Math.max(40, 100 - (mistakes.value * 10))
  
  emit('completar', {
    puntaje: score,
    respuestas: [],
    completado: true
  })
}
</script>

<style scoped>
.apl-wrapper {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px 0 40px;
  font-family: 'Inter', system-ui, sans-serif;
}

/* Header */
.apl-header { text-align: center; margin-bottom: 30px; }
.apl-badge { display: inline-flex; align-items: center; background: #e2e3e5; color: #383d41; padding: 6px 18px; border-radius: 50px; font-size: 0.8rem; font-weight: 700; margin-bottom: 16px; letter-spacing: 0.02em; }
.apl-title { font-size: 1.8rem; font-weight: 800; color: #1a202c; margin-bottom: 14px; }
.apl-subtitle { color: #495057; font-size: 0.95rem; max-width: 600px; margin: 0 auto; line-height: 1.6; }

/* Panel Instrucciones */
.apl-instruction-panel {
  background: white;
  border: 2px solid #0d6efd;
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  margin-bottom: 30px;
  box-shadow: 0 4px 15px rgba(13, 110, 253, 0.1);
  position: relative;
  min-height: 120px;
}
.apl-round-badge {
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
.apl-instruction-text {
  font-size: 1.25rem;
  font-weight: 800;
  color: #212529;
  margin: 0;
}
.apl-click-feedback {
  position: absolute;
  bottom: -40px;
  left: 50%;
  transform: translateX(-50%);
  padding: 6px 16px;
  border-radius: 50px;
  font-weight: 700;
  font-size: 0.9rem;
  z-index: 10;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}
.feedback-success { background: #d1e7dd; color: #0a3622; border: 1px solid #a3cfbb; }
.feedback-error { background: #f8d7da; color: #842029; border: 1px solid #f1aeb5; }

/* Tree Container */
.tree-container {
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
.node-pulse-success {
  animation: pulseSuccess 0.8s;
  border-color: #198754 !important;
  box-shadow: 0 0 0 4px rgba(25, 135, 84, 0.4) !important;
}
.node-pulse-error {
  animation: pulseError 0.8s;
  border-color: #dc3545 !important;
  box-shadow: 0 0 0 4px rgba(220, 53, 69, 0.4) !important;
}

@keyframes pulseSuccess {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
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
