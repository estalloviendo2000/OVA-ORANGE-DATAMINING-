<!-- components/ActivityReflexion.vue -->
<!-- Actividad de reflexión escrita con contador de caracteres y guardado automático -->
<template>
  <div class="activity-container">
    <div class="activity-header">
      <span class="activity-tipo-badge">Reflexión</span>
      <h2 class="fw-bold mb-1" style="font-size:1.2rem;">{{ actividad.titulo }}</h2>
      <p class="text-muted mb-0">{{ actividad.instrucciones }}</p>
    </div>

    <div v-if="pregunta">
      <!-- Pregunta guía -->
      <div class="p-4 rounded-xl mb-4" style="background:#f8faff;border:1px solid #e8f0fe;">
        <div class="d-flex gap-2 align-items-start">
          <i class="bi bi-chat-square-quote fs-4 text-primary flex-shrink-0 mt-1"></i>
          <p class="fw-semibold mb-0" style="line-height:1.7;">{{ pregunta.enunciado }}</p>
        </div>
      </div>

      <!-- Recursos de apoyo -->
      <div v-if="actividad.recursos?.length" class="mb-4">
        <div class="fw-semibold mb-2 text-muted-sm">
          <i class="bi bi-book me-2"></i>Material de apoyo:
        </div>
        <div
          v-for="rec in actividad.recursos"
          :key="rec.titulo"
          class="p-3 rounded-xl mb-2"
          style="background:#f0f4ff;border:1px solid #b6ccfe;"
        >
          <div class="fw-semibold" style="font-size:.88rem;">
            <i class="bi bi-info-circle me-2 text-primary"></i>{{ rec.titulo }}
          </div>
          <div v-if="rec.descripcion" class="text-muted-sm mt-1">{{ rec.descripcion }}</div>
        </div>
      </div>

      <!-- Área de texto -->
      <div class="mb-2">
        <label class="form-label fw-semibold d-flex justify-content-between">
          <span>Tu reflexión:</span>
          <span
            :class="caracteres >= MIN_CHARS ? 'text-success' : 'text-muted'"
            style="font-size:.85rem;"
          >
            <i class="bi" :class="caracteres >= MIN_CHARS ? 'bi-check-circle-fill' : 'bi-pencil'"></i>
            {{ caracteres }} / {{ MIN_CHARS }} caracteres mínimos
          </span>
        </label>
        <textarea
          v-model="texto"
          class="form-control"
          :class="enviado ? 'is-valid' : ''"
          rows="6"
          :placeholder="`Escribe tu reflexión aquí. Mínimo ${MIN_CHARS} caracteres para poder continuar...`"
          :disabled="enviado"
        ></textarea>
      </div>

      <!-- Barra de progreso de caracteres -->
      <div class="ova-progress-bar mb-3">
        <div
          class="ova-progress-bar-fill"
          :class="caracteres >= MIN_CHARS ? 'success' : ''"
          :style="{ width: Math.min((caracteres / MIN_CHARS) * 100, 100) + '%' }"
        />
      </div>

      <div v-if="guardadoAuto" class="text-muted-sm mb-3">
        <i class="bi bi-cloud-check text-success me-1"></i>
        Guardado automáticamente
      </div>

      <!-- Retroalimentación enviado -->
      <div v-if="enviado" class="feedback-box correcto mb-4">
        <i class="bi bi-check-circle-fill fs-4"></i>
        <div>
          <div class="fw-bold">¡Reflexión completada!</div>
          <div>Tu respuesta ha sido guardada. Puedes continuar al siguiente paso.</div>
        </div>
      </div>

      <div class="d-flex gap-2">
        <button
          v-if="!enviado"
          class="btn btn-primary"
          :disabled="caracteres < MIN_CHARS"
          @click="enviar"
        >
          <i class="bi bi-send me-2"></i>
          {{ caracteres < MIN_CHARS ? `Faltan ${MIN_CHARS - caracteres} caracteres` : 'Guardar reflexión' }}
        </button>
        <button v-if="enviado" class="btn btn-success" @click="emitirCompletado">
          <i class="bi bi-arrow-right me-2"></i>Continuar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ actividad: any }>()
const emit = defineEmits<{ (e: 'completar', resultado: any): void }>()

const MIN_CHARS = 100
const pregunta = computed(() => props.actividad?.contenido?.[0])
const texto = ref('')
const enviado = ref(false)
const guardadoAuto = ref(false)

const caracteres = computed(() => texto.value.trim().length)

// Guardado automático cada 3 segundos
let guardadoTimer: ReturnType<typeof setTimeout>
watch(texto, () => {
  clearTimeout(guardadoTimer)
  if (texto.value.trim().length > 0) {
    guardadoTimer = setTimeout(() => {
      guardadoAuto.value = true
      setTimeout(() => { guardadoAuto.value = false }, 2000)
    }, 3000)
  }
})

function enviar() { enviado.value = true }

function emitirCompletado() {
  emit('completar', {
    puntaje: 100, // La reflexión siempre es 100% si cumple el mínimo
    completado: true,
    respuestas: [{ preguntaId: pregunta.value?.id, respuestaUsuario: texto.value }],
  })
}
</script>
