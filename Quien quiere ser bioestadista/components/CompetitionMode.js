function CompetitionMode({ currentPlayer, allPlayers, currentQuestion, onAnswerSubmitted }) {
  try {
    const [timeLeft, setTimeLeft] = React.useState(30);
    const [isTimeUp, setIsTimeUp] = React.useState(false);

    React.useEffect(() => {
      if (timeLeft > 0 && !isTimeUp) {
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
      } else if (timeLeft === 0) {
        setIsTimeUp(true);
        onAnswerSubmitted(null); // Auto-submit null answer when time is up
      }
    }, [timeLeft, isTimeUp, onAnswerSubmitted]);

    const getPlayerAnswers = () => {
      return allPlayers.filter(p => 
        p.objectData.totalQuestions === currentPlayer.objectData.totalQuestions + 1
      ).length;
    };

    return (
      <div className="bg-white shadow-lg rounded-lg p-4 mb-6" data-name="competition-mode" data-file="components/CompetitionMode.js">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-700 flex items-center">
            <div className="icon-zap text-xl mr-2 text-yellow-500"></div>
            Modo Competencia
          </h3>
          <div className={`text-2xl font-bold ${timeLeft <= 10 ? 'text-red-600' : 'text-blue-600'}`}>
            {timeLeft}s
          </div>
        </div>

        <div className="mb-4">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-1000 ${
                timeLeft <= 10 ? 'bg-red-500' : 'bg-blue-500'
              }`}
              style={{ width: `${(timeLeft / 30) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="text-sm text-gray-600">
          <p>{getPlayerAnswers()} de {allPlayers.length} jugadores han respondido</p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('CompetitionMode component error:', error);
    return null;
  }
}