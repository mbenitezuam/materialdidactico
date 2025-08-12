function PensamientoCriticoTab({ topic }) {
  const [responses, setResponses] = React.useState({});
  const [evaluations, setEvaluations] = React.useState({});
  const [isEvaluating, setIsEvaluating] = React.useState({});

  try {
    const handleResponseChange = (questionIndex, value) => {
      setResponses(prev => ({
        ...prev,
        [questionIndex]: value
      }));
    };

    const evaluateResponse = async (questionIndex) => {
      const response = responses[questionIndex];
      if (!response || response.trim().length < 50) {
        alert('Por favor, escribe una respuesta de al menos 50 caracteres antes de evaluar.');
        return;
      }

      setIsEvaluating(prev => ({ ...prev, [questionIndex]: true }));

      try {
        const question = questions[questionIndex];
        const systemPrompt = `Eres un experto en biogeoquímica y ecología que evalúa respuestas de estudiantes sobre el ciclo del carbono. 

Evalúa la siguiente respuesta del estudiante considerando:
1. Comprensión de los procesos biogeoquímicos involucrados
2. Análisis de las interacciones ecosistémicas
3. Consideración de escalas temporales y espaciales
4. Propuestas de monitoreo y restauración
5. Pensamiento crítico y conexiones interdisciplinarias

Pregunta: ${question.question}
Contexto esperado: ${question.analysis}

Proporciona una evaluación constructiva que incluya:
- Fortalezas de la respuesta
- Áreas de mejora específicas
- Sugerencias para profundizar el análisis
- Calificación cualitativa (Excelente/Bueno/Regular/Necesita mejorar)`;

        const userPrompt = `Respuesta del estudiante: ${response}`;
        
        const evaluation = await invokeAIAgent(systemPrompt, userPrompt);
        
        setEvaluations(prev => ({
          ...prev,
          [questionIndex]: evaluation
        }));
      } catch (error) {
        console.error('Error evaluating response:', error);
        setEvaluations(prev => ({
          ...prev,
          [questionIndex]: 'Error al evaluar la respuesta. Por favor, inténtalo de nuevo.'
        }));
      } finally {
        setIsEvaluating(prev => ({ ...prev, [questionIndex]: false }));
      }
    };

    const getCriticalQuestions = (topicId) => {
      const questionsData = {
        'fotosintesis-oxigenica': [
          {
            question: "¿Qué pasaría si las concentraciones atmosféricas de CO₂ se duplicaran en los próximos 50 años?",
            analysis: "Analiza los efectos sobre la eficiencia fotosintética, considerando la saturación de RuBisCO, el aumento de fotorrespiración, y los cambios en la distribución de especies C3 vs C4. Evalúa también el impacto en ecosistemas marinos por acidificación oceánica.",
            biome_implications: "Cambios en productividad de bosques templados, alteración de ciclos estacionales, migración de especies hacia polos, estrés hídrico en ecosistemas áridos."
          },
          {
            question: "¿Qué pasaría si la radiación UV aumentara significativamente debido a la reducción de la capa de ozono?",
            analysis: "Examina los efectos del daño al fotosistema II, la reducción en la eficiencia cuántica de la fotosíntesis, y las respuestas adaptativas como el aumento de pigmentos protectores. Considera el impacto diferencial en fitoplancton marino vs vegetación terrestre.",
            biome_implications: "Reducción de productividad primaria oceánica, alteración de cadenas tróficas marinas, cambios en composición de especies en ecosistemas de alta montaña."
          },
          {
            question: "¿Qué pasaría si se introdujera masivamente una especie de planta C4 altamente eficiente en ecosistemas dominados por plantas C3?",
            analysis: "Evalúa la competencia por recursos lumínicos y nutricionales, los cambios en el ciclo del carbono del suelo, y las alteraciones en las redes tróficas. Considera los efectos sobre la diversidad vegetal nativa y los servicios ecosistémicos.",
            biome_implications: "Transformación de praderas templadas, cambios en almacenamiento de carbono del suelo, alteración de hábitats para fauna nativa, modificación de ciclos hidrológicos locales."
          }
        ],
        'fotosintesis-anoxigenica': [
          {
            question: "¿Qué pasaría si las actividades mineras contaminaran masivamente con metales pesados los ambientes donde prosperan las bacterias fotosintéticas anoxigénicas?",
            analysis: "Analiza la inhibición de los complejos fotosintéticos bacterianos, la alteración de gradientes redox en sedimentos, y la pérdida de diversidad microbiana especializada. Evalúa el impacto en el reciclaje de azufre y la cadena trófica de estos ecosistemas únicos.",
            biome_implications: "Colapso de ecosistemas de fuentes hidrotermales, pérdida de biodiversidad extremófila, alteración de ciclos biogeoquímicos en sedimentos lacustres y marinos."
          },
          {
            question: "¿Qué pasaría si el cambio climático alterara drasticamente los patrones de estratificación en lagos y lagunas costeras?",
            analysis: "Examina los efectos sobre las zonas anóxicas donde prosperan estas bacterias, los cambios en la disponibilidad de H₂S y otros donadores de electrones, y la alteración de gradientes lumínicos en la columna de agua.",
            biome_implications: "Pérdida de nichos especializados en lagos estratificados, cambios en productividad de lagunas costeras, alteración de comunidades microbianas en sedimentos."
          },
          {
            question: "¿Qué pasaría si se introdujera oxígeno artificialmente en ecosistemas naturalmente anóxicos para 'mejorar' la calidad del agua?",
            analysis: "Evalúa la eliminación de nichos para bacterias fotosintéticas anoxigénicas, los cambios en los ciclos del azufre y hierro, y la pérdida de procesos biogeoquímicos únicos. Considera las consecuencias no intencionadas en la química del agua.",
            biome_implications: "Destrucción de ecosistemas anóxicos especializados, pérdida de diversidad microbiana ancestral, alteración de procesos de detoxificación natural en sedimentos."
          }
        ],
        'respiracion-aerobia': [
          {
            question: "¿Qué pasaría si las zonas muertas oceánicas (hipóxicas) se expandieran al 50% de los océanos debido a la eutrofización global?",
            analysis: "Analiza la reducción masiva de respiración aerobia marina, el colapso de cadenas tróficas, y el cambio hacia procesos anaerobios dominantes. Evalúa el impacto en el ciclo global del carbono y la liberación de gases de efecto invernadero.",
            biome_implications: "Colapso de pesquerías, acidificación extrema, migración masiva de especies marinas, alteración de corrientes oceánicas por cambios en densidad del agua."
          },
          {
            question: "¿Qué pasaría si la temperatura global aumentara 4°C, acelerando exponencialmente la respiración del suelo en todos los ecosistemas terrestres?",
            analysis: "Examina la liberación masiva de CO₂ del suelo, la retroalimentación positiva con el calentamiento global, y la alteración del balance entre fotosíntesis y respiración. Considera los efectos sobre el almacenamiento de carbono en diferentes tipos de suelo.",
            biome_implications: "Transformación de bosques boreales de sumideros a fuentes de CO₂, degradación acelerada de permafrost, pérdida de materia orgánica en suelos tropicales."
          },
          {
            question: "¿Qué pasaría si una enfermedad global afectara simultáneamente la respiración mitocondrial en todas las especies de plantas?",
            analysis: "Evalúa el colapso de la producción de ATP en plantas, la alteración del balance energético celular, y los efectos cascada en todos los ecosistemas terrestres. Considera las implicaciones para la agricultura y la seguridad alimentaria global.",
            biome_implications: "Colapso de ecosistemas terrestres, crisis alimentaria global, alteración masiva del ciclo del carbono, reorganización completa de las redes tróficas."
          }
        ],
        'respiracion-anaerobia': [
          {
            question: "¿Qué pasaría si la contaminación por nitratos agrícolas se intensificara globalmente, saturando todos los ecosistemas acuáticos?",
            analysis: "Analiza la intensificación de la desnitrificación, el aumento en la producción de N₂O (gas de efecto invernadero), y la alteración del ciclo global del nitrógeno. Evalúa los efectos sobre la calidad del agua y la eutrofización.",
            biome_implications: "Eutrofización masiva de lagos y océanos costeros, incremento de zonas muertas, alteración de ecosistemas de agua dulce, impacto en biodiversidad acuática."
          },
          {
            question: "¿Qué pasaría si las bacterias sulfato-reductoras se volvieran dominantes en todos los sedimentos marinos debido a cambios en la química oceánica?",
            analysis: "Examina la producción masiva de H₂S tóxico, la alteración de la química del agua marina, y los efectos sobre la vida marina aerobia. Considera el impacto en los ciclos del azufre y carbono oceánicos.",
            biome_implications: "Toxificación de ecosistemas marinos costeros, muerte masiva de fauna marina, alteración de procesos de calcificación en corales y moluscos."
          },
          {
            question: "¿Qué pasaría si se bloquearan artificialmente todos los procesos de respiración anaerobia en los suelos para 'reducir' las emisiones de gases de efecto invernadero?",
            analysis: "Evalúa la acumulación de materia orgánica no descompuesta, la alteración de ciclos de nutrientes, y las consecuencias no intencionadas en la fertilidad del suelo. Considera los efectos sobre la disponibilidad de nutrientes para plantas.",
            biome_implications: "Degradación de la fertilidad del suelo, acumulación de residuos orgánicos, alteración de ecosistemas de humedales, impacto en agricultura global."
          }
        ],
        'quimiosintesis': [
          {
            question: "¿Qué pasaría si la actividad volcánica submarina cesara completamente, eliminando las fuentes hidrotermales oceánicas?",
            analysis: "Analiza el colapso de ecosistemas quimiosintéticos únicos, la pérdida de biodiversidad extremófila, y la alteración de ciclos biogeoquímicos en el océano profundo. Evalúa el impacto en la evolución y diversidad microbiana global.",
            biome_implications: "Extinción de especies endémicas de fuentes hidrotermales, pérdida de laboratorios naturales para estudiar origen de la vida, alteración de ciclos de elementos en océano profundo."
          },
          {
            question: "¿Qué pasaría si la contaminación atmosférica eliminara completamente el amoniaco disponible para las bacterias nitrificantes en los suelos?",
            analysis: "Examina la interrupción del ciclo del nitrógeno, la acumulación de amoniaco no procesado, y los efectos sobre la disponibilidad de nitratos para las plantas. Considera las consecuencias para la productividad de ecosistemas terrestres.",
            biome_implications: "Colapso de la fertilidad natural del suelo, dependencia total de fertilizantes sintéticos, alteración de ecosistemas naturales, impacto en seguridad alimentaria."
          },
          {
            question: "¿Qué pasaría si las bacterias quimiosintéticas desarrollaran resistencia a condiciones ácidas extremas y colonizaran masivamente ambientes contaminados por minería?",
            analysis: "Evalúa la biorremediación natural de sitios contaminados, los cambios en la química del agua y suelo, y el potencial para la restauración de ecosistemas degradados. Considera tanto beneficios como riesgos ecológicos.",
            biome_implications: "Recuperación acelerada de sitios mineros abandonados, restauración de ecosistemas acuáticos contaminados, pero posible alteración de comunidades microbianas nativas."
          }
        ],
        'metanogenesis': [
          {
            question: "¿Qué pasaría si todos los humedales del mundo fueran drenados para agricultura, eliminando el 60% de las fuentes naturales de metano?",
            analysis: "Analiza la reducción drástica en emisiones de CH₄, pero también la pérdida de ecosistemas clave para el ciclo del carbono y la biodiversidad. Evalúa los efectos sobre el cambio climático vs la pérdida de servicios ecosistémicos.",
            biome_implications: "Pérdida masiva de biodiversidad de humedales, alteración de ciclos hidrológicos regionales, cambios en patrones de migración de aves, impacto en pesquerías."
          },
          {
            question: "¿Qué pasaría si las arqueas metanogénicas evolucionaran para tolerar oxígeno y comenzaran a producir metano en ambientes aerobios?",
            analysis: "Examina el aumento exponencial en emisiones de CH₄, la alteración radical del ciclo global del carbono, y los efectos sobre el calentamiento global. Considera las implicaciones para el equilibrio atmosférico actual.",
            biome_implications: "Aceleración extrema del cambio climático, alteración de todos los ecosistemas terrestres y acuáticos, reorganización completa de la vida en la Tierra."
          },
          {
            question: "¿Qué pasaría si se desarrollara una tecnología para capturar selectivamente el metano de sedimentos anóxicos sin disturbar los ecosistemas?",
            analysis: "Evalúa la reducción en emisiones de gases de efecto invernadero, pero también los efectos sobre los ciclos biogeoquímicos locales y las comunidades microbianas. Considera el balance entre beneficio climático y impacto ecológico.",
            biome_implications: "Mitigación del cambio climático, pero posible alteración de ecosistemas de sedimentos, cambios en disponibilidad de carbono para otras comunidades microbianas."
          }
        ],
        'metanotrofia': [
          {
            question: "¿Qué pasaría si las bacterias metanotróficas se extinguieran globalmente debido a la contaminación por hidrocarburos?",
            analysis: "Analiza el aumento descontrolado de metano atmosférico, la pérdida del principal filtro biológico de CH₄, y la aceleración del efecto invernadero. Evalúa las consecuencias para el equilibrio climático global.",
            biome_implications: "Aceleración dramática del calentamiento global, alteración de todos los ecosistemas por cambio climático extremo, reorganización de la vida en la Tierra."
          },
          {
            question: "¿Qué pasaría si se pudieran bioingenierar bacterias metanotróficas súper eficientes y liberarlas masivamente en la atmósfera?",
            analysis: "Examina la reducción acelerada de metano atmosférico, pero también los riesgos de introducir organismos modificados en ecosistemas naturales. Considera efectos no intencionados sobre otros ciclos biogeoquímicos.",
            biome_implications: "Mitigación rápida del cambio climático, pero riesgo de desequilibrios ecológicos impredecibles, posible impacto en comunidades microbianas nativas."
          },
          {
            question: "¿Qué pasaría si el cambio climático alterara las interfaces óxico-anóxicas donde operan las bacterias metanotróficas?",
            analysis: "Evalúa la pérdida de hábitats especializados para metanotrofía, la reducción en la capacidad natural de oxidar metano, y los efectos sobre las emisiones de CH₄ de ecosistemas. Considera las retroalimentaciones con el calentamiento global.",
            biome_implications: "Pérdida de ecosistemas de transición únicos, aumento en emisiones de metano de humedales y sedimentos, aceleración del cambio climático."
          }
        ],
        'vias-alternativas': [
          {
            question: "¿Qué pasaría si las condiciones ambientales extremas se generalizaran en la Tierra, favoreciendo las vías alternativas sobre el ciclo de Calvin?",
            analysis: "Analiza la reorganización completa de la fijación de carbono global, los cambios en la productividad primaria, y la alteración de las bases energéticas de los ecosistemas. Evalúa las implicaciones evolutivas y ecológicas.",
            biome_implications: "Transformación radical de ecosistemas hacia comunidades extremófilas, pérdida de biodiversidad convencional, emergencia de nuevos tipos de ecosistemas."
          },
          {
            question: "¿Qué pasaría si se pudiera bioingenierar plantas para usar vías alternativas más eficientes energéticamente que el ciclo de Calvin?",
            analysis: "Examina el aumento en la eficiencia de fijación de carbono, los cambios en productividad agrícola, y los efectos sobre el ciclo global del carbono. Considera las implicaciones para la seguridad alimentaria y los ecosistemas naturales.",
            biome_implications: "Revolución en agricultura y productividad de ecosistemas, pero riesgo de homogeneización genética, posible impacto en polinizadores y redes tróficas."
          },
          {
            question: "¿Qué pasaría si los ambientes extremos donde operan las vías alternativas se expandieran debido al cambio climático y la contaminación?",
            analysis: "Evalúa la expansión de nichos para microorganismos especializados, los cambios en diversidad microbiana global, y la alteración de procesos biogeoquímicos. Considera tanto oportunidades como riesgos para la biosfera.",
            biome_implications: "Expansión de ecosistemas extremófilos, pérdida de ecosistemas convencionales, reorganización de la diversidad biológica global hacia formas de vida más resistentes."
          }
        ]
      };
      
      return questionsData[topicId] || questionsData['fotosintesis-oxigenica'];
    };

    const questions = getCriticalQuestions(topic);

    return React.createElement('div', {
      className: "space-y-6",
      'data-name': "pensamiento-critico-tab",
      'data-file': "components/PensamientoCriticoTab.js"
    },
      React.createElement('h2', {
        className: "text-2xl font-semibold text-[var(--text-primary)] mb-6"
      }, "Pensamiento Crítico y Análisis de Escenarios"),
      React.createElement('p', {
        className: "text-[var(--text-secondary)] mb-8 leading-relaxed"
      }, "Analiza estos escenarios hipotéticos para desarrollar habilidades de diagnóstico ambiental y propuestas de recuperación de biomas basadas en principios biogeoquímicos."),
      React.createElement('div', {
        className: "space-y-6"
      },
        questions.map(function(item, index) {
          return React.createElement('div', {
            key: index,
            className: "card"
          },
            React.createElement('div', {
              className: "flex items-start gap-4 mb-4"
            },
              React.createElement('div', {
                className: "w-10 h-10 bg-[var(--primary-color)] rounded-full flex items-center justify-center flex-shrink-0"
              },
                React.createElement('div', {
                  className: "icon-help-circle text-lg text-white"
                })
              ),
              React.createElement('div', {
                className: "flex-1"
              },
                React.createElement('h3', {
                  className: "text-lg font-semibold text-[var(--text-primary)] mb-3"
                }, item.question)
              )
            ),
            React.createElement('div', {
              className: "space-y-4"
            },
              React.createElement('div', {
                className: "bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400"
              },
                React.createElement('h4', {
                  className: "font-semibold text-blue-800 mb-2 flex items-center gap-2"
                },
                  React.createElement('div', {
                    className: "icon-microscope text-sm"
                  }),
                  "Análisis Biogeoquímico"
                ),
                React.createElement('p', {
                  className: "text-blue-700 leading-relaxed text-sm"
                }, item.analysis)
              ),
              React.createElement('div', {
                className: "bg-green-50 p-4 rounded-lg border-l-4 border-green-400"
              },
                React.createElement('h4', {
                  className: "font-semibold text-green-800 mb-2 flex items-center gap-2"
                },
                  React.createElement('div', {
                    className: "icon-trees text-sm"
                  }),
                  "Implicaciones para Biomas"
                ),
                React.createElement('p', {
                  className: "text-green-700 leading-relaxed text-sm"
                }, item.biome_implications)
              ),
              React.createElement('div', {
                className: "bg-orange-50 p-4 rounded-lg border-l-4 border-orange-400"
              },
                React.createElement('h4', {
                  className: "font-semibold text-orange-800 mb-2 flex items-center gap-2"
                },
                  React.createElement('div', {
                    className: "icon-lightbulb text-sm"
                  }),
                  "Reflexión Crítica"
                ),
                React.createElement('p', {
                  className: "text-orange-700 leading-relaxed text-sm"
                }, "Considera: ¿Qué estrategias de monitoreo implementarías? ¿Qué indicadores biogeoquímicos utilizarías para detectar cambios tempranos? ¿Cómo diseñarías un plan de restauración basado en los principios de este proceso metabólico?")
              ),
              React.createElement('div', {
                className: "bg-purple-50 p-4 rounded-lg border-l-4 border-purple-400 mt-4"
              },
                React.createElement('h4', {
                  className: "font-semibold text-purple-800 mb-3 flex items-center gap-2"
                },
                  React.createElement('div', {
                    className: "icon-edit text-sm"
                  }),
                  "Tu Respuesta"
                ),
                React.createElement('textarea', {
                  value: responses[index] || '',
                  onChange: (e) => handleResponseChange(index, e.target.value),
                  placeholder: "Desarrolla tu análisis considerando los aspectos biogeoquímicos, las interacciones ecosistémicas, y propuestas de monitoreo y restauración...",
                  className: "w-full h-32 p-3 border border-purple-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm",
                  rows: 4
                }),
                React.createElement('div', {
                  className: "flex justify-end mt-3"
                },
                  React.createElement('button', {
                    onClick: () => evaluateResponse(index),
                    disabled: isEvaluating[index] || !responses[index] || responses[index].trim().length < 50,
                    className: `px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                      isEvaluating[index] 
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : responses[index] && responses[index].trim().length >= 50
                          ? 'bg-purple-600 text-white hover:bg-purple-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`
                  },
                    isEvaluating[index] 
                      ? 'Evaluando...' 
                      : 'Evaluar con IA'
                  )
                ),
                evaluations[index] && React.createElement('div', {
                  className: "mt-4 bg-white p-4 rounded-lg border border-purple-200"
                },
                  React.createElement('h5', {
                    className: "font-semibold text-purple-800 mb-2 flex items-center gap-2"
                  },
                    React.createElement('div', {
                      className: "icon-check-circle text-sm"
                    }),
                    "Evaluación de IA"
                  ),
                  React.createElement('div', {
                    className: "text-purple-700 text-sm leading-relaxed whitespace-pre-wrap"
                  }, evaluations[index])
                )
              )
            )
          );
        })
      )
    );
  } catch (error) {
    console.error('PensamientoCriticoTab component error:', error);
    return React.createElement('div', {
      className: "text-center py-8 text-red-600"
    }, 'Error al cargar las preguntas de pensamiento crítico');
  }
}