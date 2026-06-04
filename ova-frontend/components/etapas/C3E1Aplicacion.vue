<!-- components/etapas/C3E1Aplicacion.vue -->
<template>
  <div class="apl-wrapper">
    <!-- Header -->
    <div class="apl-header">
      <div class="apl-badge"><i class="bi bi-laptop me-2"></i>Aplicación — Competencia 3 · Elemento 1</div>
      <h1 class="apl-title">Evaluando las Predicciones</h1>
      <p class="apl-subtitle">
        Compara el valor real con la predicción del modelo para cada estudiante e identifica si el modelo tuvo un acierto o cometió un error.
      </p>
    </div>

    <!-- Actividad Principal -->
    <div class="apl-activity-card">
      <div class="table-responsive">
        <table class="table apl-table align-middle text-center mb-0">
          <thead class="apl-thead">
            <tr>
              <th>Estudiante</th>
              <th>Valor Real</th>
              <th>Predicción</th>
              <th>¿Acierto o Error?</th>
            </tr>
          </thead>
          <tbody>
            <tr 
              v-for="(row, index) in tableData" 
              :key="index"
              :class="getRowClass(index)"
            >
              <td class="fw-bold text-dark">{{ row.name }}</td>
              <td>
                <span class="badge" :class="row.real === 'Aprobó' ? 'bg-success' : 'bg-danger'">{{ row.real }}</span>
              </td>
              <td>
                <span class="badge" :class="row.pred === 'Aprobó' ? 'bg-success' : 'bg-danger'">{{ row.pred }}</span>
              </td>
              <td style="min-width: 220px;">
                <div v-if="!hasVerified" class="apl-btn-group">
                  <button 
                    class="btn btn-outline-success btn-sm fw-bold"
                    :class="{ active: userAnswers[index] === 'acierto' }"
                    @click="setAnswer(index, 'acierto')"
                  >
                    <i class="bi bi-check-lg me-1"></i>Acierto
                  </button>
                  <button 
                    class="btn btn-outline-danger btn-sm fw-bold"
                    :class="{ active: userAnswers[index] === 'error' }"
                    @click="setAnswer(index, 'error')"
                  >
                    <i class="bi bi-x-lg me-1"></i>Error
                  </button>
                </div>
                <div v-else>
                  <span v-if="isCorrect(index)" class="text-success fw-bold">
                    <i class="bi bi-check-circle-fill me-1"></i>¡Correcto!
                  </span>
                  <span v-else class="text-danger fw-bold">
                    <i class="bi bi-x-circle-fill me-1"></i>Incorrecto (Era {{ row.correctAnswer === 'acierto' ? 'Acierto' : 'Error' }})
                  </span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Controles Footer -->
      <div class="apl-controls mt-4 text-center">
        <button 
          v-if="!hasVerified" 
          class="btn btn-primary btn-lg px-5 shadow rounded-pill"
          :disabled="!allAnswered"
          @click="verifyAnswers"
        >
          Verificar Respuestas <i class="bi bi-check2-circle ms-2"></i>
        </button>
      </div>
    </div>

    <!-- Resultados y Continuar -->
    <transition name="fade">
      <div v-if="hasVerified" class="apl-results text-center mt-5">
        <div class="score-badge mb-3" :class="correctCount >= 8 ? 'bg-success' : 'bg-warning'">
          {{ correctCount }} de {{ tableData.length }} correctas
        </div>
        <h3 class="mb-3">{{ correctCount >= 8 ? '¡Excelente trabajo!' : '¡Buen intento!' }}</h3>
        <p class="text-muted mb-4">Has identificado la relación entre los valores reales y las predicciones.</p>
        <button class="btn btn-primary btn-lg px-5 shadow rounded-pill" @click="continuarSintesis">
          Continuar a Síntesis <i class="bi bi-arrow-right ms-2"></i>
        </button>
      </div>
    </transition>

  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'completar', p: { puntaje: number; respuestas: any[]; completado: boolean }): void }>()

const tableData = [
  { name: 'Ana', real: 'Aprobó', pred: 'Aprobó', correctAnswer: 'acierto' },
  { name: 'Luis', real: 'Reprobó', pred: 'Aprobó', correctAnswer: 'error' },
  { name: 'Sara', real: 'Aprobó', pred: 'Aprobó', correctAnswer: 'acierto' },
  { name: 'Pedro', real: 'Reprobó', pred: 'Reprobó', correctAnswer: 'acierto' },
  { name: 'María', real: 'Aprobó', pred: 'Reprobó', correctAnswer: 'error' },
  { name: 'Carlos', real: 'Reprobó', pred: 'Reprobó', correctAnswer: 'acierto' },
  { name: 'Laura', real: 'Aprobó', pred: 'Aprobó', correctAnswer: 'acierto' },
  { name: 'Diego', real: 'Aprobó', pred: 'Reprobó', correctAnswer: 'error' },
  { name: 'Sofía', real: 'Reprobó', pred: 'Reprobó', correctAnswer: 'acierto' },
  { name: 'Andrés', real: 'Aprobó', pred: 'Aprobó', correctAnswer: 'acierto' }
]

const userAnswers = ref<(string | null)[]>(new Array(tableData.length).fill(null))
const hasVerified = ref(false)

const allAnswered = computed(() => !userAnswers.value.includes(null))

const correctCount = computed(() => {
  let count = 0
  userAnswers.value.forEach((ans, idx) => {
    if (ans === tableData[idx].correctAnswer) count++
  })
  return count
})

function setAnswer(index: number, answer: string) {
  if (hasVerified.value) return
  userAnswers.value[index] = answer
}

function isCorrect(index: number) {
  return userAnswers.value[index] === tableData[index].correctAnswer
}

function getRowClass(index: number) {
  if (!hasVerified.value) {
    if (userAnswers.value[index] === 'acierto') return 'row-selected-acierto'
    if (userAnswers.value[index] === 'error') return 'row-selected-error'
    return ''
  }
  // If verified
  return isCorrect(index) ? 'row-verified-success' : 'row-verified-danger'
}

function verifyAnswers() {
  hasVerified.value = true
}

function continuarSintesis() {
  const score = (correctCount.value / tableData.length) * 100
  
  emit('completar', {
    puntaje: score,
    respuestas: userAnswers.value,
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

/* Tarjeta Principal */
.apl-activity-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.06);
  border: 1px solid #e9ecef;
}

/* Tabla */
.apl-table {
  border-collapse: separate;
  border-spacing: 0 8px;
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
.apl-thead th:first-child { border-radius: 8px 0 0 8px; }
.apl-thead th:last-child { border-radius: 0 8px 8px 0; }

.apl-table tbody tr td {
  border-top: 1px solid #e9ecef;
  border-bottom: 1px solid #e9ecef;
  padding: 14px 12px;
  background: white;
  transition: all 0.2s;
}
.apl-table tbody tr td:first-child { border-left: 1px solid #e9ecef; border-radius: 8px 0 0 8px; }
.apl-table tbody tr td:last-child { border-right: 1px solid #e9ecef; border-radius: 0 8px 8px 0; }

/* Estados de las filas (Antes de verificar) */
.row-selected-acierto td { background-color: #f0fdf4 !important; border-color: #a3cfbb !important; }
.row-selected-error td { background-color: #fff5f5 !important; border-color: #f1aeb5 !important; }

/* Estados de las filas (Después de verificar) */
.row-verified-success td { background-color: #d1e7dd !important; border-color: #a3cfbb !important; }
.row-verified-danger td { background-color: #f8d7da !important; border-color: #f1aeb5 !important; }

/* Botones */
.apl-btn-group {
  display: flex;
  gap: 8px;
  justify-content: center;
}
.apl-btn-group .btn {
  border-radius: 8px;
  padding: 6px 12px;
}
.score-badge {
  display: inline-block;
  color: white;
  font-size: 1.2rem;
  font-weight: 800;
  padding: 8px 20px;
  border-radius: 50px;
}

.fade-enter-active, .fade-leave-active { transition: opacity 0.4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
