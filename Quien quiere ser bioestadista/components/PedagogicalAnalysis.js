function PedagogicalAnalysis({ playerData, onGenerateReport }) {
  try {
    const [analysis, setAnalysis] = React.useState('');
    const [isGenerating, setIsGenerating] = React.useState(false);

    const generateAIAnalysis = async () => {
      setIsGenerating(true);
      try {
        const systemPrompt = `Eres un experto en bioestadística y pedagogía. Analiza el rendimiento del estudiante y proporciona recomendaciones específicas de estudio.

        Datos del estudiante:
        - Nombre: ${playerData.name}
        - Puntuación: ${playerData.score}
        - Respuestas correctas: ${playerData.correctAnswers}/${playerData.totalQuestions}
        - Nivel actual: ${playerData.currentLevel}

        Proporciona:
        1. Evaluación del rendimiento
        2. Áreas de fortaleza
        3. Áreas que necesitan mejora
        4. Recomendaciones específicas de estudio
        5. Recursos sugeridos`;

        const userPrompt = "Genera un análisis pedagógico completo y recomendaciones de estudio personalizadas.";
        
        const result = await window.invokeAIAgent(systemPrompt, userPrompt);
        setAnalysis(result);
      } catch (error) {
        setAnalysis('Error al generar el análisis. Por favor, intenta de nuevo.');
      } finally {
        setIsGenerating(false);
      }
    };

    return (
      <div className="bg-white shadow-lg rounded-lg p-6" data-name="pedagogical-analysis" data-file="components/PedagogicalAnalysis.js">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <div className="icon-bar-chart text-xl mr-2 text-blue-600"></div>
          Análisis Pedagógico
        </h3>

        <div className="mb-4">
          <button
            onClick={generateAIAnalysis}
            disabled={isGenerating}
            className="quiz-button bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {isGenerating ? 'Generando...' : 'Generar Análisis con IA'}
          </button>
        </div>

        {analysis && (
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 mb-2">Reporte de Análisis:</h4>
            <div className="text-gray-700 whitespace-pre-line text-sm">
              {analysis}
            </div>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('PedagogicalAnalysis component error:', error);
    return null;
  }
}