<!-- components/NavSidebar.vue -->
<!-- Sidebar de navegación con competencias, elementos, estado y responsive offcanvas -->
<template>
  <!-- Sidebar desktop -->
  <aside class="ova-sidebar" :class="{ open: isOpen }">
    <!-- Brand -->
    <div class="ova-sidebar-brand">
      <div class="d-flex align-items-center gap-2 mb-1">
        <i class="bi bi-diagram-2-fill fs-4"></i>
        <h5 class="mb-0">Orange Data Mining</h5>
      </div>
      <small>OVA — Árboles de Decisión</small>
    </div>

    <!-- Navegación -->
    <nav class="ova-sidebar-nav">
      <!-- Dashboard -->
      <div class="ova-sidebar-section-title">Navegación</div>
      <NuxtLink to="/dashboard" class="ova-nav-item" :class="{ active: route.path === '/dashboard' }" @click="emit('close')">
        <i class="bi bi-house-door"></i> Dashboard
      </NuxtLink>

      <!-- Competencias -->
      <div class="ova-sidebar-section-title mt-2">Competencias</div>

      <div v-for="comp in COMPETENCIAS_INFO" :key="comp.numero">
        <!-- Cabecera de competencia clickeable -->
        <div
          class="ova-nav-item"
          :class="{ active: route.path.startsWith(`/competencia/${comp.numero}`) }"
          @click="toggleComp(comp.numero)"
          style="cursor:pointer;"
        >
          <i :class="`bi ${comp.icono}`"></i>
          <span class="flex-grow-1" style="font-size:.85rem;">C{{ comp.numero }}: {{ comp.titulo }}</span>
          <!-- Progreso badge -->
          <span class="badge-status bg-primary text-white" v-if="progressStore.porcentajeCompetencia(comp.numero) > 0">
            {{ progressStore.porcentajeCompetencia(comp.numero) }}%
          </span>
          <i class="bi ms-1" :class="expandidas.includes(comp.numero) ? 'bi-chevron-up' : 'bi-chevron-down'"
            style="font-size:.7rem;"></i>
        </div>

        <!-- Elementos (colapso) -->
        <div v-show="expandidas.includes(comp.numero)">
          <div v-for="elem in comp.elementos" :key="elem.numero">
            <div
              class="ova-nav-item py-2"
              :class="{
                disabled: esBloqueado(comp.numero, elem.numero),
                active: route.path.includes(`/competencia/${comp.numero}/elemento/${elem.numero}`)
              }"
              style="padding-left:40px;font-size:.82rem;"
              @click="!esBloqueado(comp.numero, elem.numero) && navegarElemento(comp.numero, elem.numero)"
            >
              <!-- Ícono de estado -->
              <i
                class="bi flex-shrink-0"
                :class="{
                  'bi-check-circle-fill text-success': progressStore.elementoCompletado(comp.numero, elem.numero),
                  'bi-lock-fill text-muted': esBloqueado(comp.numero, elem.numero),
                  'bi-circle text-primary': !progressStore.elementoCompletado(comp.numero, elem.numero) && !esBloqueado(comp.numero, elem.numero)
                }"
              ></i>
              <span>{{ elem.titulo }}</span>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- Perfil usuario en la parte inferior -->
    <div class="p-3 border-top mt-auto">
      <div class="d-flex align-items-center gap-2">
        <div class="ova-avatar" style="width:32px;height:32px;font-size:.75rem;">
          {{ authStore.inicialUsuario }}
        </div>
        <div style="min-width:0;">
          <div class="fw-semibold text-truncate" style="font-size:.82rem;">{{ authStore.nombreUsuario }}</div>
          <div class="text-muted-sm" style="font-size:.72rem;">Estudiante</div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { COMPETENCIAS_INFO } from '~/utils/competencias'

defineProps<{ isOpen?: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()

const route = useRoute()
const authStore = useAuthStore()
const progressStore = useProgressStore()

// Competencias expandidas en el sidebar
const expandidas = ref<number[]>([1])

function toggleComp(num: number) {
  const idx = expandidas.value.indexOf(num)
  if (idx >= 0) expandidas.value.splice(idx, 1)
  else expandidas.value.push(num)
}

function esBloqueado(comp: number, elem: number): boolean {
  if (elem === 1) return false
  return !progressStore.elementoCompletado(comp, elem - 1)
}

function navegarElemento(comp: number, elem: number) {
  // Navegar a la primera etapa no completada del elemento
  const etapas = ['exploracion', 'conceptualizacion', 'aplicacion', 'sintesis', 'evaluacion']
  for (const etapa of etapas) {
    if (!progressStore.etapaCompletada(comp, elem, etapa)) {
      navigateTo(`/competencia/${comp}/elemento/${elem}/${etapa}`)
      emit('close')
      return
    }
  }
  // Si todas completadas, ir a la primera
  navigateTo(`/competencia/${comp}/elemento/${elem}/exploracion`)
  emit('close')
}

// Expandir automáticamente la competencia activa
watch(() => route.path, (path) => {
  const match = path.match(/\/competencia\/(\d+)/)
  if (match) {
    const num = parseInt(match[1])
    if (!expandidas.value.includes(num)) expandidas.value.push(num)
  }
}, { immediate: true })
</script>
