<!-- components/etapas/C2E1Evaluacion.vue -->
<template>
  <div class="eval-wrapper">
    <!-- Header General -->
    <div class="eval-header">
      <div class="eval-badge">
        <i class="bi bi-clipboard2-check-fill me-2"></i>Evaluación — Competencia 2 · Elemento 1
      </div>
      <h1 class="eval-title">Configuración del Árbol de Decisión</h1>
    </div>

    <!-- Pantalla de Inicio -->
    <div v-if="!hasStarted && !showResults" class="eval-start-card">
      <div class="eval-start-icon">
        <i class="bi bi-stopwatch text-primary"></i>
      </div>
      <h2>Instrucciones de la Evaluación</h2>
      <p class="eval-desc">
        Demuestra lo que has aprendido sobre los parámetros del widget Tree en Orange Data Mining.
      </p>
      <ul class="eval-rules">
        <li><i class="bi bi-check-circle-fill text-success me-2"></i>Tienes <strong>6 minutos</strong> para completar la prueba.</li>
        <li><i class="bi bi-check-circle-fill text-success me-2"></i>Son <strong>8 preguntas</strong> de selección múltiple.</li>
        <li><i class="bi bi-check-circle-fill text-success me-2"></i>No puedes volver a preguntas anteriores.</li>
      </ul>
      <button class="eval-btn-start" @click="startQuiz">
        Comenzar Evaluación <i class="bi bi-arrow-right ms-2"></i>
      </button>
    </div>

    <!-- Cuestionario en curso -->
    <div v-if="hasStarted && !showResults" class="eval-quiz-container">
      
      <!-- Topbar (Timer & Progreso) -->
      <div class="eval-topbar">
        <div class="eval-progress-info">
          Pregunta {{ currentQuestionIndex + 1 }} de {{ questions.length }}
        </div>
        <div class="eval-timer" :class="{ 'eval-timer--danger': timeRemaining <= 60 }">
          <i class="bi bi-clock-history me-2"></i>
          {{ formattedTime }}
        </div>
      </div>
      <div class="eval-progress-bar-container">
        <div class="eval-progress-bar-fill" :style="{ width: ((currentQuestionIndex) / questions.length * 100) + '%' }"></div>
      </div>

      <!-- Tarjeta de Pregunta -->
      <transition name="slide-fade" mode="out-in">
        <div :key="currentQuestionIndex" class="eval-question-card">
          <h3 class="eval-question-text">{{ currentQuestion.text }}</h3>
          
          <div class="eval-options">
            <button 
              v-for="(option, idx) in currentQuestion.options" 
              :key="idx"
              class="eval-option-btn"
              :class="{ 'eval-option-btn--selected': selectedAnswers[currentQuestionIndex] === idx }"
              @click="selectOption(idx)"
            >
              <div class="eval-option-letter">{{ String.fromCharCode(65 + idx) }}</div>
              <div class="eval-option-text">{{ option }}</div>
            </button>
          </div>

          <!-- Botón Siguiente -->
          <div class="eval-actions">
            <button 
              class="eval-btn-next" 
              :disabled="selectedAnswers[currentQuestionIndex] === undefined"
              @click="nextQuestion"
            >
              <span v-if="currentQuestionIndex < questions.length - 1">Siguiente <i class="bi bi-chevron-right ms-1"></i></span>
              <span v-else>Finalizar <i class="bi bi-check2-circle ms-1"></i></span>
            </button>
          </div>
        </div>
      </transition>
    </div>

    <!-- Pantalla de Resultados -->
    <transition name="fade">
      <div v-if="showResults" class="eval-results-container">
        
        <div class="eval-results-card">
          <div class="eval-results-icon">
            <i v-if="correctAnswersCount >= 7" class="bi bi-trophy-fill text-warning"></i>
            <i v-else-if="correctAnswersCount >= 5" class="bi bi-hand-thumbs-up-fill text-info"></i>
            <i v-else class="bi bi-exclamation-triangle-fill text-danger"></i>
          </div>
          
          <h2 class="eval-results-title">Evaluación Completada</h2>
          
          <div class="eval-score-box">
            <div class="eval-score-number">{{ correctAnswersCount }} <span style="font-size: 1.5rem; color: #6c757d;">/ {{ questions.length }}</span></div>
            <div class="eval-score-percent">{{ Math.round((correctAnswersCount / questions.length) * 100) }}% precisión</div>
          </div>

          <div class="eval-results-message" :class="messageClass">
            {{ resultMessage }}
          </div>
          
          <button class="eval-btn-finish" @click="finishStage" :disabled="guardando">
            <span v-if="!guardando">Continuar <i class="bi bi-arrow-right-circle-fill ms-2"></i></span>
            <span v-else>Guardando...</span>
          </button>
        </div>

        <!-- Revisión Pregunta por Pregunta -->
        <div class="eval-review-section">
          <h3 class="eval-review-title">Revisión de Respuestas</h3>
          <div class="eval-review-list">
            <div v-for="(q, i) in questions" :key="i" class="eval-review-item">
              <div class="eval-review-q">
                <span class="eval-review-num">{{ i + 1 }}.</span> {{ q.text }}
              </div>
              <div class="eval-review-a">
                <div class="eval-review-row" :class="selectedAnswers[i] === q.correctAnswer ? 'text-success' : 'text-danger'">
                  <i :class="selectedAnswers[i] === q.correctAnswer ? 'bi bi-check-circle-fill' : 'bi bi-x-circle-fill'"></i>
                  <span><strong>Tu respuesta:</strong> {{ selectedAnswers[i] !== undefined ? q.options[selectedAnswers[i]] : 'No respondida' }}</span>
                </div>
                <div class="eval-review-row text-success mt-1" v-if="selectedAnswers[i] !== q.correctAnswer">
                  <i class="bi bi-arrow-return-right"></i>
                  <span><strong>Correcta:</strong> {{ q.options[q.correctAnswer] }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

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
    text: "¿Qué parámetro del widget Tree controla cuántos niveles puede tener el árbol?",
    options: [
      "Min. number of instances in leaves",
      "Limit the maximal tree depth to",
      "Stop when majority reaches",
      "Induce binary tree"
    ],
    correctAnswer: 1 // B
  },
  {
    text: "¿Qué problema causa un árbol con profundidad máxima muy alta?",
    options: [
      "El árbol no se construye",
      "Los atributos desaparecen",
      "Sobreajuste: memoriza los datos pero falla con datos nuevos",
      "Orange se cierra automáticamente"
    ],
    correctAnswer: 2 // C
  },
  {
    text: "¿Para qué sirve el parámetro 'Min. number of instances in leaves'?",
    options: [
      "Para cambiar el color de los nodos",
      "Para evitar hojas con muy pocos datos poco confiables",
      "Para aumentar la profundidad del árbol",
      "Para eliminar atributos irrelevantes"
    ],
    correctAnswer: 1 // B
  },
  {
    text: "¿Qué hace el parámetro 'Induce binary tree' en Orange?",
    options: [
      "Hace que cada nodo se divida en exactamente 2 ramas",
      "Duplica el dataset automáticamente",
      "Elimina los nodos hoja",
      "Cambia la variable objetivo"
    ],
    correctAnswer: 0 // A
  },
  {
    text: "¿Cuál es un valor recomendado de profundidad máxima para un árbol de aprendizaje básico?",
    options: [
      "100",
      "1",
      "Entre 3 y 5",
      "50"
    ],
    correctAnswer: 2 // C
  },
  {
    text: "¿Dónde se configuran los parámetros del árbol en Orange?",
    options: [
      "En el menú Options",
      "Haciendo doble clic en el widget Tree",
      "En el widget Data Table",
      "En el menú File > Settings"
    ],
    correctAnswer: 1 // B
  },
  {
    text: "Si configuras 'Min. number of instances in leaves' en 1, ¿qué riesgo corres?",
    options: [
      "El árbol no se construye",
      "Hojas con un solo ejemplo que no son confiables",
      "Orange muestra un error crítico",
      "Los atributos categóricos desaparecen"
    ],
    correctAnswer: 1 // B
  },
  {
    text: "¿Qué hace el botón 'Apply Automatically' en el widget Tree?",
    options: [
      "Guarda el archivo automáticamente",
      "Aplica los parámetros configurados y construye el árbol",
      "Reinicia Orange Data Mining",
      "Elimina el widget del canvas"
    ],
    correctAnswer: 1 // B
  }
];

// Estado de la evaluación
const hasStarted = ref(false);
const showResults = ref(false);
const currentQuestionIndex = ref(0);
const selectedAnswers = ref<number[]>(new Array(questions.length));
const guardando = ref(false);

// Temporizador
const timeRemaining = ref(360); // 6 minutos = 360 segundos
let timerInterval: ReturnType<typeof setInterval> | null = null;

const formattedTime = computed(() => {
  const minutes = Math.floor(timeRemaining.value / 60);
  const seconds = timeRemaining.value % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
});

const currentQuestion = computed(() => questions[currentQuestionIndex.value]);

const correctAnswersCount = computed(() => {
  let count = 0;
  selectedAnswers.value.forEach((answer, index) => {
    if (answer === questions[index].correctAnswer) count++;
  });
  return count;
});

const resultMessage = computed(() => {
  const score = correctAnswersCount.value;
  if (score < 5) return "Repasa los conceptos de parámetros antes de continuar";
  if (score <= 6) return "Buen trabajo, ya entiendes los parámetros básicos";
  return "Excelente, dominas la configuración del árbol";
});

const messageClass = computed(() => {
  const score = correctAnswersCount.value;
  if (score < 5) return "msg-danger";
  if (score <= 6) return "msg-warning";
  return "msg-success";
});

function startQuiz() {
  hasStarted.value = true;
  timerInterval = setInterval(() => {
    if (timeRemaining.value > 0) {
      timeRemaining.value--;
    } else {
      endQuiz(); // Se acabó el tiempo
    }
  }, 1000);
}

function selectOption(index: number) {
  selectedAnswers.value[currentQuestionIndex.value] = index;
}

function nextQuestion() {
  if (currentQuestionIndex.value < questions.length - 1) {
    currentQuestionIndex.value++;
  } else {
    endQuiz();
  }
}

function endQuiz() {
  if (timerInterval) clearInterval(timerInterval);
  showResults.value = true;
}

function finishStage() {
  guardando.value = true;
  const puntaje = (correctAnswersCount.value / questions.length) * 100;
  
  // Emitir evento, [etapa].vue manejará el guardado real
  emit('completar', {
    puntaje: puntaje,
    respuestas: selectedAnswers.value,
    completado: true
  });
}

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval);
});
</script>

<style scoped>
.eval-wrapper {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px 0 40px;
  font-family: 'Inter', system-ui, sans-serif;
}

/* Header */
.eval-header { text-align:center; margin-bottom: 30px; }
.eval-badge { display:inline-flex; align-items:center; background:#e7f1ff; color:#0d6efd; padding:6px 18px; border-radius:50px; font-size:.8rem; font-weight:700; margin-bottom:16px; letter-spacing:0.02em; }
.eval-title { font-size:1.8rem; font-weight:800; color:#1a202c; }

/* Start Card */
.eval-start-card { background: white; border-radius: 20px; padding: 40px 30px; text-align: center; border: 1px solid #e9ecef; box-shadow: 0 8px 30px rgba(0, 0, 0, 0.05); }
.eval-start-icon { font-size: 3.5rem; margin-bottom: 16px; }
.eval-desc { font-size: 1.05rem; color: #495057; margin-bottom: 24px; }
.eval-rules { text-align: left; max-width: 400px; margin: 0 auto 30px; list-style: none; padding: 0; }
.eval-rules li { margin-bottom: 12px; font-size: 0.95rem; color: #212529; display: flex; align-items: center; }
.eval-btn-start { background: linear-gradient(135deg, #0d6efd, #0b5ed7); color: white; border: none; padding: 14px 36px; border-radius: 12px; font-weight: 700; font-size: 1.05rem; cursor: pointer; transition: all 0.25s; box-shadow: 0 6px 20px rgba(13, 110, 253, 0.3); }
.eval-btn-start:hover { transform: translateY(-3px); box-shadow: 0 10px 25px rgba(13, 110, 253, 0.4); }

/* Topbar Quiz */
.eval-topbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.eval-progress-info { font-size: 0.9rem; font-weight: 700; color: #495057; text-transform: uppercase; letter-spacing: 0.05em; }
.eval-timer { font-size: 1.1rem; font-weight: 800; color: #1a202c; background: white; padding: 6px 16px; border-radius: 50px; border: 1px solid #dee2e6; box-shadow: 0 2px 10px rgba(0,0,0,0.05); display: flex; align-items: center; }
.eval-timer--danger { color: #dc3545; border-color: #f1aeb5; background: #fff5f5; animation: pulse 1.5s infinite; }
@keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.05); } 100% { transform: scale(1); } }
.eval-progress-bar-container { height: 6px; background: #e9ecef; border-radius: 50px; overflow: hidden; margin-bottom: 30px; }
.eval-progress-bar-fill { height: 100%; background: #0d6efd; transition: width 0.4s ease; }

/* Question Card */
.eval-question-card { background: white; border-radius: 20px; padding: 40px; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08); border: 1px solid #e9ecef; }
.eval-question-text { font-size: 1.35rem; font-weight: 700; color: #212529; margin-bottom: 30px; line-height: 1.4; }

/* Options */
.eval-options { display: flex; flex-direction: column; gap: 12px; margin-bottom: 30px; }
.eval-option-btn { display: flex; align-items: center; gap: 16px; background: #f8f9fa; border: 2px solid #e9ecef; border-radius: 14px; padding: 16px 20px; text-align: left; cursor: pointer; transition: all 0.2s ease; }
.eval-option-btn:hover { background: white; border-color: #b6d4fe; transform: translateY(-2px); box-shadow: 0 4px 15px rgba(13, 110, 253, 0.1); }
.eval-option-btn--selected { background: #f0f7ff; border-color: #0d6efd; box-shadow: 0 4px 15px rgba(13, 110, 253, 0.15); }
.eval-option-letter { width: 32px; height: 32px; border-radius: 8px; background: #e9ecef; color: #495057; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.9rem; transition: all 0.2s; flex-shrink: 0; }
.eval-option-btn--selected .eval-option-letter { background: #0d6efd; color: white; }
.eval-option-text { font-size: 1rem; color: #212529; font-weight: 500; }

/* Actions */
.eval-actions { display: flex; justify-content: flex-end; }
.eval-btn-next { background: #212529; color: white; border: none; padding: 12px 30px; border-radius: 12px; font-weight: 700; font-size: 1rem; cursor: pointer; transition: all 0.2s; }
.eval-btn-next:hover:not(:disabled) { background: #343a40; transform: translateY(-2px); }
.eval-btn-next:disabled { opacity: 0.5; cursor: not-allowed; }

/* Results */
.eval-results-container { display: flex; flex-direction: column; gap: 30px; }
.eval-results-card { background: white; border-radius: 20px; padding: 40px; text-align: center; border: 1px solid #e9ecef; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08); }
.eval-results-icon { font-size: 4.5rem; margin-bottom: 10px; line-height: 1; }
.eval-results-title { font-size: 1.8rem; font-weight: 800; color: #1a202c; margin-bottom: 24px; }
.eval-score-box { background: #f8f9fa; border: 2px solid #e9ecef; border-radius: 16px; padding: 24px; display: inline-block; margin-bottom: 24px; min-width: 200px; }
.eval-score-number { font-size: 3.5rem; font-weight: 900; color: #212529; line-height: 1; margin-bottom: 8px; }
.eval-score-percent { font-size: 1rem; font-weight: 700; color: #6c757d; text-transform: uppercase; }
.eval-results-message { font-size: 1.1rem; font-weight: 600; padding: 12px 24px; border-radius: 50px; display: inline-block; margin-bottom: 30px; }
.msg-success { background: #d1e7dd; color: #0f5132; }
.msg-warning { background: #fff3cd; color: #664d03; }
.msg-danger  { background: #f8d7da; color: #842029; }
.eval-btn-finish { background: #198754; color: white; border: none; padding: 14px 40px; border-radius: 12px; font-weight: 700; font-size: 1.05rem; cursor: pointer; transition: all 0.25s; box-shadow: 0 6px 20px rgba(25, 135, 84, 0.3); }
.eval-btn-finish:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 0 10px 25px rgba(25, 135, 84, 0.4); }

/* Review Section */
.eval-review-section { background: white; border-radius: 20px; padding: 30px; border: 1px solid #e9ecef; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05); }
.eval-review-title { font-size: 1.25rem; font-weight: 800; color: #212529; margin-bottom: 20px; border-bottom: 2px solid #f8f9fa; padding-bottom: 12px; }
.eval-review-list { display: flex; flex-direction: column; gap: 20px; }
.eval-review-item { padding-bottom: 16px; border-bottom: 1px solid #f8f9fa; }
.eval-review-item:last-child { border-bottom: none; padding-bottom: 0; }
.eval-review-q { font-size: 1rem; font-weight: 700; color: #343a40; margin-bottom: 12px; }
.eval-review-num { color: #6c757d; }
.eval-review-a { background: #f8f9fa; padding: 12px 16px; border-radius: 8px; font-size: 0.95rem; }
.eval-review-row { display: flex; align-items: flex-start; gap: 10px; }
.eval-review-row i { margin-top: 2px; }

/* Animations */
.slide-fade-enter-active { transition: all 0.3s ease-out; }
.slide-fade-leave-active { transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1); }
.slide-fade-enter-from { transform: translateX(20px); opacity: 0; }
.slide-fade-leave-to { transform: translateX(-20px); opacity: 0; }

.fade-enter-active { animation: fadeUp 0.5s ease; }
@keyframes fadeUp { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
</style>
