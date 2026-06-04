<!-- components/ActivityArrastrar.vue -->
<!-- Actividad de arrastrar y clasificar con HTML5 Drag and Drop API -->
<template>
  <div class="activity-container">
    <div class="activity-header">
      <span class="activity-tipo-badge">Arrastrar y clasificar</span>
      <h2 class="fw-bold mb-1" style="font-size:1.2rem;">{{ actividad.titulo }}</h2>
      <p class="text-muted mb-0">{{ actividad.instrucciones }}</p>
    </div>

    <!-- Resultado -->
    <div v-if="verificado">
      <div class="feedback-box mb-4" :class="puntaje >= 70 ? 'correcto' : puntaje >= 50 ? 'parcial' : 'incorrecto'">
        <i class="bi fs-4" :class="puntaje >= 70 ? 'bi-check-circle-fill' : 'bi-exclamation-circle-fill'"></i>
        <div>
          <div class="fw-bold">Puntaje: {{ puntaje }}%</div>
          <div>{{ aciertos }} de {{ items.length }} correctos.</div>
        </div>
      </div>
      <button class="btn btn-outline-primary me-2" @click="reiniciar">
        <i class="bi bi-arrow-counterclockwise me-2"></i>Reintentar
      </button>
    </div>

    <!-- Área de arrastre -->
    <div v-if="!verificado || true">
      <!-- Items disponibles (sin clasificar) -->
      <div v-if="itemsSinClasificar.length > 0" class="mb-3">
        <div class="text-muted-sm fw-semibold mb-2">Elementos por clasificar:</div>
        <div class="d-flex flex-wrap gap-2 p-3 rounded-xl" style="background:#f8faff;border:2px dashed #dee2e6;min-height:52px;">
          <div
            v-for="item in itemsSinClasificar"
            :key="item.id"
            class="draggable-item"
            :class="{ dragging: arrastrando === item.id }"
            draggable="true"
            @dragstart="onDragStart(item.id)"
            @dragend="arrastrando = null"
          >
            {{ item.enunciado }}
          </div>
        </div>
      </div>

      <!-- Columnas de clasificación -->
      <div class="drag-container">
        <div
          v-for="categoria in categorias"
          :key="categoria"
          class="drop-zone"
          :class="{ 'drag-over': sobreZona === categoria }"
          @dragover.prevent="sobreZona = categoria"
          @dragleave="sobreZona = null"
          @drop="onDrop(categoria)"
        >
          <div class="drop-zone-title mb-2">
            <i class="bi bi-folder2-open me-2"></i>{{ categoria }}
          </div>
          <div class="d-flex flex-wrap gap-2 min-height">
            <div
              v-for="item in itemsEnZona(categoria)"
              :key="item.id"
              class="draggable-item"
              :class="verificado ? (item.respuestaCorrecta === categoria ? 'correcto' : 'incorrecto') : ''"
              draggable="true"
              @dragstart="onDragStart(item.id)"
              @dragend="arrastrando = null"
            >
              {{ item.enunciado }}
              <i v-if="verificado" class="bi ms-1"
                :class="item.respuestaCorrecta === categoria ? 'bi-check-circle-fill' : 'bi-x-circle-fill'"></i>
            </div>
            <div v-if="itemsEnZona(categoria).length === 0" class="text-muted-sm" style="font-size:.8rem;">
              Arrastra elementos aquí
            </div>
          </div>
        </div>
      </div>

      <div class="d-flex gap-2 mt-3">
        <button
          v-if="!verificado"
          class="btn btn-primary"
          :disabled="itemsSinClasificar.length > 0"
          @click="verificar"
        >
          <i class="bi bi-check-lg me-2"></i>Verificar clasificación
        </button>
        <button v-if="verificado && puntaje >= 70" class="btn btn-success" @click="emitirCompletado">
          <i class="bi bi-arrow-right me-2"></i>Continuar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ actividad: any }>()
const emit = defineEmits<{ (e: 'completar', resultado: any): void }>()

const items = computed(() => props.actividad?.contenido || [])

// Obtener categorías únicas de las respuestas correctas
const categorias = computed(() => {
  const cats = new Set(items.value.map((i: any) => i.respuestaCorrecta))
  return Array.from(cats) as string[]
})

// Estado: mapa de itemId → categoría donde fue colocado (null = sin clasificar)
const clasificacion = ref<Record<string, string | null>>({})
const arrastrando = ref<string | null>(null)
const sobreZona = ref<string | null>(null)
const verificado = ref(false)

// Inicializar clasificación
watch(items, () => {
  clasificacion.value = Object.fromEntries(items.value.map((i: any) => [i.id, null]))
}, { immediate: true })

const itemsSinClasificar = computed(() =>
  items.value.filter((i: any) => clasificacion.value[i.id] === null)
)

function itemsEnZona(categoria: string) {
  return items.value.filter((i: any) => clasificacion.value[i.id] === categoria)
}

function onDragStart(id: string) {
  arrastrando.value = id
}

function onDrop(categoria: string) {
  if (arrastrando.value) {
    clasificacion.value[arrastrando.value] = categoria
    arrastrando.value = null
    sobreZona.value = null
  }
}

const aciertos = computed(() =>
  items.value.filter((i: any) => clasificacion.value[i.id] === i.respuestaCorrecta).length
)

const puntaje = computed(() =>
  items.value.length > 0 ? Math.round((aciertos.value / items.value.length) * 100) : 0
)

function verificar() {
  verificado.value = true
}

function reiniciar() {
  clasificacion.value = Object.fromEntries(items.value.map((i: any) => [i.id, null]))
  verificado.value = false
}

function emitirCompletado() {
  emit('completar', {
    puntaje: puntaje.value,
    completado: puntaje.value >= 70,
    respuestas: items.value.map((i: any) => ({
      preguntaId: i.id,
      respuestaUsuario: clasificacion.value[i.id],
    })),
  })
}
</script>
