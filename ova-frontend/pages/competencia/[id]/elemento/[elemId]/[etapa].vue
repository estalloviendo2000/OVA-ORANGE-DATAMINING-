<!-- pages/competencia/[id]/elemento/[elemId]/[etapa].vue -->
<!-- Vista de una etapa: renderiza componente específico (C1E1) o actividad genérica -->
<template>
  <div>
    <!-- Breadcrumb -->
    <nav aria-label="breadcrumb" class="mb-4">
      <ol class="breadcrumb">
        <li class="breadcrumb-item">
          <NuxtLink to="/dashboard" class="text-decoration-none">
            <i class="bi bi-house me-1"></i>Dashboard
          </NuxtLink>
        </li>
        <li class="breadcrumb-item">
          <NuxtLink :to="`/competencia/${id}`" class="text-decoration-none">
            Competencia {{ id }}
          </NuxtLink>
        </li>
        <li class="breadcrumb-item">Elemento {{ elemId }}</li>
        <li class="breadcrumb-item active">{{ ETAPAS_INFO[etapa]?.label }}</li>
      </ol>
    </nav>

    <!-- Barra de progreso de etapas -->
    <div class="card border-0 rounded-xl shadow-soft mb-4">
      <div class="card-body p-3">
        <div class="d-flex gap-1 align-items-center">
          <template v-for="(et, idx) in ETAPAS_ORDEN" :key="et">
            <div class="d-flex align-items-center gap-1 flex-1" style="flex:1;">
              <div
                class="rounded-pill text-center py-1 px-2 text-nowrap"
                style="font-size:.72rem;font-weight:600;cursor:pointer;flex:1;"
                :style="getEtapaEstilo(et)"
                @click="navegarEtapa(et)"
              >
                <i :class="`bi ${ETAPAS_INFO[et].icono} me-1`"></i>
                <span class="d-none d-md-inline">{{ ETAPAS_INFO[et].label }}</span>
              </div>
              <i v-if="idx < ETAPAS_ORDEN.length - 1" class="bi bi-chevron-right text-muted" style="font-size:.7rem;"></i>
            </div>
          </template>
        </div>
      </div>
    </div>

    <!-- ═══════════════════════════════════════════════════
         COMPONENTES ESPECÍFICOS — Competencia 1, Elemento 1
         ═══════════════════════════════════════════════════ -->
    <template v-if="esC1E1">
      <Exploracion
        v-if="etapa === 'exploracion'"
        @completar="handleCompletar"
      />
      <Conceptualizacion
        v-else-if="etapa === 'conceptualizacion'"
        @completar="handleCompletar"
      />
      <Aplicacion
        v-else-if="etapa === 'aplicacion'"
        @completar="handleCompletar"
      />
      <Sintesis
        v-else-if="etapa === 'sintesis'"
        @completar="handleCompletar"
      />
      <Evaluacion
        v-else-if="etapa === 'evaluacion'"
        @completar="handleCompletar"
      />
    </template>

    <!-- ═══════════════════════════════════════════════════
         COMPONENTES ESPECÍFICOS — Competencia 2, Elemento 1
         ═══════════════════════════════════════════════════ -->
    <template v-else-if="esC2E1">
      <C2E1Exploracion
        v-if="etapa === 'exploracion'"
        @completar="handleCompletar"
      />
      <C2E1Conceptualizacion
        v-else-if="etapa === 'conceptualizacion'"
        @completar="handleCompletar"
      />
      <C2E1Aplicacion
        v-else-if="etapa === 'aplicacion'"
        @completar="handleCompletar"
      />
      <C2E1Sintesis
        v-else-if="etapa === 'sintesis'"
        @completar="handleCompletar"
      />
      <C2E1Evaluacion
        v-else-if="etapa === 'evaluacion'"
        @completar="handleCompletar"
      />
    </template>

    <!-- ═══════════════════════════════════════════════════
         COMPONENTES ESPECÍFICOS — Competencia 2, Elemento 2
         ═══════════════════════════════════════════════════ -->
    <template v-else-if="esC2E2">
      <C2E2Exploracion
        v-if="etapa === 'exploracion'"
        @completar="handleCompletar"
      />
      <C2E2Conceptualizacion
        v-else-if="etapa === 'conceptualizacion'"
        @completar="handleCompletar"
      />
      <C2E2Aplicacion
        v-else-if="etapa === 'aplicacion'"
        @completar="handleCompletar"
      />
      <C2E2Sintesis
        v-else-if="etapa === 'sintesis'"
        @completar="handleCompletar"
      />
      <C2E2Evaluacion
        v-else-if="etapa === 'evaluacion'"
        @completar="handleCompletar"
      />
    </template>

    <!-- ═══════════════════════════════════════════════════
         COMPONENTES ESPECÍFICOS — Competencia 2, Elemento 3
         ═══════════════════════════════════════════════════ -->
    <template v-else-if="esC2E3">
      <C2E3Exploracion
        v-if="etapa === 'exploracion'"
        @completar="handleCompletar"
      />
      <C2E3Conceptualizacion
        v-else-if="etapa === 'conceptualizacion'"
        @completar="handleCompletar"
      />
      <C2E3Aplicacion
        v-else-if="etapa === 'aplicacion'"
        @completar="handleCompletar"
      />
      <C2E3Sintesis
        v-else-if="etapa === 'sintesis'"
        @completar="handleCompletar"
      />
      <C2E3Evaluacion
        v-else-if="etapa === 'evaluacion'"
        @completar="handleCompletar"
      />
    </template>

    <!-- ═══════════════════════════════════════════════════
         COMPONENTES ESPECÍFICOS — Competencia 3, Elemento 1
         ═══════════════════════════════════════════════════ -->
    <template v-else-if="esC3E1">
      <C3E1Exploracion
        v-if="etapa === 'exploracion'"
        @completar="handleCompletar"
      />
      <C3E1Conceptualizacion
        v-else-if="etapa === 'conceptualizacion'"
        @completar="handleCompletar"
      />
      <C3E1Aplicacion
        v-else-if="etapa === 'aplicacion'"
        @completar="handleCompletar"
      />
      <C3E1Sintesis
        v-else-if="etapa === 'sintesis'"
        @completar="handleCompletar"
      />
      <C3E1Evaluacion
        v-else-if="etapa === 'evaluacion'"
        @completar="handleCompletar"
      />
    </template>

    <!-- ═══════════════════════════════════════════════════
         COMPONENTES ESPECÍFICOS — Competencia 3, Elemento 2
         ═══════════════════════════════════════════════════ -->
    <template v-else-if="esC3E2">
      <C3E2Exploracion
        v-if="etapa === 'exploracion'"
        @completar="handleCompletar"
      />
      <C3E2Conceptualizacion
        v-else-if="etapa === 'conceptualizacion'"
        @completar="handleCompletar"
      />
      <C3E2Aplicacion
        v-else-if="etapa === 'aplicacion'"
        @completar="handleCompletar"
      />
      <C3E2Sintesis
        v-else-if="etapa === 'sintesis'"
        @completar="handleCompletar"
      />
      <C3E2Evaluacion
        v-else-if="etapa === 'evaluacion'"
        @completar="handleCompletar"
      />
    </template>

    <!-- ═══════════════════════════════════════════════════
         ACTIVIDADES GENÉRICAS — resto de competencias
         ═══════════════════════════════════════════════════ -->
    <template v-else>
      <div v-if="actividadStore.loading" class="text-center py-5">
        <div class="spinner-border text-primary mb-3"></div>
        <p class="text-muted">Cargando actividad...</p>
      </div>

      <div v-else-if="actividadStore.actividadActual">
        <component
          :is="componenteActividad"
          :actividad="actividadStore.actividadActual"
          @completar="handleCompletar"
        />

        <!-- Botones de navegación genéricos -->
        <div class="d-flex justify-content-between align-items-center mt-4 flex-wrap gap-2">
          <button
            v-if="etapaAnterior"
            class="btn btn-outline-secondary d-flex align-items-center gap-2"
            @click="navegarEtapa(etapaAnterior)"
          >
            <i class="bi bi-arrow-left"></i> Etapa anterior
          </button>
          <div v-else></div>

          <button
            v-if="etapaSiguiente && etapaCompletada"
            class="btn btn-primary d-flex align-items-center gap-2 ms-auto"
            @click="irSiguienteEtapa"
          >
            Siguiente etapa <i class="bi bi-arrow-right"></i>
          </button>

          <div v-if="!etapaSiguiente && etapaCompletada" class="ms-auto">
            <button
              class="btn btn-success d-flex align-items-center gap-2"
              @click="irSiguienteElemento"
            >
              <i class="bi bi-check-circle"></i>
              {{ elementoSiguienteRuta ? 'Siguiente Elemento' : 'Ir al Dashboard' }}
            </button>
          </div>
        </div>
      </div>

      <div v-else class="alert alert-warning">
        <i class="bi bi-exclamation-triangle me-2"></i>
        No se encontró la actividad para esta etapa.
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ETAPAS_INFO, ETAPAS_ORDEN } from '~/utils/competencias'

// Importar componentes de etapas específicas (C1 E1)
import Exploracion from '~/components/etapas/Exploracion.vue'
import Conceptualizacion from '~/components/etapas/Conceptualizacion.vue'
import Aplicacion from '~/components/etapas/Aplicacion.vue'
import Sintesis from '~/components/etapas/Sintesis.vue'
import Evaluacion from '~/components/etapas/Evaluacion.vue'

// Importar componentes de etapas específicas (C2 E1)
import C2E1Exploracion from '~/components/etapas/C2E1Exploracion.vue'
import C2E1Conceptualizacion from '~/components/etapas/C2E1Conceptualizacion.vue'
import C2E1Aplicacion from '~/components/etapas/C2E1Aplicacion.vue'
import C2E1Sintesis from '~/components/etapas/C2E1Sintesis.vue'
import C2E1Evaluacion from '~/components/etapas/C2E1Evaluacion.vue'

// Importar componentes de etapas específicas (C2 E2)
import C2E2Exploracion from '~/components/etapas/C2E2Exploracion.vue'
import C2E2Conceptualizacion from '~/components/etapas/C2E2Conceptualizacion.vue'
import C2E2Aplicacion from '~/components/etapas/C2E2Aplicacion.vue'
import C2E2Sintesis from '~/components/etapas/C2E2Sintesis.vue'
import C2E2Evaluacion from '~/components/etapas/C2E2Evaluacion.vue'

// Importar componentes de etapas específicas (C2 E3)
import C2E3Exploracion from '~/components/etapas/C2E3Exploracion.vue'
import C2E3Conceptualizacion from '~/components/etapas/C2E3Conceptualizacion.vue'
import C2E3Aplicacion from '~/components/etapas/C2E3Aplicacion.vue'
import C2E3Sintesis from '~/components/etapas/C2E3Sintesis.vue'
import C2E3Evaluacion from '~/components/etapas/C2E3Evaluacion.vue'

// Importar componentes de etapas específicas (C3 E1)
import C3E1Exploracion from '~/components/etapas/C3E1Exploracion.vue'
import C3E1Conceptualizacion from '~/components/etapas/C3E1Conceptualizacion.vue'
import C3E1Aplicacion from '~/components/etapas/C3E1Aplicacion.vue'
import C3E1Sintesis from '~/components/etapas/C3E1Sintesis.vue'
import C3E1Evaluacion from '~/components/etapas/C3E1Evaluacion.vue'

// Importar componentes de etapas específicas (C3 E2)
import C3E2Exploracion from '~/components/etapas/C3E2Exploracion.vue'
import C3E2Conceptualizacion from '~/components/etapas/C3E2Conceptualizacion.vue'
import C3E2Aplicacion from '~/components/etapas/C3E2Aplicacion.vue'
import C3E2Sintesis from '~/components/etapas/C3E2Sintesis.vue'
import C3E2Evaluacion from '~/components/etapas/C3E2Evaluacion.vue'

definePageMeta({ middleware: 'auth' })

const route = useRoute()
const id = computed(() => Number(route.params.id))
const elemId = computed(() => Number(route.params.elemId))
const etapa = computed(() => route.params.etapa as string)
type EtapaKey = 'exploracion' | 'conceptualizacion' | 'aplicacion' | 'sintesis' | 'evaluacion'

const actividadStore = useActivitiesStore()
const progressStore = useProgressStore()

// ¿Es Competencia 1 Elemento 1, 2 o 3? → usar componentes visuales específicos
const esC1E1 = computed(() => id.value === 1 && (elemId.value === 1 || elemId.value === 2 || elemId.value === 3))

// ¿Es Competencia 2 Elemento 1?
const esC2E1 = computed(() => id.value === 2 && elemId.value === 1)

// ¿Es Competencia 2 Elemento 2?
const esC2E2 = computed(() => id.value === 2 && elemId.value === 2)

// ¿Es Competencia 2 Elemento 3?
const esC2E3 = computed(() => id.value === 2 && elemId.value === 3)

// ¿Es Competencia 3 Elemento 1?
const esC3E1 = computed(() => id.value === 3 && elemId.value === 1)

// ¿Es Competencia 3 Elemento 2?
const esC3E2 = computed(() => id.value === 3 && elemId.value === 2)

// Estado de si la etapa actual fue completada en esta sesión
const etapaCompletada = ref(false)
const resultadoActividad = ref<{ puntaje: number; respuestas: any[]; completado: boolean } | null>(null)

// Cargar actividad genérica si corresponde
watchEffect(async () => {
  if (esC1E1.value || esC2E1.value || esC2E2.value || esC2E3.value || esC3E1.value || esC3E2.value) return  // No usar store para componentes específicos
  etapaCompletada.value = false
  resultadoActividad.value = null
  try {
    await actividadStore.fetchActividad(id.value, elemId.value, etapa.value)
  } catch {}
})

onMounted(async () => {
  await progressStore.fetchProgreso()
  etapaCompletada.value = progressStore.etapaCompletada(id.value, elemId.value, etapa.value)
})

// Componente dinámico para actividades genéricas
const componenteActividad = computed(() => {
  const tipo = actividadStore.actividadActual?.tipo
  const map: Record<string, string> = {
    quiz: 'ActivityQuiz',
    arrastrar: 'ActivityArrastrar',
    seleccion: 'ActivitySeleccion',
    calculo: 'ActivityCalculo',
    reflexion: 'ActivityReflexion',
  }
  return map[tipo || ''] || 'ActivityQuiz'
})

// Etapa anterior / siguiente
const etapaAnterior = computed(() => {
  const idx = ETAPAS_ORDEN.indexOf(etapa.value as EtapaKey)
  return idx > 0 ? ETAPAS_ORDEN[idx - 1] : null
})

const etapaSiguiente = computed(() => {
  const idx = ETAPAS_ORDEN.indexOf(etapa.value as EtapaKey)
  return idx < ETAPAS_ORDEN.length - 1 ? ETAPAS_ORDEN[idx + 1] : null
})

const elementoSiguienteRuta = computed(() => {
  if (elemId.value < 3) return `/competencia/${id.value}/elemento/${elemId.value + 1}/exploracion`
  if (id.value < 3) return `/competencia/${id.value + 1}/elemento/1/exploracion`
  return null
})

function getEtapaEstilo(et: string) {
  const completada = progressStore.etapaCompletada(id.value, elemId.value, et)
  const actual = et === etapa.value
  if (actual) return 'background:#0d6efd;color:white;'
  if (completada) return 'background:#198754;color:white;'
  return 'background:#f8f9fa;color:#6c757d;border:1px solid #dee2e6;'
}

function navegarEtapa(et: string | null) {
  if (!et) return
  navigateTo(`/competencia/${id.value}/elemento/${elemId.value}/${et}`)
}

async function handleCompletar(resultado: { puntaje: number; respuestas: any[]; completado: boolean }) {
  resultadoActividad.value = resultado
  etapaCompletada.value = true

  // Guardar progreso en la API — siempre, para todos los casos (C1E1 y genéricos)
  try {
    // a) Guardar progreso
    await progressStore.guardarProgreso({
      competencia: id.value,
      elemento: elemId.value,
      etapa: etapa.value,
      completado: resultado.completado,
      puntaje: resultado.puntaje,
      respuestas: resultado.respuestas ?? [],
    })
    
    // c) Actualizar store explícitamente
    await progressStore.fetchProgreso()
    // d) Actualizar resumen
    await progressStore.fetchResumen()
  } catch (e) {
    console.error('[handleCompletar] Error al guardar progreso:', e)
    // Continuamos navegando aunque falle el guardado para no bloquear al estudiante
  }

  // e) Navegación general basada en ETAPAS_ORDEN
  // Orden: exploracion → conceptualizacion → aplicacion → sintesis → evaluacion → siguiente elemento
  if (etapaSiguiente.value) {
    navegarEtapa(etapaSiguiente.value)
  } else {
    // Última etapa del elemento → siguiente elemento o dashboard
    irSiguienteElemento()
  }
}

function irSiguienteEtapa() {
  if (etapaSiguiente.value) navegarEtapa(etapaSiguiente.value)
}

function irSiguienteElemento() {
  if (elementoSiguienteRuta.value) navigateTo(elementoSiguienteRuta.value)
  else navigateTo('/dashboard')
}
</script>
