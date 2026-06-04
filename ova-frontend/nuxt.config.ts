// nuxt.config.ts
// Configuración principal del proyecto Nuxt 3 para el OVA de Orange Data Mining

export default defineNuxtConfig({
  // Módulos de Nuxt a usar
  modules: [
    '@pinia/nuxt',
  ],

  // Variables de entorno públicas (accesibles en cliente y servidor)
  runtimeConfig: {
    // Variables privadas (solo servidor)
    apiBaseUrl: process.env.NUXT_API_BASE_URL || 'http://localhost:3001',
    // Variables públicas (cliente y servidor)
    public: {
      appName: 'OVA - Orange Data Mining',
    },
  },

  // Configuración de CSS global
  css: [
    'bootstrap/dist/css/bootstrap.min.css',
    'bootstrap-icons/font/bootstrap-icons.css',
    '~/assets/css/main.css',
  ],

  // Plugins de Vue
  plugins: [
    '~/plugins/bootstrap.client.ts',
  ],

  // Configuración de app
  app: {
    head: {
      title: 'OVA - Árboles de Decisión con Orange',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Objeto Virtual de Aprendizaje para enseñar el uso de Orange Data Mining con árboles de decisión',
        },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
        },
      ],
    },
  },

  // Configuración de TypeScript
  typescript: {
    strict: false,
    shim: false,
  },

  // Modo de desarrollo
  devtools: { enabled: true },

  // Compatibilidad con Nuxt 3
  compatibilityDate: '2024-07-30',
})
