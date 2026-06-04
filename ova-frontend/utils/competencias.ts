// utils/competencias.ts
// Constantes de las competencias del OVA para uso en el frontend

export const ETAPAS_INFO: Record<string, { label: string; icono: string; descripcion: string }> = {
  exploracion: {
    label: 'Exploración',
    icono: 'bi-compass',
    descripcion: 'Explora los conceptos fundamentales'
  },
  conceptualizacion: {
    label: 'Conceptualización',
    icono: 'bi-lightbulb',
    descripcion: 'Comprende los conceptos clave'
  },
  aplicacion: {
    label: 'Aplicación',
    icono: 'bi-gear',
    descripcion: 'Aplica lo aprendido en ejercicios'
  },
  sintesis: {
    label: 'Síntesis',
    icono: 'bi-diagram-3',
    descripcion: 'Integra y consolida el aprendizaje'
  },
  evaluacion: {
    label: 'Evaluación',
    icono: 'bi-clipboard-check',
    descripcion: 'Demuestra tu dominio del tema'
  }
}

export const ETAPAS_ORDEN: Array<'exploracion' | 'conceptualizacion' | 'aplicacion' | 'sintesis' | 'evaluacion'> = [
  'exploracion',
  'conceptualizacion',
  'aplicacion',
  'sintesis',
  'evaluacion'
]

export const COMPETENCIAS_INFO = [
  {
    numero: 1,
    titulo: 'Preparar Datos',
    descripcion: 'Aprende a identificar los tipos de atributos, determinar la variable objetivo y seleccionar los atributos más relevantes para construir un árbol de decisión.',
    icono: 'bi-table',
    color: '#0d6efd',
    elementos: [
      {
        numero: 1,
        titulo: 'Tipos de Atributos',
        descripcion: 'Identifica atributos numéricos y categóricos en un conjunto de datos'
      },
      {
        numero: 2,
        titulo: 'Variable Objetivo',
        descripcion: 'Determina cuál es la variable que el árbol de decisión debe predecir'
      },
      {
        numero: 3,
        titulo: 'Selección de Atributos',
        descripcion: 'Elige los atributos más relevantes para el modelo'
      }
    ]
  },
  {
    numero: 2,
    titulo: 'Construir e Interpretar Árboles',
    descripcion: 'Aprende a configurar los parámetros del árbol de decisión en Orange, interpretar nodos, ramas y hojas, y describir el proceso de toma de decisiones.',
    icono: 'bi-diagram-2',
    color: '#198754',
    elementos: [
      {
        numero: 1,
        titulo: 'Configurar Parámetros',
        descripcion: 'Ajusta profundidad, criterio de división y atributo meta en Orange'
      },
      {
        numero: 2,
        titulo: 'Interpretar el Árbol',
        descripcion: 'Lee nodos, ramas y hojas de un árbol de decisión'
      },
      {
        numero: 3,
        titulo: 'Rutas de Decisión',
        descripcion: 'Traza y describe el camino de toma de decisiones en el árbol'
      }
    ]
  },
  {
    numero: 3,
    titulo: 'Evaluar el Modelo',
    descripcion: 'Aprende a comparar predicciones con valores reales, calcular la precisión del modelo y determinar si es confiable para el problema planteado.',
    icono: 'bi-graph-up',
    color: '#6610f2',
    elementos: [
      {
        numero: 1,
        titulo: 'Comparar Predicciones',
        descripcion: 'Identifica aciertos y errores en la tabla de resultados'
      },
      {
        numero: 2,
        titulo: 'Calcular Precisión',
        descripcion: 'Aplica la fórmula: Precisión = Aciertos ÷ Total × 100'
      },
      {
        numero: 3,
        titulo: 'Interpretar Confiabilidad',
        descripcion: 'Evalúa si el modelo es lo suficientemente preciso'
      }
    ]
  }
]
