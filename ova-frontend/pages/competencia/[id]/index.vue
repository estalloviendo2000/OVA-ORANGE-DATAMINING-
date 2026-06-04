<!-- pages/competencia/[id]/index.vue -->
<template>
  <div v-if="competenciaInfo">
    <nav aria-label="breadcrumb" class="mb-4">
      <ol class="breadcrumb">
        <li class="breadcrumb-item">
          <NuxtLink to="/dashboard" class="text-decoration-none">
            <i class="bi bi-house me-1"></i>Dashboard
          </NuxtLink>
        </li>
        <li class="breadcrumb-item active">{{ competenciaInfo.titulo }}</li>
      </ol>
    </nav>

    <div class="card border-0 rounded-xl shadow-soft mb-4 overflow-hidden">
      <div class="card-body p-4" style="background:linear-gradient(135deg,#0d6efd15,#f4f6fb);">
        <div class="d-flex align-items-center gap-3 mb-3">
          <div class="rounded-3 d-flex align-items-center justify-content-center"
            style="width:56px;height:56px;background:#0d6efd;color:white;font-size:1.5rem;">
            <i :class="`bi ${competenciaInfo.icono}`"></i>
          </div>
          <div>
            <div class="text-muted-sm">Competencia {{ id }}</div>
            <h1 class="fw-bold mb-0" style="font-size:1.4rem;">{{ competenciaInfo.titulo }}</h1>
          </div>
          <div class="ms-auto text-end d-none d-md-block">
            <div class="fw-bold text-primary fs-4">{{ porcentaje }}%</div>
            <small class="text-muted">completado</small>
          </div>
        </div>
        <p class="text-muted mb-3">{{ competenciaInfo.descripcion }}</p>
        <div class="ova-progress-bar" style="height:10px;">
          <div class="ova-progress-bar-fill" :style="{ width: porcentaje + '%' }" />
        </div>
      </div>
    </div>

    <div class="row g-3">
      <div v-for="elem in competenciaInfo.elementos" :key="elem.numero" class="col-12">
        <div class="card border-0 rounded-xl shadow-soft" :class="{ 'opacity-50': esBloqueado(elem.numero) }">
          <div class="card-body p-4">
            <div class="d-flex align-items-center gap-3 mb-3">
              <div class="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                style="width:44px;height:44px;font-size:1rem;flex-shrink:0;"
                :style="getElementoEstilo(elem.numero)">
                <i v-if="progressStore.elementoCompletado(+id, elem.numero)" class="bi bi-check-lg"></i>
                <i v-else-if="esBloqueado(elem.numero)" class="bi bi-lock-fill" style="font-size:.9rem;"></i>
                <span v-else>{{ elem.numero }}</span>
              </div>
              <div class="flex-grow-1">
                <div class="d-flex align-items-center gap-2 flex-wrap">
                  <h2 class="fw-semibold mb-0" style="font-size:1rem;">
                    Elemento {{ elem.numero }}: {{ elem.titulo }}
                  </h2>
                  <span class="badge" :class="getElementoBadge(elem.numero)">
                    {{ getElementoLabel(elem.numero) }}
                  </span>
                </div>
                <p class="text-muted-sm mb-0 mt-1">{{ elem.descripcion }}</p>
              </div>
            </div>
            <div v-if="!esBloqueado(elem.numero)" class="d-flex flex-wrap gap-2">
              <NuxtLink
                v-for="etapa in ETAPAS_ORDEN" :key="etapa"
                :to="`/competencia/${id}/elemento/${elem.numero}/${etapa}`"
                class="text-decoration-none">
                <span class="badge d-flex align-items-center gap-1 py-2 px-3"
                  :class="getEtapaBadge(elem.numero, etapa)" style="font-size:.78rem;">
                  <i :class="`bi ${ETAPAS_INFO[etapa].icono}`"></i>
                  {{ ETAPAS_INFO[etapa].label }}
                  <i v-if="progressStore.etapaCompletada(+id, elem.numero, etapa)"
                    class="bi bi-check-circle-fill ms-1"></i>
                </span>
              </NuxtLink>
            </div>
            <div v-else class="alert alert-secondary py-2 mb-0 d-flex align-items-center gap-2">
              <i class="bi bi-lock"></i>
              <span class="text-muted-sm">Completa el elemento {{ elem.numero - 1 }} para desbloquear este.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="text-center py-5">
    <div class="spinner-border text-primary mb-3"></div>
    <p class="text-muted">Cargando competencia...</p>
  </div>
</template>

<script setup lang="ts">
import { COMPETENCIAS_INFO, ETAPAS_INFO, ETAPAS_ORDEN } from '~/utils/competencias'
definePageMeta({ middleware: 'auth' })
const route = useRoute()
const id = computed(() => Number(route.params.id))
const progressStore = useProgressStore()
const competenciaInfo = computed(() => COMPETENCIAS_INFO.find((c) => c.numero === id.value))
const porcentaje = computed(() => progressStore.porcentajeCompetencia(id.value))
onMounted(async () => {
  await progressStore.fetchProgreso()
  await progressStore.fetchResumen()
})
function esBloqueado(n: number) { return n !== 1 && !progressStore.elementoCompletado(id.value, n - 1) }
function getElementoEstilo(n: number) {
  if (progressStore.elementoCompletado(id.value, n)) return 'background:#198754;color:white;'
  if (esBloqueado(n)) return 'background:#dee2e6;color:#6c757d;'
  return 'background:#0d6efd;color:white;'
}
function getElementoBadge(n: number) {
  if (progressStore.elementoCompletado(id.value, n)) return 'bg-success'
  if (esBloqueado(n)) return 'bg-secondary'
  return 'bg-primary'
}
function getElementoLabel(n: number) {
  if (progressStore.elementoCompletado(id.value, n)) return '✓ Completado'
  if (esBloqueado(n)) return '🔒 Bloqueado'
  return 'En progreso'
}
function getEtapaBadge(n: number, etapa: string) {
  return progressStore.etapaCompletada(id.value, n, etapa) ? 'bg-success text-white' : 'bg-light text-dark border'
}
</script>
