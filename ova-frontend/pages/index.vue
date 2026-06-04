<!-- pages/index.vue -->
<!-- Página raíz - redirige al dashboard si está autenticado -->
<template>
  <div class="d-flex align-items-center justify-content-center" style="min-height:100vh;">
    <div class="spinner-border text-primary"></div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const authStore = useAuthStore()

onMounted(async () => {
  if (authStore.isAuthenticated) {
    await navigateTo('/dashboard')
  } else {
    await navigateTo('/login')
  }
})
</script>
