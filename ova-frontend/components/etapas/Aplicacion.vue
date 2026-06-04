<!-- components/etapas/Aplicacion.vue -->
<template>
  <div class="apl-wrapper">

    <!-- ═══ ELEMENTO 3: Limpieza de Tabla ═══ -->
    <template v-if="elemId === 3">
      <AplicacionE3 @completar="onE3Completar"/>
    </template>

    <!-- ═══ ELEMENTO 2: Escenarios de Variable Objetivo ═══ -->
    <template v-else-if="elemId === 2">
      <template v-if="!mostrarResultadosE2">
        <!-- Topbar -->
        <div class="apl-topbar">
          <div style="flex:1">
            <div class="apl-label">Escenario {{ escenarioIdx + 1 }} de {{ scenariosE2.length }}</div>
            <div class="apl-track"><div class="apl-fill" :style="{ width: ((escenarioIdx)/scenariosE2.length*100)+'%' }"></div></div>
          </div>
          <div class="apl-dots">
            <div v-for="(_,i) in scenariosE2" :key="i" class="apl-dot"
              :class="{ 'apl-dot--done': i < escenarioIdx, 'apl-dot--active': i === escenarioIdx }"></div>
          </div>
        </div>

        <!-- Escenario card -->
        <div class="apl-scenario-card">
          <div class="apl-context">
            <i class="bi bi-building-fill me-2 text-primary"></i>
            <strong>Contexto: </strong>{{ sc.contexto }}
          </div>
          <p class="apl-instruct">Haz clic en la columna que crees que es la <strong>variable objetivo</strong>:</p>

          <!-- Tabla interactiva -->
          <div class="apl-table-wrap">
            <div v-for="col in sc.columnas" :key="col"
              class="apl-col-card"
              :class="getColClass(col)"
              @click="seleccionarColumna(col)">
              <div class="apl-col-name">{{ col }}</div>
              <div class="apl-col-icon">
                <i v-if="colSeleccionada === col && colSeleccionada === sc.correcta" class="bi bi-check-circle-fill text-success"></i>
                <i v-else-if="colSeleccionada === col && colSeleccionada !== sc.correcta" class="bi bi-x-circle-fill text-danger"></i>
                <i v-else class="bi bi-table text-muted"></i>
              </div>
              <div v-if="colSeleccionada && col === sc.correcta" class="apl-col-badge">Variable Objetivo 🎯</div>
            </div>
          </div>

          <!-- Feedback -->
          <transition name="fade">
            <div v-if="colSeleccionada" class="apl-feedback"
              :class="colSeleccionada === sc.correcta ? 'apl-feedback--ok' : 'apl-feedback--fail'">
              <i :class="colSeleccionada === sc.correcta ? 'bi bi-check-circle-fill' : 'bi bi-x-circle-fill'" class="me-2"></i>
              <span v-if="colSeleccionada === sc.correcta">{{ sc.explicacion }}</span>
              <span v-else>Esa no es la correcta. Sigue intentando — piensa cuál es la que el modelo <em>predice</em>.</span>
            </div>
          </transition>

          <div class="apl-nav-row" v-if="colSeleccionada === sc.correcta">
            <button class="apl-btn-next" :id="`btn-siguiente-escenario-${escenarioIdx}`" @click="siguienteEscenario">
              <span v-if="escenarioIdx < scenariosE2.length - 1">Siguiente escenario <i class="bi bi-arrow-right ms-1"></i></span>
              <span v-else>Ver resultados <i class="bi bi-bar-chart-fill ms-1"></i></span>
            </button>
          </div>
        </div>
      </template>

      <!-- Resultados E2 -->
      <div v-else class="apl-results">
        <div class="apl-results-icon">🎯</div>
        <h2 class="apl-results-title">¡Completaste todos los escenarios!</h2>
        <div class="apl-score-box">
          <div class="apl-score-big">{{ aciertosE2 }}</div>
          <div class="apl-score-label">de {{ scenariosE2.length }} correctos a la primera</div>
        </div>
        <p class="apl-results-msg">{{ mensajeE2 }}</p>
        <button class="apl-btn-continuar" id="btn-ir-sintesis" :disabled="guardando" @click="guardarIrSintesis">
          <i class="bi bi-diagram-3-fill me-2"></i>
          <span v-if="!guardando">Continuar a Síntesis</span>
          <span v-else>Guardando...</span>
        </button>
      </div>
    </template>

    <!-- ═══ ELEMENTO 1: Drag & Drop Tipos de Atributos ═══ -->
    <template v-else>
      <div class="apl-e1-header">
        <div class="apl-badge-e1"><i class="bi bi-gear-fill me-2"></i>Aplicación — Clasificación de Atributos</div>
        <h1 class="apl-e1-title">Arrastra cada atributo a su categoría</h1>
        <p class="apl-e1-sub">Clasifica los 10 atributos entre Numérico y Categórico</p>
      </div>

      <div v-if="!verificadoE1">
        <!-- Banco de chips -->
        <div class="apl-banco" @dragover.prevent @drop="dropEnBanco">
          <div class="apl-banco-title">Atributos sin clasificar ({{ banco.length }})</div>
          <div class="apl-banco-chips">
            <div v-for="item in banco" :key="item.id"
              class="apl-chip" draggable="true"
              @dragstart="startDrag(item, 'banco')" @click="clickChip(item)">
              {{ item.label }}
            </div>
            <div v-if="banco.length === 0" class="apl-banco-empty">
              <i class="bi bi-check-all text-success me-1"></i>¡Todos clasificados!
            </div>
          </div>
        </div>

        <!-- Zonas -->
        <div class="apl-zones">
          <div class="apl-zone apl-zone--num"
            @dragover.prevent="sobreZona = 'num'" @dragleave="sobreZona = null"
            @drop="dropEnZona('num')" :class="{ 'apl-zone--hover': sobreZona === 'num' }">
            <div class="apl-zone-title"><i class="bi bi-123 me-2"></i>NUMÉRICO</div>
            <div class="apl-zone-chips">
              <div v-for="item in zonaNum" :key="item.id"
                class="apl-chip apl-chip--num" @click="devolverAlBanco(item,'num')">
                {{ item.label }}
              </div>
            </div>
          </div>
          <div class="apl-zone apl-zone--cat"
            @dragover.prevent="sobreZona = 'cat'" @dragleave="sobreZona = null"
            @drop="dropEnZona('cat')" :class="{ 'apl-zone--hover': sobreZona === 'cat' }">
            <div class="apl-zone-title"><i class="bi bi-tag-fill me-2"></i>CATEGÓRICO</div>
            <div class="apl-zone-chips">
              <div v-for="item in zonaNum.length + zonaCat.length > 0 ? zonaCat : []" :key="item.id"
                class="apl-chip apl-chip--cat" @click="devolverAlBanco(item,'cat')">
                {{ item.label }}
              </div>
            </div>
          </div>
        </div>

        <div class="text-center mt-4">
          <button class="apl-btn-verificar" :disabled="banco.length > 0" id="btn-verificar-e1" @click="verificarE1">
            <i class="bi bi-check-lg me-2"></i>Verificar clasificación
          </button>
        </div>
      </div>

      <!-- Resultado E1 -->
      <div v-else class="apl-results">
        <div class="apl-results-icon">{{ aciertosE1 >= 8 ? '🌟' : '📚' }}</div>
        <h2 class="apl-results-title">{{ aciertosE1 }}/{{ itemsE1.length }} correctos</h2>
        <p class="apl-results-msg">{{ aciertosE1 >= 8 ? '¡Excelente dominio de la clasificación!' : 'Revisa los conceptos y vuelve a intentarlo.' }}</p>
        <div class="d-flex gap-3 justify-content-center flex-wrap">
          <button class="apl-btn-reiniciar" @click="reiniciarE1"><i class="bi bi-arrow-counterclockwise me-1"></i>Reiniciar</button>
          <button class="apl-btn-continuar" id="btn-e1-ir-sintesis" :disabled="guardando" @click="guardarIrSintesis">
            <i class="bi bi-diagram-3-fill me-2"></i><span v-if="!guardando">Continuar a Síntesis</span><span v-else>Guardando...</span>
          </button>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import AplicacionE3 from './AplicacionE3.vue'

const emit = defineEmits<{ (e: 'completar', p: { puntaje: number; respuestas: any[]; completado: boolean }): void }>()
const route = useRoute()
const progressStore = useProgressStore()
const elemId = computed(() => Number(route.params.elemId))
const guardando = ref(false)

// ─── E2: Variable Objetivo ────────────────────────────────
interface Scenario { id: number; contexto: string; columnas: string[]; correcta: string; explicacion: string }

const scenariosE2: Scenario[] = [
  { id: 1, contexto: 'Un hospital quiere predecir si un paciente desarrollará diabetes.', columnas: ['edad', 'peso_kg', 'presion_arterial', 'nivel_glucosa', 'tiene_diabetes'], correcta: 'tiene_diabetes', explicacion: "¡Correcto! 'tiene_diabetes' es lo que el hospital quiere predecir. Las demás columnas son las pistas que el modelo usa." },
  { id: 2, contexto: 'Una empresa quiere saber si un cliente va a cancelar su suscripción.', columnas: ['edad_cliente', 'meses_suscrito', 'quejas_registradas', 'uso_mensual', 'canceló_servicio'], correcta: 'canceló_servicio', explicacion: "¡Correcto! 'canceló_servicio' es el resultado que la empresa necesita predecir para tomar decisiones." },
  { id: 3, contexto: 'Un colegio quiere predecir qué estudiantes necesitan apoyo extra.', columnas: ['horas_estudio', 'asistencia_pct', 'nota_anterior', 'participacion', 'necesita_apoyo'], correcta: 'necesita_apoyo', explicacion: "¡Correcto! 'necesita_apoyo' es el objetivo del modelo: identificar quién necesita ayuda." },
]

const escenarioIdx = ref(0)
const colSeleccionada = ref<string | null>(null)
const intentosFallidos = ref(0)
const aciertosE2 = ref(0)
const mostrarResultadosE2 = ref(false)

const sc = computed(() => scenariosE2[escenarioIdx.value])

const mensajeE2 = computed(() => {
  const a = aciertosE2.value
  if (a === 3) return '¡Perfecto! Identificaste la variable objetivo en todos los escenarios a la primera.'
  if (a >= 2) return '¡Muy bien! Tienes buen ojo para identificar la variable objetivo.'
  return 'Sigue practicando. La variable objetivo siempre es lo que el modelo intenta predecir.'
})

function getColClass(col: string) {
  if (!colSeleccionada.value) return ''
  if (col === sc.value.correcta) return 'apl-col-card--correct'
  if (col === colSeleccionada.value) return 'apl-col-card--wrong'
  return ''
}

function seleccionarColumna(col: string) {
  if (colSeleccionada.value === sc.value.correcta) return
  colSeleccionada.value = col
  if (col !== sc.value.correcta) intentosFallidos.value++
}

function siguienteEscenario() {
  if (intentosFallidos.value === 0) aciertosE2.value++
  if (escenarioIdx.value < scenariosE2.length - 1) {
    escenarioIdx.value++
    colSeleccionada.value = null
    intentosFallidos.value = 0
  } else {
    if (intentosFallidos.value === 0) aciertosE2.value++
    mostrarResultadosE2.value = true
  }
}

// ─── E1: Tipos de Atributos ───────────────────────────────
interface Item { id: string; label: string; correcta: 'num' | 'cat' }

const itemsE1: Item[] = [
  { id: 'a1', label: 'Edad (años)', correcta: 'num' },
  { id: 'a2', label: 'Ciudad de origen', correcta: 'cat' },
  { id: 'a3', label: 'Temperatura (°C)', correcta: 'num' },
  { id: 'a4', label: 'Estado civil', correcta: 'cat' },
  { id: 'a5', label: 'Precio ($)', correcta: 'num' },
  { id: 'a6', label: 'Color favorito', correcta: 'cat' },
  { id: 'a7', label: 'Nota del examen', correcta: 'num' },
  { id: 'a8', label: 'País de nacimiento', correcta: 'cat' },
  { id: 'a9', label: 'Peso (kg)', correcta: 'num' },
  { id: 'a10', label: 'Género', correcta: 'cat' },
]

const banco = ref<Item[]>([...itemsE1])
const zonaNum = ref<Item[]>([])
const zonaCat = ref<Item[]>([])
const dragItem = ref<Item | null>(null)
const dragFrom = ref<'banco' | 'num' | 'cat' | null>(null)
const sobreZona = ref<string | null>(null)
const verificadoE1 = ref(false)
const aciertosE1 = computed(() =>
  [...zonaNum.value.filter(i => i.correcta === 'num'), ...zonaCat.value.filter(i => i.correcta === 'cat')].length
)

function startDrag(item: Item, from: 'banco' | 'num' | 'cat') {
  dragItem.value = item; dragFrom.value = from
}
function dropEnZona(zona: 'num' | 'cat') {
  if (!dragItem.value) return
  removeFromAll(dragItem.value.id)
  if (zona === 'num') zonaNum.value.push(dragItem.value)
  else zonaCat.value.push(dragItem.value)
  dragItem.value = null; sobreZona.value = null
}
function dropEnBanco() {
  if (!dragItem.value || dragFrom.value === 'banco') return
  removeFromAll(dragItem.value.id)
  banco.value.push(dragItem.value)
  dragItem.value = null
}
function removeFromAll(id: string) {
  banco.value = banco.value.filter(i => i.id !== id)
  zonaNum.value = zonaNum.value.filter(i => i.id !== id)
  zonaCat.value = zonaCat.value.filter(i => i.id !== id)
}
function clickChip(item: Item) {
  banco.value = banco.value.filter(i => i.id !== item.id)
  zonaNum.value.push(item)
}
function devolverAlBanco(item: Item, from: 'num' | 'cat') {
  if (from === 'num') zonaNum.value = zonaNum.value.filter(i => i.id !== item.id)
  else zonaCat.value = zonaCat.value.filter(i => i.id !== item.id)
  banco.value.push(item)
}
function verificarE1() { verificadoE1.value = true }
function reiniciarE1() {
  banco.value = [...itemsE1]; zonaNum.value = []; zonaCat.value = []; verificadoE1.value = false
}

// ─── Emitir completado ───────────────────────────────────────────
function guardarIrSintesis() {
  // Sólo emitir: [etapa].vue guarda el progreso y navega
  const puntaje = elemId.value === 2 ? aciertosE2.value : aciertosE1.value
  emit('completar', { puntaje, respuestas: [], completado: true })
}

function onE3Completar(p: { puntaje: number; completado: boolean }) {
  // Sólo emitir: [etapa].vue guarda el progreso y navega
  emit('completar', { puntaje: p.puntaje, respuestas: [], completado: p.completado })
}
</script>

<style scoped>
.apl-wrapper { max-width: 820px; margin: 0 auto; padding-bottom: 40px; }

/* Topbar E2 */
.apl-topbar { display:flex; align-items:center; gap:16px; background:white; border:1px solid #e9ecef; border-radius:14px; padding:14px 20px; margin-bottom:24px; box-shadow:0 2px 8px rgba(0,0,0,.05); }
.apl-label { font-size:.75rem; font-weight:700; color:#6c757d; text-transform:uppercase; letter-spacing:.05em; margin-bottom:6px; }
.apl-track { height:6px; background:#e9ecef; border-radius:50px; overflow:hidden; }
.apl-fill { height:100%; background:linear-gradient(90deg,#6f42c1,#9b59b6); border-radius:50px; transition:width .4s ease; }
.apl-dots { display:flex; gap:6px; }
.apl-dot { width:10px; height:10px; border-radius:50%; background:#dee2e6; transition:all .3s; }
.apl-dot--active { background:#6f42c1; }
.apl-dot--done { background:#6f42c1; opacity:.45; }

/* Scenario card */
.apl-scenario-card { background:white; border-radius:20px; border:1px solid #e9ecef; padding:32px; box-shadow:0 4px 20px rgba(0,0,0,.07); }
.apl-context { background:#f8f9fa; border-radius:10px; padding:14px 18px; margin-bottom:20px; font-size:.95rem; color:#212529; }
.apl-instruct { font-size:.92rem; color:#6c757d; margin-bottom:20px; }

/* Table columns */
.apl-table-wrap { display:flex; flex-wrap:wrap; gap:10px; margin-bottom:20px; }
.apl-col-card {
  flex:1; min-width:100px;
  background:#f8f9fa; border:2px solid #e9ecef;
  border-radius:12px; padding:16px 12px;
  text-align:center; cursor:pointer;
  transition:all .2s ease;
}
.apl-col-card:hover { border-color:#6f42c1; background:#f8f2ff; transform:translateY(-3px); box-shadow:0 4px 12px rgba(111,66,193,.15); }
.apl-col-card--correct { border-color:#198754 !important; background:#d1e7dd !important; }
.apl-col-card--wrong   { border-color:#dc3545 !important; background:#f8d7da !important; }
.apl-col-name { font-size:.82rem; font-weight:700; color:#212529; margin-bottom:8px; word-break:break-all; }
.apl-col-icon { font-size:1.2rem; }
.apl-col-badge { margin-top:8px; background:#6f42c1; color:white; border-radius:6px; font-size:.7rem; font-weight:700; padding:3px 8px; display:inline-block; }

/* Feedback */
.apl-feedback { display:flex; align-items:flex-start; gap:10px; border-radius:12px; padding:14px 18px; font-size:.9rem; font-weight:500; margin-bottom:20px; }
.apl-feedback--ok   { background:#d1e7dd; color:#0a3622; border:1px solid #a3cfbb; }
.apl-feedback--fail { background:#f8d7da; color:#58151c; border:1px solid #f1aeb5; }

.apl-nav-row { display:flex; justify-content:flex-end; }
.apl-btn-next { background:linear-gradient(135deg,#6f42c1,#5a32a3); color:white; border:none; padding:12px 28px; border-radius:12px; font-weight:700; cursor:pointer; transition:all .2s; display:inline-flex; align-items:center; }
.apl-btn-next:hover { transform:translateY(-2px); box-shadow:0 6px 18px rgba(111,66,193,.35); }

/* Results */
.apl-results { text-align:center; padding:40px 20px; }
.apl-results-icon { font-size:3.5rem; margin-bottom:16px; }
.apl-results-title { font-size:1.5rem; font-weight:800; color:#1a202c; margin-bottom:16px; }
.apl-score-box { display:inline-flex; flex-direction:column; align-items:center; background:#f3e9ff; border:2px solid #c4b5fd; border-radius:16px; padding:20px 40px; margin-bottom:20px; }
.apl-score-big { font-size:3.5rem; font-weight:900; color:#6f42c1; line-height:1; }
.apl-score-label { font-size:.85rem; color:#6c757d; font-weight:600; }
.apl-results-msg { color:#6c757d; max-width:500px; margin:0 auto 28px; font-size:.95rem; }
.apl-btn-continuar { background:linear-gradient(135deg,#6f42c1,#5a32a3); color:white; border:none; padding:14px 36px; border-radius:14px; font-weight:700; font-size:.95rem; cursor:pointer; transition:all .25s; box-shadow:0 6px 20px rgba(111,66,193,.35); display:inline-flex; align-items:center; }
.apl-btn-continuar:hover:not(:disabled) { transform:translateY(-3px); box-shadow:0 10px 28px rgba(111,66,193,.45); }
.apl-btn-continuar:disabled { opacity:.5; cursor:not-allowed; }
.apl-btn-reiniciar { background:transparent; border:2px solid #dee2e6; color:#6c757d; padding:13px 24px; border-radius:14px; font-weight:600; cursor:pointer; transition:all .2s; }
.apl-btn-reiniciar:hover { border-color:#6c757d; color:#212529; }

/* E1 Drag & Drop */
.apl-e1-header { text-align:center; margin-bottom:32px; }
.apl-badge-e1 { display:inline-flex; align-items:center; background:#e7f1ff; color:#0d6efd; padding:6px 18px; border-radius:50px; font-size:.78rem; font-weight:700; margin-bottom:14px; }
.apl-e1-title { font-size:1.5rem; font-weight:800; color:#1a202c; margin-bottom:8px; }
.apl-e1-sub { color:#6c757d; font-size:.9rem; }
.apl-banco { background:#f8f9fa; border:2px dashed #dee2e6; border-radius:16px; padding:20px; margin-bottom:20px; }
.apl-banco-title { font-size:.78rem; font-weight:700; color:#6c757d; text-transform:uppercase; margin-bottom:12px; }
.apl-banco-chips { display:flex; flex-wrap:wrap; gap:8px; min-height:44px; }
.apl-banco-empty { color:#198754; font-size:.88rem; font-weight:600; }
.apl-chip { padding:8px 16px; border-radius:50px; font-size:.84rem; font-weight:600; background:white; border:2px solid #dee2e6; cursor:grab; transition:all .2s; color:#212529; }
.apl-chip:hover { border-color:#0d6efd; color:#0d6efd; }
.apl-chip--num { background:#dbeafe; border-color:#93c5fd; color:#1d4ed8; }
.apl-chip--cat { background:#ffe8d6; border-color:#fdba74; color:#c2410c; }
.apl-zones { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
@media(max-width:580px){ .apl-zones { grid-template-columns:1fr; } }
.apl-zone { background:white; border:2px dashed #dee2e6; border-radius:16px; padding:20px; min-height:140px; transition:border-color .2s; }
.apl-zone--num { border-color:#93c5fd; }
.apl-zone--cat { border-color:#fdba74; }
.apl-zone--hover { box-shadow:0 0 0 4px rgba(13,110,253,.12); }
.apl-zone-title { font-size:.8rem; font-weight:800; text-transform:uppercase; letter-spacing:.06em; margin-bottom:12px; }
.apl-zone--num .apl-zone-title { color:#0d6efd; }
.apl-zone--cat .apl-zone-title { color:#fd7e14; }
.apl-zone-chips { display:flex; flex-wrap:wrap; gap:8px; }
.apl-btn-verificar { background:linear-gradient(135deg,#198754,#146c43); color:white; border:none; padding:14px 36px; border-radius:14px; font-weight:700; font-size:.95rem; cursor:pointer; transition:all .25s; box-shadow:0 6px 18px rgba(25,135,84,.3); }
.apl-btn-verificar:disabled { opacity:.4; cursor:not-allowed; }
.apl-btn-verificar:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 8px 24px rgba(25,135,84,.4); }

/* Transitions */
.fade-enter-active { animation: fadeUp .4s ease; }
@keyframes fadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
</style>
