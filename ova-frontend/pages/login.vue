<!-- pages/login.vue -->
<!-- Página de inicio de sesión -->
<template>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-logo">
        <i class="bi bi-diagram-2-fill"></i>
      </div>
      <h1 class="text-center fw-bold mb-1" style="font-size:1.5rem;">Iniciar Sesión</h1>
      <p class="text-center text-muted-sm mb-4">OVA — Orange Data Mining</p>

      <div v-if="errorMsg" class="alert alert-danger d-flex align-items-center gap-2 py-2" role="alert">
        <i class="bi bi-exclamation-triangle-fill"></i>
        <span>{{ errorMsg }}</span>
      </div>

      <form @submit.prevent="handleLogin" novalidate>
        <div class="mb-3">
          <label for="email" class="form-label fw-semibold">Correo electrónico</label>
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-envelope"></i></span>
            <input
              id="email"
              v-model="form.email"
              type="email"
              class="form-control"
              :class="{ 'is-invalid': errors.email }"
              placeholder="correo@universidad.edu"
              autocomplete="email"
            />
            <div class="invalid-feedback">{{ errors.email }}</div>
          </div>
        </div>

        <div class="mb-4">
          <label for="password" class="form-label fw-semibold">Contraseña</label>
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-lock"></i></span>
            <input
              id="password"
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              class="form-control"
              :class="{ 'is-invalid': errors.password }"
              placeholder="Tu contraseña"
              autocomplete="current-password"
            />
            <button type="button" class="btn btn-outline-secondary" @click="showPassword = !showPassword">
              <i :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
            </button>
            <div class="invalid-feedback">{{ errors.password }}</div>
          </div>
        </div>

        <button
          type="submit"
          class="btn btn-primary w-100 fw-semibold py-2"
          :disabled="loading"
        >
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          {{ loading ? 'Iniciando sesión...' : 'Iniciar Sesión' }}
        </button>
      </form>

      <hr class="my-4">
      <p class="text-center text-muted-sm">
        ¿No tienes cuenta?
        <NuxtLink to="/registro" class="text-primary fw-semibold">Regístrate aquí</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: [] })

const authStore = useAuthStore()
const router = useRouter()

const form = reactive({ email: '', password: '' })
const errors = reactive({ email: '', password: '' })
const errorMsg = ref('')
const loading = ref(false)
const showPassword = ref(false)

function validar(): boolean {
  errors.email = ''
  errors.password = ''
  let ok = true
  if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Ingresa un correo válido'
    ok = false
  }
  if (!form.password || form.password.length < 6) {
    errors.password = 'La contraseña debe tener al menos 6 caracteres'
    ok = false
  }
  return ok
}

async function handleLogin() {
  if (!validar()) return
  loading.value = true
  errorMsg.value = ''
  try {
    await authStore.login(form.email, form.password)
    await router.push('/dashboard')
  } catch (e: any) {
    errorMsg.value = e?.data?.statusMessage || 'Credenciales inválidas'
  } finally {
    loading.value = false
  }
}
</script>
