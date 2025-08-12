function Feedback({ 
  isCorrect, 
  explanation, 
  onContinue, 
  showExpertAdvice = false, 
  expertAdvice = "" 
}) {
  try {
    return (
      <div className="bg-white shadow-lg rounded-lg p-6 mt-6" data-name="feedback" data-file="components/Feedback.js">
        <div className="text-center mb-4">
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
            isCorrect ? 'bg-green-100' : 'bg-red-100'
          }`}>
            <div className={`${isCorrect ? 'icon-check' : 'icon-x'} text-3xl ${
              isCorrect ? 'text-green-600' : 'text-red-600'
            }`}></div>
          </div>
          
          <h3 className={`text-2xl font-bold mb-2 ${
            isCorrect ? 'text-green-800' : 'text-red-800'
          }`}>
            {isCorrect ? '¡Correcto!' : 'Incorrecto'}
          </h3>
          
          {isCorrect && (
            <p className="text-green-600 font-medium">
              ¡Excelente! Has demostrado conocimiento sólido en bioestadística.
            </p>
          )}
        </div>

        {showExpertAdvice && expertAdvice && (
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
            <div className="flex items-start">
              <div className="icon-phone text-blue-600 text-xl mr-2 mt-1"></div>
              <div>
                <h4 className="font-semibold text-blue-800 mb-1">Consejo del experto:</h4>
                <p className="text-blue-700">{expertAdvice}</p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
            <div className="icon-info text-blue-600 mr-2"></div>
            Explicación:
          </h4>
          <p className="text-gray-700 leading-relaxed">{explanation}</p>
        </div>

        <div className="text-center">
          <button
            onClick={onContinue}
            className="quiz-button bg-blue-600 text-white hover:bg-blue-700"
          >
            Continuar
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Feedback component error:', error);
    return null;
  }
}