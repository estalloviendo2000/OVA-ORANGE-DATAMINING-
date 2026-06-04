// src/seed/seed-data-c2.ts
// Datos de actividades para Competencia 2: Construir e Interpretar Árboles

export const actividadesCompetencia2 = [
  // ── ELEMENTO 1: Configurar Parámetros del Árbol ──────────────────────────
  {
    competencia: 2, elemento: 1, etapa: 'exploracion',
    tipo: 'reflexion',
    titulo: 'Explora: Parámetros del Árbol de Decisión',
    descripcion: 'Reflexiona sobre cómo la profundidad y el criterio afectan el árbol.',
    instrucciones: 'Responde con tus propias palabras (mín. 100 caracteres).',
    contenido: [
      {
        id: 'r6',
        enunciado: 'Imagina un árbol de decisión que hace 20 preguntas antes de llegar a una respuesta vs otro que hace solo 3 preguntas. ¿Cuál crees que generalizaría mejor para nuevos datos? ¿Por qué podría ser un problema que el árbol sea muy profundo?',
      },
    ],
    recursos: [
      { tipo: 'texto', titulo: 'Parámetros clave en Orange', descripcion: 'En el widget Tree de Orange puedes configurar: Max depth (profundidad máxima), Min samples in leaves (muestras mínimas en hojas) y el Criterion (Gini o Information Gain).' },
    ],
  },
  {
    competencia: 2, elemento: 1, etapa: 'conceptualizacion',
    tipo: 'quiz',
    titulo: 'Conceptualiza: Parámetros del Árbol',
    descripcion: 'Aprende qué significa cada parámetro de configuración del árbol en Orange.',
    instrucciones: 'Selecciona la respuesta correcta en cada pregunta.',
    contenido: [
      {
        id: 'q10',
        enunciado: '¿Qué controla el parámetro "Max depth" (profundidad máxima) en el árbol de decisión de Orange?',
        opciones: [
          { id: 'a', texto: 'El número de atributos que el árbol puede usar' },
          { id: 'b', texto: 'El número máximo de niveles de preguntas que puede tener el árbol', esCorrecta: true },
          { id: 'c', texto: 'El número de clases de la variable objetivo' },
          { id: 'd', texto: 'El tamaño del dataset de entrenamiento' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Max depth limita cuántas divisiones en cadena puede hacer el árbol desde la raíz hasta una hoja.',
      },
      {
        id: 'q11',
        enunciado: '¿Qué criterio de división mide la impureza usando probabilidades al cuadrado?',
        opciones: [
          { id: 'a', texto: 'Information Gain' },
          { id: 'b', texto: 'Gain Ratio' },
          { id: 'c', texto: 'Índice Gini', esCorrecta: true },
          { id: 'd', texto: 'Chi-cuadrado' },
        ],
        respuestaCorrecta: 'c',
        explicacion: 'El índice Gini mide la probabilidad de clasificar incorrectamente un elemento elegido al azar.',
      },
      {
        id: 'q12',
        enunciado: '¿Qué ocurre si configuras Max depth = 1 en Orange?',
        opciones: [
          { id: 'a', texto: 'El árbol tiene infinitas ramas' },
          { id: 'b', texto: 'El árbol solo hace una pregunta y tiene dos hojas (decision stump)', esCorrecta: true },
          { id: 'c', texto: 'Orange lanza un error' },
          { id: 'd', texto: 'El árbol usa todos los atributos' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Con profundidad 1 obtienes un "decision stump": un nodo raíz con exactamente dos hojas.',
      },
      {
        id: 'q13',
        enunciado: '¿Qué es el "Min samples in leaves" (mínimo de muestras en hojas)?',
        opciones: [
          { id: 'a', texto: 'El mínimo de atributos necesarios para crear una hoja' },
          { id: 'b', texto: 'El número mínimo de ejemplos de datos que debe tener una hoja para crearse', esCorrecta: true },
          { id: 'c', texto: 'El porcentaje mínimo de precisión del árbol' },
          { id: 'd', texto: 'El número mínimo de clases en la variable objetivo' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Si una hoja tendría menos ejemplos que este umbral, Orange no la crea (poda previa).',
      },
    ],
    recursos: [],
  },
  {
    competencia: 2, elemento: 1, etapa: 'aplicacion',
    tipo: 'seleccion',
    titulo: 'Aplica: Configura el Árbol Correctamente',
    descripcion: 'Elige los parámetros correctos según el escenario dado.',
    instrucciones: 'Lee el escenario y selecciona la configuración más adecuada para el árbol de decisión.',
    contenido: [
      {
        id: 's3',
        enunciado: 'Escenario: Dataset de 500 pacientes para predecir diabetes. Quieres un modelo interpretable que un médico pueda entender fácilmente. ¿Cuál configuración es más apropiada?',
        opciones: [
          { id: 'a', texto: 'Max depth = 20, Min samples = 1 (árbol muy profundo y complejo)' },
          { id: 'b', texto: 'Max depth = 4, Min samples = 10, Criterion = Gini', esCorrecta: true },
          { id: 'c', texto: 'Max depth = 1, Min samples = 200 (demasiado simple)' },
          { id: 'd', texto: 'Sin límite de profundidad, Min samples = 0' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Para interpretabilidad médica, un árbol de profundidad 4 con mínimo 10 muestras es un buen balance entre precisión y comprensibilidad.',
      },
      {
        id: 's4',
        enunciado: '¿Cuál es la diferencia principal entre usar Gini vs Information Gain como criterio?',
        opciones: [
          { id: 'a', texto: 'Gini es más rápido computacionalmente; Information Gain puede preferir atributos con muchos valores únicos', esCorrecta: true },
          { id: 'b', texto: 'Information Gain siempre produce mejores árboles' },
          { id: 'c', texto: 'Gini solo funciona con atributos numéricos' },
          { id: 'd', texto: 'No hay diferencia práctica entre ellos' },
        ],
        respuestaCorrecta: 'a',
        explicacion: 'Gini es computacionalmente eficiente. Information Gain puede sesgarse hacia atributos con muchos valores.',
      },
    ],
    recursos: [],
  },
  {
    competencia: 2, elemento: 1, etapa: 'sintesis',
    tipo: 'reflexion',
    titulo: 'Síntesis: Decisiones de Configuración',
    descripcion: 'Integra los criterios para elegir parámetros del árbol.',
    instrucciones: 'Responde con tus propias palabras (mín. 100 caracteres).',
    contenido: [
      {
        id: 'r7',
        enunciado: 'Explica cómo decidirías los parámetros de un árbol de decisión en Orange para un dataset educativo de 1000 estudiantes. ¿Qué profundidad usarías? ¿Qué criterio? ¿Por qué?',
      },
    ],
    recursos: [],
  },
  {
    competencia: 2, elemento: 1, etapa: 'evaluacion',
    tipo: 'quiz',
    titulo: 'Evaluación: Configuración del Árbol',
    descripcion: 'Demuestra tu dominio sobre la configuración del árbol de decisión.',
    instrucciones: 'Responde todas las preguntas. Necesitas al menos 70% para aprobar.',
    contenido: [
      {
        id: 'eq6',
        enunciado: '¿Cuál combinación de parámetros genera el árbol MÁS propenso al overfitting?',
        opciones: [
          { id: 'a', texto: 'Max depth = 3, Min samples = 20' },
          { id: 'b', texto: 'Max depth = sin límite, Min samples = 1', esCorrecta: true },
          { id: 'c', texto: 'Max depth = 5, Min samples = 15' },
          { id: 'd', texto: 'Max depth = 2, Min samples = 50' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Sin límite de profundidad y con mínimo 1 muestra, el árbol memoriza el dataset de entrenamiento.',
      },
      {
        id: 'eq7',
        enunciado: 'El widget de árbol en Orange requiere definir el "Target attribute". ¿A qué corresponde este campo?',
        opciones: [
          { id: 'a', texto: 'Al atributo con mayor varianza' },
          { id: 'b', texto: 'A la variable objetivo que el árbol intentará predecir', esCorrecta: true },
          { id: 'c', texto: 'Al primer atributo del dataset' },
          { id: 'd', texto: 'Al atributo de mayor Information Gain' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'El Target attribute es la variable que definiste como objetivo en la preparación de datos.',
      },
    ],
    recursos: [],
  },

  // ── ELEMENTO 2: Interpretar Nodos, Ramas y Hojas ─────────────────────────
  {
    competencia: 2, elemento: 2, etapa: 'exploracion',
    tipo: 'reflexion',
    titulo: 'Explora: Anatomía del Árbol de Decisión',
    descripcion: 'Reflexiona sobre la estructura de un árbol de decisión.',
    instrucciones: 'Responde con tus propias palabras (mín. 100 caracteres).',
    contenido: [
      {
        id: 'r8',
        enunciado: 'Si vieras un árbol de decisión dibujado con cajas y líneas, ¿qué crees que representa cada caja? ¿Y cada línea que conecta las cajas? ¿Qué significaría una caja al final sin más conexiones?',
      },
    ],
    recursos: [
      { tipo: 'texto', titulo: 'Estructura del árbol', descripcion: 'Nodo raíz: primera pregunta (división). Nodos internos: preguntas intermedias. Ramas: respuestas posibles. Hojas: predicción final (clase).' },
    ],
  },
  {
    competencia: 2, elemento: 2, etapa: 'conceptualizacion',
    tipo: 'quiz',
    titulo: 'Conceptualiza: Nodos, Ramas y Hojas',
    descripcion: 'Aprende a identificar cada parte del árbol de decisión.',
    instrucciones: 'Selecciona la respuesta correcta.',
    contenido: [
      {
        id: 'q14',
        enunciado: '¿Qué es el nodo raíz de un árbol de decisión?',
        opciones: [
          { id: 'a', texto: 'La predicción final del modelo' },
          { id: 'b', texto: 'El primer nodo del árbol, que contiene la pregunta más importante', esCorrecta: true },
          { id: 'c', texto: 'Un nodo sin hijos' },
          { id: 'd', texto: 'El nodo con menos muestras' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'La raíz es el punto de entrada del árbol y contiene el atributo con mayor poder discriminativo.',
      },
      {
        id: 'q15',
        enunciado: '¿Qué representa una hoja (leaf node) en el árbol de decisión?',
        opciones: [
          { id: 'a', texto: 'Una pregunta sobre un atributo' },
          { id: 'b', texto: 'La predicción final: la clase que el árbol asigna', esCorrecta: true },
          { id: 'c', texto: 'Un error del modelo' },
          { id: 'd', texto: 'Un atributo irrelevante' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Las hojas son nodos terminales que contienen la clase predicha para los ejemplos que lleguen ahí.',
      },
      {
        id: 'q16',
        enunciado: 'En Orange, al visualizar el árbol, los números dentro de cada nodo representan:',
        opciones: [
          { id: 'a', texto: 'El ID del nodo' },
          { id: 'b', texto: 'La distribución de clases en ese nodo (cuántos ejemplos de cada clase)', esCorrecta: true },
          { id: 'c', texto: 'El nivel de profundidad del nodo' },
          { id: 'd', texto: 'El valor del atributo de división' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Orange muestra la distribución de clases en cada nodo para entender la pureza de la división.',
      },
    ],
    recursos: [],
  },
  {
    competencia: 2, elemento: 2, etapa: 'aplicacion',
    tipo: 'arrastrar',
    titulo: 'Aplica: Identifica Componentes del Árbol',
    descripcion: 'Clasifica correctamente cada elemento de la descripción del árbol.',
    instrucciones: 'Arrastra cada descripción a su categoría correcta: Nodo Raíz, Nodo Interno, Hoja o Rama.',
    contenido: [
      { id: 'ai1', enunciado: '"Glucosa > 120" — primera pregunta del árbol', respuestaCorrecta: 'Nodo Raíz' },
      { id: 'ai2', enunciado: '"Sí" / "No" — caminos que salen de cada pregunta', respuestaCorrecta: 'Rama' },
      { id: 'ai3', enunciado: '"IMC > 30" — segunda pregunta tras pasar la raíz', respuestaCorrecta: 'Nodo Interno' },
      { id: 'ai4', enunciado: '"Clase: Diabético (87%)" — resultado final', respuestaCorrecta: 'Hoja' },
      { id: 'ai5', enunciado: '"Edad > 45" — pregunta en el nivel 3', respuestaCorrecta: 'Nodo Interno' },
      { id: 'ai6', enunciado: '"Clase: Sano (94%)" — predicción sin más divisiones', respuestaCorrecta: 'Hoja' },
    ],
    recursos: [],
  },
  {
    competencia: 2, elemento: 2, etapa: 'sintesis',
    tipo: 'reflexion',
    titulo: 'Síntesis: El árbol como reglas de decisión',
    descripcion: 'Conecta la estructura del árbol con reglas interpretables.',
    instrucciones: 'Responde con tus propias palabras (mín. 100 caracteres).',
    contenido: [
      {
        id: 'r9',
        enunciado: 'Un árbol de decisión de 3 niveles tiene 8 hojas posibles. Escribe en lenguaje natural cómo convertirías UN camino del árbol (desde la raíz hasta una hoja) en una regla de decisión del tipo "SI... Y... ENTONCES...".',
      },
    ],
    recursos: [],
  },
  {
    competencia: 2, elemento: 2, etapa: 'evaluacion',
    tipo: 'quiz',
    titulo: 'Evaluación: Interpretar el Árbol',
    descripcion: 'Demuestra que sabes interpretar la estructura de un árbol de decisión.',
    instrucciones: 'Responde todas las preguntas. Necesitas al menos 70% para aprobar.',
    contenido: [
      {
        id: 'eq8',
        enunciado: 'Un árbol de clasificación binaria con profundidad 3, ¿cuántas hojas MÁXIMO puede tener?',
        opciones: [
          { id: 'a', texto: '3' },
          { id: 'b', texto: '6' },
          { id: 'c', texto: '8', esCorrecta: true },
          { id: 'd', texto: '16' },
        ],
        respuestaCorrecta: 'c',
        explicacion: 'Con profundidad 3 y divisiones binarias: 2³ = 8 hojas máximo.',
      },
      {
        id: 'eq9',
        enunciado: 'En el visualizador de Orange Tree, un nodo está coloreado de azul oscuro. Esto indica:',
        opciones: [
          { id: 'a', texto: 'El nodo tiene errores de clasificación' },
          { id: 'b', texto: 'La mayoría de ejemplos en ese nodo pertenecen a una clase dominante', esCorrecta: true },
          { id: 'c', texto: 'El nodo es la raíz del árbol' },
          { id: 'd', texto: 'El atributo es numérico' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'En Orange, la intensidad del color indica la pureza/predominancia de una clase en el nodo.',
      },
    ],
    recursos: [],
  },

  // ── ELEMENTO 3: Rutas de Decisión ────────────────────────────────────────
  {
    competencia: 2, elemento: 3, etapa: 'exploracion',
    tipo: 'reflexion',
    titulo: 'Explora: Siguiendo el Camino del Árbol',
    descripcion: 'Reflexiona sobre cómo el árbol toma decisiones paso a paso.',
    instrucciones: 'Responde con tus propias palabras (mín. 100 caracteres).',
    contenido: [
      {
        id: 'r10',
        enunciado: 'Árbol para diagnosticar si un paciente tiene gripa: Nodo 1: "¿Tiene fiebre > 38°C?" → SÍ lleva a Nodo 2: "¿Tiene tos?" → SÍ lleva a HOJA: "Gripa (90%)". ¿Qué predicción haría el árbol para un paciente con fiebre de 39°C y tos? ¿Y para uno sin fiebre?',
      },
    ],
    recursos: [],
  },
  {
    competencia: 2, elemento: 3, etapa: 'conceptualizacion',
    tipo: 'quiz',
    titulo: 'Conceptualiza: Rutas de Decisión',
    descripcion: 'Aprende a trazar e interpretar rutas en un árbol de decisión.',
    instrucciones: 'Selecciona la respuesta correcta.',
    contenido: [
      {
        id: 'q17',
        enunciado: 'Árbol de crédito bancario: Raíz: "Ingresos > $2.000.000" → NO → Hoja: "Rechazado (95%)". ¿Qué predice el árbol para un cliente con ingresos de $1.500.000?',
        opciones: [
          { id: 'a', texto: 'Aprobado' },
          { id: 'b', texto: 'Rechazado con 95% de confianza', esCorrecta: true },
          { id: 'c', texto: 'Necesita más información' },
          { id: 'd', texto: 'El árbol no puede predecir con ese valor' },
        ],
        respuestaCorrecta: 'b',
        explicacion: '$1.500.000 < $2.000.000, por tanto sigue la rama NO y llega a la hoja "Rechazado (95%)".',
      },
      {
        id: 'q18',
        enunciado: '¿Qué significa que una hoja diga "Aprobado (78%)"?',
        opciones: [
          { id: 'a', texto: 'El 78% de todos los datos del dataset son aprobados' },
          { id: 'b', texto: 'El 78% de los ejemplos que llegan a esa hoja pertenecen a la clase "Aprobado"', esCorrecta: true },
          { id: 'c', texto: 'El árbol tiene 78% de precisión global' },
          { id: 'd', texto: 'El umbral de aprobación es 78' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'El porcentaje en la hoja es la proporción de ejemplos de entrenamiento de esa clase que llegaron ahí.',
      },
      {
        id: 'q19',
        enunciado: 'Árbol con 3 niveles: Raíz (Glucosa > 120) → Sí → Nivel 2 (IMC > 30) → No → Hoja (Sano 85%). ¿Cuántas condiciones cumple un paciente que llega a esa hoja?',
        opciones: [
          { id: 'a', texto: 'Una sola condición' },
          { id: 'b', texto: 'Dos condiciones: glucosa > 120 Y IMC ≤ 30', esCorrecta: true },
          { id: 'c', texto: 'Ninguna condición' },
          { id: 'd', texto: 'Tres condiciones' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Para llegar a esa hoja el paciente cumplió: glucosa > 120 (raíz) y luego IMC ≤ 30 (nivel 2).',
      },
    ],
    recursos: [],
  },
  {
    competencia: 2, elemento: 3, etapa: 'aplicacion',
    tipo: 'quiz',
    titulo: 'Aplica: Traza Rutas en el Árbol',
    descripcion: 'Sigue la ruta correcta para un conjunto de valores dado.',
    instrucciones: 'Usa el árbol descrito para responder. Árbol de predicción de aprobación de préstamo:\n- Raíz: ¿Ingresos > 3.000.000?\n  → SÍ: ¿Historial crediticio = Bueno?\n    → SÍ: HOJA "Aprobado (92%)"\n    → NO: HOJA "Rechazado (71%)"\n  → NO: ¿Deudas activas > 2?\n    → SÍ: HOJA "Rechazado (96%)"\n    → NO: HOJA "Aprobado (60%)"',
    contenido: [
      {
        id: 'aq1',
        enunciado: 'Cliente A: Ingresos = $4.000.000, Historial = Bueno. ¿Qué predice el árbol?',
        opciones: [
          { id: 'a', texto: 'Aprobado con 92% de confianza', esCorrecta: true },
          { id: 'b', texto: 'Rechazado con 71%' },
          { id: 'c', texto: 'Rechazado con 96%' },
          { id: 'd', texto: 'Aprobado con 60%' },
        ],
        respuestaCorrecta: 'a',
        explicacion: 'Ingresos $4M > $3M → SÍ. Historial = Bueno → SÍ. Llega a "Aprobado (92%)".',
      },
      {
        id: 'aq2',
        enunciado: 'Cliente B: Ingresos = $2.000.000, Deudas activas = 1. ¿Qué predice el árbol?',
        opciones: [
          { id: 'a', texto: 'Aprobado (92%)' },
          { id: 'b', texto: 'Rechazado (96%)' },
          { id: 'c', texto: 'Aprobado (60%)', esCorrecta: true },
          { id: 'd', texto: 'Rechazado (71%)' },
        ],
        respuestaCorrecta: 'c',
        explicacion: 'Ingresos $2M < $3M → NO. Deudas 1 ≤ 2 → NO. Llega a "Aprobado (60%)".',
      },
      {
        id: 'aq3',
        enunciado: 'Cliente C: Ingresos = $1.500.000, Deudas activas = 3. ¿Qué predice el árbol?',
        opciones: [
          { id: 'a', texto: 'Aprobado (92%)' },
          { id: 'b', texto: 'Rechazado (71%)' },
          { id: 'c', texto: 'Rechazado (96%)', esCorrecta: true },
          { id: 'd', texto: 'Aprobado (60%)' },
        ],
        respuestaCorrecta: 'c',
        explicacion: 'Ingresos $1.5M < $3M → NO. Deudas 3 > 2 → SÍ. Llega a "Rechazado (96%)".',
      },
    ],
    recursos: [],
  },
  {
    competencia: 2, elemento: 3, etapa: 'sintesis',
    tipo: 'reflexion',
    titulo: 'Síntesis: Árbol como Conjunto de Reglas',
    descripcion: 'Convierte rutas del árbol en reglas interpretables.',
    instrucciones: 'Responde con tus propias palabras (mín. 100 caracteres).',
    contenido: [
      {
        id: 'r11',
        enunciado: 'Usando el árbol de préstamos del ejercicio anterior, escribe en lenguaje natural las 4 reglas de decisión (una por cada hoja). Usa el formato: "SI [condiciones] ENTONCES [predicción]".',
      },
    ],
    recursos: [],
  },
  {
    competencia: 2, elemento: 3, etapa: 'evaluacion',
    tipo: 'quiz',
    titulo: 'Evaluación: Rutas de Decisión',
    descripcion: 'Demuestra que sabes interpretar y trazar rutas en árboles de decisión.',
    instrucciones: 'Responde todas las preguntas. Necesitas al menos 70% para aprobar.',
    contenido: [
      {
        id: 'eq10',
        enunciado: 'En el árbol de diagnóstico de diabetes, una paciente tiene: Glucosa = 95, IMC = 27, Edad = 55. Árbol: Raíz (Glucosa>120) → NO → Hoja "Sano (88%)". ¿Cuál es la predicción?',
        opciones: [
          { id: 'a', texto: 'Diabético (88%)' },
          { id: 'b', texto: 'Sano (88%)', esCorrecta: true },
          { id: 'c', texto: 'Necesita pasar por el nodo de IMC' },
          { id: 'd', texto: 'El árbol no puede predecir porque hay atributos no usados' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'Glucosa 95 ≤ 120 → NO → llega directamente a la hoja "Sano (88%)". Los atributos IMC y Edad no se usan en esta ruta.',
      },
      {
        id: 'eq11',
        enunciado: '¿Cuál es la ventaja principal de que un árbol de decisión sea interpretable como reglas SI-ENTONCES?',
        opciones: [
          { id: 'a', texto: 'Que es más rápido de calcular que una red neuronal' },
          { id: 'b', texto: 'Que expertos del dominio pueden verificar y confiar en las decisiones del modelo', esCorrecta: true },
          { id: 'c', texto: 'Que siempre tiene mayor precisión' },
          { id: 'd', texto: 'Que no necesita datos de entrenamiento' },
        ],
        respuestaCorrecta: 'b',
        explicacion: 'La interpretabilidad permite que médicos, jueces u otros expertos validen las decisiones del modelo.',
      },
    ],
    recursos: [],
  },
]
