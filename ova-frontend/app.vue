<!-- app.vue -->
<!-- Componente raíz de la aplicación Nuxt 3 -->
<!-- Aplica el middleware de autenticación globalmente -->

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
// Aplicar middleware de autenticación a todas las páginas
definePageMeta({
  middleware: 'auth',
})
</script>
