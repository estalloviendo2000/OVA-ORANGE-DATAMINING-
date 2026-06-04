<!-- components/etapas/C3E1Conceptualizacion.vue -->
<template>
  <div class="conc-wrapper">
    <!-- Encabezado -->
    <div class="conc-header">
      <div class="conc-badge"><i class="bi bi-book-half me-2"></i>Conceptualización — Competencia 3 · Elemento 1</div>
      <h1 class="conc-title">Identificar Aciertos y Errores</h1>
      <p class="conc-subtitle">Descubre cómo comparar las predicciones del modelo con la realidad para saber qué tan confiable es.</p>
    </div>

    <!-- Lista de Conceptos -->
    <div class="conc-cards">

      <!-- TARJETA 1 -->
      <div class="conc-card" style="border-left-color: #0d6efd;">
        <div class="conc-card-icon" style="background-color: #e7f1ff; color: #0d6efd;">
          <i class="bi bi-clipboard-check"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">¿Qué es evaluar un modelo?</h2>
          <p class="conc-card-text">
            Evaluar un modelo significa comparar lo que <strong>predijo</strong> el árbol de decisión con lo que <strong>realmente ocurrió</strong>. Por ejemplo: si el árbol predijo que 8 de 10 estudiantes aprobarían y en realidad 7 aprobaron, hay 1 error. Esta comparación se hace con una tabla llamada matriz de confusión que muestra claramente los aciertos y los errores.
          </p>
          <div class="conc-visual">
            <div class="table-responsive">
              <table class="table table-bordered mb-0 align-middle text-center" style="max-width: 400px; margin: 0 auto; background: white;">
                <thead class="table-light">
                  <tr>
                    <th>Estudiante</th>
                    <th>Valor Real</th>
                    <th>Predicción</th>
                    <th>Resultado</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Ana</td>
                    <td>Aprobó</td>
                    <td>Aprobó</td>
                    <td class="text-success fw-bold"><i class="bi bi-check-circle-fill"></i> Acierto</td>
                  </tr>
                  <tr>
                    <td>Luis</td>
                    <td>Reprobó</td>
                    <td>Aprobó</td>
                    <td class="text-danger fw-bold"><i class="bi bi-x-circle-fill"></i> Error</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 2 -->
      <div class="conc-card" style="border-left-color: #198754;">
        <div class="conc-card-icon" style="background-color: #d1e7dd; color: #198754;">
          <i class="bi bi-grid-3x3"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">Tipos de resultados posibles</h2>
          <p class="conc-card-text">
            Cuando el modelo hace una predicción hay 4 resultados posibles:
            <br>• <strong>Verdadero Positivo</strong> (predijo Sí, era Sí ✓)
            <br>• <strong>Verdadero Negativo</strong> (predijo No, era No ✓)
            <br>• <strong>Falso Positivo</strong> (predijo Sí, era No ✗)
            <br>• <strong>Falso Negativo</strong> (predijo No, era Sí ✗)
            <br>Los dos primeros son aciertos. Los dos últimos son errores.
          </p>
          <div class="conc-visual">
            <div class="matrix-grid">
              <!-- Headers -->
              <div class="mg-cell mg-header-empty"></div>
              <div class="mg-cell mg-header-col">Predice Sí (Sobrevivió)</div>
              <div class="mg-cell mg-header-col">Predice No (No Sobrevivió)</div>
              
              <!-- Row 1 -->
              <div class="mg-cell mg-header-row">Realidad: Sí (Sobrevivió)</div>
              <div class="mg-cell mg-success">
                <strong>Verdadero Positivo (VP)</strong><br>
                <small>Predijo Sí, y sí sobrevivió</small>
              </div>
              <div class="mg-cell mg-danger">
                <strong>Falso Negativo (FN)</strong><br>
                <small>Predijo No, pero sí sobrevivió</small>
              </div>
              
              <!-- Row 2 -->
              <div class="mg-cell mg-header-row">Realidad: No (No Sobrevivió)</div>
              <div class="mg-cell mg-danger">
                <strong>Falso Positivo (FP)</strong><br>
                <small>Predijo Sí, pero no sobrevivió</small>
              </div>
              <div class="mg-cell mg-success">
                <strong>Verdadero Negativo (VN)</strong><br>
                <small>Predijo No, y no sobrevivió</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 3 -->
      <div class="conc-card" style="border-left-color: #fd7e14;">
        <div class="conc-card-icon" style="background-color: #ffe8d6; color: #fd7e14;">
          <i class="bi bi-table"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">La Matriz de Confusión en Orange</h2>
          <p class="conc-card-text">
            En Orange Data Mining el widget <strong>'Test and Score'</strong> (o 'Confusion Matrix') muestra una tabla con los resultados. Las filas representan los valores reales y las columnas las predicciones. Los números en la <strong>diagonal principal</strong> (de arriba izquierda a abajo derecha) son los aciertos. Los números fuera de la diagonal son los errores.
          </p>
          <div class="conc-visual">
            <div class="orange-cm-sim">
              <div class="cm-title">Confusion Matrix - Titanic</div>
              <table class="table table-bordered mb-0 text-center bg-white align-middle">
                <thead>
                  <tr>
                    <th colspan="2" rowspan="2" class="border-0"></th>
                    <th colspan="2" class="bg-light">Predicted</th>
                  </tr>
                  <tr>
                    <th class="bg-light">Sobrevivió</th>
                    <th class="bg-light">No sobrevivió</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th rowspan="2" class="align-middle bg-light" style="width: 20px; writing-mode: vertical-rl; transform: rotate(180deg);">Actual</th>
                    <th class="bg-light text-nowrap">Sobrevivió</th>
                    <td class="bg-success text-white fw-bold fs-5">280</td>
                    <td class="bg-danger text-white fw-bold fs-5">52</td>
                  </tr>
                  <tr>
                    <th class="bg-light text-nowrap">No sobrevivió</th>
                    <td class="bg-danger text-white fw-bold fs-5">68</td>
                    <td class="bg-success text-white fw-bold fs-5">491</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- TARJETA 4 -->
      <div class="conc-card" style="border-left-color: #6f42c1;">
        <div class="conc-card-icon" style="background-color: #f3e9ff; color: #6f42c1;">
          <i class="bi bi-exclamation-triangle"></i>
        </div>
        <div class="conc-card-content">
          <h2 class="conc-card-title">Aciertos y errores en contexto real</h2>
          <p class="conc-card-text">
            No todos los errores son iguales. En medicina, predecir que un paciente sano está enfermo (Falso Positivo) causa estrés innecesario. Pero predecir que un enfermo está sano (Falso Negativo) puede ser peligroso. Por eso al evaluar un modelo hay que mirar qué tipo de errores comete y en qué contexto se usará.
          </p>
          <div class="conc-visual">
            <div class="context-examples">
              <div class="context-box border-primary">
                <i class="bi bi-heart-pulse-fill fs-2 text-primary mb-2"></i>
                <h5 class="fw-bold">Caso Médico</h5>
                <p class="small mb-1 text-danger"><i class="bi bi-x-circle-fill"></i> <strong>Falso Negativo (Grave):</strong></p>
                <p class="small text-muted mb-0">Decirle a alguien enfermo que está sano y no tratarlo.</p>
              </div>
              <div class="context-box border-warning">
                <i class="bi bi-envelope-x-fill fs-2 text-warning mb-2"></i>
                <h5 class="fw-bold">Filtro de Spam</h5>
                <p class="small mb-1 text-danger"><i class="bi bi-x-circle-fill"></i> <strong>Falso Positivo (Molesto):</strong></p>
                <p class="small text-muted mb-0">Enviar un correo importante de trabajo a la carpeta de Spam.</p>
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

/* Grid 2x2 Matrix */
.matrix-grid {
  display: grid;
  grid-template-columns: 140px 1fr 1fr;
  grid-template-rows: auto 1fr 1fr;
  gap: 8px;
}
.mg-cell {
  padding: 12px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  font-size: 0.9rem;
  border: 1px solid #dee2e6;
}
.mg-header-empty { border: none; background: transparent; }
.mg-header-col { background: #e9ecef; font-weight: 700; color: #495057; border: none; }
.mg-header-row { background: #e9ecef; font-weight: 700; color: #495057; border: none; align-items: flex-start; justify-content: center; }
.mg-success { background: #d1e7dd; border-color: #a3cfbb; color: #0a3622; }
.mg-danger { background: #f8d7da; border-color: #f1aeb5; color: #842029; }

/* Orange CM Simulation */
.orange-cm-sim {
  max-width: 500px;
  margin: 0 auto;
}
.cm-title {
  background: #e9ecef;
  padding: 8px 16px;
  font-weight: 700;
  font-size: 0.9rem;
  color: #495057;
  border-radius: 8px 8px 0 0;
  border: 1px solid #dee2e6;
  border-bottom: none;
}
.orange-cm-sim table {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}

/* Context Examples */
.context-examples {
  display: flex;
  gap: 16px;
}
.context-box {
  flex: 1;
  background: white;
  padding: 16px;
  border-radius: 12px;
  border-top: 4px solid #ccc;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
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
  .matrix-grid { 
    grid-template-columns: 1fr;
    grid-template-rows: auto;
  }
  .mg-header-col, .mg-header-row, .mg-header-empty { display: none; }
  .context-examples { flex-direction: column; }
}
</style>
