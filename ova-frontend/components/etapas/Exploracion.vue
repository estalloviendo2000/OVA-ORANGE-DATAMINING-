<!-- components/etapas/Exploracion.vue -->
<!-- Universal: elemId 1=Tipos Atributos(azul), 2=Variable Objetivo(morado), 3=Selección Atributos(verde azulado) -->
<template>
  <div class="exp-wrapper" :class="tema.wrapperClass">

    <!-- Header -->
    <div class="exp-header">
      <div class="exp-header-top">
        <div class="exp-badge"><i class="bi bi-compass-fill me-2"></i>Exploración — Saberes Previos</div>
        <div class="exp-counter">
          <span class="exp-counter-current">{{ preguntaActual + 1 }}</span>
          <span class="exp-counter-sep">/</span>
          <span class="exp-counter-total">{{ preguntas.length }}</span>
        </div>
      </div>
      <div class="exp-progress-track">
        <div class="exp-progress-fill" :style="{ width: (preguntaActual / preguntas.length * 100) + '%' }"></div>
      </div>
      <div class="exp-dots">
        <button v-for="(_, i) in preguntas" :key="i" class="exp-dot"
          :class="{ 'exp-dot--active': i === preguntaActual, 'exp-dot--done': respuestas[i] !== undefined }">
        </button>
      </div>
    </div>

    <!-- Pregunta -->
    <template v-if="!mostrarResultados">
      <transition name="slide-question" mode="out-in">
        <div :key="preguntaActual" class="exp-question-card">
          <div class="exp-question-num">Pregunta {{ preguntaActual + 1 }}</div>
          <h2 class="exp-question-text">{{ preguntas[preguntaActual].texto }}</h2>
          <div class="exp-options-grid">
            <button v-for="(opcion, idx) in preguntas[preguntaActual].opciones" :key="idx"
              class="exp-option-card"
              :class="{ 'exp-option-card--selected': respuestas[preguntaActual] === idx }"
              :id="`opcion-${preguntaActual}-${idx}`"
              @click="respuestas[preguntaActual] = idx">
              <div class="exp-option-letter">{{ letras[idx] }}</div>
              <div class="exp-option-text">{{ opcion }}</div>
              <div class="exp-option-check"><i class="bi bi-check2"></i></div>
            </button>
          </div>
          <div class="exp-nav">
            <button class="exp-btn-next"
              :disabled="respuestas[preguntaActual] === undefined"
              :id="`btn-siguiente-${preguntaActual}`"
              @click="siguientePregunta">
              <span v-if="preguntaActual < preguntas.length - 1">Siguiente pregunta <i class="bi bi-arrow-right ms-2"></i></span>
              <span v-else>Ver mis resultados <i class="bi bi-bar-chart-fill ms-2"></i></span>
            </button>
          </div>
        </div>
      </transition>
    </template>

    <!-- Resultados -->
    <transition name="fade-in">
      <div v-if="mostrarResultados" class="exp-results">
        <div class="exp-results-header">
          <div class="exp-score-ring" :class="scoreClass">
            <svg viewBox="0 0 120 120" class="exp-score-svg">
              <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="8"/>
              <circle cx="60" cy="60" r="54" fill="none" stroke="white" stroke-width="8"
                stroke-linecap="round"
                :stroke-dasharray="`${(puntaje / preguntas.length) * 339.3} 339.3`"
                transform="rotate(-90 60 60)"/>
            </svg>
            <div class="exp-score-inner">
              <div class="exp-score-num">{{ puntaje }}</div>
              <div class="exp-score-den">/{{ preguntas.length }}</div>
            </div>
          </div>
          <h2 class="exp-results-title">{{ mensajeMotivacional.titulo }}</h2>
          <p class="exp-results-subtitle">{{ mensajeMotivacional.texto }}</p>
        </div>

        <div class="exp-results-summary">
          <div v-for="(p, i) in preguntas" :key="i" class="exp-summary-item"
            :class="respuestas[i] === p.correcta ? 'exp-summary-item--ok' : 'exp-summary-item--fail'">
            <div class="exp-summary-icon">
              <i :class="respuestas[i] === p.correcta ? 'bi bi-check-circle-fill' : 'bi bi-x-circle-fill'"></i>
            </div>
            <div class="exp-summary-body">
              <div class="exp-summary-q">Pregunta {{ i + 1 }}: {{ p.texto }}</div>
              <div class="exp-summary-a">Tu respuesta: <strong>{{ p.opciones[respuestas[i]] }}</strong></div>
              <div v-if="respuestas[i] !== p.correcta" class="exp-summary-correct">
                Respuesta correcta: <strong>{{ p.opciones[p.correcta] }}</strong>
              </div>
            </div>
          </div>
        </div>

        <div class="exp-results-actions">
          <button class="exp-btn-continuar" id="btn-continuar-conceptualizacion"
            :disabled="guardando" @click="continuarConceptualizacion">
            <i class="bi bi-lightning-fill me-2"></i>
            <span v-if="!guardando">Continuar a Conceptualización</span>
            <span v-else>Guardando progreso...</span>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  (e: 'completar', payload: { puntaje: number; respuestas: number[]; completado: boolean }): void
}>()

const route = useRoute()
const progressStore = useProgressStore()
const elemId = computed(() => Number(route.params.elemId))

// ── Temas visuales ────────────────────────────────────────
const temas = {
  1: { wrapperClass: 'exp-wrapper--azul' },
  2: { wrapperClass: 'exp-wrapper--morado' },
  3: { wrapperClass: 'exp-wrapper--teal' },
}
const tema = computed(() => temas[elemId.value as 1|2|3] || temas[1])

// ── Datos de preguntas por elemento ───────────────────────
const preguntasE1 = [
  { texto: '¿Cuál de estos ejemplos representa un dato numérico?', opciones: ['La edad de una persona (ej: 25 años)','El color de un auto','El nombre de una ciudad','El estado civil de alguien'], correcta: 0 },
  { texto: 'Si tuvieras una lista de estudiantes con su nota final, ¿qué tipo de dato sería la nota?', opciones: ['Numérico','Categórico','Texto libre','No es un dato'], correcta: 0 },
  { texto: '¿Cuál de estos datos NO se puede sumar ni promediar?', opciones: ['Temperatura','Peso','País de origen','Altura'], correcta: 2 },
  { texto: 'En Orange Data Mining, ¿cómo se llaman los datos que representan categorías o grupos?', opciones: ['Atributos categóricos','Atributos decimales','Atributos binarios','Atributos continuos'], correcta: 0 },
  { texto: '¿Qué tienen en común: temperatura, precio y edad?', opciones: ['Son valores numéricos medibles','Son categorías','Son textos','Son fechas'], correcta: 0 },
]

const preguntasE2 = [
  { texto: '¿Qué crees que significa "predecir" algo con datos?', opciones: ['Adivinar sin información','Usar datos pasados para estimar algo futuro','Inventar resultados','Copiar datos de internet'], correcta: 1 },
  { texto: 'Si tienes datos de estudiantes y quieres saber quién va a reprobar, ¿qué columna te interesa más?', opciones: ['El nombre del estudiante','La ciudad donde vive','La nota final','El color favorito'], correcta: 2 },
  { texto: '¿Para qué crees que sirve un árbol de decisión?', opciones: ['Para decorar presentaciones','Para organizar carpetas','Para predecir un resultado basándose en datos','Para hacer cálculos matemáticos simples'], correcta: 2 },
  { texto: 'En un modelo de predicción, ¿cuál sería la "respuesta" que el modelo intenta dar?', opciones: ['Todos los datos de la tabla','El resultado que queremos predecir','El nombre del archivo','La cantidad de columnas'], correcta: 1 },
  { texto: '¿Qué tiene de especial la columna que queremos predecir respecto a las demás?', opciones: ['Es la más larga','Siempre es numérica','Es la que el modelo intenta calcular usando las otras','Debe estar al inicio de la tabla'], correcta: 2 },
]

const preguntasE3 = [
  { texto: 'Si quieres predecir si va a llover mañana, ¿cuál de estos datos crees que ayuda más?', opciones: ['El nombre del meteorólogo','La humedad del aire','El color del noticiero','El día de la semana'], correcta: 1 },
  { texto: 'Tienes datos de estudiantes: nombre, código, nota, color favorito. ¿Cuál columna probablemente NO ayuda a predecir si aprueba?', opciones: ['nota','color favorito','horas de estudio','asistencia'], correcta: 1 },
  { texto: '¿Qué crees que pasa si le das al modelo datos irrelevantes?', opciones: ['El modelo mejora porque tiene más información','No cambia nada','El modelo puede confundirse y predecir peor','El modelo los ignora automáticamente siempre'], correcta: 2 },
  { texto: '¿Cuál de estos atributos crees que es más útil para predecir el precio de una casa?', opciones: ['El nombre del dueño anterior','Los metros cuadrados','El número de fotos en el anuncio','La fecha en que se tomó la foto'], correcta: 1 },
  { texto: '¿Por qué crees que un analista de datos revisa las columnas antes de crear un modelo?', opciones: ['Para que la tabla se vea más corta','Para eliminar columnas que no aportan información útil','Porque Orange solo acepta 3 columnas','Es un paso opcional sin importancia'], correcta: 1 },
]

const mapaPreguntas: Record<number, typeof preguntasE1> = { 1: preguntasE1, 2: preguntasE2, 3: preguntasE3 }
const preguntas = computed(() => mapaPreguntas[elemId.value] || preguntasE1)

// ── Estado ────────────────────────────────────────────────
const letras = ['A','B','C','D']
const preguntaActual = ref(0)
const respuestas = ref<Record<number, number>>({})
const mostrarResultados = ref(false)
const guardando = ref(false)

const puntaje = computed(() =>
  preguntas.value.reduce((acc, p, i) => acc + (respuestas.value[i] === p.correcta ? 1 : 0), 0)
)

const scoreClass = computed(() => {
  const r = puntaje.value / preguntas.value.length
  if (r >= 0.8) return 'exp-score-ring--excellent'
  if (r >= 0.6) return 'exp-score-ring--good'
  return 'exp-score-ring--low'
})

const mensajeMotivacional = computed(() => {
  const r = puntaje.value / preguntas.value.length
  if (r === 1)   return { titulo: '¡Perfecto! 🌟', texto: 'Tienes excelentes bases. ¡Sigue adelante!' }
  if (r >= 0.8)  return { titulo: '¡Muy bien! 🎉', texto: 'La conceptualización reforzará los detalles.' }
  if (r >= 0.6)  return { titulo: '¡Buen comienzo! 👍', texto: 'Aprovecha la conceptualización para afianzar lo que sabes.' }
  return { titulo: '¡Vamos a aprender! 🚀', texto: 'No te preocupes, la conceptualización te dará todas las herramientas.' }
})

// ── Métodos ───────────────────────────────────────────────
function siguientePregunta() {
  if (respuestas.value[preguntaActual.value] === undefined) return
  if (preguntaActual.value < preguntas.value.length - 1) preguntaActual.value++
  else mostrarResultados.value = true
}

async function continuarConceptualizacion() {
  guardando.value = true
  try {
    const id = Number(route.params.id)
    const eid = Number(route.params.elemId)
    await progressStore.guardarProgreso({ competencia: id, elemento: eid, etapa: 'exploracion', completado: true, puntaje: puntaje.value, respuestas: Object.values(respuestas.value) })
    emit('completar', { puntaje: puntaje.value, respuestas: Object.values(respuestas.value), completado: true })
    navigateTo(`/competencia/${id}/elemento/${eid}/conceptualizacion`)
  } catch (e) { console.error(e) }
  finally { guardando.value = false }
}
</script>

<style scoped>
.exp-wrapper { min-height: 80vh; border-radius: 20px; padding: 40px 24px; position: relative; overflow: hidden; }

/* Temas de color */
.exp-wrapper--azul   { background: linear-gradient(145deg,#0a1628 0%,#0d2a5e 40%,#1565c0 100%); }
.exp-wrapper--morado { background: linear-gradient(145deg,#1a0533 0%,#3d1278 40%,#5e35b1 100%); }
.exp-wrapper--teal   { background: linear-gradient(145deg,#012e2a 0%,#0d4a42 40%,#0d9488 100%); }

.exp-wrapper--azul::before, .exp-wrapper--morado::before, .exp-wrapper--teal::before {
  content:''; position:absolute; inset:0; pointer-events:none;
  background: radial-gradient(ellipse at 20% 20%,rgba(255,255,255,.06) 0%,transparent 60%),
              radial-gradient(ellipse at 80% 80%,rgba(255,255,255,.04) 0%,transparent 60%);
}

/* Header */
.exp-header { max-width:680px; margin:0 auto 32px; }
.exp-header-top { display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; }
.exp-badge { background:rgba(255,255,255,.12); backdrop-filter:blur(10px); border:1px solid rgba(255,255,255,.18); color:rgba(255,255,255,.85); padding:6px 16px; border-radius:50px; font-size:.78rem; font-weight:600; }
.exp-counter { color:white; font-size:.9rem; font-weight:600; }
.exp-counter-current { font-size:1.4rem; font-weight:800; color:rgba(255,255,255,.9); }
.exp-counter-sep { margin:0 3px; opacity:.5; }
.exp-counter-total { opacity:.7; }
.exp-progress-track { height:5px; background:rgba(255,255,255,.12); border-radius:50px; overflow:hidden; margin-bottom:14px; }
.exp-progress-fill { height:100%; background:rgba(255,255,255,.7); border-radius:50px; transition:width .5s cubic-bezier(.4,0,.2,1); }
.exp-dots { display:flex; gap:6px; justify-content:center; }
.exp-dot { width:8px; height:8px; border-radius:50%; background:rgba(255,255,255,.2); border:none; padding:0; cursor:default; transition:all .3s; }
.exp-dot--active { background:rgba(255,255,255,.8); width:24px; border-radius:4px; }
.exp-dot--done   { background:rgba(255,255,255,.45); }

/* Question card */
.exp-question-card { max-width:680px; margin:0 auto; background:rgba(255,255,255,.08); backdrop-filter:blur(20px); border:1px solid rgba(255,255,255,.14); border-radius:20px; padding:36px 32px 28px; box-shadow:0 8px 32px rgba(0,0,0,.3); }
.exp-question-num { font-size:.72rem; font-weight:700; text-transform:uppercase; letter-spacing:.1em; color:rgba(255,255,255,.6); margin-bottom:12px; }
.exp-question-text { font-size:1.15rem; font-weight:700; color:white; line-height:1.5; margin-bottom:28px; }

/* Options */
.exp-options-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:28px; }
@media(max-width:580px){ .exp-options-grid { grid-template-columns:1fr; } }
.exp-option-card { position:relative; display:flex; align-items:flex-start; gap:12px; background:rgba(255,255,255,.06); border:2px solid rgba(255,255,255,.1); border-radius:14px; padding:16px 14px; cursor:pointer; transition:all .25s; text-align:left; color:rgba(255,255,255,.85); font-size:.9rem; font-weight:500; line-height:1.4; }
.exp-option-card:hover { background:rgba(255,255,255,.14); border-color:rgba(255,255,255,.4); transform:translateY(-2px); color:white; }
.exp-option-card--selected { background:rgba(255,255,255,.22)!important; border-color:rgba(255,255,255,.7)!important; color:white!important; box-shadow:0 0 0 4px rgba(255,255,255,.1),0 6px 20px rgba(0,0,0,.2); }
.exp-option-letter { width:28px; height:28px; background:rgba(255,255,255,.12); border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:.8rem; color:rgba(255,255,255,.7); flex-shrink:0; }
.exp-option-card--selected .exp-option-letter { background:rgba(255,255,255,.3); color:white; }
.exp-option-text { flex:1; }
.exp-option-check { width:22px; height:22px; border-radius:50%; border:2px solid rgba(255,255,255,.2); display:flex; align-items:center; justify-content:center; flex-shrink:0; font-size:.8rem; color:transparent; transition:all .25s; margin-top:2px; }
.exp-option-card--selected .exp-option-check { background:rgba(255,255,255,.3); border-color:rgba(255,255,255,.6); color:white; }

/* Nav */
.exp-nav { display:flex; justify-content:flex-end; }
.exp-btn-next { background:rgba(255,255,255,.2); backdrop-filter:blur(10px); color:white; border:1px solid rgba(255,255,255,.3); padding:13px 28px; border-radius:12px; font-weight:700; font-size:.95rem; cursor:pointer; transition:all .25s; display:flex; align-items:center; gap:4px; }
.exp-btn-next:hover:not(:disabled) { background:rgba(255,255,255,.3); transform:translateY(-2px); box-shadow:0 6px 20px rgba(0,0,0,.2); }
.exp-btn-next:disabled { opacity:.3; cursor:not-allowed; }

/* Results */
.exp-results { max-width:680px; margin:0 auto; }
.exp-results-header { text-align:center; margin-bottom:36px; }
.exp-score-ring { position:relative; width:140px; height:140px; margin:0 auto 24px; border-radius:50%; padding:12px; }
.exp-score-ring--excellent { background:radial-gradient(circle,rgba(56,161,105,.3),rgba(56,161,105,.05)); }
.exp-score-ring--good      { background:radial-gradient(circle,rgba(99,179,237,.3),rgba(99,179,237,.05)); }
.exp-score-ring--low       { background:radial-gradient(circle,rgba(245,101,101,.3),rgba(245,101,101,.05)); }
.exp-score-svg { width:100%; height:100%; position:absolute; inset:0; }
.exp-score-inner { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; }
.exp-score-num { font-size:2.8rem; font-weight:900; color:white; line-height:1; }
.exp-score-den { font-size:1rem; color:rgba(255,255,255,.6); font-weight:600; }
.exp-results-title { font-size:1.6rem; font-weight:800; color:white; margin-bottom:8px; }
.exp-results-subtitle { color:rgba(255,255,255,.72); font-size:.95rem; line-height:1.6; max-width:420px; margin:0 auto; }
.exp-results-summary { display:flex; flex-direction:column; gap:10px; margin-bottom:32px; }
.exp-summary-item { display:flex; gap:14px; background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.1); border-radius:14px; padding:14px 18px; align-items:flex-start; }
.exp-summary-item--ok   { border-left:3px solid #68d391; }
.exp-summary-item--fail { border-left:3px solid #fc8181; }
.exp-summary-icon { font-size:1.2rem; flex-shrink:0; margin-top:2px; }
.exp-summary-item--ok   .exp-summary-icon { color:#68d391; }
.exp-summary-item--fail .exp-summary-icon { color:#fc8181; }
.exp-summary-q       { font-size:.85rem; font-weight:600; color:rgba(255,255,255,.9); margin-bottom:4px; }
.exp-summary-a       { font-size:.8rem; color:rgba(255,255,255,.65); }
.exp-summary-correct { font-size:.8rem; color:#68d391; margin-top:3px; }
.exp-results-actions { text-align:center; }
.exp-btn-continuar { background:linear-gradient(135deg,#38a169,#2f855a); color:white; border:none; padding:15px 36px; border-radius:14px; font-weight:700; font-size:1rem; cursor:pointer; transition:all .25s; box-shadow:0 6px 24px rgba(56,161,105,.4); display:inline-flex; align-items:center; gap:4px; }
.exp-btn-continuar:hover:not(:disabled) { transform:translateY(-3px); box-shadow:0 10px 30px rgba(56,161,105,.5); }
.exp-btn-continuar:disabled { opacity:.6; cursor:not-allowed; }

/* Transitions */
.slide-question-enter-active { animation:slideInRight .4s cubic-bezier(.4,0,.2,1); }
.slide-question-leave-active { animation:slideOutLeft .3s cubic-bezier(.4,0,.2,1); }
@keyframes slideInRight { from{opacity:0;transform:translateX(40px)} to{opacity:1;transform:translateX(0)} }
@keyframes slideOutLeft { from{opacity:1;transform:translateX(0)} to{opacity:0;transform:translateX(-40px)} }
.fade-in-enter-active { animation:fadeInUp .6s cubic-bezier(.4,0,.2,1); }
@keyframes fadeInUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
</style>
