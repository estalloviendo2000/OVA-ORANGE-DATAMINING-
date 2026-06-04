<!-- components/ArbolDecisionVisual.vue -->
<!-- Visualizador de árbol de decisión con SVG, nodos clickeables y animación de ruta -->
<template>
  <div class="activity-container">
    <div class="activity-header">
      <span class="activity-tipo-badge">Árbol de Decisión</span>
      <h2 class="fw-bold mb-1" style="font-size:1.2rem;">Visualizador de Árbol de Decisión</h2>
      <p class="text-muted mb-0">Haz clic en un nodo para ver su información. Haz clic en una hoja para resaltar la ruta.</p>
    </div>

    <!-- Árbol de ejemplo: Predicción de Diabetes -->
    <div class="arbol-container" style="min-height:340px;">
      <svg width="100%" :viewBox="`0 0 ${svgW} ${svgH}`" style="overflow:visible;">
        <!-- Líneas de conexión -->
        <g>
          <line v-for="link in links" :key="link.id"
            :x1="link.x1" :y1="link.y1" :x2="link.x2" :y2="link.y2"
            stroke="#dee2e6" stroke-width="2"
            :stroke="rutaResaltada.includes(link.id) ? '#ffc107' : '#dee2e6'"
            :stroke-width="rutaResaltada.includes(link.id) ? 3 : 2"
          />
          <!-- Etiquetas de ramas -->
          <text v-for="link in links" :key="'l'+link.id"
            :x="(link.x1 + link.x2) / 2" :y="(link.y1 + link.y2) / 2 - 6"
            text-anchor="middle" font-size="10" fill="#6c757d" font-weight="600"
          >{{ link.label }}</text>
        </g>

        <!-- Nodos -->
        <g v-for="nodo in nodos" :key="nodo.id"
          @click="seleccionarNodo(nodo)"
          style="cursor:pointer;"
        >
          <!-- Caja del nodo -->
          <rect
            :x="nodo.x - nodo.w/2" :y="nodo.y - 24"
            :width="nodo.w" height="48"
            rx="8" ry="8"
            :fill="getNodoFill(nodo)"
            :stroke="rutaResaltada.includes(nodo.id) ? '#ffc107' : getNodoBorde(nodo)"
            :stroke-width="rutaResaltada.includes(nodo.id) ? 3 : 1.5"
          />
          <!-- Texto del nodo -->
          <text :x="nodo.x" :y="nodo.y - 6" text-anchor="middle"
            font-size="11" font-weight="700"
            :fill="nodo.tipo === 'hoja' ? 'white' : '#212529'"
          >{{ nodo.pregunta }}</text>
          <text v-if="nodo.distribucion" :x="nodo.x" :y="nodo.y + 10" text-anchor="middle"
            font-size="10" :fill="nodo.tipo === 'hoja' ? 'rgba(255,255,255,.85)' : '#6c757d'"
          >{{ nodo.distribucion }}</text>
        </g>
      </svg>
    </div>

    <!-- Panel de información del nodo seleccionado -->
    <div v-if="nodoSeleccionado" class="mt-3 p-4 rounded-xl" style="background:#f0f4ff;border:1px solid #b6ccfe;">
      <div class="d-flex align-items-start gap-3">
        <div class="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
          style="width:40px;height:40px;"
          :style="nodoSeleccionado.tipo === 'hoja' ? 'background:#198754;color:white;' : 'background:#0d6efd;color:white;'"
        >
          <i :class="nodoSeleccionado.tipo === 'hoja' ? 'bi bi-circle-fill' : 'bi bi-diamond-fill'"></i>
        </div>
        <div>
          <div class="fw-bold">{{ nodoSeleccionado.tipo === 'raiz' ? 'Nodo Raíz' : nodoSeleccionado.tipo === 'interno' ? 'Nodo Interno' : 'Hoja' }}</div>
          <div class="fw-semibold">{{ nodoSeleccionado.pregunta }}</div>
          <div class="text-muted-sm mt-1">{{ nodoSeleccionado.descripcion }}</div>
          <div v-if="nodoSeleccionado.distribucion" class="mt-1">
            <span class="badge bg-primary">{{ nodoSeleccionado.distribucion }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Leyenda -->
    <div class="d-flex flex-wrap gap-3 mt-3">
      <div class="d-flex align-items-center gap-2">
        <div style="width:16px;height:16px;background:#e8f0fe;border:2px solid #b6ccfe;border-radius:4px;"></div>
        <small class="text-muted">Nodo de decisión</small>
      </div>
      <div class="d-flex align-items-center gap-2">
        <div style="width:16px;height:16px;background:#198754;border-radius:4px;"></div>
        <small class="text-muted">Hoja: clase predicha</small>
      </div>
      <div class="d-flex align-items-center gap-2">
        <div style="width:16px;height:16px;background:#ffc107;border-radius:4px;"></div>
        <small class="text-muted">Ruta resaltada</small>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ actividad?: any }>()

const svgW = 700
const svgH = 320

// Definición del árbol de diabetes
const nodos = [
  { id: 'raiz', tipo: 'raiz', pregunta: 'Glucosa > 120?', distribucion: '(500 muestras)', x: 350, y: 50, w: 150,
    descripcion: 'Primera división: el nivel de glucosa es el atributo más discriminativo según Information Gain.' },
  { id: 'n1', tipo: 'interno', pregunta: 'IMC > 30?', distribucion: '(280 muestras)', x: 175, y: 150, w: 140,
    descripcion: 'Para pacientes con glucosa ≤ 120, el IMC ayuda a discriminar mejor.' },
  { id: 'n2', tipo: 'interno', pregunta: 'Edad > 45?', distribucion: '(220 muestras)', x: 525, y: 150, w: 140,
    descripcion: 'Para pacientes con glucosa > 120, la edad es el siguiente predictor más relevante.' },
  { id: 'h1', tipo: 'hoja', pregunta: 'Sano', distribucion: '88% (190)', x: 90, y: 260, w: 100,
    descripcion: 'Glucosa ≤ 120 e IMC ≤ 30 → Muy probablemente sano. 88% de los casos que llegan aquí son sanos.' },
  { id: 'h2', tipo: 'hoja', pregunta: 'Diabético', distribucion: '71% (90)', x: 260, y: 260, w: 110,
    descripcion: 'Glucosa ≤ 120 pero IMC > 30 → Mayor riesgo. 71% clasificados como diabéticos.' },
  { id: 'h3', tipo: 'hoja', pregunta: 'Diabético', distribucion: '85% (140)', x: 440, y: 260, w: 110,
    descripcion: 'Glucosa > 120 y Edad ≤ 45 → Riesgo alto. 85% diabéticos en este grupo.' },
  { id: 'h4', tipo: 'hoja', pregunta: 'Diabético', distribucion: '94% (80)', x: 615, y: 260, w: 110,
    descripcion: 'Glucosa > 120 y Edad > 45 → Máximo riesgo. 94% de estos casos son diabéticos.' },
]

const links = [
  { id: 'l1', x1: 350, y1: 74, x2: 175, y2: 126, label: 'No (≤120)' },
  { id: 'l2', x1: 350, y1: 74, x2: 525, y2: 126, label: 'Sí (>120)' },
  { id: 'l3', x1: 175, y1: 174, x2: 90, y2: 236, label: 'No (≤30)' },
  { id: 'l4', x1: 175, y1: 174, x2: 260, y2: 236, label: 'Sí (>30)' },
  { id: 'l5', x1: 525, y1: 174, x2: 440, y2: 236, label: 'No (≤45)' },
  { id: 'l6', x1: 525, y1: 174, x2: 615, y2: 236, label: 'Sí (>45)' },
]

// Rutas por hoja (qué nodos y links resaltar)
const rutas: Record<string, string[]> = {
  h1: ['raiz', 'l1', 'n1', 'l3', 'h1'],
  h2: ['raiz', 'l1', 'n1', 'l4', 'h2'],
  h3: ['raiz', 'l2', 'n2', 'l5', 'h3'],
  h4: ['raiz', 'l2', 'n2', 'l6', 'h4'],
}

const nodoSeleccionado = ref<any>(null)
const rutaResaltada = ref<string[]>([])

function seleccionarNodo(nodo: any) {
  nodoSeleccionado.value = nodo
  if (nodo.tipo === 'hoja') {
    rutaResaltada.value = rutas[nodo.id] || []
  } else {
    rutaResaltada.value = []
  }
}

function getNodoFill(nodo: any) {
  if (nodo.tipo === 'hoja') {
    return nodo.pregunta === 'Sano' ? '#198754' : '#dc3545'
  }
  return '#e8f0fe'
}

function getNodoBorde(nodo: any) {
  if (nodo.tipo === 'hoja') return 'transparent'
  return '#b6ccfe'
}
</script>
