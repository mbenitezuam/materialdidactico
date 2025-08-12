function CriticalThinkingSection({ questions }) {
  try {
    const [currentQuestion, setCurrentQuestion] = React.useState(0);
    const [userAnswer, setUserAnswer] = React.useState('');
    const [showHints, setShowHints] = React.useState(false);
    const [showReasoning, setShowReasoning] = React.useState(false);
    const [evaluation, setEvaluation] = React.useState(null);
    const [isEvaluating, setIsEvaluating] = React.useState(false);

    const handleEvaluateAnswer = async () => {
      if (!userAnswer.trim()) {
        alert('Por favor, escribe tu respuesta antes de evaluar.');
        return;
      }

      setIsEvaluating(true);
      setEvaluation(null);

      try {
        const systemPrompt = `Eres un profesor experto en biología celular. Tu tarea es evaluar la respuesta del estudiante a una pregunta de pensamiento crítico sobre el ciclo celular.

Pregunta: ${questions[currentQuestion].question}

Criterios de evaluación:
1. Comprensión conceptual (30%)
2. Razonamiento lógico (25%)
3. Aplicación de conocimientos (25%)
4. Claridad y organización (20%)

Proporciona:
- Una calificación del 1-10
- Aspectos positivos específicos
- Áreas de mejora específicas
- Sugerencias constructivas

Sé alentador pero honesto en tu evaluación.`;

        const userPrompt = `Respuesta del estudiante: ${userAnswer}`;

        const result = await invokeAIAgent(systemPrompt, userPrompt);
        setEvaluation(result);
      } catch (error) {
        console.error('Error evaluating answer:', error);
        setEvaluation('Error al evaluar la respuesta. Por favor, intenta nuevamente.');
      }

      setIsEvaluating(false);
    };

    const handleNextQuestion = () => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setUserAnswer('');
        setShowHints(false);
        setShowReasoning(false);
        setEvaluation(null);
      }
    };

    const handlePrevQuestion = () => {
      if (currentQuestion > 0) {
        setCurrentQuestion(currentQuestion - 1);
        setUserAnswer('');
        setShowHints(false);
        setShowReasoning(false);
        setEvaluation(null);
      }
    };

    const currentQ = questions[currentQuestion];

    return (
      <div className="card" data-name="critical-thinking" data-file="components/CriticalThinkingSection.js">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-[var(--primary-color)]">Pensamiento crítico</h3>
          <span className="text-sm text-[var(--text-secondary)]">
            Pregunta {currentQuestion + 1} de {questions.length}
          </span>
        </div>

        <div className="mb-4">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-[var(--accent-color)] h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="text-lg font-medium text-[var(--text-primary)] mb-4">
            {currentQ.question}
          </h4>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
              Tu respuesta:
            </label>
            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              className="w-full p-3 border border-[var(--border-color)] rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
              rows="6"
              placeholder="Desarrolla tu respuesta aquí. Considera los mecanismos moleculares, las consecuencias celulares y el impacto a nivel tisular..."
            />
          </div>

          <div className="flex flex-wrap gap-3 mb-6">
            <button
              onClick={() => setShowHints(!showHints)}
              className="btn-secondary flex items-center gap-2"
            >
              <div className="icon-lightbulb text-lg"></div>
              {showHints ? 'Ocultar pistas' : 'Mostrar pistas'}
            </button>
            
            <button
              onClick={() => setShowReasoning(!showReasoning)}
              className="btn-secondary flex items-center gap-2"
            >
              <div className="icon-brain text-lg"></div>
              {showReasoning ? 'Ocultar estrategia' : 'Estrategia de razonamiento'}
            </button>
            
            <button
              onClick={handleEvaluateAnswer}
              disabled={isEvaluating || !userAnswer.trim()}
              className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className={`icon-${isEvaluating ? 'loader' : 'check-circle'} text-lg ${isEvaluating ? 'animate-spin' : ''}`}></div>
              {isEvaluating ? 'Evaluando...' : 'Evaluar respuesta'}
            </button>
          </div>

          {showHints && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
              <h5 className="font-medium text-yellow-800 mb-2 flex items-center gap-2">
                <div className="icon-lightbulb text-lg"></div>
                Pistas para reflexionar:
              </h5>
              <ul className="space-y-2">
                {currentQ.hints.map((hint, index) => (
                  <li key={index} className="text-sm text-yellow-700 flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">•</span>
                    {hint}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {showReasoning && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <h5 className="font-medium text-blue-800 mb-2 flex items-center gap-2">
                <div className="icon-brain text-lg"></div>
                Estrategia de razonamiento:
              </h5>
              <p className="text-sm text-blue-700">{currentQ.reasoning}</p>
            </div>
          )}

          {evaluation && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <h5 className="font-medium text-green-800 mb-3 flex items-center gap-2">
                <div className="icon-check-circle text-lg"></div>
                Evaluación de tu respuesta:
              </h5>
              <div className="text-sm text-green-700 whitespace-pre-line">{evaluation}</div>
            </div>
          )}
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevQuestion}
            disabled={currentQuestion === 0}
            className="btn-secondary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="icon-arrow-left text-lg"></div>
            Anterior
          </button>
          
          <span className="text-sm text-[var(--text-secondary)]">
            Pregunta {currentQuestion + 1} de {questions.length}
          </span>
          
          <button
            onClick={handleNextQuestion}
            disabled={currentQuestion === questions.length - 1}
            className="btn-secondary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Siguiente
            <div className="icon-arrow-right text-lg"></div>
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('CriticalThinkingSection component error:', error);
    return null;
  }
}