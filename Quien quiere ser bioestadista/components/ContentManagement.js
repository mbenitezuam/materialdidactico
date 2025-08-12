function ContentManagement({ onQuestionAdded }) {
  try {
    const [newQuestion, setNewQuestion] = React.useState({
      level: 'básico',
      question: '',
      options: ['', '', '', ''],
      correct: 0,
      explanation: ''
    });
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [customQuestions, setCustomQuestions] = React.useState([]);
    const [isLoading, setIsLoading] = React.useState(false);

    React.useEffect(() => {
      loadCustomQuestions();
    }, []);

    const loadCustomQuestions = async () => {
      setIsLoading(true);
      try {
        if (typeof window.trickleListObjects === 'function') {
          const questionsData = await window.trickleListObjects('custom_question', 100, true);
          setCustomQuestions(questionsData.items);
        } else {
          setCustomQuestions([]);
        }
      } catch (error) {
        console.error('Error loading custom questions:', error);
        setCustomQuestions([]);
      } finally {
        setIsLoading(false);
      }
    };

    const deleteQuestion = async (questionId) => {
      if (!confirm('¿Estás seguro de que quieres eliminar esta pregunta?')) return;
      
      try {
        if (typeof window.trickleDeleteObject === 'function') {
          await window.trickleDeleteObject('custom_question', questionId);
          await loadCustomQuestions();
          alert('Pregunta eliminada exitosamente');
        } else {
          alert('Función de base de datos no disponible');
        }
      } catch (error) {
        alert('Error al eliminar la pregunta');
      }
    };

    const handleOptionChange = (index, value) => {
      const updatedOptions = [...newQuestion.options];
      updatedOptions[index] = value;
      setNewQuestion({ ...newQuestion, options: updatedOptions });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      if (!newQuestion.question.trim() || newQuestion.options.some(opt => !opt.trim())) {
        alert('Por favor, completa todos los campos');
        return;
      }

      setIsSubmitting(true);
      try {
        const questionData = {
          ...newQuestion,
          id: Date.now(),
          createdAt: new Date().toISOString()
        };
        
        if (typeof window.trickleCreateObject === 'function') {
          await window.trickleCreateObject('custom_question', questionData);
        } else {
          throw new Error('Database function not available');
        }
        
        setNewQuestion({
          level: 'básico',
          question: '',
          options: ['', '', '', ''],
          correct: 0,
          explanation: ''
        });
        
        onQuestionAdded && onQuestionAdded(questionData);
        await loadCustomQuestions();
        alert('Pregunta agregada exitosamente. Se mostrará con prioridad en el próximo juego.');
      } catch (error) {
        alert('Error al agregar la pregunta');
      } finally {
        setIsSubmitting(false);
      }
    };

    return (
      <div className="bg-white shadow-lg rounded-lg p-6" data-name="content-management" data-file="components/ContentManagement.js">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <div className="icon-edit text-xl mr-2 text-green-600"></div>
          Gestión de Contenido
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nivel de dificultad
            </label>
            <select
              value={newQuestion.level}
              onChange={(e) => setNewQuestion({ ...newQuestion, level: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="básico">Básico</option>
              <option value="intermedio">Intermedio</option>
              <option value="avanzado">Avanzado</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Pregunta
            </label>
            <textarea
              value={newQuestion.question}
              onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows="3"
              required
            />
          </div>

          {newQuestion.options.map((option, index) => (
            <div key={index}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Opción {String.fromCharCode(65 + index)}
                {index === newQuestion.correct && <span className="text-green-600 ml-1">(Correcta)</span>}
              </label>
              <div className="flex">
                <input
                  type="text"
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
                <button
                  type="button"
                  onClick={() => setNewQuestion({ ...newQuestion, correct: index })}
                  className={`px-3 py-2 border-t border-r border-b border-gray-300 rounded-r-lg ${
                    index === newQuestion.correct ? 'bg-green-100 text-green-800' : 'bg-gray-50'
                  }`}
                >
                  <div className="icon-check text-sm"></div>
                </button>
              </div>
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Explicación
            </label>
            <textarea
              value={newQuestion.explanation}
              onChange={(e) => setNewQuestion({ ...newQuestion, explanation: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows="3"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full quiz-button bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
          >
            {isSubmitting ? 'Agregando...' : 'Agregar Pregunta'}
          </button>
        </form>

        <div className="mt-8 border-t pt-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <div className="icon-list text-xl mr-2 text-blue-600"></div>
            Preguntas Personalizadas ({customQuestions.length})
          </h4>
          
          {isLoading ? (
            <div className="text-center py-4">
              <div className="text-gray-500">Cargando preguntas...</div>
            </div>
          ) : customQuestions.length === 0 ? (
            <div className="text-center py-4 text-gray-500">
              No hay preguntas personalizadas aún
            </div>
          ) : (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {customQuestions.map((questionObj) => (
                <div key={questionObj.objectId} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      questionObj.objectData.level === 'básico' ? 'bg-green-100 text-green-800' :
                      questionObj.objectData.level === 'intermedio' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {questionObj.objectData.level}
                    </div>
                    <button
                      onClick={() => deleteQuestion(questionObj.objectId)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <div className="icon-trash-2 text-sm"></div>
                    </button>
                  </div>
                  <h5 className="font-medium text-gray-800 mb-2">{questionObj.objectData.question}</h5>
                  <div className="text-sm text-gray-600">
                    <div>Respuesta correcta: {String.fromCharCode(65 + questionObj.objectData.correct)}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Creada: {new Date(questionObj.objectData.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('ContentManagement component error:', error);
    return null;
  }
}