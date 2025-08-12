function GameOver({ 
  score, 
  totalQuestions, 
  correctAnswers, 
  level,
  onRestart 
}) {
  try {
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    
    const getPerformanceMessage = () => {
      if (percentage >= 90) return "¡Excelente! Eres un verdadero bioestadista";
      if (percentage >= 75) return "¡Muy bien! Tienes conocimientos sólidos";
      if (percentage >= 60) return "Buen trabajo, pero puedes mejorar";
      if (percentage >= 40) return "Necesitas repasar algunos conceptos";
      return "Te recomendamos estudiar más bioestadística";
    };

    const getPerformanceIcon = () => {
      if (percentage >= 90) return "icon-trophy";
      if (percentage >= 75) return "icon-award";
      if (percentage >= 60) return "icon-thumbs-up";
      return "icon-book-open";
    };

    const getPerformanceColor = () => {
      if (percentage >= 75) return "text-green-600";
      if (percentage >= 60) return "text-yellow-600";
      return "text-red-600";
    };

    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4" data-name="game-over" data-file="components/GameOver.js">
        <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 ${
            percentage >= 75 ? 'bg-green-100' : percentage >= 60 ? 'bg-yellow-100' : 'bg-red-100'
          }`}>
            <div className={`${getPerformanceIcon()} text-4xl ${getPerformanceColor()}`}></div>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-2">¡Juego Terminado!</h1>
          <p className={`text-lg font-medium mb-6 ${getPerformanceColor()}`}>
            {getPerformanceMessage()}
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-3xl font-bold text-blue-600 mb-1">{score}</div>
              <div className="text-sm text-gray-600">Puntuación Final</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-lg p-3">
                <div className="text-2xl font-bold text-green-600">{correctAnswers}</div>
                <div className="text-xs text-green-700">Correctas</div>
              </div>
              <div className="bg-red-50 rounded-lg p-3">
                <div className="text-2xl font-bold text-red-600">{totalQuestions - correctAnswers}</div>
                <div className="text-xs text-red-700">Incorrectas</div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-2xl font-bold text-blue-600">{percentage}%</div>
              <div className="text-xs text-blue-700">Porcentaje de Aciertos</div>
            </div>
          </div>

          <button
            onClick={onRestart}
            className="w-full quiz-button bg-blue-600 text-white hover:bg-blue-700 mb-4"
          >
            <div className="icon-refresh-cw mr-2"></div>
            Jugar de Nuevo
          </button>

          <p className="text-xs text-gray-500">
            Desarrollado para evaluar conocimientos de bioestadística universitaria
          </p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('GameOver component error:', error);
    return null;
  }
}