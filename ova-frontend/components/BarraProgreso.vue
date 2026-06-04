<!-- components/BarraProgreso.vue -->
<!-- Barra de progreso global y por competencia desde el progressStore -->
<template>
  <div class="card border-0 rounded-xl shadow-soft p-4">
    <div class="d-flex align-items-center justify-content-between mb-3">
      <h3 class="fw-bold mb-0" style="font-size:1rem;">Mi Progreso</h3>
      <span class="badge bg-primary fs-6">{{ progressStore.progresoGlobal }}%</span>
    </div>

    <!-- Progreso global -->
    <div class="mb-1 d-flex justify-content-between">
      <small class="fw-semibold text-muted">Progreso global</small>
    </div>
    <div class="ova-progress-bar mb-4" style="height:10px;">
      <div
        class="ova-progress-bar-fill"
        :class="{ success: progressStore.progresoGlobal === 100 }"
        :style="{ width: progressStore.progresoGlobal + '%' }"
      />
    </div>

    <!-- Por competencia -->
    <div
      v-for="comp in COMPETENCIAS_INFO"
      :key="comp.numero"
      class="mb-3"
    >
      <div class="d-flex justify-content-between align-items-center mb-1">
        <div class="d-flex align-items-center gap-2">
          <i :class="`bi ${comp.icono} text-primary`" style="font-size:.9rem;"></i>
          <small class="fw-semibold" style="font-size:.8rem;">C{{ comp.numero }}: {{ comp.titulo }}</small>
        </div>
        <small class="text-primary fw-bold">{{ progressStore.porcentajeCompetencia(comp.numero) }}%</small>
      </div>
      <div class="ova-progress-bar" style="height:6px;">
        <div
          class="ova-progress-bar-fill"
          :class="{ success: progressStore.porcentajeCompetencia(comp.numero) === 100 }"
          :style="{ width: progressStore.porcentajeCompetencia(comp.numero) + '%' }"
        />
      </div>
      <!-- Indicador de elementos -->
      <div class="d-flex gap-1 mt-1">
        <div
          v-for="e in 3" :key="e"
          class="flex-fill rounded"
          style="height:3px;"
          :style="{
            background: progressStore.elementoCompletado(comp.numero, e) ? '#198754' : '#e9ecef'
          }"
          :title="`Elemento ${e}: ${progressStore.elementoCompletado(comp.numero, e) ? 'Completado' : 'Pendiente'}`"
        />
      </div>
    </div>

    <!-- Estado de carga -->
    <div v-if="progressStore.loading" class="text-center py-2">
      <div class="spinner-border spinner-border-sm text-primary"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { COMPETENCIAS_INFO } from '~/utils/competencias'
const progressStore = useProgressStore()
</script>
