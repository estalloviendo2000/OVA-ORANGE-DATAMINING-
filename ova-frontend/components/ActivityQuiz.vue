<!-- components/ActivityQuiz.vue -->
<!-- Quiz de selección múltiple: una pregunta a la vez, puntaje y retroalimentación -->
<template>
  <div class="activity-container">
    <!-- Encabezado -->
    <div class="activity-header">
      <span class="activity-tipo-badge">Quiz</span>
      <h2 class="fw-bold mb-1" style="font-size:1.2rem;">{{ actividad.titulo }}</h2>
      <p class="text-muted mb-0">{{ actividad.instrucciones }}</p>
    </div>

    <!-- Resultados finales -->
    <div v-if="finalizado">
      <div
        class="feedback-box mb-4"
        :class="puntajeFinal >= 70 ? 'correcto' : 'incorrecto'"
      >
        <i class="bi fs-4" :class="puntajeFinal >= 70 ? 'bi-trophy-fill' : 'bi-exclamation-circle-fill'"></i>
        <div>
          <div class="fw-bold fs-5">Puntaje: {{ puntajeFinal }}%</div>
          <div>{{ puntajeFinal >= 70 ? '¡Excelente! Superaste el umbral de aprobación.' : 'Necesitas al menos 70% para aprobar. Revisa las respuestas.' }}</div>
        </div>
      </div>

      <!-- Retroalimentación por pregunta -->
      <div v-for="(preg, i) in preguntas" :key="preg.id" class="mb-3">
        <div
          class="quiz-option"
          :class="respuestasUsuario[i] === preg.respuestaCorrecta ||
            (Array.isArray(preg.respuestaCorrecta) && preg.respuestaCorrecta.includes(respuestasUsuario[i]))
            ? 'correcta' : 'incorrecta'"
        >
          <i class="bi fs-5" :class="
            respuestasUsuario[i] === preg.respuestaCorrecta ||
            (Array.isArray(preg.respuestaCorrecta) && preg.respuestaCorrecta.includes(respuestasUsuario[i]))
            ? 'bi-check-circle-fill text-success' : 'bi-x-circle-fill text-danger'
          "></i>
          <div>
            <div class="fw-semibold" style="font-size:.9rem;">{{ i + 1 }}. {{ preg.enunciado }}</div>
            <div class="text-muted-sm mt-1">
              Tu respuesta: <strong>{{ textoOpcion(preg, respuestasUsuario[i]) }}</strong>
            </div>
            <div v-if="preg.explicacion" class="mt-1" style="font-size:.85rem;color:#495057;">
              <i class="bi bi-info-circle me-1"></i>{{ preg.explicacion }}
            </div>
          </div>
        </div>
      </div>

      <button class="btn btn-outline-primary mt-2" @click="reiniciar">
        <i class="bi bi-arrow-counterclockwise me-2"></i>Reintentar
      </button>
    </div>

    <!-- Pregunta actual -->
    <div v-else>
      <!-- Indicador de progreso -->
      <div class="d-flex justify-content-between align-items-center mb-3">
        <span class="text-muted-sm">Pregunta {{ preguntaActualIdx + 1 }} de {{ preguntas.length }}</span>
        <div style="width:150px;">
          <div class="ova-progress-bar">
            <div class="ova-progress-bar-fill"
              :style="{ width: ((preguntaActualIdx) / preguntas.length * 100) + '%' }" />
          </div>
        </div>
      </div>

      <div class="mb-4 p-4 rounded-xl" style="background:#f8faff;border:1px solid #e8f0fe;">
        <p class="fw-semibold mb-0" style="font-size:1rem;line-height:1.6;">
          {{ preguntaActual?.enunciado }}
        </p>
      </div>

      <!-- Opciones de respuesta -->
      <div class="d-flex flex-column gap-2 mb-4">
        <div
          v-for="opcion in preguntaActual?.opciones"
          :key="opcion.id"
          class="quiz-option"
          :class="{ seleccionada: seleccionada === opcion.id }"
          @click="seleccionada = opcion.id"
          role="radio"
          :aria-checked="seleccionada === opcion.id"
          tabindex="0"
          @keyup.enter="seleccionada = opcion.id"
        >
          <div
            class="rounded-circle border d-flex align-items-center justify-content-center flex-shrink-0"
            style="width:22px;height:22px;"
            :style="seleccionada === opcion.id ? 'border-color:#0d6efd;background:#0d6efd;' : ''"
          >
            <i v-if="seleccionada === opcion.id" class="bi bi-check text-white" style="font-size:.8rem;"></i>
          </div>
          <span style="font-size:.92rem;">{{ opcion.texto }}</span>
        </div>
      </div>

      <button
        class="btn btn-primary px-4"
        :disabled="!seleccionada"
        @click="confirmarRespuesta"
      >
        {{ esUltimaPregunta ? 'Ver resultados' : 'Siguiente pregunta' }}
        <i class="bi bi-arrow-right ms-2"></i>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ actividad: any }>()
const emit = defineEmits<{ (e: 'completar', resultado: any): void }>()

const preguntas = computed(() => props.actividad?.contenido || [])
const preguntaActualIdx = ref(0)
const seleccionada = ref<string | null>(null)
const respuestasUsuario = ref<(string | null)[]>([])
const finalizado = ref(false)

const preguntaActual = computed(() => preguntas.value[preguntaActualIdx.value])
const esUltimaPregunta = computed(() => preguntaActualIdx.value === preguntas.value.length - 1)

const puntajeFinal = computed(() => {
  if (preguntas.value.length === 0) return 0
  let aciertos = 0
  preguntas.value.forEach((p: any, i: number) => {
    const resp = respuestasUsuario.value[i]
    const correcta = p.respuestaCorrecta
    if (Array.isArray(correcta) ? correcta.includes(resp) : resp === correcta) aciertos++
  })
  return Math.round((aciertos / preguntas.value.length) * 100)
})

function textoOpcion(preg: any, opcionId: string | null) {
  if (!opcionId) return 'Sin respuesta'
  return preg.opciones?.find((o: any) => o.id === opcionId)?.texto || opcionId
}

function confirmarRespuesta() {
  respuestasUsuario.value[preguntaActualIdx.value] = seleccionada.value
  if (esUltimaPregunta.value) {
    finalizado.value = true
    emit('completar', {
      puntaje: puntajeFinal.value,
      completado: puntajeFinal.value >= 70,
      respuestas: preguntas.value.map((p: any, i: number) => ({
        preguntaId: p.id,
        respuestaUsuario: respuestasUsuario.value[i],
      })),
    })
  } else {
    preguntaActualIdx.value++
    seleccionada.value = null
  }
}

function reiniciar() {
  preguntaActualIdx.value = 0
  seleccionada.value = null
  respuestasUsuario.value = []
  finalizado.value = false
}
</script>
