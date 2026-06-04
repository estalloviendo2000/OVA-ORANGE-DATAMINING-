<!-- pages/dashboard.vue -->
<!-- Panel principal del estudiante -->
<template>
  <div>
    <!-- Encabezado de bienvenida -->
    <div class="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
      <div>
        <h1 class="fw-bold mb-1" style="font-size:1.6rem;">
          ¡Bienvenido, {{ authStore.nombreUsuario }}! 👋
        </h1>
        <p class="text-muted mb-0">Continúa tu aprendizaje sobre árboles de decisión con Orange.</p>
      </div>
      <NuxtLink :to="rutaContinuar" class="btn btn-primary d-flex align-items-center gap-2">
        <i class="bi bi-play-circle-fill"></i>
        Continuar donde lo dejé
      </NuxtLink>
    </div>

    <!-- Progreso global -->
    <div class="card border-0 shadow-soft mb-4 rounded-xl">
      <div class="card-body p-4">
        <div class="d-flex align-items-center justify-content-between mb-2">
          <span class="fw-semibold">Progreso global del OVA</span>
          <span class="fw-bold text-primary fs-5">{{ progressStore.progresoGlobal }}%</span>
        </div>
        <div class="ova-progress-bar" style="height:12px;">
          <div
            class="ova-progress-bar-fill"
            :style="{ width: progressStore.progresoGlobal + '%' }"
          />
        </div>
        <div class="d-flex justify-content-between mt-2">
          <small class="text-muted">0%</small>
          <small class="text-muted">Meta: 100%</small>
        </div>
      </div>
    </div>

    <!-- Tarjetas de competencias -->
    <div class="row g-4">
      <div
        v-for="comp in COMPETENCIAS_INFO"
        :key="comp.numero"
        class="col-12 col-md-4"
      >
        <div
          class="competencia-card h-100"
          :class="getEstadoClase(comp.numero)"
          @click="irACompetencia(comp.numero)"
          role="button"
          :tabindex="0"
          @keyup.enter="irACompetencia(comp.numero)"
        >
          <!-- Ícono y estado -->
          <div class="d-flex align-items-start justify-content-between mb-3">
            <div
              class="rounded-3 p-2 d-flex align-items-center justify-content-center"
              style="width:48px;height:48px;background:#f0f4ff;"
            >
              <i :class="`bi ${comp.icono} fs-4`" style="color:#0d6efd;"></i>
            </div>
            <span
              class="badge"
              :class="getBadgeClase(comp.numero)"
            >
              {{ getEstadoLabel(comp.numero) }}
            </span>
          </div>

          <!-- Contenido -->
          <div class="mb-1" style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#6c757d;">
            Competencia {{ comp.numero }}
          </div>
          <h2 class="fw-bold mb-2" style="font-size:1.05rem;">{{ comp.titulo }}</h2>
          <p class="text-muted-sm mb-3" style="font-size:0.85rem;line-height:1.5;">{{ comp.descripcion }}</p>

          <!-- Progreso de la competencia -->
          <div class="mt-auto">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <small class="text-muted">Progreso</small>
              <small class="fw-semibold text-primary">
                {{ progressStore.porcentajeCompetencia(comp.numero) }}%
              </small>
            </div>
            <div class="ova-progress-bar">
              <div
                class="ova-progress-bar-fill"
                :class="{ success: progressStore.porcentajeCompetencia(comp.numero) === 100 }"
                :style="{ width: progressStore.porcentajeCompetencia(comp.numero) + '%' }"
              />
            </div>
            <!-- Sub-progreso de elementos -->
            <div class="d-flex gap-1 mt-2">
              <div
                v-for="elem in 3"
                :key="elem"
                class="flex-fill rounded"
                style="height:4px;"
                :style="{
                  background: progressStore.elementoCompletado(comp.numero, elem)
                    ? '#198754' : '#dee2e6'
                }"
                :title="`Elemento ${elem}`"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Información del OVA -->
    <div class="row g-3 mt-2">
      <div class="col-12 col-md-4">
        <div class="card border-0 rounded-xl text-center p-3" style="background:#f0f4ff;">
          <i class="bi bi-book fs-3 text-primary mb-2"></i>
          <div class="fw-bold">3 Competencias</div>
          <small class="text-muted">Preparar → Construir → Evaluar</small>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="card border-0 rounded-xl text-center p-3" style="background:#d1e7dd;">
          <i class="bi bi-layers fs-3 text-success mb-2"></i>
          <div class="fw-bold">9 Elementos</div>
          <small class="text-muted">3 elementos por competencia</small>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="card border-0 rounded-xl text-center p-3" style="background:#fff3cd;">
          <i class="bi bi-lightning-charge fs-3 text-warning mb-2"></i>
          <div class="fw-bold">45 Actividades</div>
          <small class="text-muted">5 etapas por elemento</small>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { COMPETENCIAS_INFO } from '~/utils/competencias'

definePageMeta({ middleware: 'auth' })

const authStore = useAuthStore()
const progressStore = useProgressStore()

// Cargar resumen de progreso al montar
onMounted(async () => {
  await progressStore.fetchResumen()
  await progressStore.fetchProgreso()
})

// Calcular la ruta "continuar" — primera etapa no completada
const rutaContinuar = computed(() => {
  const etapas = ['exploracion', 'conceptualizacion', 'aplicacion', 'sintesis', 'evaluacion']
  for (let c = 1; c <= 3; c++) {
    for (let e = 1; e <= 3; e++) {
      for (const etapa of etapas) {
        if (!progressStore.etapaCompletada(c, e, etapa)) {
          return `/competencia/${c}/elemento/${e}/${etapa}`
        }
      }
    }
  }
  return '/competencia/1/elemento/1/exploracion'
})

function getEstadoClase(num: number) {
  const pct = progressStore.porcentajeCompetencia(num)
  if (pct === 100) return 'completada'
  if (pct > 0) return 'en-progreso'
  return ''
}

function getBadgeClase(num: number) {
  const pct = progressStore.porcentajeCompetencia(num)
  if (pct === 100) return 'bg-success'
  if (pct > 0) return 'bg-warning text-dark'
  return 'bg-secondary'
}

function getEstadoLabel(num: number) {
  const pct = progressStore.porcentajeCompetencia(num)
  if (pct === 100) return '✓ Completada'
  if (pct > 0) return 'En progreso'
  return 'Por iniciar'
}

function irACompetencia(num: number) {
  navigateTo(`/competencia/${num}`)
}
</script>
