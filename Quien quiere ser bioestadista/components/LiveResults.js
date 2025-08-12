function LiveResults({ activePlayers }) {
  try {
    return (
      <div className="bg-white shadow-lg rounded-lg p-4 mb-6" data-name="live-results" data-file="components/LiveResults.js">
        <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
          <div className="icon-activity text-xl mr-2 text-green-500"></div>
          Jugadores Activos ({activePlayers.length})
        </h3>
        
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {activePlayers.length === 0 ? (
            <p className="text-gray-500 text-sm">No hay otros jugadores activos</p>
          ) : (
            activePlayers.map((player) => (
              <div key={player.objectId} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-sm font-medium">{player.objectData.name}</span>
                </div>
                <div className="text-xs text-gray-600">
                  <span className="mr-2">P{player.objectData.totalQuestions}/30</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    player.objectData.currentLevel === 'básico' ? 'bg-green-100 text-green-700' :
                    player.objectData.currentLevel === 'intermedio' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {player.objectData.currentLevel}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('LiveResults component error:', error);
    return null;
  }
}