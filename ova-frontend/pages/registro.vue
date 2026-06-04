<!-- pages/registro.vue -->
<!-- Página de registro de nuevos estudiantes -->
<template>
  <div class="auth-page">
    <div class="auth-card" style="max-width:480px;">
      <div class="auth-logo">
        <i class="bi bi-person-plus-fill"></i>
      </div>
      <h1 class="text-center fw-bold mb-1" style="font-size:1.5rem;">Crear Cuenta</h1>
      <p class="text-center text-muted-sm mb-4">Únete al OVA de Orange Data Mining</p>

      <div v-if="errorMsg" class="alert alert-danger d-flex align-items-center gap-2 py-2">
        <i class="bi bi-exclamation-triangle-fill"></i>
        <span>{{ errorMsg }}</span>
      </div>

      <form @submit.prevent="handleRegister" novalidate>
        <div class="mb-3">
          <label for="nombre" class="form-label fw-semibold">Nombre completo</label>
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-person"></i></span>
            <input
              id="nombre"
              v-model="form.nombre"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': errors.nombre }"
              placeholder="Tu nombre completo"
              autocomplete="name"
            />
            <div class="invalid-feedback">{{ errors.nombre }}</div>
          </div>
        </div>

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

        <div class="mb-3">
          <label for="password" class="form-label fw-semibold">Contraseña</label>
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-lock"></i></span>
            <input
              id="password"
              v-model="form.password"
              :type="showPass ? 'text' : 'password'"
              class="form-control"
              :class="{ 'is-invalid': errors.password }"
              placeholder="Mínimo 6 caracteres"
              autocomplete="new-password"
            />
            <button type="button" class="btn btn-outline-secondary" @click="showPass = !showPass">
              <i :class="showPass ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
            </button>
            <div class="invalid-feedback">{{ errors.password }}</div>
          </div>
        </div>

        <div class="mb-4">
          <label for="confirmar" class="form-label fw-semibold">Confirmar contraseña</label>
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-lock-fill"></i></span>
            <input
              id="confirmar"
              v-model="form.confirmar"
              :type="showPass ? 'text' : 'password'"
              class="form-control"
              :class="{ 'is-invalid': errors.confirmar }"
              placeholder="Repite tu contraseña"
              autocomplete="new-password"
            />
            <div class="invalid-feedback">{{ errors.confirmar }}</div>
          </div>
        </div>

        <!-- Indicador de fortaleza de contraseña -->
        <div v-if="form.password" class="mb-3">
          <small class="text-muted">Fortaleza: </small>
          <div class="ova-progress-bar mt-1" style="height:4px;">
            <div
              class="ova-progress-bar-fill"
              :style="{ width: passwordStrength + '%', background: passwordStrengthColor }"
            />
          </div>
        </div>

        <button
          type="submit"
          class="btn btn-primary w-100 fw-semibold py-2"
          :disabled="loading"
        >
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          {{ loading ? 'Creando cuenta...' : 'Crear Cuenta' }}
        </button>
      </form>

      <hr class="my-4">
      <p class="text-center text-muted-sm">
        ¿Ya tienes cuenta?
        <NuxtLink to="/login" class="text-primary fw-semibold">Inicia sesión</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: [] })

const authStore = useAuthStore()
const router = useRouter()

const form = reactive({ nombre: '', email: '', password: '', confirmar: '' })
const errors = reactive({ nombre: '', email: '', password: '', confirmar: '' })
const errorMsg = ref('')
const loading = ref(false)
const showPass = ref(false)

const passwordStrength = computed(() => {
  const p = form.password
  if (!p) return 0
  let score = 0
  if (p.length >= 6) score += 25
  if (p.length >= 10) score += 25
  if (/[A-Z]/.test(p)) score += 25
  if (/[0-9!@#$%^&*]/.test(p)) score += 25
  return score
})

const passwordStrengthColor = computed(() => {
  if (passwordStrength.value <= 25) return '#dc3545'
  if (passwordStrength.value <= 50) return '#ffc107'
  if (passwordStrength.value <= 75) return '#0d6efd'
  return '#198754'
})

function validar(): boolean {
  let ok = true
  errors.nombre = errors.email = errors.password = errors.confirmar = ''
  if (!form.nombre || form.nombre.trim().length < 2) {
    errors.nombre = 'El nombre debe tener al menos 2 caracteres'; ok = false
  }
  if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Ingresa un correo válido'; ok = false
  }
  if (!form.password || form.password.length < 6) {
    errors.password = 'La contraseña debe tener al menos 6 caracteres'; ok = false
  }
  if (form.password !== form.confirmar) {
    errors.confirmar = 'Las contraseñas no coinciden'; ok = false
  }
  return ok
}

async function handleRegister() {
  if (!validar()) return
  loading.value = true
  errorMsg.value = ''
  try {
    await authStore.register(form.nombre.trim(), form.email, form.password)
    await router.push('/dashboard')
  } catch (e: any) {
    errorMsg.value = e?.data?.statusMessage || 'Error al crear la cuenta'
  } finally {
    loading.value = false
  }
}
</script>
