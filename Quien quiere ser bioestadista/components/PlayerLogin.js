function PlayerLogin({ onStartGame }) {
  try {
    const [playerName, setPlayerName] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);

    const handleSubmit = async (e) => {
      e.preventDefault();
      if (!playerName.trim()) return;

      setIsLoading(true);
      try {
        // Check if database functions are available
        if (typeof window.trickleCreateObject === 'function') {
          const player = await window.trickleCreateObject('player', {
            name: playerName.trim(),
            score: 0,
            correctAnswers: 0,
            totalQuestions: 0,
            currentLevel: 'básico',
            isActive: true,
            gameStartTime: new Date().toISOString()
          });
          onStartGame(player);
        } else {
          // Fallback for offline mode
          const mockPlayer = {
            objectId: Date.now().toString(),
            objectData: {
              name: playerName.trim(),
              score: 0,
              correctAnswers: 0,
              totalQuestions: 0,
              currentLevel: 'básico',
              isActive: true,
              gameStartTime: new Date().toISOString()
            }
          };
          onStartGame(mockPlayer);
        }
      } catch (error) {
        console.error('Error creating player:', error);
        // Try creating a local player as fallback
        const mockPlayer = {
          objectId: Date.now().toString(),
          objectData: {
            name: playerName.trim(),
            score: 0,
            correctAnswers: 0,
            totalQuestions: 0,
            currentLevel: 'básico',
            isActive: true,
            gameStartTime: new Date().toISOString()
          }
        };
        onStartGame(mockPlayer);
      } finally {
        setIsLoading(false);
      }
    };

    return React.createElement('div', {
      className: "min-h-screen gradient-bg flex items-center justify-center p-4",
      'data-name': "player-login",
      'data-file': "components/PlayerLogin.js"
    },
      React.createElement('div', {
        className: "bg-white rounded-xl shadow-2xl p-8 max-w-md w-full"
      },
        React.createElement('div', { className: "text-center mb-8" },
          React.createElement('div', {
            className: "w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4"
          },
            React.createElement('div', { className: "icon-brain text-4xl text-blue-600" })
          ),
          React.createElement('h1', {
            className: "text-3xl font-bold text-gray-800 mb-2"
          }, "¿Quién quiere ser bioestadista?"),
          React.createElement('p', {
            className: "text-gray-600"
          }, "Evaluación interactiva de conocimientos en bioestadística")
        ),
        React.createElement('form', {
          onSubmit: handleSubmit,
          className: "space-y-6"
        },
          React.createElement('div', null,
            React.createElement('label', {
              htmlFor: "playerName",
              className: "block text-sm font-medium text-gray-700 mb-2"
            }, "Nombre del jugador"),
            React.createElement('input', {
              type: "text",
              id: "playerName",
              value: playerName,
              onChange: (e) => setPlayerName(e.target.value),
              placeholder: "Ingresa tu nombre",
              className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
              required: true,
              disabled: isLoading
            })
          ),
          React.createElement('button', {
            type: "submit",
            disabled: !playerName.trim() || isLoading,
            className: "w-full quiz-button bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          }, isLoading ? 'Iniciando...' : 'Comenzar Juego')
        ),
        React.createElement('div', { className: "mt-8 text-center text-sm text-gray-500" },
          React.createElement('p', null, "• 30 preguntas (10 por nivel)"),
          React.createElement('p', null, "• Básico → Intermedio → Avanzado"),
          React.createElement('p', null, "• 3 comodines disponibles")
        )
      )
    );
  } catch (error) {
    console.error('PlayerLogin component error:', error);
    return null;
  }
}
