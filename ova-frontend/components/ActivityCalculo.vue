<!-- components/ActivityCalculo.vue -->
<!-- Calculadora de precisión con tabla interactiva predicción vs real -->
<template>
  <div class="activity-container">
    <div class="activity-header">
      <span class="activity-tipo-badge">Cálculo</span>
      <h2 class="fw-bold mb-1" style="font-size:1.2rem;">{{ actividad.titulo }}</h2>
      <p class="text-muted mb-0">{{ actividad.instrucciones }}</p>
    </div>

    <div v-if="item">
      <!-- Enunciado -->
      <div class="p-3 rounded-xl mb-4" style="background:#f8faff;border:1px solid #e8f0fe;">
        <p class="fw-semibold mb-0">{{ item.enunciado }}</p>
      </div>

      <!-- Tabla de predicciones -->
      <div v-if="item.tabla" class="table-responsive mb-4">
        <table class="table table-bordered table-sm prediccion-table rounded-xl overflow-hidden">
          <thead>
            <tr>
              <th>#</th>
              <th>Valor Real</th>
              <th>Predicción</th>
              <th>¿Acierto?</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="fila in item.tabla"
              :key="fila.id"
              :class="fila.esAcierto ? 'prediccion-row acierto' : 'prediccion-row error'"
            >
              <td class="fw-semibold text-muted">{{ fila.id }}</td>
              <td>{{ fila.real }}</td>
              <td>{{ fila.prediccion }}</td>
              <td>
                <span v-if="fila.esAcierto" class="badge bg-success">✓ Sí</span>
                <span v-else class="badge bg-danger">✗ No</span>
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr class="table-light">
              <td colspan="3" class="fw-semibold text-end">Total aciertos:</td>
              <td class="fw-bold text-primary">{{ aciertosTabla }} / {{ item.tabla.length }}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <!-- Fórmula visual -->
      <div class="p-3 rounded-xl mb-4 text-center" style="background:#e8f0fe;border:1px solid #b6ccfe;">
        <div class="fw-semibold text-primary mb-1">Fórmula de Precisión</div>
        <div class="fs-5 fw-bold" style="font-family:monospace;">
          Precisión = Aciertos ÷ Total × 100
        </div>
        <div class="text-muted-sm mt-1">
          = {{ aciertosTabla }} ÷ {{ item.tabla?.length || '?' }} × 100
        </div>
      </div>

      <!-- Input del estudiante -->
      <div class="mb-4">
        <label class="form-label fw-semibold">
          Calcula la precisión (ingresa el porcentaje, ej: 73.33):
        </label>
        <div class="input-group" style="max-width:280px;">
          <input
            v-model="respuestaEstudiante"
            type="number"
            class="form-control"
            :class="verificado ? (esCorrecta ? 'is-valid' : 'is-invalid') : ''"
            placeholder="0.00"
            step="0.01"
            min="0"
            max="100"
            :disabled="verificado"
          />
          <span class="input-group-text">%</span>
          <div class="valid-feedback">¡Correcto! Excelente cálculo.</div>
          <div class="invalid-feedback">
            El valor correcto es {{ item.respuestaCorrecta }}%.
            {{ item.formula ? '(' + item.formula + ')' : '' }}
          </div>
        </div>
      </div>

      <!-- Retroalimentación -->
      <div v-if="verificado" class="feedback-box mb-4" :class="esCorrecta ? 'correcto' : 'parcial'">
        <i class="bi fs-4" :class="esCorrecta ? 'bi-check-circle-fill' : 'bi-calculator'"></i>
        <div>
          <div class="fw-bold">{{ esCorrecta ? '¡Cálculo correcto!' : 'Revisa el cálculo' }}</div>
          <div v-if="item.formula" style="font-size:.9rem;">{{ item.formula }}</div>
        </div>
      </div>

      <div class="d-flex gap-2">
        <button
          v-if="!verificado"
          class="btn btn-primary"
          :disabled="!respuestaEstudiante"
          @click="verificar"
        >
          <i class="bi bi-calculator me-2"></i>Verificar cálculo
        </button>
        <button v-if="verificado" class="btn btn-outline-secondary" @click="reiniciar">
          <i class="bi bi-arrow-counterclockwise me-2"></i>Reintentar
        </button>
        <button v-if="verificado" class="btn btn-success" @click="emitirCompletado">
          <i class="bi bi-arrow-right me-2"></i>Continuar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ actividad: any }>()
const emit = defineEmits<{ (e: 'completar', resultado: any): void }>()

const item = computed(() => props.actividad?.contenido?.[0])
const respuestaEstudiante = ref<string>('')
const verificado = ref(false)

const aciertosTabla = computed(() =>
  (item.value?.tabla || []).filter((f: any) => f.esAcierto).length
)

// Tolerancia de ±1% para el cálculo
const esCorrecta = computed(() => {
  if (!item.value?.respuestaCorrecta) return false
  const esperado = parseFloat(item.value.respuestaCorrecta)
  const ingresado = parseFloat(respuestaEstudiante.value)
  return Math.abs(esperado - ingresado) <= 1
})

const puntaje = computed(() => esCorrecta.value ? 100 : 50)

function verificar() { verificado.value = true }
function reiniciar() {
  respuestaEstudiante.value = ''
  verificado.value = false
}
function emitirCompletado() {
  emit('completar', {
    puntaje: puntaje.value,
    completado: true, // La reflexión siempre permite continuar
    respuestas: [{ preguntaId: item.value?.id, respuestaUsuario: respuestaEstudiante.value }],
  })
}
</script>
