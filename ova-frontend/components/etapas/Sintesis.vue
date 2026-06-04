<!-- components/etapas/Sintesis.vue -->
<template>
  <div class="sint-wrapper">

    <!-- Header -->
    <div class="sint-header" :style="{ background: tema.headerBg }">
      <div class="sint-badge" :style="{ background: tema.badgeBg, color: tema.badgeColor }">
        <i class="bi bi-diagram-3-fill me-2"></i>Síntesis
      </div>
      <h1 class="sint-title">{{ tema.titulo }}</h1>
      <p class="sint-sub">{{ tema.subtitulo }}</p>
    </div>

    <!-- Mapa mental -->
    <div class="sint-map-card">

      <!-- ═══ ELEMENTO 3: Selección de Atributos ═══ -->
      <template v-if="elemId === 3">
        <div class="sint-map-e2">
          <!-- Fila superior -->
          <div class="sint-row">
            <div class="sint-branch-box">
              <div class="sint-node" style="background:#198754;color:white;">
                <i class="bi bi-check2-circle"></i><span>RELEVANTES ✅</span>
              </div>
              <p class="sint-node-desc">Tienen conexión con el objetivo</p>
              <div class="sint-chips-wrap">
                <span class="sint-chip" style="background:#d1e7dd;color:#0a3622;">Horas de estudio</span>
                <span class="sint-chip" style="background:#d1e7dd;color:#0a3622;">Ingresos</span>
                <span class="sint-chip" style="background:#d1e7dd;color:#0a3622;">Historial</span>
                <span class="sint-chip" style="background:#d1e7dd;color:#0a3622;">Asistencia</span>
              </div>
            </div>
            <div class="sint-connector-v"></div>
            <div class="sint-center-node" style="background:linear-gradient(135deg,#0d9488,#0a7a70);">
              <i class="bi bi-funnel-fill"></i>
              <div class="sint-center-label">SELECCIÓN DE<br>ATRIBUTOS</div>
            </div>
            <div class="sint-connector-v"></div>
            <div class="sint-branch-box">
              <div class="sint-node" style="background:#f8d7da;color:#842029;border:2px solid #f1aeb5;">
                <i class="bi bi-x-circle-fill"></i><span>IRRELEVANTES ❌</span>
              </div>
              <p class="sint-node-desc">No aportan al modelo</p>
              <div class="sint-chips-wrap">
                <span class="sint-chip" style="background:#f8d7da;color:#58151c;">Nombre</span>
                <span class="sint-chip" style="background:#f8d7da;color:#58151c;">Código</span>
                <span class="sint-chip" style="background:#f8d7da;color:#58151c;">Color favorito</span>
                <span class="sint-chip" style="background:#f8d7da;color:#58151c;">Deporte</span>
              </div>
            </div>
          </div>
          <div class="sint-connector-h"></div>
          <!-- Fila inferior: EN ORANGE centrado -->
          <div class="sint-row">
            <div class="sint-branch-box" style="max-width:320px;">
              <div class="sint-node" style="background:#0d6efd;color:white;">
                <i class="bi bi-sliders"></i><span>EN ORANGE</span>
              </div>
              <p class="sint-node-desc">Así se configura en Orange Data Mining</p>
              <div class="sint-chips-wrap">
                <span class="sint-chip" style="background:#e7f1ff;color:#0d6efd;">Widget Select Columns</span>
                <span class="sint-chip" style="background:#e7f1ff;color:#0d6efd;">Features</span>
                <span class="sint-chip" style="background:#e7f1ff;color:#0d6efd;">Target</span>
                <span class="sint-chip" style="background:#e7f1ff;color:#0d6efd;">Ignored</span>
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- ═══ ELEMENTO 2: Variable Objetivo ═══ -->
      <template v-else-if="elemId === 2">
        <div class="sint-map-e2">
          <!-- Fila superior -->
          <div class="sint-row">
            <div class="sint-branch-box">
              <div class="sint-node" style="background:#0d6efd;color:white;">
                <i class="bi bi-question-circle-fill"></i>
                <span>¿QUÉ ES?</span>
              </div>
              <p class="sint-node-desc">Es la meta del modelo</p>
              <div class="sint-chips-wrap">
                <span class="sint-chip" style="background:#dbeafe;color:#1d4ed8;">La respuesta</span>
                <span class="sint-chip" style="background:#dbeafe;color:#1d4ed8;">Lo que predices</span>
                <span class="sint-chip" style="background:#dbeafe;color:#1d4ed8;">Columna target</span>
              </div>
            </div>

            <div class="sint-connector-v"></div>

            <!-- Nodo central -->
            <div class="sint-center-node" style="background:linear-gradient(135deg,#6f42c1,#9b59b6);">
              <i class="bi bi-bullseye"></i>
              <div class="sint-center-label">VARIABLE<br>OBJETIVO</div>
            </div>

            <div class="sint-connector-v"></div>

            <div class="sint-branch-box">
              <div class="sint-node" style="background:#198754;color:white;">
                <i class="bi bi-eye-fill"></i>
                <span>¿CÓMO SE VE?</span>
              </div>
              <p class="sint-node-desc">Orange la marca especialmente</p>
              <div class="sint-chips-wrap">
                <span class="sint-chip" style="background:#d1e7dd;color:#0a3622;">Ícono 🔷 en Orange</span>
                <span class="sint-chip" style="background:#d1e7dd;color:#0a3622;">Columna final</span>
                <span class="sint-chip" style="background:#d1e7dd;color:#0a3622;">Etiqueta / class</span>
              </div>
            </div>
          </div>

          <div class="sint-connector-h"></div>

          <!-- Fila inferior -->
          <div class="sint-row">
            <div class="sint-branch-box">
              <div class="sint-node" style="background:#ffc107;color:#212529;">
                <i class="bi bi-collection-fill"></i>
                <span>EJEMPLOS</span>
              </div>
              <div class="sint-chips-wrap mt-2">
                <span class="sint-chip" style="background:#fff3cd;color:#856404;">tiene_diabetes</span>
                <span class="sint-chip" style="background:#fff3cd;color:#856404;">canceló_servicio</span>
                <span class="sint-chip" style="background:#fff3cd;color:#856404;">necesita_apoyo</span>
              </div>
            </div>

            <div class="sint-connector-v"></div>
            <div style="width:90px;height:90px;"></div><!-- spacer -->
            <div class="sint-connector-v"></div>

            <div class="sint-branch-box">
              <div class="sint-node" style="background:#f8d7da;color:#842029;border:2px solid #f1aeb5;">
                <i class="bi bi-exclamation-triangle-fill"></i>
                <span>NO CONFUNDIR</span>
              </div>
              <div class="sint-chips-wrap mt-2">
                <span class="sint-chip" style="background:#f8d7da;color:#58151c;">Atributos = entrada 📥</span>
                <span class="sint-chip" style="background:#f8d7da;color:#58151c;">Objetivo = salida 📤</span>
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- ═══ ELEMENTO 1: Tipos de Atributos ═══ -->
      <template v-else>
        <div class="sint-map-e1">
          <div class="sint-row">
            <div class="sint-branch-box">
              <div class="sint-node" style="background:#0d6efd;color:white;">
                <i class="bi bi-123"></i><span>NUMÉRICO</span>
              </div>
              <div class="sint-chips-wrap mt-2">
                <span class="sint-chip" style="background:#dbeafe;color:#1d4ed8;">Se puede sumar</span>
                <span class="sint-chip" style="background:#dbeafe;color:#1d4ed8;">Se puede promediar</span>
                <span class="sint-chip" style="background:#dbeafe;color:#1d4ed8;">Edad, Precio, Nota</span>
              </div>
            </div>
            <div class="sint-connector-v"></div>
            <div class="sint-center-node" style="background:linear-gradient(135deg,#0d6efd,#6610f2);">
              <i class="bi bi-table"></i>
              <div class="sint-center-label">TIPOS DE<br>ATRIBUTOS</div>
            </div>
            <div class="sint-connector-v"></div>
            <div class="sint-branch-box">
              <div class="sint-node" style="background:#fd7e14;color:white;">
                <i class="bi bi-tag-fill"></i><span>CATEGÓRICO</span>
              </div>
              <div class="sint-chips-wrap mt-2">
                <span class="sint-chip" style="background:#ffe8d6;color:#c05621;">Grupos / etiquetas</span>
                <span class="sint-chip" style="background:#ffe8d6;color:#c05621;">No se suma</span>
                <span class="sint-chip" style="background:#ffe8d6;color:#c05621;">Color, País, Género</span>
              </div>
            </div>
          </div>
          <div class="sint-connector-h"></div>
          <div class="sint-row">
            <div class="sint-branch-box">
              <div class="sint-node" style="background:#198754;color:white;">
                <i class="bi bi-diagram-2-fill"></i><span>EN ORANGE</span>
              </div>
              <div class="sint-chips-wrap mt-2">
                <span class="sint-chip" style="background:#d1e7dd;color:#0a3622;">Ícono N → numérico</span>
                <span class="sint-chip" style="background:#d1e7dd;color:#0a3622;">Ícono C → categórico</span>
              </div>
            </div>
            <div class="sint-connector-v"></div>
            <div style="width:90px;height:90px;"></div>
            <div class="sint-connector-v"></div>
            <div class="sint-branch-box">
              <div class="sint-node" style="background:#6f42c1;color:white;">
                <i class="bi bi-exclamation-diamond-fill"></i><span>IMPORTANTE</span>
              </div>
              <div class="sint-chips-wrap mt-2">
                <span class="sint-chip" style="background:#f3e9ff;color:#6f42c1;">Tipo correcto = modelo preciso</span>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>

    <!-- Sección V/F -->
    <div class="sint-vf-section">
      <div class="sint-vf-title">
        <i class="bi bi-patch-question-fill me-2 text-primary"></i>¿Lo recuerdas? — Verdadero o Falso
      </div>
      <div class="sint-vf-cards">
        <div v-for="(preg, i) in preguntasVF" :key="i"
          class="sint-vf-card"
          :class="vfCompletado[i] ? (vfRespuestas[i] === preg.correcta ? 'sint-vf-card--ok' : 'sint-vf-card--fail') : ''">
          <div class="sint-vf-text">{{ preg.texto }}</div>
          <div class="sint-vf-btns">
            <button class="sint-vf-btn sint-vf-btn--v"
              :class="{ active: vfRespuestas[i] === true }"
              :disabled="vfCompletado[i]"
              :id="`vf${i}-v`"
              @click="responderVF(i, true)">
              <i class="bi bi-check-lg me-1"></i>Verdadero
            </button>
            <button class="sint-vf-btn sint-vf-btn--f"
              :class="{ active: vfRespuestas[i] === false }"
              :disabled="vfCompletado[i]"
              :id="`vf${i}-f`"
              @click="responderVF(i, false)">
              <i class="bi bi-x-lg me-1"></i>Falso
            </button>
          </div>
          <div v-if="vfCompletado[i]" class="sint-vf-feedback"
            :class="vfRespuestas[i] === preg.correcta ? 'ok' : 'fail'">
            <i :class="vfRespuestas[i] === preg.correcta ? 'bi bi-check-circle-fill' : 'bi bi-x-circle-fill'" class="me-1"></i>
            {{ vfRespuestas[i] === preg.correcta ? preg.feedbackOk : preg.feedbackFail }}
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="sint-footer">
      <button class="sint-btn-continuar" id="btn-ir-evaluacion"
        :disabled="!todasRespondidas" @click="irEvaluacion">
        <i class="bi bi-clipboard-check-fill me-2"></i>
        <span>Continuar a Evaluación</span>
      </button>
      <p v-if="!todasRespondidas" class="sint-hint">Responde las preguntas V/F para continuar.</p>
    </div>

  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'completar', p: { puntaje: number; respuestas: any[]; completado: boolean }): void }>()
const route = useRoute()
const elemId = computed(() => Number(route.params.elemId))

// ── Temas ────────────────────────────────────────────────
const temas: Record<number,{headerBg:string;badgeBg:string;badgeColor:string;titulo:string;subtitulo:string;btnBg:string;btnShadow:string}> = {
  1:{headerBg:'linear-gradient(135deg,#e7f1ff,#f0f4ff)',badgeBg:'#e7f1ff',badgeColor:'#0d6efd',titulo:'Mapa de Conceptos: Tipos de Atributos',subtitulo:'Visualiza cómo se organizan los conceptos que aprendiste.',btnBg:'linear-gradient(135deg,#0d6efd,#0b5ed7)',btnShadow:'rgba(13,110,253,.35)'},
  2:{headerBg:'linear-gradient(135deg,#f3e9ff,#f8f4ff)',badgeBg:'#f3e9ff',badgeColor:'#6f42c1',titulo:'Mapa de Conceptos: Variable Objetivo',subtitulo:'Observa cómo se relacionan los conceptos clave sobre la variable objetivo.',btnBg:'linear-gradient(135deg,#6f42c1,#5a32a3)',btnShadow:'rgba(111,66,193,.35)'},
  3:{headerBg:'linear-gradient(135deg,#ccfbf1,#f0fdfa)',badgeBg:'#ccfbf1',badgeColor:'#0d9488',titulo:'Mapa de Conceptos: Selección de Atributos',subtitulo:'Consolida lo que aprendiste sobre cómo elegir las columnas correctas para tu modelo.',btnBg:'linear-gradient(135deg,#0d9488,#0a7a70)',btnShadow:'rgba(13,148,136,.35)'},
}
const tema = computed(() => temas[elemId.value] || temas[1])

// ── Preguntas V/F por elemento ───────────────────────────
interface VFPregunta { texto: string; correcta: boolean; feedbackOk: string; feedbackFail: string }

const vfE1: VFPregunta[] = [
  { texto: 'La temperatura es un atributo numérico', correcta: true, feedbackOk: '¡Correcto! La temperatura sí es numérica.', feedbackFail: 'Incorrecto. La temperatura SÍ es numérica (se puede medir y promediar).' },
  { texto: 'El nombre de una persona es un atributo numérico', correcta: false, feedbackOk: '¡Correcto! El nombre es categórico (texto), no numérico.', feedbackFail: 'Incorrecto. El nombre es CATEGÓRICO, no numérico.' },
]

const vfE2: VFPregunta[] = [
  { texto: 'La variable objetivo es la columna que el modelo intenta predecir', correcta: true, feedbackOk: '¡Correcto! Esa es exactamente la definición de variable objetivo.', feedbackFail: 'Incorrecto. La variable objetivo SÍ es lo que el modelo predice.' },
  { texto: 'Todos los atributos de una tabla son variables objetivo', correcta: false, feedbackOk: '¡Correcto! Solo UNA columna es la variable objetivo; las demás son atributos de entrada.', feedbackFail: 'Incorrecto. Solo UNA columna es la variable objetivo.' },
]

const vfE3: VFPregunta[] = [
  { texto: 'El número de matrícula de un estudiante es un atributo relevante para predecir su nota', correcta: false, feedbackOk: '¡Correcto! El número de matrícula es un identificador sin valor predictivo.', feedbackFail: 'Incorrecto. El número de matrícula es un identificador, NO aporta al modelo.' },
  { texto: 'Incluir atributos irrelevantes puede perjudicar las predicciones del modelo', correcta: true, feedbackOk: '¡Correcto! Los atributos irrelevantes pueden hacer que el modelo aprenda patrones falsos.', feedbackFail: 'Incorrecto. Los atributos irrelevantes SÍ pueden perjudicar la precisión del modelo.' },
]

const preguntasVF = computed(() => elemId.value === 2 ? vfE2 : elemId.value === 3 ? vfE3 : vfE1)

// ── Estado V/F ───────────────────────────────────────────
const vfRespuestas = ref<(boolean | null)[]>([null, null])
const vfCompletado = ref([false, false])
const todasRespondidas = computed(() => vfCompletado.value.every(Boolean))

watch(elemId, () => { vfRespuestas.value = [null, null]; vfCompletado.value = [false, false] }, { immediate: true })

function responderVF(idx: number, resp: boolean) {
  vfRespuestas.value[idx] = resp
  vfCompletado.value[idx] = true
}

// ── Emitir completado — [etapa].vue guarda el progreso y navega ──
function irEvaluacion() {
  const puntaje = vfRespuestas.value.filter((r, i) => r === preguntasVF.value[i].correcta).length
  emit('completar', { puntaje, respuestas: vfRespuestas.value, completado: true })
}
</script>

<style scoped>
.sint-wrapper { max-width: 860px; margin: 0 auto; padding-bottom: 40px; }

/* Header */
.sint-header { text-align:center; border-radius:18px; border:1px solid #e0e8ff; padding:28px 24px 22px; margin-bottom:28px; }
.sint-badge { display:inline-flex; align-items:center; padding:5px 16px; border-radius:50px; font-size:.78rem; font-weight:700; margin-bottom:12px; }
.sint-title { font-size:1.45rem; font-weight:800; color:#1a202c; margin-bottom:8px; }
.sint-sub   { color:#6c757d; font-size:.9rem; margin:0; }

/* Map card */
.sint-map-card { background:white; border-radius:20px; border:1px solid #e9ecef; box-shadow:0 4px 20px rgba(0,0,0,.07); padding:32px 24px; margin-bottom:28px; }

/* Map layout */
.sint-map-e2, .sint-map-e1 { display:flex; flex-direction:column; align-items:center; gap:0; }
.sint-row { display:flex; align-items:center; justify-content:center; gap:16px; flex-wrap:wrap; width:100%; }
.sint-connector-h { width:2px; height:24px; background:linear-gradient(to bottom,#e9ecef,#dee2e6); margin:4px auto; }
.sint-connector-v { width:40px; height:2px; background:linear-gradient(to right,#e9ecef,#dee2e6); flex-shrink:0; }

/* Center node */
.sint-center-node { width:110px; height:110px; border-radius:50%; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; font-weight:800; font-size:.68rem; letter-spacing:.04em; position:relative; z-index:2; box-shadow:0 4px 16px rgba(0,0,0,.15); flex-shrink:0; color:white; transition:transform .25s; }
.sint-center-node:hover { transform:scale(1.05); }
.sint-center-node i { font-size:1.4rem; margin-bottom:4px; }
.sint-center-label { line-height:1.2; }

/* Branch nodes */
.sint-branch-box { display:flex; flex-direction:column; align-items:center; gap:8px; flex:1; min-width:160px; max-width:220px; }
.sint-node { display:flex; flex-direction:column; align-items:center; gap:6px; border-radius:14px; padding:14px 16px; font-size:.75rem; font-weight:700; text-align:center; box-shadow:0 3px 10px rgba(0,0,0,.1); width:100%; transition:transform .2s; }
.sint-node:hover { transform:translateY(-2px); }
.sint-node i { font-size:1.3rem; }
.sint-node-desc { font-size:.78rem; color:#6c757d; text-align:center; margin:0; }
.sint-chips-wrap { display:flex; flex-wrap:wrap; gap:6px; justify-content:center; }
.sint-chip { padding:4px 12px; border-radius:50px; font-size:.75rem; font-weight:600; }

/* V/F section */
.sint-vf-section { background:#f8f9fa; border-radius:18px; border:1px solid #e9ecef; padding:28px; margin-bottom:28px; }
.sint-vf-title { font-size:1rem; font-weight:700; color:#1a202c; margin-bottom:20px; }
.sint-vf-cards { display:flex; flex-direction:column; gap:14px; }
.sint-vf-card { background:white; border-radius:14px; border:2px solid #e9ecef; padding:18px 20px; transition:border-color .3s; }
.sint-vf-card--ok   { border-color:#a3cfbb; background:#f0fdf4; }
.sint-vf-card--fail { border-color:#f1aeb5; background:#fff5f5; }
.sint-vf-text { font-size:.95rem; font-weight:600; color:#212529; margin-bottom:14px; font-style:italic; }
.sint-vf-btns { display:flex; gap:10px; }
.sint-vf-btn { flex:1; padding:10px; border-radius:10px; font-weight:700; font-size:.88rem; border:2px solid transparent; cursor:pointer; transition:all .2s; display:inline-flex; align-items:center; justify-content:center; }
.sint-vf-btn--v { background:#f0fdf4; color:#198754; border-color:#a3cfbb; }
.sint-vf-btn--v:hover:not(:disabled), .sint-vf-btn--v.active { background:#198754; color:white; border-color:#198754; }
.sint-vf-btn--f { background:#fff5f5; color:#dc3545; border-color:#f1aeb5; }
.sint-vf-btn--f:hover:not(:disabled), .sint-vf-btn--f.active { background:#dc3545; color:white; border-color:#dc3545; }
.sint-vf-btn:disabled { opacity:.55; cursor:not-allowed; }
.sint-vf-feedback { margin-top:12px; padding:10px 14px; border-radius:8px; font-size:.85rem; font-weight:600; display:flex; align-items:center; }
.sint-vf-feedback.ok   { background:#d1e7dd; color:#0a3622; }
.sint-vf-feedback.fail { background:#f8d7da; color:#58151c; }

/* Footer */
.sint-footer { text-align:center; }
.sint-btn-continuar { border:none; padding:15px 40px; border-radius:14px; font-size:1rem; font-weight:700; cursor:pointer; transition:all .25s; display:inline-flex; align-items:center; color:white; background:v-bind('tema.btnBg'); box-shadow:0 6px 20px v-bind('tema.btnShadow'); }
.sint-btn-continuar:hover:not(:disabled) { transform:translateY(-3px); filter:brightness(1.1); }
.sint-btn-continuar:disabled { opacity:.5; cursor:not-allowed; }
.sint-hint { margin-top:10px; font-size:.82rem; color:#6c757d; }

@media(max-width:600px){ .sint-connector-v { display:none; } .sint-branch-box { max-width:100%; } }
</style>
