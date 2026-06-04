<!-- components/etapas/C2E1Aplicacion.vue -->
<template>
  <div class="apl-wrapper">
    <!-- Header -->
    <div class="apl-header">
      <div class="apl-badge"><i class="bi bi-laptop me-2"></i>Aplicación — Competencia 2 · Elemento 1</div>
      <h1 class="apl-title">Configurar Parámetros del Árbol</h1>
      <p class="apl-subtitle">
        Configura el widget Tree de Orange con los valores recomendados para construir tu primer árbol de decisión. Ajusta cada parámetro al valor correcto y haz clic en Apply.
      </p>
    </div>

    <!-- Mensajes de feedback -->
    <transition name="fade">
      <div v-if="feedbackMsg" class="alert mb-4 d-flex align-items-center shadow-sm border-0" :class="isSuccess ? 'alert-success' : 'alert-danger'" role="alert">
        <i class="bi fs-4 me-3" :class="isSuccess ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'"></i>
        <div class="fw-medium">{{ feedbackMsg }}</div>
      </div>
    </transition>

    <!-- Simulación de ventana Orange -->
    <div class="orange-window">
      <!-- Title bar -->
      <div class="orange-titlebar">
        <div class="orange-title">Tree - Orange</div>
        <div class="orange-controls">
          <i class="bi bi-dash"></i>
          <i class="bi bi-square"></i>
          <i class="bi bi-x-lg text-danger"></i>
        </div>
      </div>

      <!-- Window Content -->
      <div class="orange-content">
        <!-- Parameters Group -->
        <fieldset class="orange-group">
          <legend class="orange-legend">Parameters</legend>
          
          <!-- Induce binary tree -->
          <div class="orange-row" :class="getStatusClass('binaryTree')">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="binaryTree" v-model="form.binaryTree">
              <label class="form-check-label" for="binaryTree">Induce binary tree</label>
            </div>
            <div class="orange-feedback" v-if="hasAttempted && !status.binaryTree">
              <i class="bi bi-x-circle-fill text-danger"></i>
              <small class="text-danger ms-1">Debe estar activado</small>
            </div>
            <div class="orange-feedback" v-if="hasAttempted && status.binaryTree">
              <i class="bi bi-check-circle-fill text-success"></i>
            </div>
          </div>

          <!-- Min. instances in leaves -->
          <div class="orange-row" :class="getStatusClass('minInstances')">
            <label for="minInstances" class="orange-label">Min. number of instances in leaves:</label>
            <div class="d-flex align-items-center gap-2">
              <input type="number" id="minInstances" class="form-control form-control-sm orange-input-num" v-model.number="form.minInstances" min="1" max="100">
              <div class="orange-feedback" v-if="hasAttempted && !status.minInstances">
                <i class="bi bi-x-circle-fill text-danger"></i>
                <small class="text-danger ms-1">Debe ser 3</small>
              </div>
              <div class="orange-feedback" v-if="hasAttempted && status.minInstances">
                <i class="bi bi-check-circle-fill text-success"></i>
              </div>
            </div>
          </div>

          <!-- Do not split subsets smaller than -->
          <div class="orange-row" :class="getStatusClass('minSubset')">
            <label for="minSubset" class="orange-label">Do not split subsets smaller than:</label>
            <div class="d-flex align-items-center gap-2">
              <input type="number" id="minSubset" class="form-control form-control-sm orange-input-num" v-model.number="form.minSubset" min="2" max="100">
              <div class="orange-feedback" v-if="hasAttempted && !status.minSubset">
                <i class="bi bi-x-circle-fill text-danger"></i>
                <small class="text-danger ms-1">Debe ser 5</small>
              </div>
              <div class="orange-feedback" v-if="hasAttempted && status.minSubset">
                <i class="bi bi-check-circle-fill text-success"></i>
              </div>
            </div>
          </div>

          <!-- Limit maximal tree depth -->
          <div class="orange-row" :class="getStatusClass('maxDepth')">
            <label for="maxDepth" class="orange-label">Limit the maximal tree depth to:</label>
            <div class="d-flex align-items-center gap-2">
              <input type="number" id="maxDepth" class="form-control form-control-sm orange-input-num" v-model.number="form.maxDepth" min="1" max="100">
              <div class="orange-feedback" v-if="hasAttempted && !status.maxDepth">
                <i class="bi bi-x-circle-fill text-danger"></i>
                <small class="text-danger ms-1">Debe ser 4</small>
              </div>
              <div class="orange-feedback" v-if="hasAttempted && status.maxDepth">
                <i class="bi bi-check-circle-fill text-success"></i>
              </div>
            </div>
          </div>
        </fieldset>

        <!-- Classification Group -->
        <fieldset class="orange-group mt-3">
          <legend class="orange-legend">Classification</legend>

          <!-- Stop when majority reaches -->
          <div class="orange-row" :class="getStatusClass('majority')">
            <label for="majority" class="orange-label">Stop when majority reaches [%]:</label>
            <div class="d-flex align-items-center gap-2">
              <input type="number" id="majority" class="form-control form-control-sm orange-input-num" v-model.number="form.majority" min="50" max="100">
              <div class="orange-feedback" v-if="hasAttempted && !status.majority">
                <i class="bi bi-x-circle-fill text-danger"></i>
                <small class="text-danger ms-1">Debe ser 90</small>
              </div>
              <div class="orange-feedback" v-if="hasAttempted && status.majority">
                <i class="bi bi-check-circle-fill text-success"></i>
              </div>
            </div>
          </div>
        </fieldset>

        <!-- Botón Apply -->
        <div class="orange-footer">
          <button class="orange-btn-apply" @click="verificarYAplicar" :disabled="isSuccess">
            Apply Automatically
          </button>
        </div>
      </div>
    </div>

    <!-- Botón Continuar (sólo visible tras éxito) -->
    <transition name="fade">
      <div v-if="isSuccess" class="text-center mt-4">
        <button class="btn btn-success btn-lg px-5 shadow rounded-pill" @click="continuarSintesis">
          Continuar a Síntesis <i class="bi bi-arrow-right ms-2"></i>
        </button>
      </div>
    </transition>

  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'completar', p: { puntaje: number; respuestas: any[]; completado: boolean }): void }>()

// Valores por defecto (como en Orange)
const form = reactive({
  binaryTree: true,
  minInstances: 2,
  minSubset: 5,
  maxDepth: 100,
  majority: 95
})

// Valores objetivo que el estudiante debe configurar
const targets = {
  binaryTree: true,
  minInstances: 3,
  minSubset: 5,
  maxDepth: 4,
  majority: 90
}

const hasAttempted = ref(false)
const feedbackMsg = ref('')
const isSuccess = ref(false)
const firstAttemptScore = ref<number | null>(null)

// Estado de validación por campo
const status = computed(() => {
  return {
    binaryTree: form.binaryTree === targets.binaryTree,
    minInstances: form.minInstances === targets.minInstances,
    minSubset: form.minSubset === targets.minSubset,
    maxDepth: form.maxDepth === targets.maxDepth,
    majority: form.majority === targets.majority
  }
})

function getStatusClass(field: keyof typeof status.value) {
  if (!hasAttempted.value) return ''
  return status.value[field] ? 'row-success' : 'row-error'
}

function verificarYAplicar() {
  hasAttempted.value = true
  
  const correctCount = Object.values(status.value).filter(Boolean).length
  const total = Object.keys(status.value).length
  
  if (firstAttemptScore.value === null) {
    firstAttemptScore.value = (correctCount / total) * 100
  }

  if (correctCount === total) {
    isSuccess.value = true
    feedbackMsg.value = '¡Configuración perfecta! Tu árbol está listo para construirse.'
  } else {
    isSuccess.value = false
    feedbackMsg.value = 'Revisa los parámetros marcados en rojo. ¡Inténtalo de nuevo!'
  }
}

function continuarSintesis() {
  emit('completar', {
    puntaje: firstAttemptScore.value ?? 100,
    respuestas: [form],
    completado: true
  })
}
</script>

<style scoped>
.apl-wrapper {
  max-width: 680px;
  margin: 0 auto;
  padding: 20px 0 40px;
  font-family: 'Inter', system-ui, sans-serif;
}

/* Header */
.apl-header {
  text-align: center;
  margin-bottom: 30px;
}
.apl-badge {
  display: inline-flex;
  align-items: center;
  background: #e2e3e5;
  color: #383d41;
  padding: 6px 18px;
  border-radius: 50px;
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 16px;
  letter-spacing: 0.02em;
}
.apl-title {
  font-size: 1.8rem;
  font-weight: 800;
  color: #1a202c;
  margin-bottom: 14px;
}
.apl-subtitle {
  color: #495057;
  font-size: 0.95rem;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

/* Orange Window Simulation */
.orange-window {
  background: #f0f0f0;
  border: 1px solid #a0a0a0;
  border-radius: 6px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  margin-bottom: 30px;
}
.orange-titlebar {
  background: linear-gradient(to bottom, #e4e4e4, #cccccc);
  border-bottom: 1px solid #a0a0a0;
  padding: 6px 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.orange-title {
  font-size: 0.85rem;
  font-weight: 600;
  color: #333;
}
.orange-controls {
  display: flex;
  gap: 8px;
  font-size: 0.9rem;
  color: #555;
}

/* Orange Content */
.orange-content {
  padding: 20px;
  background: #f4f4f4;
}

.orange-group {
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 12px 16px 16px;
  margin-bottom: 16px;
}
.orange-legend {
  float: none;
  width: auto;
  font-size: 0.85rem;
  font-weight: 600;
  color: #444;
  padding: 0 6px;
  margin-bottom: 0;
}

.orange-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 10px;
  margin-bottom: 6px;
  border-radius: 4px;
  border: 1px solid transparent;
  transition: all 0.3s;
}
.row-error {
  background: #fff5f5;
  border-color: #f1aeb5;
}
.row-success {
  background: #f0fdf4;
  border-color: #a3cfbb;
}

.orange-label {
  font-size: 0.88rem;
  color: #333;
  margin: 0;
}
.orange-input-num {
  width: 70px;
  text-align: right;
}

.orange-feedback {
  display: flex;
  align-items: center;
  margin-left: 8px;
  font-size: 0.85rem;
}

/* Orange Footer */
.orange-footer {
  text-align: left;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #ddd;
}
.orange-btn-apply {
  background: #e6e6e6;
  border: 1px solid #aaa;
  border-radius: 4px;
  padding: 6px 20px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #333;
  cursor: pointer;
  transition: all 0.1s;
}
.orange-btn-apply:hover:not(:disabled) {
  background: #d8d8d8;
  border-color: #999;
}
.orange-btn-apply:active:not(:disabled) {
  background: #cccccc;
  box-shadow: inset 0 2px 4px rgba(0,0,0,0.1);
}
.orange-btn-apply:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Utils */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
