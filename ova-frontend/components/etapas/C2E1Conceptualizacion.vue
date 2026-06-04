<!-- components/etapas/C2E1Conceptualizacion.vue -->
<template>
  <div class="conc-wrapper">
    <!-- Encabezado -->
    <div class="conc-header">
      <div class="conc-badge"><i class="bi bi-book-half me-2"></i>Conceptualización — Competencia 2 · Elemento 1</div>
      <h1 class="conc-title">Conoce el Widget Tree y sus Parámetros</h1>
      <p class="conc-subtitle">Descubre cómo configurar correctamente un árbol de decisión en Orange Data Mining para obtener modelos precisos y confiables.</p>
    </div>

    <!-- Lista de Conceptos -->
    <div class="conc-cards">

      <!-- TARJETA 1 -->
      <div class="conc-card" style="border-left-color: #0d6efd;">
        <div class="conc-card-icon" style="background-color: #e7f1ff; color: #0d6efd;">
          <i class="bi bi-diagram-3"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">¿Qué es el widget Tree en Orange?</h2>
          <p class="conc-card-text">
            En Orange Data Mining, el widget <strong>Tree</strong> es la herramienta que construye tu árbol de decisión. Para usarlo necesitas conectarlo a tus datos. Cuando haces doble clic sobre él, se abre una ventana con parámetros que controlan cómo se construye el árbol.
          </p>
          <div class="conc-visual">
            <div class="orange-widget-sim">
              <div class="orange-widget-icon">
                <i class="bi bi-diagram-3-fill"></i>
              </div>
              <div class="orange-widget-label">Tree</div>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 2 -->
      <div class="conc-card" style="border-left-color: #198754;">
        <div class="conc-card-icon" style="background-color: #d1e7dd; color: #198754;">
          <i class="bi bi-arrows-expand"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">Profundidad máxima del árbol</h2>
          <p class="conc-card-text">
            El parámetro <strong>'Limit the maximal tree depth to'</strong> controla cuántos niveles puede tener tu árbol. Un árbol muy profundo (muchos niveles) puede memorizar los datos de entrenamiento pero fallar con datos nuevos. Esto se llama sobreajuste. Se recomienda empezar con valores entre 3 y 5.
          </p>
          <div class="conc-visual conc-visual-flex">
            <div class="visual-box">
              <div class="visual-box-title text-success">Depth = 2 (Recomendado)</div>
              <svg width="120" height="80" viewBox="0 0 120 80">
                <circle cx="60" cy="15" r="8" fill="#198754"/>
                <line x1="60" y1="23" x2="30" y2="45" stroke="#198754" stroke-width="2"/>
                <line x1="60" y1="23" x2="90" y2="45" stroke="#198754" stroke-width="2"/>
                <circle cx="30" cy="50" r="8" fill="#198754"/>
                <circle cx="90" cy="50" r="8" fill="#198754"/>
              </svg>
            </div>
            <div class="visual-box">
              <div class="visual-box-title text-danger">Depth = 10 (Sobreajuste)</div>
              <svg width="120" height="80" viewBox="0 0 120 80">
                <circle cx="60" cy="10" r="4" fill="#dc3545"/>
                <line x1="60" y1="14" x2="40" y2="25" stroke="#dc3545" stroke-width="1"/>
                <line x1="60" y1="14" x2="80" y2="25" stroke="#dc3545" stroke-width="1"/>
                <circle cx="40" cy="25" r="4" fill="#dc3545"/>
                <circle cx="80" cy="25" r="4" fill="#dc3545"/>
                <line x1="40" y1="29" x2="30" y2="40" stroke="#dc3545" stroke-width="1"/>
                <line x1="40" y1="29" x2="50" y2="40" stroke="#dc3545" stroke-width="1"/>
                <circle cx="30" cy="40" r="4" fill="#dc3545"/>
                <circle cx="50" cy="40" r="4" fill="#dc3545"/>
                <line x1="80" y1="29" x2="70" y2="40" stroke="#dc3545" stroke-width="1"/>
                <line x1="80" y1="29" x2="90" y2="40" stroke="#dc3545" stroke-width="1"/>
                <circle cx="70" cy="40" r="4" fill="#dc3545"/>
                <circle cx="90" cy="40" r="4" fill="#dc3545"/>
                <!-- More levels simulated -->
                <circle cx="20" cy="55" r="3" fill="#dc3545"/><circle cx="40" cy="55" r="3" fill="#dc3545"/>
                <circle cx="60" cy="55" r="3" fill="#dc3545"/><circle cx="80" cy="55" r="3" fill="#dc3545"/>
                <circle cx="100" cy="55" r="3" fill="#dc3545"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 3 -->
      <div class="conc-card" style="border-left-color: #fd7e14;">
        <div class="conc-card-icon" style="background-color: #ffe8d6; color: #fd7e14;">
          <i class="bi bi-funnel"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">Mínimo de instancias en hojas</h2>
          <p class="conc-card-text">
            El parámetro <strong>'Min. number of instances in leaves'</strong> indica cuántos ejemplos mínimos debe tener cada hoja del árbol. Si una hoja tiene muy pocos ejemplos (1 o 2), la predicción no es confiable. Se recomienda un valor de 2 a 5.
          </p>
          <div class="conc-visual conc-visual-flex">
            <div class="visual-box bg-light border-danger">
              <div class="visual-box-title text-danger"><i class="bi bi-x-circle-fill me-1"></i>1 ejemplo</div>
              <div class="leaf-instances">
                <i class="bi bi-person-fill text-muted"></i>
              </div>
              <small class="text-danger">Poco confiable</small>
            </div>
            <div class="visual-box bg-light border-success">
              <div class="visual-box-title text-success"><i class="bi bi-check-circle-fill me-1"></i>5 ejemplos</div>
              <div class="leaf-instances">
                <i class="bi bi-person-fill text-success"></i>
                <i class="bi bi-person-fill text-success"></i>
                <i class="bi bi-person-fill text-success"></i>
                <i class="bi bi-person-fill text-success"></i>
                <i class="bi bi-person-fill text-success"></i>
              </div>
              <small class="text-success">Confiable</small>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 4 -->
      <div class="conc-card" style="border-left-color: #6f42c1;">
        <div class="conc-card-icon" style="background-color: #f3e9ff; color: #6f42c1;">
          <i class="bi bi-signpost-split"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">Árbol binario</h2>
          <p class="conc-card-text">
            El parámetro <strong>'Induce binary tree'</strong> hace que cada nodo del árbol se divida en exactamente 2 ramas (Sí/No o ≤/>). Esto hace el árbol más fácil de interpretar. Se recomienda dejarlo activado cuando estás aprendiendo.
          </p>
          <div class="conc-visual conc-visual-flex">
            <div class="visual-box">
              <div class="visual-box-title text-primary"><i class="bi bi-check-lg me-1"></i>Binario (2 ramas)</div>
              <svg width="100" height="70" viewBox="0 0 100 70">
                <circle cx="50" cy="15" r="8" fill="#6f42c1"/>
                <line x1="50" y1="23" x2="25" y2="45" stroke="#6f42c1" stroke-width="2"/>
                <line x1="50" y1="23" x2="75" y2="45" stroke="#6f42c1" stroke-width="2"/>
                <circle cx="25" cy="50" r="8" fill="#6f42c1"/>
                <circle cx="75" cy="50" r="8" fill="#6f42c1"/>
              </svg>
            </div>
            <div class="visual-box">
              <div class="visual-box-title text-secondary">Múltiple (N ramas)</div>
              <svg width="100" height="70" viewBox="0 0 100 70">
                <circle cx="50" cy="15" r="8" fill="#6c757d"/>
                <line x1="50" y1="23" x2="20" y2="45" stroke="#6c757d" stroke-width="2"/>
                <line x1="50" y1="23" x2="50" y2="45" stroke="#6c757d" stroke-width="2"/>
                <line x1="50" y1="23" x2="80" y2="45" stroke="#6c757d" stroke-width="2"/>
                <circle cx="20" cy="50" r="8" fill="#6c757d"/>
                <circle cx="50" cy="50" r="8" fill="#6c757d"/>
                <circle cx="80" cy="50" r="8" fill="#6c757d"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 5 -->
      <div class="conc-card" style="border-left-color: #0dcaf0;">
        <div class="conc-card-icon" style="background-color: #cff4fc; color: #0dcaf0;">
          <i class="bi bi-sliders"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">Resumen de configuración recomendada</h2>
          <p class="conc-card-text">
            Para aprender y evitar árboles demasiado complejos, te recomendamos empezar con esta configuración en Orange Data Mining:
          </p>
          <div class="conc-visual">
            <div class="config-table">
              <div class="config-row">
                <span class="config-label">Induce binary tree:</span>
                <span class="config-value text-success"><i class="bi bi-check-square-fill me-2"></i>Activado</span>
              </div>
              <div class="config-row">
                <span class="config-label">Min. instances in leaves:</span>
                <span class="config-value fw-bold">2</span>
              </div>
              <div class="config-row">
                <span class="config-label">Do not split subsets smaller than:</span>
                <span class="config-value fw-bold">5</span>
              </div>
              <div class="config-row">
                <span class="config-label">Limit maximal tree depth:</span>
                <span class="config-value fw-bold text-primary">5</span>
              </div>
              <div class="config-row">
                <span class="config-label">Stop when majority reaches:</span>
                <span class="config-value fw-bold">95%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Acciones -->
    <div class="conc-actions">
      <button class="conc-btn-finish" @click="finalizarConceptualizacion">
        <i class="bi bi-check-circle-fill me-2"></i>Entendido, ir a Aplicación
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'completar', p: { puntaje: number; respuestas: any[]; completado: boolean }): void }>()

function finalizarConceptualizacion() {
  emit('completar', {
    puntaje: 100,
    respuestas: [],
    completado: true
  })
}
</script>

<style scoped>
.conc-wrapper {
  max-width: 820px;
  margin: 0 auto;
  padding: 20px 0 40px;
  font-family: 'Inter', system-ui, sans-serif;
}

/* Encabezado */
.conc-header {
  text-align: center;
  margin-bottom: 40px;
}
.conc-badge {
  display: inline-flex;
  align-items: center;
  background: #e7f1ff;
  color: #0d6efd;
  padding: 6px 18px;
  border-radius: 50px;
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 16px;
  letter-spacing: 0.02em;
}
.conc-title {
  font-size: 1.8rem;
  font-weight: 800;
  color: #1a202c;
  margin-bottom: 14px;
}
.conc-subtitle {
  color: #495057;
  font-size: 1rem;
  max-width: 650px;
  margin: 0 auto;
  line-height: 1.6;
}

/* Tarjetas */
.conc-cards {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 40px;
}
.conc-card {
  display: flex;
  background: white;
  border-radius: 16px;
  border: 1px solid #e9ecef;
  border-left-width: 6px;
  border-left-style: solid;
  padding: 24px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  animation: slideUp 0.5s ease backwards;
}

/* Animación en cascada */
.conc-card:nth-child(1) { animation-delay: 0.1s; }
.conc-card:nth-child(2) { animation-delay: 0.2s; }
.conc-card:nth-child(3) { animation-delay: 0.3s; }
.conc-card:nth-child(4) { animation-delay: 0.4s; }
.conc-card:nth-child(5) { animation-delay: 0.5s; }

@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.conc-card-icon {
  width: 60px;
  height: 60px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  margin-right: 24px;
  flex-shrink: 0;
}
.conc-card-content {
  flex: 1;
}
.conc-card-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #212529;
  margin-bottom: 12px;
}
.conc-card-text {
  font-size: 0.95rem;
  color: #495057;
  line-height: 1.6;
  margin-bottom: 20px;
}

/* Elementos Visuales */
.conc-visual {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #e9ecef;
}
.conc-visual-flex {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

/* Orange Widget Sim */
.orange-widget-sim {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #ffecf2;
  border: 2px dashed #f06292;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  box-shadow: 0 4px 10px rgba(240, 98, 146, 0.2);
}
.orange-widget-icon {
  font-size: 2rem;
  color: #d81b60;
}
.orange-widget-label {
  font-size: 0.8rem;
  font-weight: 700;
  color: #880e4f;
  margin-top: 4px;
}

/* Visual Boxes */
.visual-box {
  background: white;
  border-radius: 10px;
  padding: 12px 16px;
  border: 1px solid #dee2e6;
  text-align: center;
  flex: 1;
  min-width: 150px;
  max-width: 200px;
}
.visual-box-title {
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 12px;
}
.leaf-instances {
  display: flex;
  gap: 4px;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: 8px;
}

/* Config Table */
.config-table {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.config-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 10px 16px;
  border-radius: 8px;
  border: 1px solid #dee2e6;
}
.config-label {
  font-size: 0.9rem;
  color: #495057;
  font-weight: 500;
}
.config-value {
  font-size: 0.95rem;
  color: #212529;
}

/* Acciones */
.conc-actions {
  text-align: center;
}
.conc-btn-finish {
  background: linear-gradient(135deg, #0d6efd, #0b5ed7);
  color: white;
  border: none;
  padding: 16px 40px;
  border-radius: 14px;
  font-weight: 700;
  font-size: 1.05rem;
  cursor: pointer;
  transition: all 0.25s;
  display: inline-flex;
  align-items: center;
  box-shadow: 0 8px 20px rgba(13, 110, 253, 0.3);
}
.conc-btn-finish:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 25px rgba(13, 110, 253, 0.4);
}

@media (max-width: 600px) {
  .conc-card {
    flex-direction: column;
  }
  .conc-card-icon {
    margin-bottom: 16px;
  }
  .config-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
}
</style>
