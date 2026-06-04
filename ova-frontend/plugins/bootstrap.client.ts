// plugins/bootstrap.client.ts
// Plugin para inicializar Bootstrap 5 en el lado del cliente
// Se registra como plugin de Nuxt solo en el cliente (sufijo .client.ts)

export default defineNuxtPlugin(async () => {
  // Importamos el JS de Bootstrap dinámicamente (solo en cliente)
  await import('bootstrap/dist/js/bootstrap.bundle.min.js')
})
