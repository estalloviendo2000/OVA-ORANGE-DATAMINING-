<!-- components/etapas/Evaluacion.vue -->
<template>
  <div class="eval-wrapper">

    <!-- ══ EVALUACIÓN ACTIVA ══ -->
    <template v-if="!mostrarResultados">
      <!-- Topbar -->
      <div class="eval-topbar">
        <div class="eval-progress-info">
          <span class="eval-q-label">Pregunta {{ actual + 1 }} de {{ preguntas.length }}</span>
          <div class="eval-track">
            <div class="eval-fill" :style="{ width: ((actual+1)/preguntas.length*100)+'%' }"></div>
          </div>
        </div>
        <div class="eval-timer" :class="{ 'eval-timer--urgent': tiempoRestante < 60 }">
          <i class="bi bi-clock-fill me-1"></i>{{ tiempoFormateado }}
        </div>
      </div>

      <!-- Dots -->
      <div class="eval-dots">
        <div v-for="(_,i) in preguntas" :key="i" class="eval-dot"
          :class="{ 'eval-dot--active': i===actual, 'eval-dot--done': respuestas[i]!==undefined && i!==actual }"></div>
      </div>

      <!-- Question card -->
      <transition name="slide-q" mode="out-in">
        <div :key="actual" class="eval-card">
          <div class="eval-q-num">Pregunta {{ actual + 1 }}</div>
          <h2 class="eval-q-text">{{ preguntas[actual].texto }}</h2>
          <div class="eval-opciones">
            <button v-for="(op,i) in preguntas[actual].opciones" :key="i"
              class="eval-opcion"
              :class="{ 'eval-opcion--selected': respuestas[actual] === i }"
              :id="`eval-p${actual}-o${i}`"
              @click="respuestas[actual] = i">
              <span class="eval-letra">{{ letras[i] }}</span>
              <span class="eval-texto">{{ op }}</span>
              <i v-if="respuestas[actual]===i" class="bi bi-check2-circle eval-check"></i>
            </button>
          </div>
          <div class="eval-nav">
            <button class="eval-btn-prev" :disabled="actual===0" @click="actual--">
              <i class="bi bi-arrow-left me-1"></i>Anterior
            </button>
            <button v-if="actual < preguntas.length-1" class="eval-btn-next"
              :disabled="respuestas[actual]===undefined" @click="actual++">
              Siguiente<i class="bi bi-arrow-right ms-1"></i>
            </button>
            <button v-else class="eval-btn-finish"
              :disabled="Object.keys(respuestas).length < preguntas.length"
              id="btn-finalizar-evaluacion" @click="finalizar">
              <i class="bi bi-send-fill me-1"></i>Enviar evaluación
            </button>
          </div>
        </div>
      </transition>
    </template>

    <!-- ══ RESULTADOS ══ -->
    <div v-else class="eval-results">
      <!-- Score hero -->
      <div class="eval-hero" :class="heroClass">
        <div class="eval-score-box">
          <div class="eval-score-big">{{ puntaje }}</div>
          <div class="eval-score-of">/{{ preguntas.length }}</div>
        </div>
        <div>
          <div class="eval-pct">{{ porcentaje }}%</div>
          <h2 class="eval-msg">{{ mensajeResultado }}</h2>
          <p class="eval-submsg">{{ submensaje }}</p>
        </div>
      </div>

      <!-- Revisión -->
      <div class="eval-rev-title"><i class="bi bi-list-check me-2"></i>Revisión detallada</div>
      <div class="eval-rev-list">
        <div v-for="(p,i) in preguntas" :key="i" class="eval-rev-item"
          :class="respuestas[i]===p.correcta ? 'eval-rev-item--ok' : 'eval-rev-item--fail'">
          <div class="eval-rev-head">
            <i :class="respuestas[i]===p.correcta ? 'bi bi-check-circle-fill text-success' : 'bi bi-x-circle-fill text-danger'"></i>
            <div class="eval-rev-q">P{{ i+1 }}: {{ p.texto }}</div>
          </div>
          <div class="eval-rev-body">
            <div class="eval-rev-row">
              <span class="eval-rev-lbl">Tu respuesta:</span>
              <span :class="respuestas[i]===p.correcta ? 'text-success fw-bold' : 'text-danger fw-bold'">
                {{ letras[respuestas[i]] }}. {{ p.opciones[respuestas[i]] }}
              </span>
            </div>
            <div v-if="respuestas[i]!==p.correcta" class="eval-rev-row">
              <span class="eval-rev-lbl">Correcta:</span>
              <span class="text-success fw-bold">{{ letras[p.correcta] }}. {{ p.opciones[p.correcta] }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Acciones -->
      <div class="eval-actions">
        <button class="eval-btn-retry" @click="reiniciar">
          <i class="bi bi-arrow-counterclockwise me-1"></i>Intentar de nuevo
        </button>
        <button class="eval-btn-done" id="btn-finalizar-ova" :disabled="guardando" @click="guardarYFinalizar">
          <i class="bi bi-trophy-fill me-2"></i>
          <span v-if="!guardando">{{ puntaje >= 5 ? 'Ir al siguiente elemento' : 'Volver a repasar' }}</span>
          <span v-else>Guardando...</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'completar', p: { puntaje: number; respuestas: any[]; completado: boolean }): void }>()
const route = useRoute()
const progressStore = useProgressStore()
const letras = ['A','B','C','D']

const elemId = computed(() => Number(route.params.elemId))

// ─── Preguntas E1: Tipos de Atributos ────────────────────
const preguntasE1 = [
  { texto: '¿Cuál de los siguientes es un atributo numérico?', opciones: ['Nombre del cliente','Edad del cliente','Ciudad del cliente','Género del cliente'], correcta: 1 },
  { texto: '¿Qué característica tienen los atributos categóricos?', opciones: ['Se pueden sumar','Se pueden promediar','Representan grupos o categorías','Son siempre decimales'], correcta: 2 },
  { texto: 'En una tabla de ventas: producto, precio, cantidad, ciudad. ¿Cuáles son numéricos?', opciones: ['Producto y ciudad','Precio y cantidad','Solo precio','Todos son iguales'], correcta: 1 },
  { texto: '¿Cómo identifica Orange un atributo categórico visualmente?', opciones: ['Con un ícono de número','Con un ícono de letra C','Con un ícono de estrella','No los diferencia'], correcta: 1 },
  { texto: '¿Cuál de estos NO es un atributo categórico?', opciones: ['Color de cabello','País de nacimiento','Temperatura corporal','Estado civil'], correcta: 2 },
  { texto: 'Si quiero calcular el promedio de notas de un curso, ¿qué tipo de atributo necesito?', opciones: ['Categórico','Textual','Numérico','Nominal'], correcta: 2 },
  { texto: '¿Qué tipo de atributo es el código postal?', opciones: ['Siempre numérico','Siempre categórico','Depende del uso que se le dé','No es un atributo válido'], correcta: 2 },
  { texto: 'En Orange Data Mining, ¿para qué sirve identificar correctamente el tipo de atributo?', opciones: ['Solo para que se vea bonito','Para que el modelo aprenda correctamente','Para eliminar datos','No tiene importancia'], correcta: 1 },
]

// ─── Preguntas E2: Variable Objetivo ─────────────────────
const preguntasE2 = [
  { texto: '¿Cómo se llama la columna que un modelo de árbol de decisión intenta predecir?', opciones: ['Atributo de entrada','Variable independiente','Variable objetivo','Columna de referencia'], correcta: 2 },
  { texto: 'En Orange Data Mining, ¿con qué ícono se identifica la variable objetivo?', opciones: ['Un círculo rojo','Un diamante 🔷','Una estrella','Una flecha verde'], correcta: 1 },
  { texto: 'Tienes datos de casas: metros², habitaciones, barrio, precio_venta. Si quieres predecir el precio, ¿cuál es la variable objetivo?', opciones: ['metros²','habitaciones','barrio','precio_venta'], correcta: 3 },
  { texto: '¿Cuál es la diferencia entre un atributo y la variable objetivo?', opciones: ['No hay diferencia','El atributo es la salida, la variable objetivo es la entrada','El atributo es la entrada, la variable objetivo es la salida','Ambos son lo mismo en Orange'], correcta: 2 },
  { texto: '¿Cuántas variables objetivo puede tener un modelo de árbol de decisión básico?', opciones: ['Todas las columnas','Solo una','Al menos tres','Depende del tamaño de la tabla'], correcta: 1 },
  { texto: 'Un analista tiene datos de empleados: edad, departamento, salario, años_experiencia, renunció. Si quiere predecir quién renunciará, ¿cuál es la variable objetivo?', opciones: ['edad','salario','renunció','departamento'], correcta: 2 },
  { texto: '¿Por qué es importante identificar correctamente la variable objetivo?', opciones: ['Para que la tabla se vea ordenada','Porque Orange la elimina si no está marcada','Porque es lo que el modelo aprenderá a predecir','Solo para cumplir un requisito técnico'], correcta: 2 },
  { texto: '¿En qué se parece la variable objetivo a la respuesta de un examen?', opciones: ['En que siempre es numérica','En que es lo que se evalúa al final','En que va al inicio de la tabla','En que tiene múltiples valores correctos'], correcta: 1 },
]

// ─── Preguntas E3: Selección de Atributos Relevantes ────────
const preguntasE3 = [
  { texto: '¿Qué hace que un atributo sea relevante para un modelo?', opciones: ['Que tenga muchos datos','Que tenga relación lógica con la variable objetivo','Que sea numérico','Que esté en la primera columna'], correcta: 1 },
  { texto: 'Quieres predecir el precio de un carro usado. ¿Cuál atributo es irrelevante?', opciones: ['Kilómetros recorridos','Año del modelo','Nombre del vendedor anterior','Marca del carro'], correcta: 2 },
  { texto: '¿Qué consecuencia tiene incluir atributos irrelevantes en el modelo?', opciones: ['El modelo se vuelve más preciso','No tiene ningún efecto','El modelo puede aprender patrones falsos','Orange los elimina automáticamente siempre'], correcta: 2 },
  { texto: '¿Cómo se llama el widget de Orange que permite seleccionar qué columnas usar?', opciones: ['Data Table','Select Columns','Feature Filter','Column Picker'], correcta: 1 },
  { texto: 'En el widget Select Columns de Orange, ¿a dónde van las columnas que NO quieres usar?', opciones: ['Features','Target','Ignored','Disabled'], correcta: 2 },
  { texto: 'Tienes datos de empleados: salario, departamento, número_empleado, años_experiencia, ascendió. ¿Cuál es irrelevante para predecir si ascendieron?', opciones: ['salario','años_experiencia','número_empleado','departamento'], correcta: 2 },
  { texto: '¿Por qué los identificadores como el número de matrícula suelen ser irrelevantes?', opciones: ['Porque son numéricos','Porque son muy largos','Porque son únicos por persona y no representan patrones','Porque Orange no los acepta'], correcta: 2 },
  { texto: 'Un analista tiene 20 columnas y selecciona solo 5 para su modelo. ¿Qué criterio debería usar?', opciones: ['Las 5 primeras columnas de la tabla','Las que tengan conexión lógica con lo que quiere predecir','Las columnas más cortas','Las que tengan más datos numéricos'], correcta: 1 },
]

const preguntas = computed(() => elemId.value === 2 ? preguntasE2 : elemId.value === 3 ? preguntasE3 : preguntasE1)

// ─── Estado ───────────────────────────────────────────────
const actual = ref(0)
const respuestas = ref<Record<number, number>>({})
const mostrarResultados = ref(false)
const guardando = ref(false)

// Timer 5 min
const DURACION = 5 * 60
const tiempoRestante = ref(DURACION)
let intervalo: number | null = null

const tiempoFormateado = computed(() => {
  const m = Math.floor(tiempoRestante.value / 60).toString().padStart(2,'0')
  const s = (tiempoRestante.value % 60).toString().padStart(2,'0')
  return `${m}:${s}`
})

onMounted(() => {
  intervalo = window.setInterval(() => {
    if (tiempoRestante.value > 0) tiempoRestante.value--
    else finalizar()
  }, 1000)
})

onUnmounted(() => { if (intervalo) clearInterval(intervalo) })

// ─── Computed resultados ──────────────────────────────────
const puntaje   = computed(() => preguntas.value.reduce((acc,p,i) => acc + (respuestas.value[i]===p.correcta ? 1 : 0), 0))
const porcentaje = computed(() => Math.round((puntaje.value / preguntas.value.length)*100))

const heroClass = computed(() => {
  if (puntaje.value >= 7) return 'eval-hero--excellent'
  if (puntaje.value >= 5) return 'eval-hero--good'
  return 'eval-hero--low'
})

const mensajeResultado = computed(() => {
  if (puntaje.value >= 7) return '¡Excelente dominio del tema! 🌟'
  if (puntaje.value >= 5) return '¡Buen trabajo! 👍'
  return 'Repasa los conceptos 📖'
})

const submensaje = computed(() => {
  const temaLabel = elemId.value === 2 ? 'variable objetivo'
    : elemId.value === 3 ? 'selección de atributos relevantes'
    : 'tipos de atributos'
  if (puntaje.value >= 7) return `Demostraste un dominio sobresaliente sobre la ${temaLabel}.`
  if (puntaje.value >= 5) return 'Revisa los errores para consolidar tu aprendizaje.'
  return `Te recomendamos repasar la Conceptualización sobre ${temaLabel}.`
})

// ─── Métodos ──────────────────────────────────────────────
function finalizar() {
  if (intervalo) clearInterval(intervalo)
  mostrarResultados.value = true
}

function reiniciar() {
  actual.value = 0
  respuestas.value = {}
  mostrarResultados.value = false
  tiempoRestante.value = DURACION
  intervalo = window.setInterval(() => {
    if (tiempoRestante.value > 0) tiempoRestante.value--
    else finalizar()
  }, 1000)
}

async function guardarYFinalizar() {
  guardando.value = true
  try {
    const id = Number(route.params.id)
    const eid = Number(route.params.elemId)
    await progressStore.guardarProgreso({
      competencia: id, elemento: eid, etapa: 'evaluacion',
      completado: puntaje.value >= 5,
      puntaje: puntaje.value,
      respuestas: Object.values(respuestas.value),
    })
    emit('completar', { puntaje: puntaje.value, respuestas: Object.values(respuestas.value), completado: puntaje.value >= 5 })
    if (puntaje.value >= 5) navigateTo(`/competencia/${id}/elemento/${eid+1}/exploracion`)
    else navigateTo(`/competencia/${id}/elemento/${eid}/conceptualizacion`)
  } catch (e) { console.error(e) }
  finally { guardando.value = false }
}
</script>

<style scoped>
.eval-wrapper { max-width: 760px; margin: 0 auto; padding-bottom: 40px; }

/* Topbar */
.eval-topbar { display:flex; align-items:center; gap:16px; background:white; border:1px solid #e9ecef; border-radius:14px; padding:14px 20px; margin-bottom:12px; box-shadow:0 2px 8px rgba(0,0,0,.05); }
.eval-progress-info { flex:1; }
.eval-q-label { font-size:.75rem; font-weight:700; color:#6c757d; text-transform:uppercase; letter-spacing:.05em; display:block; margin-bottom:6px; }
.eval-track { height:6px; background:#e9ecef; border-radius:50px; overflow:hidden; }
.eval-fill  { height:100%; background:linear-gradient(90deg,#6f42c1,#9b59b6); border-radius:50px; transition:width .4s ease; }
.eval-timer { background:#f3e9ff; color:#6f42c1; border:1px solid #c4b5fd; padding:8px 16px; border-radius:50px; font-weight:800; font-size:1rem; flex-shrink:0; font-variant-numeric:tabular-nums; transition:all .3s; }
.eval-timer--urgent { background:#fff5f5; color:#dc3545; border-color:#f1aeb5; animation:pulseT 1s ease-in-out infinite; }
@keyframes pulseT { 0%,100%{transform:scale(1)} 50%{transform:scale(1.04)} }

/* Dots */
.eval-dots { display:flex; gap:5px; justify-content:center; margin-bottom:20px; }
.eval-dot { width:9px; height:9px; border-radius:50%; background:#dee2e6; transition:all .3s; }
.eval-dot--active { background:#6f42c1; width:22px; border-radius:4px; }
.eval-dot--done   { background:#9b59b6; opacity:.55; }

/* Card */
.eval-card { background:white; border-radius:18px; border:1px solid #e9ecef; padding:32px 28px 24px; box-shadow:0 4px 20px rgba(0,0,0,.07); }
.eval-q-num  { font-size:.72rem; font-weight:700; text-transform:uppercase; letter-spacing:.1em; color:#6f42c1; margin-bottom:10px; }
.eval-q-text { font-size:1.05rem; font-weight:700; color:#1a202c; line-height:1.5; margin-bottom:24px; }
.eval-opciones { display:flex; flex-direction:column; gap:10px; margin-bottom:24px; }
.eval-opcion { display:flex; align-items:center; gap:12px; padding:14px 18px; border:2px solid #e9ecef; border-radius:12px; background:white; cursor:pointer; transition:all .2s; text-align:left; width:100%; }
.eval-opcion:hover { border-color:#c4b5fd; background:#f8f2ff; }
.eval-opcion--selected { border-color:#6f42c1 !important; background:#f3e9ff !important; box-shadow:0 0 0 4px rgba(111,66,193,.1); }
.eval-letra { width:30px; height:30px; border-radius:8px; background:#f3e9ff; color:#6f42c1; font-weight:800; font-size:.85rem; display:flex; align-items:center; justify-content:center; flex-shrink:0; transition:all .2s; }
.eval-opcion--selected .eval-letra { background:#6f42c1; color:white; }
.eval-texto { flex:1; font-size:.9rem; color:#212529; font-weight:500; }
.eval-check { color:#6f42c1; font-size:1.1rem; flex-shrink:0; }

/* Nav */
.eval-nav { display:flex; justify-content:space-between; gap:10px; }
.eval-btn-prev { background:transparent; border:2px solid #dee2e6; color:#6c757d; padding:10px 20px; border-radius:10px; font-weight:600; font-size:.88rem; cursor:pointer; transition:all .2s; display:inline-flex; align-items:center; }
.eval-btn-prev:hover:not(:disabled) { border-color:#6c757d; color:#212529; }
.eval-btn-prev:disabled { opacity:.35; cursor:not-allowed; }
.eval-btn-next, .eval-btn-finish { border:none; padding:11px 24px; border-radius:10px; font-weight:700; font-size:.9rem; cursor:pointer; transition:all .2s; display:inline-flex; align-items:center; margin-left:auto; }
.eval-btn-next { background:linear-gradient(135deg,#6f42c1,#5a32a3); color:white; box-shadow:0 3px 12px rgba(111,66,193,.3); }
.eval-btn-finish { background:linear-gradient(135deg,#198754,#146c43); color:white; box-shadow:0 3px 12px rgba(25,135,84,.3); }
.eval-btn-next:hover:not(:disabled), .eval-btn-finish:hover:not(:disabled) { transform:translateY(-1px); }
.eval-btn-next:disabled, .eval-btn-finish:disabled { opacity:.4; cursor:not-allowed; }

/* Transitions */
.slide-q-enter-active { animation: slideIn .35s cubic-bezier(.4,0,.2,1); }
.slide-q-leave-active { animation: slideOut .25s cubic-bezier(.4,0,.2,1); }
@keyframes slideIn  { from{opacity:0;transform:translateX(30px)} to{opacity:1;transform:translateX(0)} }
@keyframes slideOut { from{opacity:1;transform:translateX(0)} to{opacity:0;transform:translateX(-30px)} }

/* Results */
.eval-hero { display:flex; align-items:center; gap:24px; border-radius:18px; padding:28px 32px; margin-bottom:28px; box-shadow:0 4px 20px rgba(0,0,0,.08); flex-wrap:wrap; }
.eval-hero--excellent { background:linear-gradient(135deg,#d1fae5,#a7f3d0); }
.eval-hero--good      { background:linear-gradient(135deg,#ede9fe,#ddd6fe); }
.eval-hero--low       { background:linear-gradient(135deg,#fee2e2,#fecaca); }
.eval-score-box { display:flex; align-items:baseline; gap:4px; flex-shrink:0; }
.eval-score-big { font-size:4rem; font-weight:900; line-height:1; color:#1a202c; }
.eval-score-of  { font-size:1.4rem; font-weight:700; color:#6c757d; }
.eval-pct  { font-size:2rem; font-weight:900; color:#1a202c; }
.eval-msg  { font-size:1.1rem; font-weight:800; color:#1a202c; margin:4px 0; }
.eval-submsg { color:#495057; font-size:.88rem; margin:0; }

.eval-rev-title { font-size:1rem; font-weight:700; color:#1a202c; margin-bottom:16px; }
.eval-rev-list  { display:flex; flex-direction:column; gap:10px; margin-bottom:28px; }
.eval-rev-item  { border-radius:12px; border:1px solid #e9ecef; overflow:hidden; }
.eval-rev-item--ok   { border-left:4px solid #198754; }
.eval-rev-item--fail { border-left:4px solid #dc3545; }
.eval-rev-head { display:flex; align-items:flex-start; gap:12px; padding:12px 16px; background:#f8f9fa; }
.eval-rev-q { font-size:.88rem; font-weight:600; color:#212529; line-height:1.4; }
.eval-rev-body { padding:10px 16px 12px; display:flex; flex-direction:column; gap:4px; }
.eval-rev-row { display:flex; gap:8px; font-size:.83rem; flex-wrap:wrap; }
.eval-rev-lbl { color:#6c757d; flex-shrink:0; }

.eval-actions { display:flex; gap:12px; flex-wrap:wrap; justify-content:flex-end; }
.eval-btn-retry { background:transparent; border:2px solid #dee2e6; color:#6c757d; padding:12px 22px; border-radius:12px; font-weight:600; font-size:.9rem; cursor:pointer; transition:all .2s; display:inline-flex; align-items:center; }
.eval-btn-retry:hover { border-color:#6c757d; color:#212529; }
.eval-btn-done { background:linear-gradient(135deg,#6f42c1,#5a32a3); color:white; border:none; padding:13px 28px; border-radius:12px; font-size:.95rem; font-weight:700; cursor:pointer; transition:all .25s; box-shadow:0 4px 14px rgba(111,66,193,.35); display:inline-flex; align-items:center; }
.eval-btn-done:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 6px 20px rgba(111,66,193,.45); }
.eval-btn-done:disabled { opacity:.5; cursor:not-allowed; }
</style>
