function ExerciseSection({ exercises }) {
  try {
    const [currentQuestion, setCurrentQuestion] = React.useState(0);
    const [selectedAnswer, setSelectedAnswer] = React.useState(null);
    const [showFeedback, setShowFeedback] = React.useState(false);
    const [score, setScore] = React.useState(0);
    const [answeredQuestions, setAnsweredQuestions] = React.useState([]);
    const [showResults, setShowResults] = React.useState(false);

    const handleAnswerSelect = (optionIndex) => {
      if (showFeedback) return;
      
      setSelectedAnswer(optionIndex);
      setShowFeedback(true);
      
      const isCorrect = optionIndex === exercises[currentQuestion].correct;
      if (isCorrect) {
        setScore(score + 1);
      }
      
      setAnsweredQuestions([...answeredQuestions, {
        question: currentQuestion,
        selected: optionIndex,
        correct: exercises[currentQuestion].correct,
        isCorrect: isCorrect
      }]);
    };

    const handleNextQuestion = () => {
      if (currentQuestion < exercises.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
      } else {
        setShowResults(true);
      }
    };

    const resetExercise = () => {
      setCurrentQuestion(0);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setScore(0);
      setAnsweredQuestions([]);
      setShowResults(false);
    };

    const getScoreMessage = () => {
      const percentage = (score / exercises.length) * 100;
      if (percentage >= 90) return "¡Excelente! Dominas muy bien este módulo.";
      if (percentage >= 70) return "¡Muy bien! Tienes un buen entendimiento del tema.";
      if (percentage >= 50) return "Bien. Te recomendamos revisar algunos conceptos.";
      return "Necesitas estudiar más este módulo. ¡No te desanimes!";
    };

    if (showResults) {
      return (
        <div className="card" data-name="exercise-results" data-file="components/ExerciseSection.js">
          <div className="text-center mb-6">
            <div className="w-20 h-20 rounded-full bg-[var(--primary-color)] flex items-center justify-center mx-auto mb-4">
              <div className="icon-check-circle text-3xl text-white"></div>
            </div>
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">¡Ejercicio completado!</h3>
            <p className="text-lg text-[var(--text-secondary)]">
              Obtuviste {score} de {exercises.length} respuestas correctas
            </p>
            <div className="text-3xl font-bold text-[var(--primary-color)] mt-2">
              {Math.round((score / exercises.length) * 100)}%
            </div>
          </div>
          
          <div className="bg-[var(--secondary-color)] rounded-lg p-4 mb-6 text-center">
            <p className="text-[var(--text-secondary)]">{getScoreMessage()}</p>
          </div>
          
          <button onClick={resetExercise} className="btn-primary w-full">
            Reintentar ejercicio
          </button>
        </div>
      );
    }

    const currentQ = exercises[currentQuestion];

    return (
      <div className="card" data-name="exercise-section" data-file="components/ExerciseSection.js">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-[var(--primary-color)]">Ejercicios</h3>
          <span className="text-sm text-[var(--text-secondary)]">
            Pregunta {currentQuestion + 1} de {exercises.length}
          </span>
        </div>
        
        <div className="mb-4">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-[var(--primary-color)] h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / exercises.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="text-lg font-medium text-[var(--text-primary)] mb-4">
            {currentQ.question}
          </h4>
          
          <div className="space-y-3">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                  showFeedback
                    ? index === currentQ.correct
                      ? 'bg-green-100 border-green-500 text-green-800'
                      : index === selectedAnswer && index !== currentQ.correct
                      ? 'bg-red-100 border-red-500 text-red-800'
                      : 'bg-gray-50 border-gray-200 text-gray-600'
                    : selectedAnswer === index
                    ? 'bg-[var(--primary-color)] bg-opacity-10 border-[var(--primary-color)] text-[var(--primary-color)]'
                    : 'bg-white border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--secondary-color)]'
                }`}
                disabled={showFeedback}
              >
                <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
                {option}
              </button>
            ))}
          </div>
        </div>

        {showFeedback && (
          <div className="mb-6">
            <div className={`p-4 rounded-lg ${
              selectedAnswer === currentQ.correct 
                ? 'bg-green-100 border border-green-200' 
                : 'bg-red-100 border border-red-200'
            }`}>
              <div className="flex items-start gap-3">
                <div className={`text-xl ${
                  selectedAnswer === currentQ.correct ? 'text-green-600' : 'text-red-600'
                }`}>
                  <div className={`icon-${selectedAnswer === currentQ.correct ? 'check-circle' : 'x-circle'}`}></div>
                </div>
                <div>
                  <p className={`font-medium mb-2 ${
                    selectedAnswer === currentQ.correct ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {selectedAnswer === currentQ.correct ? '¡Correcto!' : 'Incorrecto'}
                  </p>
                  <p className={`text-sm ${
                    selectedAnswer === currentQ.correct ? 'text-green-700' : 'text-red-700'
                  }`}>
                    {currentQ.feedback}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {showFeedback && (
          <button onClick={handleNextQuestion} className="btn-primary w-full">
            {currentQuestion < exercises.length - 1 ? 'Siguiente pregunta' : 'Ver resultados'}
          </button>
        )}
      </div>
    );
  } catch (error) {
    console.error('ExerciseSection component error:', error);
    return null;
  }
}
