<!-- components/etapas/C2E1Exploracion.vue -->
<template>
  <div class="expl-wrapper">
    <!-- Header -->
    <div class="expl-header">
      <div class="expl-badge">
        <i class="bi bi-compass-fill me-2"></i>Exploración — Competencia 2 · Elemento 1
      </div>
      <h1 class="expl-title">Parámetros del Árbol de Decisión</h1>
      <p class="expl-subtitle">
        Antes de ver la teoría, exploremos qué tanto intuyes sobre la configuración 
        de los árboles de decisión en Orange Data Mining.
      </p>
    </div>

    <!-- Cuestionario Interactivo -->
    <div v-if="!showResults" class="expl-quiz-container">
      <!-- Progreso -->
      <div class="expl-progress">
        <div class="expl-progress-text">Pregunta {{ currentQuestionIndex + 1 }} de {{ questions.length }}</div>
        <div class="expl-progress-bar">
          <div class="expl-progress-fill" :style="{ width: ((currentQuestionIndex) / questions.length * 100) + '%' }"></div>
        </div>
      </div>

      <!-- Tarjeta de Pregunta (Glassmorphism) -->
      <transition name="slide-fade" mode="out-in">
        <div :key="currentQuestionIndex" class="expl-glass-card">
          <h2 class="expl-question-text">{{ currentQuestion.text }}</h2>
          
          <div class="expl-options">
            <button 
              v-for="(option, idx) in currentQuestion.options" 
              :key="idx"
              class="expl-option-btn"
              :class="{ 'expl-option-btn--selected': selectedAnswers[currentQuestionIndex] === idx }"
              @click="selectOption(idx)"
            >
              <div class="expl-option-circle">
                <i v-if="selectedAnswers[currentQuestionIndex] === idx" class="bi bi-circle-fill"></i>
                <i v-else class="bi bi-circle"></i>
              </div>
              <span class="expl-option-text">{{ option }}</span>
            </button>
          </div>

          <!-- Navegación de pregunta -->
          <div class="expl-nav-actions">
            <button 
              class="expl-btn-next" 
              :disabled="selectedAnswers[currentQuestionIndex] === undefined"
              @click="nextQuestion"
            >
              <span v-if="currentQuestionIndex < questions.length - 1">Siguiente pregunta <i class="bi bi-arrow-right ms-2"></i></span>
              <span v-else>Ver resultados <i class="bi bi-flag-fill ms-2"></i></span>
            </button>
          </div>
        </div>
      </transition>
    </div>

    <!-- Pantalla de Resultados -->
    <transition name="fade">
      <div v-if="showResults" class="expl-results-card">
        <div class="expl-results-icon">
          <i v-if="score >= 80" class="bi bi-trophy-fill text-warning"></i>
          <i v-else-if="score >= 60" class="bi bi-hand-thumbs-up-fill text-info"></i>
          <i v-else class="bi bi-lightbulb-fill text-primary"></i>
        </div>
        <h2 class="expl-results-title">¡Exploración Completada!</h2>
        
        <div class="expl-score-box">
          <div class="expl-score-number">{{ score }}%</div>
          <div class="expl-score-label">de precisión</div>
        </div>

        <p class="expl-results-message">{{ resultMessage }}</p>

        <button class="expl-btn-continue" @click="finishExploration">
          <i class="bi bi-book-half me-2"></i>Continuar a Conceptualización
        </button>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'completar', p: { puntaje: number; respuestas: any[]; completado: boolean }): void }>()

interface Question {
  text: string;
  options: string[];
  correctAnswer: number;
}

const questions: Question[] = [
  {
    text: "¿Qué crees que controla la 'profundidad máxima' de un árbol de decisión?",
    options: [
      "Cuántos niveles de preguntas tiene el árbol",
      "El color de los nodos",
      "La velocidad de cálculo",
      "El número de datasets"
    ],
    correctAnswer: 0
  },
  {
    text: "Si un árbol de decisión tiene demasiados niveles, ¿qué problema podría tener?",
    options: [
      "Memoriza los datos pero falla con datos nuevos",
      "Se vuelve más preciso siempre",
      "Desaparece la variable objetivo",
      "Los atributos se duplican"
    ],
    correctAnswer: 0
  },
  {
    text: "¿Para qué sirve configurar el número mínimo de ejemplos en una hoja del árbol?",
    options: [
      "Para evitar hojas con muy pocos datos que no son confiables",
      "Para cambiar el color del árbol",
      "Para eliminar atributos categóricos",
      "Para aumentar el tamaño del dataset"
    ],
    correctAnswer: 0
  },
  {
    text: "En Orange Data Mining, ¿dónde configuras los parámetros del árbol de decisión?",
    options: [
      "Haciendo doble clic en el widget Tree",
      "En el menú File",
      "En el widget Data Table",
      "En el widget CSV File Import"
    ],
    correctAnswer: 0
  },
  {
    text: "¿Qué pasa si configuras mal los parámetros del árbol?",
    options: [
      "El modelo puede dar predicciones incorrectas",
      "Orange se cierra automáticamente",
      "Los datos desaparecen",
      "No pasa nada, los parámetros no importan"
    ],
    correctAnswer: 0
  }
];

const currentQuestionIndex = ref(0);
const selectedAnswers = ref<number[]>(new Array(questions.length));
const showResults = ref(false);

const currentQuestion = computed(() => questions[currentQuestionIndex.value]);

const score = computed(() => {
  let correctCount = 0;
  selectedAnswers.value.forEach((answer, index) => {
    if (answer === questions[index].correctAnswer) {
      correctCount++;
    }
  });
  return (correctCount / questions.length) * 100;
});

const resultMessage = computed(() => {
  if (score.value >= 80) return "¡Excelente intuición! Tienes una muy buena idea de cómo funcionan los parámetros. Vamos a confirmarlo en la teoría.";
  if (score.value >= 60) return "¡Vas por buen camino! Entiendes los conceptos básicos. La conceptualización te ayudará a afinar los detalles.";
  return "¡No te preocupes! Los parámetros pueden ser confusos al principio. En la siguiente sección te explicaremos cada uno en detalle.";
});

function selectOption(index: number) {
  selectedAnswers.value[currentQuestionIndex.value] = index;
}

function nextQuestion() {
  if (currentQuestionIndex.value < questions.length - 1) {
    currentQuestionIndex.value++;
  } else {
    showResults.value = true;
  }
}

function finishExploration() {
  emit('completar', {
    puntaje: score.value,
    respuestas: selectedAnswers.value,
    completado: true
  });
}
</script>

<style scoped>
.expl-wrapper {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px 0 40px;
  font-family: 'Inter', system-ui, sans-serif;
}

/* Header */
.expl-header {
  text-align: center;
  margin-bottom: 30px;
}
.expl-badge {
  display: inline-flex;
  align-items: center;
  background: #d1e7dd;
  color: #0f5132;
  padding: 6px 18px;
  border-radius: 50px;
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 16px;
  letter-spacing: 0.02em;
}
.expl-title {
  font-size: 1.7rem;
  font-weight: 800;
  color: #1a202c;
  margin-bottom: 12px;
}
.expl-subtitle {
  color: #495057;
  font-size: 0.95rem;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

/* Quiz Container with background gradient */
.expl-quiz-container {
  background: linear-gradient(135deg, #198754, #146c43);
  border-radius: 24px;
  padding: 32px;
  box-shadow: 0 10px 30px rgba(25, 135, 84, 0.2);
}

/* Progress */
.expl-progress {
  margin-bottom: 24px;
}
.expl-progress-text {
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 8px;
  text-align: right;
}
.expl-progress-bar {
  height: 8px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50px;
  overflow: hidden;
}
.expl-progress-fill {
  height: 100%;
  background: white;
  border-radius: 50px;
  transition: width 0.4s ease;
}

/* Glassmorphism Card */
.expl-glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 32px;
  color: white;
}
.expl-question-text {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 24px;
  line-height: 1.4;
  text-align: center;
}

/* Options */
.expl-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 28px;
}
.expl-option-btn {
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(255, 255, 255, 0.9);
  color: #212529;
  border: 2px solid transparent;
  border-radius: 12px;
  padding: 16px 20px;
  text-align: left;
  cursor: pointer;
  transition: all 0.25s ease;
  font-size: 0.95rem;
  font-weight: 500;
}
.expl-option-btn:hover {
  background: white;
  transform: translateY(-2px);
}
.expl-option-btn--selected {
  background: #f0fdf4;
  border-color: #198754;
  color: #0f5132;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}
.expl-option-circle {
  font-size: 1.2rem;
  color: #adb5bd;
  display: flex;
  align-items: center;
  transition: color 0.25s;
}
.expl-option-btn--selected .expl-option-circle {
  color: #198754;
}

/* Actions */
.expl-nav-actions {
  display: flex;
  justify-content: flex-end;
}
.expl-btn-next {
  background: white;
  color: #198754;
  border: none;
  padding: 12px 28px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.25s;
  display: inline-flex;
  align-items: center;
}
.expl-btn-next:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.15);
}
.expl-btn-next:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Results Card */
.expl-results-card {
  background: white;
  border-radius: 20px;
  padding: 40px 30px;
  text-align: center;
  border: 1px solid #e9ecef;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
}
.expl-results-icon {
  font-size: 4rem;
  margin-bottom: 16px;
  line-height: 1;
}
.expl-results-title {
  font-size: 1.6rem;
  font-weight: 800;
  color: #1a202c;
  margin-bottom: 24px;
}
.expl-score-box {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  background: #f0fdf4;
  border: 2px solid #a3cfbb;
  border-radius: 16px;
  padding: 20px 40px;
  margin-bottom: 24px;
}
.expl-score-number {
  font-size: 3.5rem;
  font-weight: 900;
  color: #198754;
  line-height: 1;
}
.expl-score-label {
  font-size: 0.85rem;
  color: #0f5132;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-top: 4px;
}
.expl-results-message {
  font-size: 1rem;
  color: #495057;
  max-width: 500px;
  margin: 0 auto 32px;
  line-height: 1.6;
}
.expl-btn-continue {
  background: linear-gradient(135deg, #198754, #146c43);
  color: white;
  border: none;
  padding: 14px 36px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.25s;
  display: inline-flex;
  align-items: center;
  box-shadow: 0 6px 20px rgba(25, 135, 84, 0.3);
}
.expl-btn-continue:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(25, 135, 84, 0.4);
}

/* Animations */
.slide-fade-enter-active {
  transition: all 0.4s ease-out;
}
.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}
.slide-fade-enter-from {
  transform: translateX(20px);
  opacity: 0;
}
.slide-fade-leave-to {
  transform: translateX(-20px);
  opacity: 0;
}

.fade-enter-active { animation: fadeUp 0.5s ease; }
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
