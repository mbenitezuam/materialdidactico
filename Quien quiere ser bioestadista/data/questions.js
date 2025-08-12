window.QUESTIONS = [
  // NIVEL BÁSICO (Preguntas 1-15)
  {
    id: 1,
    level: "básico",
    question: "¿Cuál de las siguientes es una variable cualitativa nominal?",
    options: ["Edad", "Estatura", "Grupo sanguíneo", "Temperatura corporal"],
    correct: 2,
    explanation: "El grupo sanguíneo es una variable cualitativa nominal porque representa categorías sin orden (A, B, AB, O). Las otras opciones son variables cuantitativas."
  },
  {
    id: 2,
    level: "básico",
    question: "¿Qué es una muestra en bioestadística?",
    options: ["Toda la población", "Un subconjunto de la población", "Los datos recolectados", "El resultado del estudio"],
    correct: 1,
    explanation: "Una muestra es un subconjunto representativo de la población que se estudia para hacer inferencias sobre toda la población."
  },
  {
    id: 3,
    level: "básico",
    question: "¿Cuál es la escala de medición de la variable 'nivel de dolor (leve, moderado, severo)'?",
    options: ["Nominal", "Ordinal", "De intervalo", "De razón"],
    correct: 1,
    explanation: "Es ordinal porque las categorías tienen un orden natural (leve < moderado < severo) pero no hay distancias iguales entre ellas."
  },
  {
    id: 4,
    level: "básico",
    question: "¿Qué tipo de variable es el número de hijos en una familia?",
    options: ["Cualitativa nominal", "Cualitativa ordinal", "Cuantitativa discreta", "Cuantitativa continua"],
    correct: 2,
    explanation: "Es cuantitativa discreta porque toma valores numéricos enteros (0, 1, 2, 3...) y se puede contar."
  },
  {
    id: 5,
    level: "básico",
    question: "En un estudio sobre hipertensión, ¿qué representa la población?",
    options: ["Los pacientes del hospital", "Todos los hipertensos del mundo", "La muestra seleccionada", "Los datos recolectados"],
    correct: 1,
    explanation: "La población es el conjunto completo de individuos sobre los cuales queremos hacer inferencias, en este caso todos los hipertensos."
  },
  {
    id: 6,
    level: "básico",
    question: "¿Cuál es un ejemplo de muestreo aleatorio simple?",
    options: ["Seleccionar solo mujeres", "Elegir pacientes por conveniencia", "Sortear nombres de una lista", "Tomar los primeros 100 casos"],
    correct: 2,
    explanation: "El muestreo aleatorio simple implica que cada individuo tiene la misma probabilidad de ser seleccionado, como en un sorteo."
  },
  {
    id: 7,
    level: "básico",
    question: "¿Qué escala de medición tiene la temperatura en grados Celsius?",
    options: ["Nominal", "Ordinal", "De intervalo", "De razón"],
    correct: 2,
    explanation: "Es de intervalo porque tiene orden, distancias iguales entre valores, pero el cero es arbitrario (no significa ausencia de temperatura)."
  },
  {
    id: 8,
    level: "básico",
    question: "¿Cuál es la diferencia entre estadística descriptiva e inferencial?",
    options: ["No hay diferencia", "Descriptiva resume, inferencial generaliza", "Descriptiva predice, inferencial describe", "Son sinónimos"],
    correct: 1,
    explanation: "La estadística descriptiva resume y describe los datos, mientras que la inferencial hace generalizaciones sobre la población."
  },
  {
    id: 9,
    level: "básico",
    question: "¿Qué tipo de variable es el peso corporal?",
    options: ["Cualitativa nominal", "Cualitativa ordinal", "Cuantitativa discreta", "Cuantitativa continua"],
    correct: 3,
    explanation: "El peso es cuantitativa continua porque puede tomar cualquier valor dentro de un rango y se mide en una escala continua."
  },
  {
    id: 10,
    level: "básico",
    question: "En bioestadística, ¿qué es un parámetro?",
    options: ["Una característica de la muestra", "Una característica de la población", "Un método estadístico", "Un tipo de gráfico"],
    correct: 1,
    explanation: "Un parámetro es una característica numérica de la población (como la media poblacional μ)."
  },
  {
    id: 11,
    level: "básico",
    question: "¿Cuál de estas variables es cualitativa ordinal?",
    options: ["Sexo", "Grado de satisfacción", "Número de teléfono", "Peso"],
    correct: 1,
    explanation: "El grado de satisfacción (muy bajo, bajo, medio, alto, muy alto) tiene categorías con orden natural."
  },
  {
    id: 12,
    level: "básico",
    question: "¿Qué representa una estadística en bioestadística?",
    options: ["Una característica de la población", "Una característica de la muestra", "Un tipo de análisis", "Un programa de computadora"],
    correct: 1,
    explanation: "Una estadística es una característica numérica calculada a partir de la muestra (como la media muestral x̄)."
  },
  {
    id: 13,
    level: "básico",
    question: "¿Cuál es el objetivo principal del muestreo?",
    options: ["Ahorrar tiempo", "Obtener información sobre la población", "Reducir costos", "Simplificar el análisis"],
    correct: 1,
    explanation: "El objetivo principal es obtener información representativa sobre la población a partir de una muestra."
  },
  {
    id: 14,
    level: "básico",
    question: "¿Qué escala de medición permite operaciones de suma y resta?",
    options: ["Nominal", "Ordinal", "De intervalo y razón", "Solo nominal"],
    correct: 2,
    explanation: "Las escalas de intervalo y razón permiten operaciones aritméticas porque tienen distancias iguales entre valores."
  },
  {
    id: 15,
    level: "básico",
    question: "¿Cuál es un sesgo común en el muestreo?",
    options: ["Muestreo aleatorio", "Sesgo de selección", "Análisis estadístico", "Recolección de datos"],
    correct: 1,
    explanation: "El sesgo de selección ocurre cuando la muestra no es representativa de la población objetivo."
  },

  // NIVEL INTERMEDIO (Preguntas 16-28)
  {
    id: 16,
    level: "intermedio",
    question: "¿Qué medida de tendencia central es más adecuada cuando hay valores atípicos?",
    options: ["Media", "Moda", "Mediana", "Rango"],
    correct: 2,
    explanation: "La mediana es más robusta ante valores atípicos porque no se ve afectada por valores extremos, a diferencia de la media."
  },
  {
    id: 17,
    level: "intermedio",
    question: "¿Qué porcentaje de datos se encuentra dentro de 2 desviaciones estándar en una distribución normal?",
    options: ["68%", "95%", "99.7%", "90%"],
    correct: 1,
    explanation: "En una distribución normal, aproximadamente 95% de los datos se encuentran dentro de 2 desviaciones estándar de la media."
  },
  {
    id: 18,
    level: "intermedio",
    question: "¿Cuál es la diferencia entre desviación estándar y varianza?",
    options: ["No hay diferencia", "La varianza es el cuadrado de la desviación estándar", "La desviación estándar es el cuadrado de la varianza", "Son medidas diferentes"],
    correct: 1,
    explanation: "La varianza es el cuadrado de la desviación estándar. La desviación estándar está en las mismas unidades que los datos originales."
  },
  {
    id: 19,
    level: "intermedio",
    question: "¿Qué representa el percentil 75?",
    options: ["75% de los datos", "El valor que supera el 75% de los datos", "La media de los datos", "El 75% de la muestra"],
    correct: 1,
    explanation: "El percentil 75 es el valor por debajo del cual se encuentra el 75% de los datos observados."
  },
  {
    id: 20,
    level: "intermedio",
    question: "En un histograma, ¿qué representa el área de cada barra?",
    options: ["La frecuencia", "La frecuencia relativa", "El valor de la variable", "La media"],
    correct: 1,
    explanation: "En un histograma, el área de cada barra representa la frecuencia relativa de ese intervalo de clase."
  },
  {
    id: 21,
    level: "intermedio",
    question: "¿Cuál es la propiedad más importante de la distribución normal estándar?",
    options: ["Media = 0, DE = 1", "Media = 1, DE = 0", "Media = 0, DE = 0", "Media = 1, DE = 1"],
    correct: 0,
    explanation: "La distribución normal estándar tiene media = 0 y desviación estándar = 1, lo que permite estandarizar cualquier distribución normal."
  },
  {
    id: 22,
    level: "intermedio",
    question: "¿Qué mide el coeficiente de variación?",
    options: ["La varianza absoluta", "La variabilidad relativa", "La media", "La mediana"],
    correct: 1,
    explanation: "El coeficiente de variación mide la variabilidad relativa como el porcentaje de la desviación estándar respecto a la media."
  },
  {
    id: 23,
    level: "intermedio",
    question: "¿Cuándo es apropiado usar la moda como medida de tendencia central?",
    options: ["Siempre", "Con variables cualitativas", "Solo con variables cuantitativas", "Nunca"],
    correct: 1,
    explanation: "La moda es especialmente útil para variables cualitativas, aunque también se puede usar con variables cuantitativas."
  },
  {
    id: 24,
    level: "intermedio",
    question: "¿Qué indica una distribución con asimetría positiva?",
    options: ["Cola hacia la izquierda", "Cola hacia la derecha", "Distribución simétrica", "Sin cola"],
    correct: 1,
    explanation: "Una asimetría positiva indica que la distribución tiene una cola más larga hacia la derecha (valores altos)."
  },
  {
    id: 25,
    level: "intermedio",
    question: "¿Cuál es el rango intercuartílico?",
    options: ["Q3 - Q1", "Q4 - Q2", "Máximo - Mínimo", "Media - Mediana"],
    correct: 0,
    explanation: "El rango intercuartílico es Q3 - Q1, que contiene el 50% central de los datos y es resistente a valores atípicos."
  },
  {
    id: 26,
    level: "intermedio",
    question: "¿Qué representa la curtosis en una distribución?",
    options: ["La tendencia central", "El grado de apuntamiento", "La variabilidad", "La asimetría"],
    correct: 1,
    explanation: "La curtosis mide el grado de apuntamiento o concentración de los datos alrededor de la media."
  },
  {
    id: 27,
    level: "intermedio",
    question: "En un diagrama de caja, ¿qué representan los bigotes?",
    options: ["Los cuartiles", "Los valores extremos dentro de 1.5*RIC", "Los valores atípicos", "La media"],
    correct: 1,
    explanation: "Los bigotes se extienden hasta los valores más extremos que están dentro de 1.5 veces el rango intercuartílico."
  },
  {
    id: 28,
    level: "intermedio",
    question: "¿Cuál es la ventaja principal de la desviación estándar sobre el rango?",
    options: ["Es más fácil de calcular", "Usa todos los datos", "Es menos sensible", "No tiene ventajas"],
    correct: 1,
    explanation: "La desviación estándar utiliza todos los valores de los datos, mientras que el rango solo usa los valores extremos."
  }
];

window.ADVANCED_QUESTIONS = [
  // NIVEL AVANZADO (Preguntas 29-40)
  {
    id: 29,
    level: "avanzado",
    question: "¿Qué representa un valor de p < 0.05 en una prueba de hipótesis?",
    options: ["Que la hipótesis nula es verdadera", "Que hay menos del 5% de probabilidad de error tipo I", "Que se acepta la hipótesis alternativa", "Que los resultados son estadísticamente significativos"],
    correct: 3,
    explanation: "Un p < 0.05 indica que los resultados son estadísticamente significativos al nivel de 0.05, sugiriendo evidencia contra la hipótesis nula."
  },
  {
    id: 30,
    level: "avanzado",
    question: "¿Cuál es la hipótesis nula en una prueba t de Student para una muestra?",
    options: ["μ ≠ μ₀", "μ > μ₀", "μ = μ₀", "μ < μ₀"],
    correct: 2,
    explanation: "La hipótesis nula en una prueba t de una muestra es que la media poblacional es igual a un valor específico (μ = μ₀)."
  },
  {
    id: 31,
    level: "avanzado",
    question: "¿Cuándo se utiliza la prueba de chi-cuadrada?",
    options: ["Para comparar medias", "Para analizar variables categóricas", "Para correlaciones", "Para regresión lineal"],
    correct: 1,
    explanation: "La prueba de chi-cuadrada se utiliza para analizar la asociación entre variables categóricas o para pruebas de bondad de ajuste."
  },
  {
    id: 32,
    level: "avanzado",
    question: "¿Qué asume el ANOVA de una vía?",
    options: ["Normalidad y homogeneidad de varianzas", "Solo normalidad", "Solo homogeneidad", "No asume nada"],
    correct: 0,
    explanation: "ANOVA asume normalidad de los datos, homogeneidad de varianzas (homocedasticidad) e independencia de las observaciones."
  },
  {
    id: 33,
    level: "avanzado",
    question: "¿Qué mide el coeficiente de correlación de Pearson?",
    options: ["Relación causal", "Relación lineal", "Diferencia de medias", "Variabilidad"],
    correct: 1,
    explanation: "El coeficiente de correlación de Pearson mide la fuerza y dirección de la relación lineal entre dos variables cuantitativas."
  },
  {
    id: 34,
    level: "avanzado",
    question: "En regresión lineal simple, ¿qué representa R²?",
    options: ["El error estándar", "La proporción de varianza explicada", "La pendiente", "El intercepto"],
    correct: 1,
    explanation: "R² (coeficiente de determinación) representa la proporción de la varianza de la variable dependiente explicada por el modelo."
  },
  {
    id: 35,
    level: "avanzado",
    question: "¿Qué es un error tipo II?",
    options: ["Rechazar H₀ siendo verdadera", "Aceptar H₀ siendo falsa", "Rechazar H₁ siendo verdadera", "No hay error"],
    correct: 1,
    explanation: "Error tipo II (β) ocurre cuando no rechazamos la hipótesis nula cuando en realidad es falsa (falso negativo)."
  },
  {
    id: 36,
    level: "avanzado",
    question: "¿Cuál es el objetivo principal del ANOVA?",
    options: ["Comparar dos medias", "Comparar tres o más medias", "Medir correlación", "Hacer regresión"],
    correct: 1,
    explanation: "ANOVA (Análisis de Varianza) se utiliza para comparar las medias de tres o más grupos simultáneamente."
  },
  {
    id: 37,
    level: "avanzado",
    question: "¿Qué indica un intervalo de confianza del 95%?",
    options: ["95% de certeza", "95% de los intervalos contienen el parámetro", "95% de probabilidad", "95% de los datos"],
    correct: 1,
    explanation: "Un IC del 95% significa que si repitiéramos el muestreo muchas veces, 95% de los intervalos construidos contendrían el verdadero parámetro."
  },
  {
    id: 38,
    level: "avanzado",
    question: "¿Cuándo usar la prueba de Mann-Whitney?",
    options: ["Datos normales", "Datos no normales u ordinales", "Variables categóricas", "Regresión"],
    correct: 1,
    explanation: "La prueba de Mann-Whitney es una alternativa no paramétrica a la prueba t para comparar dos grupos independientes cuando los datos no son normales."
  },
  {
    id: 39,
    level: "avanzado",
    question: "¿Qué mide la potencia estadística?",
    options: ["Probabilidad de error tipo I", "Probabilidad de detectar un efecto real", "Tamaño del efecto", "Variabilidad"],
    correct: 1,
    explanation: "La potencia estadística es la probabilidad de rechazar correctamente una hipótesis nula falsa (1 - β)."
  },
  {
    id: 40,
    level: "avanzado",
    question: "¿Cuál es la interpretación correcta de un OR = 2.5 en un estudio de casos y controles?",
    options: ["2.5 veces más riesgo", "2.5 veces más probabilidad de exposición", "2.5% más riesgo", "No se puede interpretar"],
    correct: 1,
    explanation: "Un OR = 2.5 indica que los casos tienen 2.5 veces más probabilidad de haber estado expuestos al factor de riesgo comparado con los controles."
  }
];

// Combinar todas las preguntas
window.ALL_QUESTIONS = [...window.QUESTIONS, ...window.ADVANCED_QUESTIONS];

// Función para obtener preguntas estructuradas: 10 de cada nivel con prioridad a preguntas personalizadas
window.getStructuredQuestions = async function() {
  try {
    // Check if database functions are available
    if (typeof trickleListObjects === 'function') {
      // Obtener preguntas personalizadas de la base de datos
      const customQuestionsData = await trickleListObjects('custom_question', 1000, true);
      const customQuestions = customQuestionsData.items.map(item => item.objectData);
      
      // Separar preguntas personalizadas por nivel
      const customBasic = customQuestions.filter(q => q.level === 'básico');
      const customIntermediate = customQuestions.filter(q => q.level === 'intermedio');
      const customAdvanced = customQuestions.filter(q => q.level === 'avanzado');
      
      // Combinar preguntas predeterminadas con personalizadas, dando prioridad a las personalizadas
      const allBasic = [...customBasic, ...window.QUESTIONS.filter(q => q.level === 'básico')];
      const allIntermediate = [...customIntermediate, ...window.QUESTIONS.filter(q => q.level === 'intermedio')];
      const allAdvanced = [...customAdvanced, ...window.ADVANCED_QUESTIONS.filter(q => q.level === 'avanzado')];
      
      // Seleccionar 10 preguntas de cada nivel (priorizando las personalizadas)
      const basicQuestions = allBasic.sort(() => Math.random() - 0.5).slice(0, 10);
      const intermediateQuestions = allIntermediate.sort(() => Math.random() - 0.5).slice(0, 10);
      const advancedQuestions = allAdvanced.sort(() => Math.random() - 0.5).slice(0, 10);
      
      return [...basicQuestions, ...intermediateQuestions, ...advancedQuestions];
    } else {
      throw new Error('Database functions not available');
    }
  } catch (error) {
    console.error('Error loading custom questions:', error);
    // Fallback a preguntas predeterminadas si hay error
    const basicQuestions = window.QUESTIONS.filter(q => q.level === 'básico').sort(() => Math.random() - 0.5).slice(0, 10);
    const intermediateQuestions = window.QUESTIONS.filter(q => q.level === 'intermedio').sort(() => Math.random() - 0.5).slice(0, 10);
    const advancedQuestions = window.ADVANCED_QUESTIONS.filter(q => q.level === 'avanzado').sort(() => Math.random() - 0.5).slice(0, 10);
    
    return [...basicQuestions, ...intermediateQuestions, ...advancedQuestions];
  }
}
