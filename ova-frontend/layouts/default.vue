<!-- layouts/default.vue -->
<!-- Layout principal para páginas autenticadas -->
<!-- Contiene: sidebar de navegación + header con usuario + contenido de página -->

<template>
  <div class="ova-layout">
    <!-- Sidebar de navegación -->
    <NavSidebar :is-open="sidebarOpen" @close="sidebarOpen = false" />

    <!-- Overlay para móvil -->
    <div
      v-if="sidebarOpen"
      class="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
      style="z-index: 999;"
      @click="sidebarOpen = false"
    />

    <!-- Contenido principal -->
    <div class="ova-main">
      <!-- Header superior -->
      <header class="ova-header">
        <!-- Botón hamburguesa (móvil) -->
        <button
          class="btn btn-sm btn-outline-secondary d-md-none"
          @click="sidebarOpen = !sidebarOpen"
        >
          <i class="bi bi-list fs-5" />
        </button>

        <!-- Breadcrumb / Título de página -->
        <div class="ova-header-title">
          <slot name="header-title">OVA - Orange Data Mining</slot>
        </div>

        <!-- Info del usuario -->
        <div class="ova-header-user">
          <!-- Barra de progreso global mini -->
          <div class="d-none d-md-flex align-items-center gap-2 me-2">
            <small class="text-muted">Progreso:</small>
            <div style="width: 100px;">
              <div class="ova-progress-bar">
                <div
                  class="ova-progress-bar-fill"
                  :style="{ width: progressStore.progresoGlobal + '%' }"
                />
              </div>
            </div>
            <small class="text-primary fw-semibold">{{ progressStore.progresoGlobal }}%</small>
          </div>

          <!-- Avatar del usuario -->
          <div class="ova-avatar">
            {{ inicialUsuario }}
          </div>
          <div class="d-none d-md-block">
            <div class="fw-semibold" style="font-size: 0.88rem;">{{ authStore.user?.nombre || 'Estudiante' }}</div>
            <div class="text-muted-sm">Estudiante</div>
          </div>

          <!-- Botón logout -->
          <button
            class="btn btn-sm btn-outline-danger ms-2"
            title="Cerrar sesión"
            @click="cerrarSesion"
          >
            <i class="bi bi-box-arrow-right" />
          </button>
        </div>
      </header>

      <!-- Contenido de la página -->
      <main class="ova-content">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
// Importar stores necesarios
const authStore = useAuthStore()
const progressStore = useProgressStore()

// Estado del sidebar en móvil
const sidebarOpen = ref(false)

// Inicial del nombre de usuario para el avatar
const inicialUsuario = computed(() => {
  const nombre = authStore.user?.nombre || 'E'
  return nombre.charAt(0).toUpperCase()
})

// Cargar datos al montar el layout
onMounted(async () => {
  // Obtener el resumen de progreso del usuario
  await progressStore.fetchResumen()
})

// Función de cierre de sesión
async function cerrarSesion() {
  await authStore.logout()
  navigateTo('/login')
}
</script>
