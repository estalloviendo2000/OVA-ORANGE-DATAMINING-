<!-- components/ActivitySeleccion.vue -->
<!-- Selección de variable objetivo o atributos con justificación textarea -->
<template>
  <div class="activity-container">
    <div class="activity-header">
      <span class="activity-tipo-badge">Selección</span>
      <h2 class="fw-bold mb-1" style="font-size:1.2rem;">{{ actividad.titulo }}</h2>
      <p class="text-muted mb-0">{{ actividad.instrucciones }}</p>
    </div>

    <div v-if="item">
      <!-- Enunciado -->
      <div class="p-4 rounded-xl mb-4" style="background:#f8faff;border:1px solid #e8f0fe;">
        <p class="fw-semibold mb-0" style="line-height:1.6;">{{ item.enunciado }}</p>
      </div>

      <!-- Opciones con checkbox/radio -->
      <div class="mb-4">
        <div
          v-for="opcion in item.opciones"
          :key="opcion.id"
          class="quiz-option mb-2"
          :class="getOpcionClase(opcion.id)"
          @click="!verificado && toggleOpcion(opcion.id)"
          role="checkbox"
          :aria-checked="seleccionadas.includes(opcion.id)"
          tabindex="0"
          @keyup.enter="!verificado && toggleOpcion(opcion.id)"
        >
          <div
            class="rounded d-flex align-items-center justify-content-center flex-shrink-0"
            style="width:22px;height:22px;border:2px solid #dee2e6;"
            :style="seleccionadas.includes(opcion.id) ? 'border-color:#0d6efd;background:#0d6efd;' : ''"
          >
            <i v-if="seleccionadas.includes(opcion.id)" class="bi bi-check text-white" style="font-size:.8rem;"></i>
          </div>
          <span style="font-size:.92rem;">{{ opcion.texto }}</span>
          <i v-if="verificado && opcion.esCorrecta" class="bi bi-check-circle-fill text-success ms-auto"></i>
          <i v-else-if="verificado && seleccionadas.includes(opcion.id) && !opcion.esCorrecta"
            class="bi bi-x-circle-fill text-danger ms-auto"></i>
        </div>
      </div>

      <!-- Textarea de justificación -->
      <div class="mb-4">
        <label class="form-label fw-semibold">
          Justifica tu selección <span class="text-muted">(opcional pero recomendado)</span>
        </label>
        <textarea
          v-model="justificacion"
          class="form-control"
          rows="3"
          placeholder="Explica por qué seleccionaste estas opciones..."
          :disabled="verificado"
        ></textarea>
      </div>

      <!-- Retroalimentación -->
      <div v-if="verificado" class="feedback-box mb-4" :class="puntaje >= 70 ? 'correcto' : 'incorrecto'">
        <i class="bi fs-4" :class="puntaje >= 70 ? 'bi-check-circle-fill' : 'bi-x-circle-fill'"></i>
        <div>
          <div class="fw-bold">{{ puntaje >= 70 ? '¡Correcto!' : 'Respuesta incorrecta' }}</div>
          <div style="font-size:.9rem;">{{ item.explicacion }}</div>
        </div>
      </div>

      <div class="d-flex gap-2">
        <button
          v-if="!verificado"
          class="btn btn-primary"
          :disabled="seleccionadas.length === 0"
          @click="verificar"
        >
          <i class="bi bi-check-lg me-2"></i>Verificar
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
const seleccionadas = ref<string[]>([])
const justificacion = ref('')
const verificado = ref(false)

const esMultiple = computed(() => Array.isArray(item.value?.respuestaCorrecta))

function toggleOpcion(id: string) {
  if (esMultiple.value) {
    const idx = seleccionadas.value.indexOf(id)
    if (idx >= 0) seleccionadas.value.splice(idx, 1)
    else seleccionadas.value.push(id)
  } else {
    seleccionadas.value = [id]
  }
}

const puntaje = computed(() => {
  if (!item.value) return 0
  const correctas = esMultiple.value
    ? (item.value.respuestaCorrecta as string[])
    : [item.value.respuestaCorrecta as string]
  const aciertos = seleccionadas.value.filter((s) => correctas.includes(s)).length
  const errores = seleccionadas.value.filter((s) => !correctas.includes(s)).length
  const total = correctas.length
  return Math.max(0, Math.round(((aciertos - errores) / total) * 100))
})

function getOpcionClase(id: string) {
  if (!verificado.value) return seleccionadas.value.includes(id) ? 'seleccionada' : ''
  const correctas = esMultiple.value
    ? (item.value?.respuestaCorrecta as string[])
    : [item.value?.respuestaCorrecta as string]
  if (correctas.includes(id)) return 'correcta'
  if (seleccionadas.value.includes(id)) return 'incorrecta'
  return ''
}

function verificar() { verificado.value = true }
function reiniciar() {
  seleccionadas.value = []
  justificacion.value = ''
  verificado.value = false
}
function emitirCompletado() {
  emit('completar', {
    puntaje: puntaje.value,
    completado: puntaje.value >= 70,
    respuestas: [{ preguntaId: item.value?.id, respuestaUsuario: seleccionadas.value }],
  })
}
</script>
