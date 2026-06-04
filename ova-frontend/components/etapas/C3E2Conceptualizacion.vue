<!-- components/etapas/C3E2Conceptualizacion.vue -->
<template>
  <div class="conc-wrapper">
    <!-- Encabezado -->
    <div class="conc-header">
      <div class="conc-badge"><i class="bi bi-book-half me-2"></i>Conceptualización — Competencia 3 · Elemento 2</div>
      <h1 class="conc-title">¿Qué es la Precisión?</h1>
      <p class="conc-subtitle">Aprende a calcular el porcentaje de aciertos de tu modelo y cómo interpretar si es lo suficientemente confiable.</p>
    </div>

    <!-- Lista de Conceptos -->
    <div class="conc-cards">

      <!-- TARJETA 1 -->
      <div class="conc-card" style="border-left-color: #0d6efd;">
        <div class="conc-card-icon" style="background-color: #e7f1ff; color: #0d6efd;">
          <i class="bi bi-bullseye"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">¿Qué es la precisión?</h2>
          <p class="conc-card-text">
            La precisión es el porcentaje de predicciones correctas que hace el modelo sobre el total de casos evaluados. Es la métrica más básica para saber qué tan bien funciona tu árbol de decisión. Una precisión alta significa que el modelo acierta la mayoría de las veces.
          </p>
          <div class="conc-visual">
            <div class="target-animation-container">
              <div class="target-circle">
                <div class="target-inner"></div>
              </div>
              <div class="target-percent">
                <span class="anim-percent">85%</span>
                <div class="target-label">Precisión</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 2 -->
      <div class="conc-card" style="border-left-color: #198754;">
        <div class="conc-card-icon" style="background-color: #d1e7dd; color: #198754;">
          <i class="bi bi-calculator"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">La fórmula de precisión</h2>
          <p class="conc-card-text">
            La fórmula es muy sencilla: los aciertos son los casos donde la predicción coincidió con el valor real. El total es el número de casos evaluados. El resultado se multiplica por 100 para expresarlo en porcentaje.
          </p>
          <div class="conc-visual">
            <div class="formula-box">
              <h4 class="formula-main">Precisión = (Aciertos ÷ Total) × 100</h4>
              <div class="formula-example">
                <p class="mb-1 text-muted">Ejemplo: 80 aciertos de 100 casos</p>
                <p class="mb-0 formula-result">Precisión = (80 ÷ 100) × 100 = <span class="badge bg-success fs-6 ms-2">80%</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 3 -->
      <div class="conc-card" style="border-left-color: #fd7e14;">
        <div class="conc-card-icon" style="background-color: #ffe8d6; color: #fd7e14;">
          <i class="bi bi-list-ol"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">Ejemplo paso a paso con el Titanic</h2>
          <p class="conc-card-text">Con los datos del Titanic:</p>
          <div class="conc-visual">
            <div class="steps-container">
              <div class="step-item delay-1">
                <div class="step-num">1</div>
                <div class="step-text">Total de pasajeros evaluados: <strong>891</strong></div>
              </div>
              <div class="step-item delay-2">
                <div class="step-num">2</div>
                <div class="step-text">Predicciones correctas (aciertos): <strong class="text-success">771</strong></div>
              </div>
              <div class="step-item delay-3">
                <div class="step-num">3</div>
                <div class="step-text">Aplicar fórmula: 771 ÷ 891 = <strong>0.865</strong></div>
              </div>
              <div class="step-item delay-4">
                <div class="step-num">4</div>
                <div class="step-text">Multiplicar por 100: 0.865 × 100 = <strong>86.5%</strong></div>
              </div>
              <div class="step-result delay-5">
                Precisión del modelo: <strong>86.5%</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 4 -->
      <div class="conc-card" style="border-left-color: #6f42c1;">
        <div class="conc-card-icon" style="background-color: #f3e9ff; color: #6f42c1;">
          <i class="bi bi-speedometer2"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">¿Qué tan buena es mi precisión?</h2>
          <p class="conc-card-text">
            No existe una precisión perfecta universal. Depende del contexto. En medicina se exige más del 95%. En recomendaciones de películas puede bastar con 70%.
          </p>
          <div class="conc-visual">
            <div class="speedometer-ranges">
              <div class="range-box bg-danger bg-opacity-10 border border-danger">
                <h5 class="text-danger fw-bold mb-1">0% a 60%</h5>
                <p class="small text-danger mb-0">Modelo poco confiable, revisar</p>
              </div>
              <div class="range-box bg-warning bg-opacity-10 border border-warning">
                <h5 class="text-warning text-dark fw-bold mb-1">61% a 75%</h5>
                <p class="small text-dark mb-0">Modelo aceptable, puede mejorar</p>
              </div>
              <div class="range-box bg-success bg-opacity-10 border border-success">
                <h5 class="text-success fw-bold mb-1">76% a 90%</h5>
                <p class="small text-success mb-0">Buen modelo</p>
              </div>
              <div class="range-box text-white" style="background-color: #198754;">
                <h5 class="fw-bold mb-1">91% a 100%</h5>
                <p class="small mb-0 opacity-75">Modelo excelente</p>
              </div>
            </div>
            
            <!-- Barra continua tipo velocímetro simplificado -->
            <div class="progress mt-3" style="height: 12px; border-radius: 20px;">
              <div class="progress-bar bg-danger" style="width: 60%"></div>
              <div class="progress-bar bg-warning" style="width: 15%"></div>
              <div class="progress-bar bg-success opacity-75" style="width: 15%"></div>
              <div class="progress-bar bg-success" style="width: 10%"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 5 -->
      <div class="conc-card" style="border-left-color: #0dcaf0;">
        <div class="conc-card-icon" style="background-color: #cff4fc; color: #0dcaf0;">
          <i class="bi bi-graph-up"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">La precisión en Orange Data Mining</h2>
          <p class="conc-card-text">
            En Orange el widget <strong>Test and Score</strong> calcula automáticamente la precisión de tu modelo. Verás un número entre 0 y 1 en la columna <strong>CA (Classification Accuracy)</strong>. Para convertirlo a porcentaje multiplícalo por 100. Por ejemplo: CA = 0.865 significa 86.5% de precisión.
          </p>
          <div class="conc-visual">
            <div class="orange-ts-sim">
              <div class="ts-title">Test and Score</div>
              <div class="table-responsive">
                <table class="table table-bordered mb-0 bg-white align-middle text-center" style="font-size: 0.9rem;">
                  <thead class="table-light">
                    <tr>
                      <th class="text-start">Model</th>
                      <th>AUC</th>
                      <th class="bg-info bg-opacity-10 border-info">CA</th>
                      <th>F1</th>
                      <th>Precision</th>
                      <th>Recall</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="text-start fw-bold"><i class="bi bi-diagram-2 me-2 text-muted"></i>Tree</td>
                      <td>0.891</td>
                      <td class="bg-info bg-opacity-10 border-info fw-bold text-primary highlight-ca">0.865</td>
                      <td>0.864</td>
                      <td>0.866</td>
                      <td>0.865</td>
                    </tr>
                  </tbody>
                </table>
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
  max-width: 850px;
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
  padding: 20px;
  border: 1px solid #e9ecef;
}

/* Animación Diana */
.target-animation-container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
  padding: 20px 0;
}
.target-circle {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: conic-gradient(#0d6efd 0% 0%, #e9ecef 0% 100%);
  animation: fillTarget 2s ease forwards 0.5s;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.target-inner {
  width: 80px;
  height: 80px;
  background: white;
  border-radius: 50%;
  position: absolute;
  border: 2px solid #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
}
.target-inner::after {
  content: '';
  width: 20px;
  height: 20px;
  background: #dc3545;
  border-radius: 50%;
}
@keyframes fillTarget {
  0% { background: conic-gradient(#0d6efd 0% 0%, #e9ecef 0% 100%); }
  100% { background: conic-gradient(#0d6efd 0% 85%, #e9ecef 85% 100%); }
}

.target-percent {
  display: flex;
  flex-direction: column;
}
.anim-percent {
  font-size: 3rem;
  font-weight: 900;
  color: #0d6efd;
  line-height: 1;
  opacity: 0;
  animation: fadeInPercent 0.5s ease forwards 2.5s;
}
.target-label {
  font-size: 0.9rem;
  color: #6c757d;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-top: 4px;
}
@keyframes fadeInPercent {
  to { opacity: 1; }
}

/* Formula Box */
.formula-box {
  background: white;
  border: 2px dashed #198754;
  border-radius: 12px;
  padding: 24px;
  text-align: center;
}
.formula-main {
  font-size: 1.4rem;
  font-weight: 800;
  color: #1a202c;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #dee2e6;
}
.formula-result {
  font-size: 1.1rem;
  font-weight: 600;
  color: #198754;
}

/* Steps */
.steps-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.step-item {
  display: flex;
  align-items: center;
  gap: 16px;
  background: white;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #dee2e6;
  opacity: 0;
  animation: slideRight 0.5s ease forwards;
}
.step-num {
  width: 28px;
  height: 28px;
  background: #fd7e14;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.85rem;
  flex-shrink: 0;
}
.step-text {
  font-size: 0.95rem;
  color: #495057;
}
.step-result {
  background: #d1e7dd;
  color: #0f5132;
  padding: 16px;
  border-radius: 8px;
  text-align: center;
  font-size: 1.1rem;
  border: 1px solid #badbcc;
  margin-top: 8px;
  opacity: 0;
  animation: slideRight 0.5s ease forwards;
}
.delay-1 { animation-delay: 0.5s; }
.delay-2 { animation-delay: 1.5s; }
.delay-3 { animation-delay: 2.5s; }
.delay-4 { animation-delay: 3.5s; }
.delay-5 { animation-delay: 4.5s; }

@keyframes slideRight {
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
}

/* Speedometer ranges */
.speedometer-ranges {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
@media (min-width: 576px) {
  .speedometer-ranges {
    grid-template-columns: repeat(4, 1fr);
  }
}
.range-box {
  padding: 16px 12px;
  border-radius: 8px;
  text-align: center;
}

/* Orange Simulation */
.orange-ts-sim {
  max-width: 600px;
  margin: 0 auto;
}
.ts-title {
  background: #e9ecef;
  padding: 8px 16px;
  font-weight: 700;
  font-size: 0.9rem;
  color: #495057;
  border-radius: 8px 8px 0 0;
  border: 1px solid #dee2e6;
  border-bottom: none;
}
.highlight-ca {
  position: relative;
  overflow: hidden;
}
.highlight-ca::after {
  content: '';
  position: absolute;
  top: 0; left: -100%;
  width: 50%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent);
  animation: shine 2s infinite;
}
@keyframes shine {
  to { left: 200%; }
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

@media (max-width: 768px) {
  .conc-card { flex-direction: column; }
  .conc-card-icon { margin-bottom: 16px; }
}
</style>
