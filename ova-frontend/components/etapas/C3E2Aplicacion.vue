<!-- components/etapas/C3E2Aplicacion.vue -->
<template>
  <div class="apl-wrapper">
    <!-- Header -->
    <div class="apl-header">
      <div class="apl-badge"><i class="bi bi-laptop me-2"></i>Aplicación — Competencia 3 · Elemento 2</div>
      <h1 class="apl-title">Calculadora de Precisión</h1>
      <p class="apl-subtitle">
        Aplica la fórmula de precisión en diferentes escenarios. En cada ronda, cuenta los aciertos y calcula la precisión en porcentaje.
      </p>
    </div>

    <div class="apl-activity-container">
      
      <!-- Indicador de Rondas -->
      <div class="rondas-nav mb-4">
        <div class="ronda-step" :class="{ 'active': currentRonda === 1, 'completed': currentRonda > 1 }">
          <div class="ronda-circle">1</div>
          <span class="ronda-label">Básica</span>
        </div>
        <div class="ronda-line" :class="{ 'active': currentRonda > 1 }"></div>
        <div class="ronda-step" :class="{ 'active': currentRonda === 2, 'completed': currentRonda > 2 }">
          <div class="ronda-circle">2</div>
          <span class="ronda-label">Intermedia</span>
        </div>
        <div class="ronda-line" :class="{ 'active': currentRonda > 2 }"></div>
        <div class="ronda-step" :class="{ 'active': currentRonda === 3, 'completed': currentRonda > 3 }">
          <div class="ronda-circle">3</div>
          <span class="ronda-label">Avanzada</span>
        </div>
      </div>

      <!-- RONDA 1 -->
      <transition name="slide-fade" mode="out-in">
        <div v-if="currentRonda === 1" key="ronda1" class="ronda-card">
          <h3 class="ronda-title">Ronda 1: Evaluación de Estudiantes</h3>
          <p class="ronda-desc">Observa la siguiente tabla de 10 estudiantes. Cuenta los aciertos y calcula la precisión.</p>
          
          <div class="table-responsive mb-4">
            <table class="table apl-table align-middle text-center mb-0">
              <thead class="apl-thead">
                <tr>
                  <th>Estudiante</th>
                  <th>Valor Real</th>
                  <th>Predicción</th>
                  <th>Resultado</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, idx) in r1Data" :key="idx" :class="row.acierto ? 'bg-success bg-opacity-10' : 'bg-danger bg-opacity-10'">
                  <td class="fw-bold">{{ row.name }}</td>
                  <td>{{ row.real }}</td>
                  <td>{{ row.pred }}</td>
                  <td>
                    <i v-if="row.acierto" class="bi bi-check-circle-fill text-success fs-5"></i>
                    <i v-else class="bi bi-x-circle-fill text-danger fs-5"></i>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="calc-box">
            <h5 class="fw-bold mb-3"><i class="bi bi-calculator me-2 text-primary"></i>Tu Cálculo</h5>
            <div class="row g-3 align-items-center">
              <div class="col-md-3">
                <label class="form-label text-muted small mb-1">Total de casos:</label>
                <input type="number" class="form-control" v-model="r1Inputs.total" disabled>
              </div>
              <div class="col-md-4">
                <label class="form-label text-muted small mb-1">Aciertos identificados:</label>
                <input type="number" class="form-control fw-bold text-success" v-model="r1Inputs.aciertos" :disabled="r1Verified">
              </div>
              <div class="col-md-3">
                <label class="form-label text-muted small mb-1">Precisión (%):</label>
                <div class="input-group">
                  <input type="number" class="form-control fw-bold" v-model="r1Inputs.precision" :disabled="r1Verified">
                  <span class="input-group-text">%</span>
                </div>
              </div>
              <div class="col-md-2 mt-auto">
                <button v-if="!r1Verified" class="btn btn-primary w-100" @click="verificarR1">Verificar</button>
                <button v-else class="btn btn-success w-100" @click="nextRonda">Siguiente <i class="bi bi-arrow-right"></i></button>
              </div>
            </div>

            <!-- Feedback -->
            <transition name="fade">
              <div v-if="r1Feedback" class="mt-3 alert" :class="r1Feedback.isCorrect ? 'alert-success' : 'alert-danger'">
                <i :class="r1Feedback.isCorrect ? 'bi bi-check-circle-fill' : 'bi bi-exclamation-triangle-fill'" class="me-2"></i>
                <span v-html="r1Feedback.message"></span>
              </div>
            </transition>
          </div>
        </div>

        <!-- RONDA 2 -->
        <div v-else-if="currentRonda === 2" key="ronda2" class="ronda-card">
          <h3 class="ronda-title">Ronda 2: Diagnóstico de Pacientes</h3>
          <p class="ronda-desc">Ahora tenemos un dataset médico de 20 pacientes. Identifica la precisión del modelo.</p>
          
          <div class="table-responsive mb-4" style="max-height: 350px; overflow-y: auto;">
            <table class="table apl-table align-middle text-center mb-0" style="font-size: 0.85rem;">
              <thead class="apl-thead sticky-top bg-white">
                <tr>
                  <th>Paciente</th>
                  <th>Real</th>
                  <th>Predicción</th>
                  <th>Resultado</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, idx) in r2Data" :key="idx" :class="row.acierto ? 'bg-success bg-opacity-10' : 'bg-danger bg-opacity-10'">
                  <td class="fw-bold">{{ row.id }}</td>
                  <td>{{ row.real }}</td>
                  <td>{{ row.pred }}</td>
                  <td>
                    <i v-if="row.acierto" class="bi bi-check-circle-fill text-success"></i>
                    <i v-else class="bi bi-x-circle-fill text-danger"></i>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="calc-box">
            <h5 class="fw-bold mb-3"><i class="bi bi-calculator me-2 text-primary"></i>Tu Cálculo</h5>
            <div class="row g-3 align-items-center">
              <div class="col-md-3">
                <label class="form-label text-muted small mb-1">Total de casos:</label>
                <input type="number" class="form-control" v-model="r2Inputs.total" :disabled="r2Verified">
              </div>
              <div class="col-md-4">
                <label class="form-label text-muted small mb-1">Aciertos identificados:</label>
                <input type="number" class="form-control fw-bold text-success" v-model="r2Inputs.aciertos" :disabled="r2Verified">
              </div>
              <div class="col-md-3">
                <label class="form-label text-muted small mb-1">Precisión (%):</label>
                <div class="input-group">
                  <input type="number" class="form-control fw-bold" v-model="r2Inputs.precision" :disabled="r2Verified">
                  <span class="input-group-text">%</span>
                </div>
              </div>
              <div class="col-md-2 mt-auto">
                <button v-if="!r2Verified" class="btn btn-primary w-100" @click="verificarR2">Verificar</button>
                <button v-else class="btn btn-success w-100" @click="nextRonda">Siguiente <i class="bi bi-arrow-right"></i></button>
              </div>
            </div>

            <!-- Feedback -->
            <transition name="fade">
              <div v-if="r2Feedback" class="mt-3 alert" :class="r2Feedback.isCorrect ? 'alert-success' : 'alert-danger'">
                <i :class="r2Feedback.isCorrect ? 'bi bi-check-circle-fill' : 'bi bi-exclamation-triangle-fill'" class="me-2"></i>
                <span v-html="r2Feedback.message"></span>
              </div>
            </transition>
          </div>
        </div>

        <!-- RONDA 3 -->
        <div v-else-if="currentRonda === 3" key="ronda3" class="ronda-card">
          <h3 class="ronda-title">Ronda 3: Precisión en Orange</h3>
          <p class="ronda-desc">En Orange no necesitas contar manualmente. El widget <strong>Test and Score</strong> lo calcula por ti en la columna <strong>CA (Classification Accuracy)</strong>.</p>
          
          <div class="orange-ts-sim mb-4">
            <div class="ts-title">Test and Score - Heart Disease</div>
            <div class="table-responsive">
              <table class="table table-bordered mb-0 bg-white align-middle text-center" style="font-size: 0.95rem;">
                <thead class="table-light">
                  <tr>
                    <th class="text-start">Model</th>
                    <th>AUC</th>
                    <th class="bg-warning bg-opacity-10 border-warning">CA</th>
                    <th>F1</th>
                    <th>Precision</th>
                    <th>Recall</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="text-start fw-bold"><i class="bi bi-diagram-2 me-2 text-muted"></i>Tree</td>
                    <td>0.891</td>
                    <td class="bg-warning bg-opacity-10 border-warning fw-bold text-dark fs-5">0.865</td>
                    <td>0.864</td>
                    <td>0.866</td>
                    <td>0.865</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="calc-box">
            <h5 class="fw-bold mb-3"><i class="bi bi-magic me-2 text-primary"></i>Conversión a Porcentaje</h5>
            <p class="text-muted small mb-3">El widget Test and Score de Orange muestra CA = 0.865. ¿Cuál es la precisión en porcentaje?</p>
            <div class="row g-3 align-items-center justify-content-center">
              <div class="col-md-5">
                <div class="input-group input-group-lg">
                  <span class="input-group-text bg-white">Precisión =</span>
                  <input type="number" class="form-control text-center fw-bold" v-model="r3Inputs.precision" :disabled="r3Verified" placeholder="Ej: 50.5">
                  <span class="input-group-text">%</span>
                </div>
              </div>
              <div class="col-md-3">
                <button v-if="!r3Verified" class="btn btn-primary btn-lg w-100" @click="verificarR3">Verificar</button>
              </div>
            </div>

            <!-- Feedback -->
            <transition name="fade">
              <div v-if="r3Feedback" class="mt-4 alert" :class="r3Feedback.isCorrect ? 'alert-success' : 'alert-danger'">
                <i :class="r3Feedback.isCorrect ? 'bi bi-check-circle-fill' : 'bi bi-exclamation-triangle-fill'" class="me-2"></i>
                <span v-html="r3Feedback.message"></span>
              </div>
            </transition>
          </div>
          
          <div v-if="r3Verified" class="text-center mt-5">
            <button class="btn btn-success btn-lg px-5 rounded-pill shadow" @click="finalizarAplicacion">
              Completar y Continuar a Síntesis <i class="bi bi-arrow-right ms-2"></i>
            </button>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'completar', p: { puntaje: number; respuestas: any[]; completado: boolean }): void }>()

const currentRonda = ref(1)

// Datos Ronda 1
const r1Data = [
  { name: 'Ana', real: 'Aprobó', pred: 'Aprobó', acierto: true },
  { name: 'Luis', real: 'Reprobó', pred: 'Aprobó', acierto: false },
  { name: 'Sara', real: 'Aprobó', pred: 'Aprobó', acierto: true },
  { name: 'Pedro', real: 'Reprobó', pred: 'Reprobó', acierto: true },
  { name: 'María', real: 'Aprobó', pred: 'Reprobó', acierto: false },
  { name: 'Carlos', real: 'Reprobó', pred: 'Reprobó', acierto: true },
  { name: 'Laura', real: 'Aprobó', pred: 'Aprobó', acierto: true },
  { name: 'Diego', real: 'Aprobó', pred: 'Reprobó', acierto: false },
  { name: 'Sofía', real: 'Reprobó', pred: 'Reprobó', acierto: true },
  { name: 'Andrés', real: 'Aprobó', pred: 'Aprobó', acierto: true }
]
const r1Inputs = ref({ total: 10, aciertos: null as number | null, precision: null as number | null })
const r1Verified = ref(false)
const r1Feedback = ref<{isCorrect: boolean, message: string} | null>(null)
let r1Attempts = 0

function verificarR1() {
  if (r1Inputs.value.aciertos === null || r1Inputs.value.precision === null) return
  r1Attempts++
  
  const aciertosCorrectos = 7
  const precisionCorrecta = 70
  
  if (r1Inputs.value.aciertos === aciertosCorrectos && r1Inputs.value.precision === precisionCorrecta) {
    r1Verified.value = true
    r1Feedback.value = { isCorrect: true, message: '¡Exacto! 7 ÷ 10 × 100 = <strong>70%</strong>' }
  } else {
    r1Feedback.value = { 
      isCorrect: false, 
      message: `Incorrecto. Recuerda contar las filas verdes (aciertos). Son 7 aciertos de 10 casos.<br>La fórmula es: <strong>(Aciertos ÷ Total) × 100</strong>` 
    }
  }
}

// Datos Ronda 2
const r2Data = [
  { id: 'P1', real: 'Enfermo', pred: 'Enfermo', acierto: true },
  { id: 'P2', real: 'Sano', pred: 'Enfermo', acierto: false },
  { id: 'P3', real: 'Sano', pred: 'Sano', acierto: true },
  { id: 'P4', real: 'Enfermo', pred: 'Enfermo', acierto: true },
  { id: 'P5', real: 'Sano', pred: 'Sano', acierto: true },
  { id: 'P6', real: 'Enfermo', pred: 'Sano', acierto: false },
  { id: 'P7', real: 'Sano', pred: 'Sano', acierto: true },
  { id: 'P8', real: 'Enfermo', pred: 'Enfermo', acierto: true },
  { id: 'P9', real: 'Sano', pred: 'Enfermo', acierto: false },
  { id: 'P10', real: 'Enfermo', pred: 'Enfermo', acierto: true },
  { id: 'P11', real: 'Sano', pred: 'Sano', acierto: true },
  { id: 'P12', real: 'Enfermo', pred: 'Sano', acierto: false },
  { id: 'P13', real: 'Sano', pred: 'Sano', acierto: true },
  { id: 'P14', real: 'Enfermo', pred: 'Enfermo', acierto: true },
  { id: 'P15', real: 'Sano', pred: 'Sano', acierto: true },
  { id: 'P16', real: 'Enfermo', pred: 'Enfermo', acierto: true },
  { id: 'P17', real: 'Sano', pred: 'Sano', acierto: true },
  { id: 'P18', real: 'Enfermo', pred: 'Sano', acierto: false },
  { id: 'P19', real: 'Sano', pred: 'Sano', acierto: true },
  { id: 'P20', real: 'Enfermo', pred: 'Enfermo', acierto: true }
]
const r2Inputs = ref({ total: null as number | null, aciertos: null as number | null, precision: null as number | null })
const r2Verified = ref(false)
const r2Feedback = ref<{isCorrect: boolean, message: string} | null>(null)
let r2Attempts = 0

function verificarR2() {
  if (r2Inputs.value.total === null || r2Inputs.value.aciertos === null || r2Inputs.value.precision === null) return
  r2Attempts++
  
  const totalCorrecto = 20
  const aciertosCorrectos = 15
  const precisionCorrecta = 75
  
  if (r2Inputs.value.total === totalCorrecto && r2Inputs.value.aciertos === aciertosCorrectos && r2Inputs.value.precision === precisionCorrecta) {
    r2Verified.value = true
    r2Feedback.value = { isCorrect: true, message: '¡Muy bien! 15 ÷ 20 × 100 = <strong>75%</strong>' }
  } else {
    r2Feedback.value = { 
      isCorrect: false, 
      message: `Revisa tus números. Hay 20 pacientes en total y 15 filas marcadas como acierto.<br>Fórmula: <strong>(15 ÷ 20) × 100</strong>` 
    }
  }
}

// Datos Ronda 3
const r3Inputs = ref({ precision: null as number | null })
const r3Verified = ref(false)
const r3Feedback = ref<{isCorrect: boolean, message: string} | null>(null)
let r3Attempts = 0

function verificarR3() {
  if (r3Inputs.value.precision === null) return
  r3Attempts++
  
  const precisionCorrecta = 86.5
  
  if (r3Inputs.value.precision === precisionCorrecta) {
    r3Verified.value = true
    r3Feedback.value = { isCorrect: true, message: '¡Correcto! 0.865 × 100 = <strong>86.5%</strong>' }
  } else {
    r3Feedback.value = { 
      isCorrect: false, 
      message: `Incorrecto. Para convertir CA a porcentaje debes multiplicar por 100. (Ej: 0.865 × 100 = 86.5)` 
    }
  }
}

function nextRonda() {
  if (currentRonda.value < 3) {
    currentRonda.value++
  }
}

function finalizarAplicacion() {
  // Puntaje basado en intentos: 1 intento = 100%, 2 = 80%, 3+ = 60%
  let totalScore = 0
  
  const calcScore = (attempts: number) => {
    if (attempts === 1) return 100
    if (attempts === 2) return 80
    return 60
  }

  const s1 = calcScore(r1Attempts || 1)
  const s2 = calcScore(r2Attempts || 1)
  const s3 = calcScore(r3Attempts || 1)
  
  totalScore = Math.round((s1 + s2 + s3) / 3)

  emit('completar', {
    puntaje: totalScore,
    respuestas: { r1Inputs: r1Inputs.value, r2Inputs: r2Inputs.value, r3Inputs: r3Inputs.value },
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
.apl-header { text-align: center; margin-bottom: 40px; }
.apl-badge { display: inline-flex; align-items: center; background: #e2e3e5; color: #383d41; padding: 6px 18px; border-radius: 50px; font-size: 0.8rem; font-weight: 700; margin-bottom: 16px; letter-spacing: 0.02em; }
.apl-title { font-size: 1.8rem; font-weight: 800; color: #1a202c; margin-bottom: 14px; }
.apl-subtitle { color: #495057; font-size: 0.95rem; max-width: 650px; margin: 0 auto; line-height: 1.6; }

/* Indicador de Rondas */
.rondas-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: white;
  padding: 16px;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  border: 1px solid #e9ecef;
}
.ronda-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  opacity: 0.5;
  transition: all 0.3s;
}
.ronda-step.active, .ronda-step.completed { opacity: 1; }
.ronda-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #e9ecef;
  color: #495057;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.3s;
}
.ronda-step.active .ronda-circle { background: #0d6efd; color: white; box-shadow: 0 0 0 4px rgba(13, 110, 253, 0.2); }
.ronda-step.completed .ronda-circle { background: #198754; color: white; }
.ronda-label { font-size: 0.85rem; font-weight: 600; color: #495057; }
.ronda-step.active .ronda-label { color: #0d6efd; }
.ronda-step.completed .ronda-label { color: #198754; }
.ronda-line { height: 3px; width: 60px; background: #e9ecef; border-radius: 3px; margin-bottom: 24px; transition: all 0.3s; }
.ronda-line.active { background: #198754; }

/* Tarjetas de Ronda */
.ronda-card {
  background: white;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
  border: 1px solid #e9ecef;
}
.ronda-title { font-size: 1.4rem; font-weight: 800; color: #212529; margin-bottom: 8px; text-align: center; }
.ronda-desc { font-size: 0.95rem; color: #6c757d; margin-bottom: 24px; text-align: center; }

/* Tabla */
.apl-table {
  border-collapse: separate;
  border-spacing: 0 4px;
}
.apl-thead th {
  border: none;
  background: #f8f9fa;
  color: #495057;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.8rem;
  letter-spacing: 0.05em;
  padding: 12px;
}
.apl-table tbody tr td {
  border-top: 1px solid #dee2e6;
  border-bottom: 1px solid #dee2e6;
  padding: 10px 12px;
}
.apl-table tbody tr td:first-child { border-left: 1px solid #dee2e6; border-radius: 8px 0 0 8px; }
.apl-table tbody tr td:last-child { border-right: 1px solid #dee2e6; border-radius: 0 8px 8px 0; }

/* Calculadora Box */
.calc-box {
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 12px;
  padding: 24px;
}

/* Orange Simulation */
.orange-ts-sim {
  max-width: 600px;
  margin: 0 auto;
}
.ts-title {
  background: #e9ecef;
  padding: 8px 16px;
  font-weight: 700;
  font-size: 0.9rem;
  color: #495057;
  border-radius: 8px 8px 0 0;
  border: 1px solid #dee2e6;
  border-bottom: none;
}

/* Animations */
.slide-fade-enter-active { transition: all 0.4s ease-out; }
.slide-fade-leave-active { transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1); }
.slide-fade-enter-from { transform: translateX(30px); opacity: 0; }
.slide-fade-leave-to { transform: translateX(-30px); opacity: 0; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.4s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 576px) {
  .ronda-line { width: 30px; }
  .ronda-card { padding: 20px; }
}
</style>
