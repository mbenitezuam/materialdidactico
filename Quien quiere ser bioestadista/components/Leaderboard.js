function Leaderboard({ topPlayers }) {
  try {
    return (
      <div className="bg-white shadow-lg rounded-lg p-4" data-name="leaderboard" data-file="components/Leaderboard.js">
        <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
          <div className="icon-trophy text-xl mr-2 text-yellow-500"></div>
          Tablero de Posiciones
        </h3>
        
        <div className="space-y-2">
          {topPlayers.length === 0 ? (
            <p className="text-gray-500 text-sm">No hay resultados aún</p>
          ) : (
            topPlayers.map((player, index) => (
              <div key={player.objectId} className={`flex items-center justify-between p-3 rounded-lg ${
                index === 0 ? 'bg-yellow-50 border border-yellow-200' :
                index === 1 ? 'bg-gray-50 border border-gray-200' :
                index === 2 ? 'bg-orange-50 border border-orange-200' :
                'bg-gray-50'
              }`}>
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3 ${
                    index === 0 ? 'bg-yellow-500 text-white' :
                    index === 1 ? 'bg-gray-400 text-white' :
                    index === 2 ? 'bg-orange-500 text-white' :
                    'bg-gray-300 text-gray-700'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{player.objectData.name}</p>
                    <p className="text-xs text-gray-600">
                      {player.objectData.correctAnswers}/{player.objectData.totalQuestions} correctas
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-600">{player.objectData.score}</p>
                  <p className="text-xs text-gray-500">pts</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Leaderboard component error:', error);
    return null;
  }
}