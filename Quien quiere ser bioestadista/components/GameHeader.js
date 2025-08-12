function GameHeader({ playerName, currentQuestion, score, level, lives, questionsInLevel }) {
  try {
    const progressPercentage = (currentQuestion / 30) * 100;
    
    return React.createElement('div', {
      className: "bg-white shadow-lg rounded-lg p-6 mb-6",
      'data-name': "game-header",
      'data-file': "components/GameHeader.js"
    },
      React.createElement('div', { className: "flex items-center justify-between mb-4" },
        React.createElement('div', null,
          React.createElement('h1', { className: "text-2xl font-bold text-blue-700 flex items-center" },
            React.createElement('div', { className: "icon-brain text-3xl mr-2" }),
            "¿Quién quiere ser bioestadista?"
          ),
          React.createElement('p', { className: "text-sm text-gray-600 mt-1" }, `Jugador: ${playerName}`)
        ),
        React.createElement('div', { className: "flex items-center space-x-4" },
          React.createElement('div', { className: "flex items-center" },
            React.createElement('div', { className: "icon-heart text-red-500" }),
            React.createElement('span', { className: "ml-1 font-semibold" }, lives)
          ),
          React.createElement('div', { className: "text-lg font-semibold text-gray-700" }, `Puntuación: ${score}`)
        )
      ),
      React.createElement('div', { className: "flex items-center justify-between mb-4" },
        React.createElement('div', { className: "text-sm text-gray-600" },
          `Pregunta ${currentQuestion} de 30 | ${questionsInLevel}/10 en nivel ${level}`
        ),
        React.createElement('div', { className: "flex items-center space-x-2" },
          React.createElement('div', {
            className: `px-3 py-1 rounded-full text-sm font-medium ${
              level === 'básico' ? 'bg-green-100 text-green-800' :
              level === 'intermedio' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`
          }, `Nivel ${level}`),
          currentQuestion === 10 && React.createElement('div', {
            className: "text-xs text-green-600 font-medium"
          }, "¡Básico completado! → Intermedio"),
          currentQuestion === 20 && React.createElement('div', {
            className: "text-xs text-yellow-600 font-medium"
          }, "¡Intermedio completado! → Avanzado")
        )
      ),
      React.createElement('div', { className: "w-full bg-gray-200 rounded-full h-3" },
        React.createElement('div', {
          className: "bg-gradient-to-r from-blue-600 to-blue-400 h-3 rounded-full transition-all duration-300",
          style: { width: `${progressPercentage}%` }
        })
      )
    );
  } catch (error) {
    console.error('GameHeader component error:', error);
    return null;
  }
}
