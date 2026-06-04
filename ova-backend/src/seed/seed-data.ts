// src/seed/seed-data.ts
// Datos de actividades para Competencia 1: Preparar Datos

export const actividadesCompetencia1 = [
  // ── ELEMENTO 1: Tipos de Atributos ──────────────────────────────────────
  {
    competencia: 1, elemento: 1, etapa: 'exploracion',
    tipo: 'reflexion',
    titulo: 'Explora: ¿Qué son los atributos?',
    descripcion: 'Reflexiona sobre los tipos de datos que encuentras a diario.',
    instrucciones: 'Lee el contexto y responde con tus propias palabras (mín. 100 caracteres).',
    contenido: [
      {
        id: 'r1',
        enunciado: 'En una tabla de datos de estudiantes tienes columnas como: edad, nombre, promedio, ciudad y si aprobó o no. ¿Cómo clasificarías esas columnas? ¿Qué diferencia notas entre "edad" y "ciudad"?',
      },
    ],
    recursos: [
      { tipo: 'texto', titulo: 'Contexto', descripcion: 'Un atributo es cada columna de un dataset. Pueden ser numéricos (números) o categóricos (categorías/etiquetas).' },
    ],
  },
  {
    competencia: 1, elemento: 1, etapa: 'conceptualizacion',
    tipo: 'quiz',
    titulo: 'Conceptualiza: Tipos de Atributos',
    descripcion: 'Aprende la diferencia entre atributos numéricos y categóricos.',
    instrucciones: 'Responde cada pregunta seleccionando la opción correcta.',
    contenido: [
      {
        id: 'q1',
        enunciado: '¿Cuál de los siguientes es un atributo NUMÉRICO?',
        opciones: [
          { id: 'a', texto: 'Color de cabello' },
          { id: 'b', texto: 'Temperatura en °C', esCorrecta: true },
          { id: 'c', texto: 'Género' },
          { id: 'd', texto: 'País de origen' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'La temperatura es un valor numérico continuo. Los demás son categorías.',
      },
      {
        id: 'q2',
        enunciado: '¿Cuál es un atributo CATEGÓRICO?',
        opciones: [
          { id: 'a', texto: 'Edad en años' },
          { id: 'b', texto: 'Ingreso mensual' },
          { id: 'c', texto: 'Estado civil', esCorrecta: true },
          { id: 'd', texto: 'Distancia en km' },
        ],
        respuestaCorrecta: 'c',
        explicacion: 'Estado civil (soltero, casado, divorciado) es una categoría, no un número.',
      },
      {
        id: 'q3',
        enunciado: 'En Orange Data Mining, ¿qué ícono diferencia a los atributos numéricos?',
        opciones: [
          { id: 'a', texto: 'Una letra "C" (Categorical)', },
          { id: 'b', texto: 'Un signo "#" o barra de números', esCorrecta: true },
          { id: 'c', texto: 'Un reloj', },
          { id: 'd', texto: 'Una estrella', },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Orange usa "#" para numéricos y "C" para categóricos en la vista de datos.',
      },
    ],
    recursos: [
      { tipo: 'texto', titulo: 'Numérico vs Categórico', descripcion: 'Numérico: edad, precio, temperatura. Categórico: género, ciudad, tipo de producto.' },
    ],
  },
  {
    competencia: 1, elemento: 1, etapa: 'aplicacion',
    tipo: 'arrastrar',
    titulo: 'Aplica: Clasifica los Atributos',
    descripcion: 'Arrastra cada atributo a su categoría correcta.',
    instrucciones: 'Tienes un dataset de pacientes de hospital. Clasifica cada columna como Numérica o Categórica.',
    contenido: [
      { id: 'i1', enunciado: 'Edad del paciente', respuestaCorrecta: 'Numérico' },
      { id: 'i2', enunciado: 'Diagnóstico (sano/enfermo)', respuestaCorrecta: 'Categórico' },
      { id: 'i3', enunciado: 'Presión arterial (mmHg)', respuestaCorrecta: 'Numérico' },
      { id: 'i4', enunciado: 'Tipo de sangre (A, B, O, AB)', respuestaCorrecta: 'Categórico' },
      { id: 'i5', enunciado: 'Peso en kilogramos', respuestaCorrecta: 'Numérico' },
      { id: 'i6', enunciado: 'Género (M/F)', respuestaCorrecta: 'Categórico' },
    ],
    recursos: [],
  },
  {
    competencia: 1, elemento: 1, etapa: 'sintesis',
    tipo: 'quiz',
    titulo: 'Síntesis: Consolida los Tipos de Atributos',
    descripcion: 'Integra lo aprendido con preguntas de análisis.',
    instrucciones: 'Responde las preguntas basándote en lo aprendido.',
    contenido: [
      {
        id: 'sq1',
        enunciado: '¿Por qué es importante identificar el tipo de atributo antes de construir un árbol de decisión?',
        opciones: [
          { id: 'a', texto: 'Para que el árbol sea más colorido' },
          { id: 'b', texto: 'Orange lo exige para configurar correctamente el modelo', esCorrecta: true },
          { id: 'c', texto: 'No es importante, Orange lo detecta automáticamente sin error' },
          { id: 'd', texto: 'Solo importa para atributos numéricos' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Orange necesita saber el tipo de atributo para aplicar el criterio de división correcto.',
      },
      {
        id: 'sq2',
        enunciado: 'Un dataset tiene la columna "Código Postal". ¿Es numérico o categórico?',
        opciones: [
          { id: 'a', texto: 'Numérico, porque son números' },
          { id: 'b', texto: 'Categórico, porque representa una zona geográfica, no una cantidad', esCorrecta: true },
          { id: 'c', texto: 'Depende del país' },
          { id: 'd', texto: 'Es irrelevante para el modelo' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Aunque el código postal son dígitos, NO representa una cantidad medible, sino una categoría geográfica.',
      },
    ],
    recursos: [],
  },
  {
    competencia: 1, elemento: 1, etapa: 'evaluacion',
    tipo: 'quiz',
    titulo: 'Evaluación: Tipos de Atributos',
    descripcion: 'Demuestra tu dominio sobre la clasificación de atributos.',
    instrucciones: 'Responde todas las preguntas. Necesitas al menos 70% para aprobar.',
    contenido: [
      {
        id: 'eq1',
        enunciado: 'En el dataset Titanic, la columna "Clase del pasajero" (1ª, 2ª, 3ª) es:',
        opciones: [
          { id: 'a', texto: 'Numérica, porque son números 1, 2, 3' },
          { id: 'b', texto: 'Categórica, porque representa una clase social, no una cantidad', esCorrecta: true },
          { id: 'c', texto: 'Booleana' },
          { id: 'd', texto: 'Temporal' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Aunque se represente con números, indica una categoría/jerarquía, no una medición.',
      },
      {
        id: 'eq2',
        enunciado: '¿Cuáles de los siguientes son atributos numéricos? (selección múltiple)',
        opciones: [
          { id: 'a', texto: 'Temperatura corporal', esCorrecta: true },
          { id: 'b', texto: 'Nombre del medicamento' },
          { id: 'c', texto: 'Número de días hospitalizado', esCorrecta: true },
          { id: 'd', texto: 'Tipo de enfermedad' },
        ],
        respuestaCorrecta: ['a', 'c'],
        explicacion: 'Temperatura y número de días son valores numéricos medibles.',
      },
      {
        id: 'eq3',
        enunciado: 'En Orange, si asignas mal el tipo de un atributo (p.ej. tratar "género" como numérico), ¿qué ocurre?',
        opciones: [
          { id: 'a', texto: 'Orange lanza un error fatal y se cierra' },
          { id: 'b', texto: 'El árbol puede tomar decisiones incorrectas o sin sentido', esCorrecta: true },
          { id: 'c', texto: 'No ocurre nada, Orange lo corrige automáticamente' },
          { id: 'd', texto: 'El árbol mejora su precisión' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Un tipo de atributo erróneo produce divisiones sin sentido en el árbol.',
      },
    ],
    recursos: [],
  },

  // ── ELEMENTO 2: Variable Objetivo ────────────────────────────────────────
  {
    competencia: 1, elemento: 2, etapa: 'exploracion',
    tipo: 'reflexion',
    titulo: 'Explora: ¿Qué queremos predecir?',
    descripcion: 'Reflexiona sobre el concepto de variable objetivo.',
    instrucciones: 'Responde con tus propias palabras (mín. 100 caracteres).',
    contenido: [
      {
        id: 'r2',
        enunciado: 'Tienes un dataset de clientes bancarios con columnas: edad, ingresos, historial crediticio, saldo y si el cliente pagó o no el préstamo. ¿Cuál columna crees que el banco querría predecir y por qué?',
      },
    ],
    recursos: [
      { tipo: 'texto', titulo: 'Variable objetivo', descripcion: 'La variable objetivo (target) es la columna que el modelo intenta predecir. En Orange se marca con un triángulo en la columna.' },
    ],
  },
  {
    competencia: 1, elemento: 2, etapa: 'conceptualizacion',
    tipo: 'quiz',
    titulo: 'Conceptualiza: Variable Objetivo',
    descripcion: 'Comprende qué es la variable objetivo y cómo identificarla.',
    instrucciones: 'Selecciona la respuesta correcta en cada pregunta.',
    contenido: [
      {
        id: 'q4',
        enunciado: '¿Qué es la variable objetivo en un árbol de decisión?',
        opciones: [
          { id: 'a', texto: 'La primera columna del dataset' },
          { id: 'b', texto: 'La columna que el modelo aprende a predecir', esCorrecta: true },
          { id: 'c', texto: 'El atributo con más valores únicos' },
          { id: 'd', texto: 'El atributo numérico más importante' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'La variable objetivo es lo que queremos que el modelo prediga basándose en los demás atributos.',
      },
      {
        id: 'q5',
        enunciado: 'En Orange Data Mining, ¿cómo se denomina la variable objetivo?',
        opciones: [
          { id: 'a', texto: 'Input variable' },
          { id: 'b', texto: 'Target variable o Meta attribute', esCorrecta: true },
          { id: 'c', texto: 'Feature column' },
          { id: 'd', texto: 'Key attribute' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'En Orange se llama "Target" o "Meta attribute" y se configura en el widget Edit Domain.',
      },
      {
        id: 'q6',
        enunciado: 'Un hospital quiere predecir si un paciente desarrollará diabetes. ¿Cuál es la variable objetivo?',
        opciones: [
          { id: 'a', texto: 'Edad del paciente' },
          { id: 'b', texto: 'Nivel de glucosa' },
          { id: 'c', texto: 'Diagnóstico de diabetes (sí/no)', esCorrecta: true },
          { id: 'd', texto: 'Índice de masa corporal' },
        ],
        respuestaCorrecta: 'c',
        explicacion: 'Lo que queremos predecir es si el paciente tiene diabetes o no.',
      },
    ],
    recursos: [
      { tipo: 'texto', titulo: 'Cómo definir el Target en Orange', descripcion: 'En Orange: abre el widget "Edit Domain", haz clic derecho en la columna que quieres predecir y selecciona "Set as Target".' },
    ],
  },
  {
    competencia: 1, elemento: 2, etapa: 'aplicacion',
    tipo: 'seleccion',
    titulo: 'Aplica: Identifica la Variable Objetivo',
    descripcion: 'Selecciona cuál columna debe ser la variable objetivo.',
    instrucciones: 'Dataset: Aprobación de crédito bancario. Lee las columnas disponibles y selecciona la variable objetivo correcta. Luego justifica tu respuesta.',
    contenido: [
      {
        id: 's1',
        enunciado: 'Dataset: Aprobación de crédito bancario\nColumnas disponibles:',
        opciones: [
          { id: 'a', texto: 'Edad del solicitante' },
          { id: 'b', texto: 'Ingresos mensuales' },
          { id: 'c', texto: 'Historial crediticio (bueno/malo)' },
          { id: 'd', texto: 'Crédito aprobado (sí/no)', esCorrecta: true },
          { id: 'e', texto: 'Número de deudas activas' },
        ],
        respuestaCorrecta: 'd',
        explicacion: 'El banco quiere predecir si aprueba o no el crédito, por lo tanto esa es la variable objetivo.',
      },
    ],
    recursos: [],
  },
  {
    competencia: 1, elemento: 2, etapa: 'sintesis',
    tipo: 'reflexion',
    titulo: 'Síntesis: Variable Objetivo y Atributos Predictores',
    descripcion: 'Consolida la diferencia entre variable objetivo y atributos predictores.',
    instrucciones: 'Responde con tus propias palabras (mín. 100 caracteres).',
    contenido: [
      {
        id: 'r3',
        enunciado: 'Explica con tus palabras: ¿Cuál es la diferencia entre la variable objetivo y los atributos predictores? Da un ejemplo con el dataset de aprobación de crédito.',
      },
    ],
    recursos: [],
  },
  {
    competencia: 1, elemento: 2, etapa: 'evaluacion',
    tipo: 'quiz',
    titulo: 'Evaluación: Variable Objetivo',
    descripcion: 'Demuestra tu comprensión de la variable objetivo.',
    instrucciones: 'Responde todas las preguntas. Necesitas al menos 70% para aprobar.',
    contenido: [
      {
        id: 'eq4',
        enunciado: 'Una empresa de telecomunicaciones quiere saber qué clientes cancelarán su suscripción. ¿Cuál es la variable objetivo?',
        opciones: [
          { id: 'a', texto: 'Meses de antigüedad como cliente' },
          { id: 'b', texto: 'Si el cliente canceló o no (churn: sí/no)', esCorrecta: true },
          { id: 'c', texto: 'Tipo de plan contratado' },
          { id: 'd', texto: 'Cantidad de llamadas mensuales' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Lo que la empresa quiere predecir es la cancelación (churn).',
      },
      {
        id: 'eq5',
        enunciado: '¿La variable objetivo puede ser numérica?',
        opciones: [
          { id: 'a', texto: 'No, siempre debe ser categórica' },
          { id: 'b', texto: 'Sí, en ese caso se usa regresión; en árboles de decisión clásicos se prefiere categórica', esCorrecta: true },
          { id: 'c', texto: 'Solo si tiene menos de 5 valores' },
          { id: 'd', texto: 'Solo en Orange versión Pro' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Los árboles de decisión para clasificación usan variable objetivo categórica.',
      },
    ],
    recursos: [],
  },

  // ── ELEMENTO 3: Selección de Atributos Relevantes ────────────────────────
  {
    competencia: 1, elemento: 3, etapa: 'exploracion',
    tipo: 'reflexion',
    titulo: 'Explora: ¿Qué columnas importan?',
    descripcion: 'Reflexiona sobre cuáles atributos realmente ayudan a predecir.',
    instrucciones: 'Responde con tus propias palabras (mín. 100 caracteres).',
    contenido: [
      {
        id: 'r4',
        enunciado: 'Dataset de predicción de lluvia: columnas disponibles son humedad, temperatura, presión atmosférica, color del cielo, nombre del meteorólogo y código de estación. ¿Cuáles incluirías en el modelo y cuáles descartarías? ¿Por qué?',
      },
    ],
    recursos: [
      { tipo: 'texto', titulo: 'Selección de atributos', descripcion: 'No todos los atributos mejoran el modelo. Algunos son irrelevantes (nombre del meteorólogo) o redundantes. Seleccionar bien reduce el ruido y mejora la precisión.' },
    ],
  },
  {
    competencia: 1, elemento: 3, etapa: 'conceptualizacion',
    tipo: 'quiz',
    titulo: 'Conceptualiza: Selección de Atributos',
    descripcion: 'Aprende los criterios para seleccionar atributos relevantes.',
    instrucciones: 'Selecciona la respuesta correcta.',
    contenido: [
      {
        id: 'q7',
        enunciado: '¿Qué criterio usa Orange para medir la relevancia de un atributo en un árbol de decisión?',
        opciones: [
          { id: 'a', texto: 'El nombre del atributo en orden alfabético' },
          { id: 'b', texto: 'Ganancia de información (Information Gain) o índice Gini', esCorrecta: true },
          { id: 'c', texto: 'El número de valores únicos del atributo' },
          { id: 'd', texto: 'El orden en que aparece en el dataset' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Orange usa Information Gain o Gini para decidir qué atributo divide mejor los datos.',
      },
      {
        id: 'q8',
        enunciado: '¿Cuál de estos atributos sería IRRELEVANTE para predecir si un estudiante aprueba?',
        opciones: [
          { id: 'a', texto: 'Horas de estudio por semana' },
          { id: 'b', texto: 'Promedio de notas anteriores' },
          { id: 'c', texto: 'Número de cédula del estudiante', esCorrecta: true },
          { id: 'd', texto: 'Asistencia a clases (%)' },
        ],
        respuestaCorrecta: 'c',
        explicacion: 'El número de cédula es un identificador único, no tiene relación lógica con aprobar.',
      },
      {
        id: 'q9',
        enunciado: '¿Qué problema ocurre si incluyes demasiados atributos irrelevantes en el árbol?',
        opciones: [
          { id: 'a', texto: 'El árbol se vuelve más preciso' },
          { id: 'b', texto: 'El árbol puede hacer overfitting y perder capacidad de generalización', esCorrecta: true },
          { id: 'c', texto: 'El árbol se entrena más rápido' },
          { id: 'd', texto: 'Orange muestra un error de compilación' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Demasiados atributos irrelevantes generan ruido y pueden causar sobreajuste (overfitting).',
      },
    ],
    recursos: [],
  },
  {
    competencia: 1, elemento: 3, etapa: 'aplicacion',
    tipo: 'seleccion',
    titulo: 'Aplica: Selecciona los Atributos Relevantes',
    descripcion: 'Escoge qué atributos usar en el modelo.',
    instrucciones: 'Dataset: Predicción de aprobación de estudiantes. Selecciona TODOS los atributos relevantes (puedes elegir varios) y justifica tu selección.',
    contenido: [
      {
        id: 's2',
        enunciado: 'Columnas del dataset de estudiantes universitarios:',
        opciones: [
          { id: 'a', texto: 'Horas de estudio semanal', esCorrecta: true },
          { id: 'b', texto: 'Número de matrícula (ID único)' },
          { id: 'c', texto: 'Promedio de notas previas', esCorrecta: true },
          { id: 'd', texto: 'Nombre del estudiante' },
          { id: 'e', texto: 'Porcentaje de asistencia', esCorrecta: true },
          { id: 'f', texto: 'Participación en clase (alta/media/baja)', esCorrecta: true },
          { id: 'g', texto: 'Código del curso (identificador)' },
        ],
        respuestaCorrecta: ['a', 'c', 'e', 'f'],
        explicacion: 'ID, nombre y código de curso son identificadores, no predictores. Las demás columnas tienen relación directa con el desempeño académico.',
      },
    ],
    recursos: [],
  },
  {
    competencia: 1, elemento: 3, etapa: 'sintesis',
    tipo: 'reflexion',
    titulo: 'Síntesis: El Dataset Listo para Entrenar',
    descripcion: 'Reflexiona sobre el proceso completo de preparación de datos.',
    instrucciones: 'Responde con tus propias palabras (mín. 100 caracteres).',
    contenido: [
      {
        id: 'r5',
        enunciado: 'Describe el proceso completo que seguirías para preparar un dataset para construir un árbol de decisión en Orange: ¿qué revisas primero?, ¿cómo defines la variable objetivo?, ¿qué atributos incluyes o excluyes y por qué?',
      },
    ],
    recursos: [],
  },
  {
    competencia: 1, elemento: 3, etapa: 'evaluacion',
    tipo: 'arrastrar',
    titulo: 'Evaluación: Clasifica los Atributos del Dataset Final',
    descripcion: 'Clasifica correctamente los atributos del dataset de predicción de infartos.',
    instrucciones: 'Dataset: Predicción de infarto cardíaco. Arrastra cada columna a: "Incluir en el modelo" o "Excluir del modelo".',
    contenido: [
      { id: 'ei1', enunciado: 'Edad del paciente', respuestaCorrecta: 'Incluir en el modelo' },
      { id: 'ei2', enunciado: 'Número de historia clínica', respuestaCorrecta: 'Excluir del modelo' },
      { id: 'ei3', enunciado: 'Nivel de colesterol', respuestaCorrecta: 'Incluir en el modelo' },
      { id: 'ei4', enunciado: 'Nombre del médico tratante', respuestaCorrecta: 'Excluir del modelo' },
      { id: 'ei5', enunciado: 'Presión arterial sistólica', respuestaCorrecta: 'Incluir en el modelo' },
      { id: 'ei6', enunciado: 'Fecha de ingreso al hospital', respuestaCorrecta: 'Excluir del modelo' },
    ],
    recursos: [],
  },
]
