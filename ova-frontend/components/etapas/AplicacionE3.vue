<!-- components/etapas/AplicacionE3.vue -->
<!-- Actividad: Simulación de Orange Data Mining — Selecciona atributos relevantes -->
<template>
  <div class="e3-wrapper">

    <!-- ── HEADER ── -->
    <div class="e3-header">
      <div class="e3-badge">
        <i class="bi bi-gear-fill me-2"></i>Aplicación — Competencia 1 · Elemento 3
      </div>
      <h1 class="e3-title">Selecciona los atributos relevantes</h1>
      <p class="e3-subtitle">
        Trabajas en <strong>Orange Data Mining</strong>. Revisa la tabla de datos y
        marca con el checkbox los atributos que son <strong>relevantes</strong>
        para predecir si un estudiante
        <span class="e3-target-badge"><i class="bi bi-bullseye me-1"></i>aprobado</span>.
      </p>
    </div>

    <!-- ── ORANGE PANEL ── -->
    <div class="e3-orange-panel">

      <!-- Window titlebar simulation -->
      <div class="e3-titlebar">
        <div class="e3-titlebar-dots">
          <span class="e3-dot-r"></span>
          <span class="e3-dot-y"></span>
          <span class="e3-dot-g"></span>
        </div>
        <div class="e3-titlebar-title">
          <i class="bi bi-table me-2"></i>Select Columns — Orange Data Mining
        </div>
        <div></div>
      </div>

      <!-- Type legend -->
      <div class="e3-type-legend">
        <div class="e3-type-item">
          <span class="e3-ico-num">#</span>
          <span>Numérico</span>
        </div>
        <div class="e3-type-item">
          <span class="e3-ico-cat">C</span>
          <span>Categórico</span>
        </div>
        <div class="e3-type-sep"></div>
        <div class="e3-type-item">
          <i class="bi bi-check2-square text-primary"></i>
          <span>= relevante para el árbol</span>
        </div>
        <div class="e3-type-item">
          <i class="bi bi-bullseye text-primary"></i>
          <span>= variable objetivo (no tocar)</span>
        </div>
      </div>

      <!-- Scrollable table -->
      <div class="e3-table-scroll">
        <table class="e3-table">
          <thead>
            <tr>
              <th class="e3-th e3-th-sel">Selec.</th>
              <th class="e3-th e3-th-type">Tipo</th>
              <th class="e3-th e3-th-name">Atributo</th>
              <th class="e3-th e3-th-role">Rol</th>
              <th v-for="row in sampleRows" :key="row.id" class="e3-th e3-th-data">
                {{ row.nombre_display }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="col in columns"
              :key="col.id"
              class="e3-tr"
              :class="getRowClass(col)"
              @click="toggleCol(col)"
            >
              <!-- Checkbox -->
              <td class="e3-td e3-td-sel">
                <div v-if="col.isTarget" class="e3-target-mark">
                  <i class="bi bi-bullseye"></i>
                </div>
                <div
                  v-else
                  class="e3-checkbox"
                  :class="{ 'e3-checkbox--on': selectedIds.includes(col.id) }"
                >
                  <i v-if="selectedIds.includes(col.id)" class="bi bi-check2"></i>
                </div>
              </td>

              <!-- Type icon -->
              <td class="e3-td e3-td-type">
                <span v-if="col.type === 'num'" class="e3-ico-num">#</span>
                <span v-else class="e3-ico-cat">C</span>
              </td>

              <!-- Name -->
              <td class="e3-td e3-td-name">
                <span class="e3-attr-name">{{ col.name }}</span>
                <span v-if="col.isTarget" class="e3-target-pill">objetivo</span>
              </td>

              <!-- Role badge -->
              <td class="e3-td e3-td-role">
                <span v-if="col.isTarget" class="e3-badge-role e3-badge-target">target</span>
                <template v-else-if="!verified">
                  <span class="e3-badge-role" :class="selectedIds.includes(col.id) ? 'e3-badge-feature' : 'e3-badge-skip'">
                    {{ selectedIds.includes(col.id) ? 'feature' : 'skip' }}
                  </span>
                </template>
                <template v-else>
                  <span class="e3-badge-role" :class="getVerifiedBadge(col)">
                    {{ getVerifiedLabel(col) }}
                  </span>
                </template>
              </td>

              <!-- Sample data -->
              <td v-for="row in sampleRows" :key="row.id" class="e3-td e3-td-data">
                {{ row[col.id] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- ── FEEDBACK ── -->
      <transition name="fade">
        <div v-if="verified" class="e3-feedback">
          <div v-if="isFullyCorrect" class="e3-fb e3-fb--ok">
            <i class="bi bi-check-circle-fill me-2"></i>
            ¡Perfecto! Seleccionaste exactamente los 4 atributos relevantes para el árbol de decisión.
          </div>
          <div v-else-if="partiallyCorrect" class="e3-fb e3-fb--partial">
            <i class="bi bi-exclamation-circle-fill me-2"></i>
            {{ correctSelected }} de {{ correctCols.length }} relevantes correctos.
            Revisa las filas marcadas en rojo o naranja.
          </div>
          <div v-else class="e3-fb e3-fb--fail">
            <i class="bi bi-x-circle-fill me-2"></i>
            Ninguno correcto aún. Piensa: ¿qué factores influyen en el desempeño académico?
          </div>
          <div class="e3-explanation">
            <i class="bi bi-lightbulb-fill me-2 text-warning"></i>
            <strong>Explicación:</strong>
            <strong>edad</strong>, <strong>nota_matematicas</strong>,
            <strong>horas_estudio</strong> y <strong>promedio_general</strong>
            son indicadores directos del rendimiento. En cambio,
            <strong>nombre</strong> y <strong>ciudad</strong> son identificadores
            sin valor predictivo, y <strong>color_favorito</strong> no tiene
            relación con si un estudiante aprueba o no.
          </div>
        </div>
      </transition>

      <!-- ── ACTIONS ── -->
      <div class="e3-actions">
        <template v-if="!verified">
          <button
            class="e3-btn-verify"
            id="btn-verificar-e3"
            :disabled="selectedIds.length === 0"
            @click="verify"
          >
            <i class="bi bi-check-lg me-2"></i>Verificar selección
          </button>
        </template>
        <template v-else>
          <button class="e3-btn-retry" id="btn-reintentar-e3" @click="retry">
            <i class="bi bi-arrow-counterclockwise me-2"></i>Reintentar
          </button>
          <button class="e3-btn-continue" id="btn-continuar-e3" @click="emitCompletar">
            <i class="bi bi-diagram-3-fill me-2"></i>Continuar a Síntesis
          </button>
        </template>
      </div>
    </div>

    <!-- ── SCORE SUMMARY (post-verify) ── -->
    <transition name="fade">
      <div v-if="verified" class="e3-score-row">
        <div class="e3-score-card" :class="isFullyCorrect ? 'e3-score-card--ok' : 'e3-score-card--warn'">
          <div class="e3-score-num">{{ correctSelected }}</div>
          <div class="e3-score-lbl">de {{ correctCols.length }}<br>correctos</div>
        </div>
        <div class="e3-score-card e3-score-card--err" v-if="wrongSelected > 0">
          <div class="e3-score-num">{{ wrongSelected }}</div>
          <div class="e3-score-lbl">atributo(s)<br>incorrecto(s)</div>
        </div>
        <div class="e3-score-card e3-score-card--miss" v-if="missedCols > 0">
          <div class="e3-score-num">{{ missedCols }}</div>
          <div class="e3-score-lbl">relevante(s)<br>sin marcar</div>
        </div>
      </div>
    </transition>

  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'completar', p: { puntaje: number; completado: boolean }): void }>()

// ── Column definitions ──────────────────────────────────────────────
interface Col {
  id:       string
  name:     string
  type:     'num' | 'cat'
  relevant: boolean
  isTarget: boolean
}

const columns: Col[] = [
  { id: 'nombre',           name: 'nombre',           type: 'cat', relevant: false, isTarget: false },
  { id: 'edad',             name: 'edad',             type: 'num', relevant: true,  isTarget: false },
  { id: 'nota_matematicas', name: 'nota_matematicas', type: 'num', relevant: true,  isTarget: false },
  { id: 'color_favorito',   name: 'color_favorito',   type: 'cat', relevant: false, isTarget: false },
  { id: 'horas_estudio',    name: 'horas_estudio',    type: 'num', relevant: true,  isTarget: false },
  { id: 'ciudad',           name: 'ciudad',           type: 'cat', relevant: false, isTarget: false },
  { id: 'promedio_general', name: 'promedio_general', type: 'num', relevant: true,  isTarget: false },
  { id: 'aprobado',         name: 'aprobado',         type: 'cat', relevant: false, isTarget: true  },
]

const correctCols = columns.filter(c => c.relevant && !c.isTarget)

// ── Sample data rows ────────────────────────────────────────────────
const sampleRows = [
  { id: 1, nombre_display: 'Est. 1', nombre: 'Ana G.',    edad: 18, nota_matematicas: 8.5, color_favorito: 'Azul',     horas_estudio: 6, ciudad: 'Bogotá',   promedio_general: 8.2, aprobado: 'Sí'  },
  { id: 2, nombre_display: 'Est. 2', nombre: 'Luis M.',   edad: 17, nota_matematicas: 5.0, color_favorito: 'Rojo',     horas_estudio: 2, ciudad: 'Cali',     promedio_general: 5.5, aprobado: 'No'  },
  { id: 3, nombre_display: 'Est. 3', nombre: 'Sara L.',   edad: 19, nota_matematicas: 7.8, color_favorito: 'Verde',    horas_estudio: 5, ciudad: 'Medellín', promedio_general: 7.9, aprobado: 'Sí'  },
  { id: 4, nombre_display: 'Est. 4', nombre: 'Pedro R.',  edad: 18, nota_matematicas: 4.2, color_favorito: 'Amarillo', horas_estudio: 1, ciudad: 'Bogotá',   promedio_general: 4.8, aprobado: 'No'  },
  { id: 5, nombre_display: 'Est. 5', nombre: 'María S.',  edad: 20, nota_matematicas: 9.1, color_favorito: 'Azul',     horas_estudio: 7, ciudad: 'Cali',     promedio_general: 9.0, aprobado: 'Sí'  },
] as const

// ── State ───────────────────────────────────────────────────────────
const selectedIds = ref<string[]>([])
const verified    = ref(false)

// ── Derived ─────────────────────────────────────────────────────────
const correctSelected = computed(() =>
  correctCols.filter(c => selectedIds.value.includes(c.id)).length
)
const wrongSelected = computed(() =>
  selectedIds.value.filter(id => {
    const col = columns.find(c => c.id === id)
    return col && !col.relevant
  }).length
)
const missedCols = computed(() =>
  correctCols.filter(c => !selectedIds.value.includes(c.id)).length
)
const isFullyCorrect  = computed(() => correctSelected.value === correctCols.length && wrongSelected.value === 0)
const partiallyCorrect = computed(() => correctSelected.value > 0)

// ── Methods ─────────────────────────────────────────────────────────
function toggleCol(col: Col) {
  if (col.isTarget || verified.value) return
  const i = selectedIds.value.indexOf(col.id)
  if (i >= 0) selectedIds.value.splice(i, 1)
  else selectedIds.value.push(col.id)
}

function verify() {
  verified.value = true
}

function retry() {
  selectedIds.value = []
  verified.value = false
}

function getRowClass(col: Col) {
  if (col.isTarget) return 'e3-tr--target'
  if (!verified.value) return selectedIds.value.includes(col.id) ? 'e3-tr--selected' : ''
  const sel = selectedIds.value.includes(col.id)
  if (col.relevant && sel)   return 'e3-tr--correct'
  if (col.relevant && !sel)  return 'e3-tr--missed'
  if (!col.relevant && sel)  return 'e3-tr--wrong'
  return ''
}

function getVerifiedBadge(col: Col) {
  const sel = selectedIds.value.includes(col.id)
  if (col.relevant && sel)   return 'e3-badge-correct'
  if (!col.relevant && sel)  return 'e3-badge-wrong'
  if (col.relevant && !sel)  return 'e3-badge-missed'
  return 'e3-badge-skip'
}

function getVerifiedLabel(col: Col) {
  const sel = selectedIds.value.includes(col.id)
  if (col.relevant && sel)   return '✓ feature'
  if (!col.relevant && sel)  return '✗ irrelevante'
  if (col.relevant && !sel)  return '! faltaba'
  return 'skip'
}

function emitCompletar() {
  const puntaje = correctSelected.value - wrongSelected.value
  emit('completar', {
    puntaje: Math.max(0, puntaje),
    completado: isFullyCorrect.value || correctSelected.value >= 3,
  })
}
</script>

<style scoped>
/* ── Wrapper ── */
.e3-wrapper {
  max-width: 860px;
  margin: 0 auto;
  padding-bottom: 40px;
  font-family: 'Inter', system-ui, sans-serif;
}

/* ── Header ── */
.e3-header { text-align: center; margin-bottom: 28px; }
.e3-badge {
  display: inline-flex; align-items: center;
  background: #e7f1ff; color: #0d6efd;
  padding: 6px 18px; border-radius: 50px;
  font-size: .78rem; font-weight: 700;
  margin-bottom: 14px; letter-spacing: .03em;
}
.e3-title {
  font-size: 1.55rem; font-weight: 800;
  color: #1a202c; margin-bottom: 10px;
}
.e3-subtitle {
  color: #495057; font-size: .93rem;
  max-width: 600px; margin: 0 auto; line-height: 1.6;
}
.e3-target-badge {
  background: #e7f1ff; color: #0d6efd;
  border: 1.5px solid #93c5fd;
  border-radius: 6px; padding: 2px 10px;
  font-size: .82rem; font-weight: 700;
  display: inline-flex; align-items: center;
}

/* ── Orange Panel ── */
.e3-orange-panel {
  background: #fff;
  border: 1px solid #dee2e6;
  border-radius: 16px;
  box-shadow: 0 6px 28px rgba(0,0,0,.09);
  overflow: hidden;
  margin-bottom: 20px;
}

/* ── Window titlebar ── */
.e3-titlebar {
  background: linear-gradient(135deg, #fd7e14, #e8650a);
  display: flex; align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
}
.e3-titlebar-dots { display: flex; gap: 7px; }
.e3-dot-r { width: 13px; height: 13px; border-radius: 50%; background: #ff5f57; }
.e3-dot-y { width: 13px; height: 13px; border-radius: 50%; background: #febc2e; }
.e3-dot-g { width: 13px; height: 13px; border-radius: 50%; background: #28c840; }
.e3-titlebar-title {
  color: white; font-size: .82rem; font-weight: 700;
  letter-spacing: .04em;
}

/* ── Type legend ── */
.e3-type-legend {
  display: flex; flex-wrap: wrap; align-items: center;
  gap: 16px; padding: 12px 20px;
  background: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
  font-size: .8rem; color: #495057;
}
.e3-type-item { display: flex; align-items: center; gap: 6px; }
.e3-type-sep  { width: 1px; height: 20px; background: #dee2e6; }

/* ── Orange type icons ── */
.e3-ico-num {
  display: inline-flex; align-items: center; justify-content: center;
  width: 22px; height: 22px; border-radius: 5px;
  background: #0d6efd; color: white;
  font-size: .7rem; font-weight: 900;
  flex-shrink: 0;
}
.e3-ico-cat {
  display: inline-flex; align-items: center; justify-content: center;
  width: 22px; height: 22px; border-radius: 5px;
  background: #fd7e14; color: white;
  font-size: .7rem; font-weight: 900;
  flex-shrink: 0;
}

/* ── Table ── */
.e3-table-scroll { overflow-x: auto; }
.e3-table {
  width: 100%; border-collapse: collapse;
  font-size: .82rem;
}
.e3-th {
  background: #f1f3f5; color: #495057;
  font-weight: 700; font-size: .75rem;
  text-transform: uppercase; letter-spacing: .05em;
  padding: 10px 12px; border-bottom: 2px solid #dee2e6;
  text-align: left; white-space: nowrap;
}
.e3-th-sel  { width: 52px; text-align: center; }
.e3-th-type { width: 52px; text-align: center; }
.e3-th-name { min-width: 160px; }
.e3-th-role { width: 110px; }
.e3-th-data { width: 80px; text-align: center; color: #6c757d; }

.e3-tr {
  cursor: pointer;
  transition: background .18s, transform .15s;
  border-bottom: 1px solid #f1f3f5;
}
.e3-tr:hover:not(.e3-tr--target) { background: #f0f7ff; }

/* Row states */
.e3-tr--target   { background: #e7f1ff !important; cursor: default; }
.e3-tr--selected { background: #eff6ff; }
.e3-tr--correct  {
  background: #d1e7dd !important;
  animation: rowPop .4s ease;
}
.e3-tr--missed   { background: #f8d7da !important; }
.e3-tr--wrong    { background: #fff3cd !important; }

@keyframes rowPop {
  0%  { transform: scaleY(.97); }
  60% { transform: scaleY(1.01); }
  100%{ transform: scaleY(1); }
}

.e3-td {
  padding: 11px 12px;
  vertical-align: middle;
  color: #212529;
}
.e3-td-sel  { text-align: center; }
.e3-td-type { text-align: center; }
.e3-td-data { text-align: center; color: #6c757d; font-variant-numeric: tabular-nums; }

/* ── Checkbox ── */
.e3-checkbox {
  width: 22px; height: 22px;
  border: 2px solid #ced4da; border-radius: 5px;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto;
  background: white;
  transition: all .2s;
  font-size: .9rem; color: white;
}
.e3-checkbox--on {
  background: #0d6efd; border-color: #0d6efd;
  box-shadow: 0 0 0 3px rgba(13,110,253,.2);
}
.e3-target-mark {
  color: #0d6efd; font-size: 1.1rem;
  display: flex; justify-content: center;
}

/* ── Attr name ── */
.e3-attr-name {
  font-weight: 600; color: #212529;
  font-family: 'Courier New', monospace;
  font-size: .85rem;
}
.e3-target-pill {
  margin-left: 8px;
  background: #e7f1ff; color: #0d6efd;
  border-radius: 4px; font-size: .68rem; font-weight: 700;
  padding: 1px 6px; vertical-align: middle;
  font-family: system-ui, sans-serif;
}

/* ── Role badges ── */
.e3-badge-role {
  display: inline-block; border-radius: 4px;
  font-size: .68rem; font-weight: 700;
  padding: 2px 8px; text-transform: uppercase;
  letter-spacing: .04em;
}
.e3-badge-target  { background: #e7f1ff; color: #0d6efd; border: 1px solid #93c5fd; }
.e3-badge-feature { background: #cfe2ff; color: #0a58ca; }
.e3-badge-skip    { background: #e9ecef; color: #6c757d; }
.e3-badge-correct { background: #d1e7dd; color: #0a3622; border: 1px solid #a3cfbb; }
.e3-badge-wrong   { background: #fff3cd; color: #664d03; border: 1px solid #ffda6a; }
.e3-badge-missed  { background: #f8d7da; color: #58151c; border: 1px solid #f1aeb5; }

/* ── Feedback ── */
.e3-feedback {
  padding: 16px 20px;
  border-top: 1px solid #e9ecef;
}
.e3-fb {
  display: flex; align-items: flex-start; gap: 10px;
  border-radius: 10px; padding: 12px 16px;
  font-size: .88rem; font-weight: 600;
  margin-bottom: 12px;
}
.e3-fb--ok      { background: #d1e7dd; color: #0a3622; border: 1px solid #a3cfbb; }
.e3-fb--partial { background: #fff3cd; color: #664d03; border: 1px solid #ffda6a; }
.e3-fb--fail    { background: #f8d7da; color: #58151c; border: 1px solid #f1aeb5; }
.e3-explanation {
  font-size: .83rem; color: #495057;
  background: #f8f9fa;
  border-left: 4px solid #fd7e14;
  border-radius: 0 8px 8px 0;
  padding: 10px 14px;
  line-height: 1.6;
}

/* ── Actions ── */
.e3-actions {
  display: flex; justify-content: flex-end; align-items: center;
  gap: 12px; padding: 16px 20px;
  border-top: 1px solid #f1f3f5;
}
.e3-btn-verify {
  background: linear-gradient(135deg, #198754, #146c43);
  color: white; border: none;
  padding: 12px 28px; border-radius: 12px;
  font-weight: 700; font-size: .9rem;
  cursor: pointer; transition: all .22s;
  display: inline-flex; align-items: center;
  box-shadow: 0 4px 14px rgba(25,135,84,.3);
}
.e3-btn-verify:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(25,135,84,.4);
}
.e3-btn-verify:disabled { opacity: .4; cursor: not-allowed; }

.e3-btn-retry {
  background: transparent;
  border: 2px solid #dee2e6;
  color: #6c757d;
  padding: 11px 22px; border-radius: 12px;
  font-weight: 600; font-size: .9rem;
  cursor: pointer; transition: all .2s;
  display: inline-flex; align-items: center;
}
.e3-btn-retry:hover { border-color: #6c757d; color: #212529; }

.e3-btn-continue {
  background: linear-gradient(135deg, #0d6efd, #0a58ca);
  color: white; border: none;
  padding: 12px 28px; border-radius: 12px;
  font-weight: 700; font-size: .9rem;
  cursor: pointer; transition: all .22s;
  display: inline-flex; align-items: center;
  box-shadow: 0 4px 14px rgba(13,110,253,.3);
}
.e3-btn-continue:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(13,110,253,.42);
}

/* ── Score summary row ── */
.e3-score-row {
  display: flex; gap: 14px; flex-wrap: wrap;
  justify-content: center; margin-top: 4px;
}
.e3-score-card {
  display: flex; flex-direction: column; align-items: center;
  border-radius: 14px; padding: 16px 28px;
  min-width: 110px; border: 2px solid transparent;
  transition: transform .3s;
}
.e3-score-card:hover { transform: translateY(-2px); }
.e3-score-card--ok   { background: #d1e7dd; border-color: #a3cfbb; }
.e3-score-card--warn { background: #fff3cd; border-color: #ffda6a; }
.e3-score-card--err  { background: #f8d7da; border-color: #f1aeb5; }
.e3-score-card--miss { background: #fef3c7; border-color: #fde68a; }
.e3-score-num {
  font-size: 2.2rem; font-weight: 900;
  color: #1a202c; line-height: 1;
  margin-bottom: 4px;
}
.e3-score-lbl {
  font-size: .72rem; color: #495057;
  font-weight: 700; text-align: center;
  text-transform: uppercase; letter-spacing: .04em;
}

/* ── Transitions ── */
.fade-enter-active { animation: fadeUp .4s ease; }
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>
