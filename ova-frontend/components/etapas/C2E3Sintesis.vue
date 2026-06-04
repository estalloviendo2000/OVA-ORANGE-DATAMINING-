<!-- components/etapas/C2E3Sintesis.vue -->
<template>
  <div class="sint-wrapper">
    <!-- Header -->
    <div class="sint-header">
      <div class="sint-badge"><i class="bi bi-diagram-3-fill me-2"></i>Síntesis — Competencia 2 · Elemento 3</div>
      <h1 class="sint-title">Mapa de Conceptos: Rutas de Decisión</h1>
      <p class="sint-sub">Repasa cómo leer e interpretar el recorrido de los datos a través del árbol.</p>
    </div>

    <!-- Mapa mental -->
    <div class="sint-map-card">
      <div class="sint-map-layout">
        
        <!-- Fila Superior -->
        <div class="sint-row">
          
          <!-- Rama 1: Qué son -->
          <div class="sint-branch-box">
            <div class="sint-node bg-success text-white">
              <i class="bi bi-question-circle-fill"></i><span>QUÉ SON</span>
            </div>
            <p class="sint-node-desc">El recorrido completo de un dato en el árbol</p>
            <div class="sint-chips-wrap">
              <span class="sint-chip text-success" style="background:#d1e7dd;">Camino nodo raíz a hoja</span>
              <span class="sint-chip text-success" style="background:#d1e7dd;">Una por cada dato</span>
              <span class="sint-chip text-success" style="background:#d1e7dd;">Siguen condiciones</span>
            </div>
          </div>

          <div class="sint-connector-v"></div>

          <!-- Nodo Central -->
          <div class="sint-center-node">
            <i class="bi bi-signpost-split-fill"></i>
            <div class="sint-center-label">RUTAS DE<br>DECISIÓN</div>
          </div>

          <div class="sint-connector-v"></div>

          <!-- Rama 2: Cómo se leen -->
          <div class="sint-branch-box">
            <div class="sint-node" style="background:#fd7e14;color:white;">
              <i class="bi bi-eye-fill"></i><span>CÓMO SE LEEN</span>
            </div>
            <p class="sint-node-desc">Empezar en raíz, seguir cada condición</p>
            <div class="sint-chips-wrap">
              <span class="sint-chip" style="background:#ffe8d6;color:#fd7e14;">De arriba hacia abajo</span>
              <span class="sint-chip" style="background:#ffe8d6;color:#fd7e14;">Siguiendo ramas</span>
              <span class="sint-chip" style="background:#ffe8d6;color:#fd7e14;">Condición por condición</span>
            </div>
          </div>

        </div>

        <!-- Conector vertical hacia abajo -->
        <div class="sint-connector-h"></div>

        <!-- Fila Inferior -->
        <div class="sint-row">
          <!-- Rama 3: En Orange -->
          <div class="sint-branch-box">
            <div class="sint-node" style="background:#6f42c1;color:white;">
              <i class="bi bi-laptop"></i><span>EN ORANGE</span>
            </div>
            <p class="sint-node-desc">Explorar rutas haciendo clic en el árbol</p>
            <div class="sint-chips-wrap">
              <span class="sint-chip" style="background:#f3e9ff;color:#6f42c1;">Tree Viewer</span>
              <span class="sint-chip" style="background:#f3e9ff;color:#6f42c1;">Clic en nodos</span>
              <span class="sint-chip" style="background:#f3e9ff;color:#6f42c1;">Ver subconjuntos</span>
            </div>
          </div>

          <div class="sint-connector-v"></div>

          <!-- Nodo Central Falso (solo visual para alinear) -->
          <div class="sint-center-node" style="opacity: 0; pointer-events: none;"></div>

          <div class="sint-connector-v"></div>

          <!-- Rama 4: Resultado -->
          <div class="sint-branch-box">
            <div class="sint-node" style="background:#0dcaf0;color:white;">
              <i class="bi bi-flag-fill"></i><span>RESULTADO</span>
            </div>
            <p class="sint-node-desc">Cada ruta termina en una predicción</p>
            <div class="sint-chips-wrap">
              <span class="sint-chip" style="background:#cff4fc;color:#055160;">Llega a una hoja</span>
              <span class="sint-chip" style="background:#cff4fc;color:#055160;">Obtiene predicción</span>
              <span class="sint-chip" style="background:#cff4fc;color:#055160;">Con porcentaje de confianza</span>
            </div>
          </div>
        </div>

        <!-- Líneas para conectar la fila de abajo al nodo central real -->
        <svg class="sint-svg-connections" width="100%" height="100%">
          <path d="M 50% 120 L 25% 120 L 25% 180" fill="none" stroke="url(#gradLines)" stroke-width="3" />
          <path d="M 50% 120 L 75% 120 L 75% 180" fill="none" stroke="url(#gradLines)" stroke-width="3" />
          <defs>
            <linearGradient id="gradLines" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:#0d6efd;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#dee2e6;stop-opacity:1" />
            </linearGradient>
          </defs>
        </svg>

      </div>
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
              @click="responderVF(i, true)">
              <i class="bi bi-check-lg me-1"></i>Verdadero
            </button>
            <button class="sint-vf-btn sint-vf-btn--f"
              :class="{ active: vfRespuestas[i] === false }"
              :disabled="vfCompletado[i]"
              @click="responderVF(i, false)">
              <i class="bi bi-x-lg me-1"></i>Falso
            </button>
          </div>
          <div v-if="vfCompletado[i]" class="sint-vf-feedback"
            :class="vfRespuestas[i] === preg.correcta ? 'ok' : 'fail'">
            <i :class="vfRespuestas[i] === preg.correcta ? 'bi bi-check-circle-fill' : 'bi bi-x-circle-fill'" class="me-1"></i>
            {{ vfRespuestas[i] === preg.correcta ? '¡Correcto!' : 'Incorrecto' }}
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="sint-footer">
      <button class="sint-btn-continuar" :disabled="!todasRespondidas" @click="irEvaluacion">
        <i class="bi bi-clipboard-check-fill me-2"></i>
        <span>Continuar a Evaluación</span>
      </button>
      <p v-if="!todasRespondidas" class="sint-hint">Responde las preguntas V/F para continuar.</p>
    </div>

  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'completar', p: { puntaje: number; respuestas: any[]; completado: boolean }): void }>()

const preguntasVF = [
  { texto: 'Una ruta va desde el nodo raíz hasta una hoja.', correcta: true },
  { texto: 'Todos los datos siguen la misma ruta.', correcta: false },
  { texto: 'En Orange puedes hacer clic en nodos para ver las rutas.', correcta: true },
]

const vfRespuestas = ref<(boolean | null)[]>([null, null, null])
const vfCompletado = ref([false, false, false])

const todasRespondidas = computed(() => vfCompletado.value.every(Boolean))

function responderVF(idx: number, resp: boolean) {
  vfRespuestas.value[idx] = resp
  vfCompletado.value[idx] = true
}

function irEvaluacion() {
  emit('completar', { puntaje: 100, respuestas: vfRespuestas.value, completado: true })
}
</script>

<style scoped>
.sint-wrapper { max-width: 860px; margin: 0 auto; padding-bottom: 40px; font-family: 'Inter', system-ui, sans-serif; }

/* Header */
.sint-header { text-align:center; background: linear-gradient(135deg, #e7f1ff, #f8f9fa); border-radius:18px; border:1px solid #b6d4fe; padding:28px 24px 22px; margin-bottom:28px; }
.sint-badge { display:inline-flex; align-items:center; background:#b6d4fe; color:#052c65; padding:5px 16px; border-radius:50px; font-size:.78rem; font-weight:700; margin-bottom:12px; }
.sint-title { font-size:1.6rem; font-weight:800; color:#1a202c; margin-bottom:8px; }
.sint-sub   { color:#495057; font-size:.95rem; margin:0; }

/* Map card */
.sint-map-card { background: linear-gradient(to bottom, #f0f7ff, #ffffff); border-radius:20px; border:1px solid #e9ecef; box-shadow:0 8px 25px rgba(13, 110, 253, 0.08); padding:40px 24px; margin-bottom:28px; position: relative; }

/* Map layout */
.sint-map-layout { display:flex; flex-direction:column; align-items:center; gap:0; position: relative; z-index: 2; }
.sint-row { display:flex; align-items:center; justify-content:center; gap:16px; flex-wrap:wrap; width:100%; margin-bottom: 30px; }
.sint-connector-h { width:3px; height:32px; background:linear-gradient(to bottom,#0d6efd,#dee2e6); margin:0 auto; border-radius: 4px; display: none; }
.sint-connector-v { width:30px; height:3px; background:linear-gradient(to right,#dee2e6,#0d6efd); flex-shrink:0; border-radius: 4px; }
.sint-row > .sint-connector-v:last-of-type { background:linear-gradient(to left,#dee2e6,#0d6efd); }

/* Center node */
.sint-center-node { width:130px; height:130px; border-radius:50%; background: linear-gradient(135deg, #0d6efd, #0b5ed7); display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; font-weight:800; font-size:.75rem; letter-spacing:.04em; position:relative; z-index:5; box-shadow:0 8px 20px rgba(13, 110, 253, 0.3); flex-shrink:0; color:white; transition:transform .3s; }
.sint-center-node:hover { transform:scale(1.05); }
.sint-center-node i { font-size:1.8rem; margin-bottom:4px; }
.sint-center-label { line-height:1.2; }

/* SVG Background connections */
.sint-svg-connections { position: absolute; top: 0; left: 0; z-index: 1; pointer-events: none; }

/* Branch nodes */
.sint-branch-box { display:flex; flex-direction:column; align-items:center; gap:8px; flex:1; min-width:180px; max-width:240px; position: relative; z-index: 3; }
.sint-node { display:flex; flex-direction:column; align-items:center; gap:6px; border-radius:14px; padding:14px 16px; font-size:.8rem; font-weight:700; text-align:center; box-shadow:0 4px 12px rgba(0,0,0,.1); width:100%; transition:transform .2s; }
.sint-node:hover { transform:translateY(-3px); }
.sint-node i { font-size:1.4rem; }
.sint-node-desc { font-size:.8rem; color:#6c757d; text-align:center; margin:0; line-height: 1.4; }
.sint-chips-wrap { display:flex; flex-wrap:wrap; gap:6px; justify-content:center; }
.sint-chip { padding:4px 12px; border-radius:50px; font-size:.72rem; font-weight:600; text-align: center; }

/* V/F section */
.sint-vf-section { background:#f8f9fa; border-radius:18px; border:1px solid #e9ecef; padding:28px; margin-bottom:28px; }
.sint-vf-title { font-size:1.1rem; font-weight:700; color:#1a202c; margin-bottom:20px; }
.sint-vf-cards { display:flex; flex-direction:column; gap:14px; }
.sint-vf-card { background:white; border-radius:14px; border:2px solid #e9ecef; padding:18px 20px; transition:border-color .3s; }
.sint-vf-card--ok   { border-color:#a3cfbb; background:#f0fdf4; }
.sint-vf-card--fail { border-color:#f1aeb5; background:#fff5f5; }
.sint-vf-text { font-size:1rem; font-weight:600; color:#212529; margin-bottom:14px; font-style:italic; }
.sint-vf-btns { display:flex; gap:10px; }
.sint-vf-btn { flex:1; padding:10px; border-radius:10px; font-weight:700; font-size:.9rem; border:2px solid transparent; cursor:pointer; transition:all .2s; display:inline-flex; align-items:center; justify-content:center; }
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
.sint-btn-continuar { border:none; padding:16px 40px; border-radius:14px; font-size:1.05rem; font-weight:700; cursor:pointer; transition:all .25s; display:inline-flex; align-items:center; color:white; background:linear-gradient(135deg, #0d6efd, #0b5ed7); box-shadow:0 8px 20px rgba(13, 110, 253, 0.3); }
.sint-btn-continuar:hover:not(:disabled) { transform:translateY(-3px); box-shadow:0 12px 25px rgba(13, 110, 253, 0.4); }
.sint-btn-continuar:disabled { opacity:.5; cursor:not-allowed; box-shadow: none; background: #6c757d; }
.sint-hint { margin-top:10px; font-size:.85rem; color:#6c757d; }

@media(max-width:800px){
  .sint-connector-v { display:none; }
  .sint-svg-connections { display:none; }
  .sint-branch-box { max-width:100%; margin-bottom: 16px; }
  .sint-center-node[style*="opacity: 0"] { display: none; }
}
</style>
