function DataExport() {
  try {
    const [players, setPlayers] = React.useState([]);
    const [isLoading, setIsLoading] = React.useState(false);
    const [dateRange, setDateRange] = React.useState({
      start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      end: new Date().toISOString().split('T')[0]
    });

    const loadPlayersData = async () => {
      setIsLoading(true);
      try {
        if (typeof window.trickleListObjects === 'function') {
          const playersData = await window.trickleListObjects('player', 1000, true);
          setPlayers(playersData.items);
        } else {
          setPlayers([]);
        }
      } catch (error) {
        console.error('Error loading players:', error);
        setPlayers([]);
      } finally {
        setIsLoading(false);
      }
    };

    React.useEffect(() => {
      const initAndLoad = async () => {
        try {
          await loadPlayersData();
        } catch (error) {
          console.error('Error in DataExport initialization:', error);
          setPlayers([]);
        }
      };
      initAndLoad();
    }, []);

    const resetActivePlayers = async () => {
      const confirmed = window.confirm('¿Estás seguro de que quieres eliminar todos los datos de jugadores? Esta acción no se puede deshacer.');
      if (!confirmed) return;

      setIsLoading(true);
      try {
        // Delete all player records
        if (typeof window.trickleDeleteObject === 'function') {
          for (const player of players) {
            await window.trickleDeleteObject('player', player.objectId);
          }
        } else {
          throw new Error('Database function not available');
        }
        
        setPlayers([]);
        alert('Todos los jugadores han sido eliminados exitosamente.');
      } catch (error) {
        alert('Error al eliminar jugadores. Intenta de nuevo.');
        console.error('Error deleting players:', error);
      } finally {
        setIsLoading(false);
      }
    };

    const exportToCSV = () => {
      const headers = ['Nombre', 'Puntuación', 'Respuestas Correctas', 'Total Preguntas', 'Porcentaje', 'Nivel Final', 'Fecha Inicio', 'Fecha Fin'];
      const csvData = players.map(player => [
        player.objectData.name,
        player.objectData.score,
        player.objectData.correctAnswers,
        player.objectData.totalQuestions,
        Math.round((player.objectData.correctAnswers / player.objectData.totalQuestions) * 100) + '%',
        player.objectData.currentLevel,
        new Date(player.objectData.gameStartTime).toLocaleDateString(),
        player.objectData.gameEndTime ? new Date(player.objectData.gameEndTime).toLocaleDateString() : 'En progreso'
      ]);

      const csvContent = [headers, ...csvData].map(row => row.join(',')).join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `reporte_bioestadistica_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    };

    const generatePDFReport = async () => {
      const reportData = {
        totalPlayers: players.length,
        completedGames: players.filter(p => !p.objectData.isActive).length,
        averageScore: Math.round(players.reduce((sum, p) => sum + p.objectData.score, 0) / players.length),
        averageCorrect: Math.round(players.reduce((sum, p) => sum + p.objectData.correctAnswers, 0) / players.length),
        topPerformers: players.sort((a, b) => b.objectData.score - a.objectData.score).slice(0, 10)
      };

      const systemPrompt = `Eres un asistente especializado en generar reportes académicos. Crea un reporte detallado en formato texto sobre el rendimiento grupal en bioestadística.

      Datos del grupo:
      - Total de participantes: ${reportData.totalPlayers}
      - Juegos completados: ${reportData.completedGames}
      - Puntuación promedio: ${reportData.averageScore}
      - Respuestas correctas promedio: ${reportData.averageCorrect}
      
      Incluye:
      1. Resumen ejecutivo
      2. Análisis de rendimiento grupal
      3. Identificación de áreas de mejora
      4. Recomendaciones pedagógicas
      5. Conclusiones y próximos pasos`;

      const userPrompt = "Genera un reporte académico completo y profesional.";
      
      try {
        const report = await window.invokeAIAgent(systemPrompt, userPrompt);
        
        const reportContent = `
REPORTE DE RENDIMIENTO GRUPAL - BIOESTADÍSTICA
Universidad Autónoma Metropolitana - Unidad Xochimilco
Fecha: ${new Date().toLocaleDateString()}

${report}

DATOS ESTADÍSTICOS DETALLADOS:
- Total de participantes: ${reportData.totalPlayers}
- Juegos completados: ${reportData.completedGames}
- Puntuación promedio: ${reportData.averageScore}
- Respuestas correctas promedio: ${reportData.averageCorrect}

TOP 10 MEJORES DESEMPEÑOS:
${reportData.topPerformers.map((player, index) => 
  `${index + 1}. ${player.objectData.name} - ${player.objectData.score} pts (${player.objectData.correctAnswers}/${player.objectData.totalQuestions})`
).join('\n')}
        `;

        const blob = new Blob([reportContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `reporte_detallado_bioestadistica_${new Date().toISOString().split('T')[0]}.txt`;
        a.click();
        URL.revokeObjectURL(url);
      } catch (error) {
        alert('Error al generar el reporte. Intenta de nuevo.');
      }
    };

    return (
      <div className="bg-white shadow-lg rounded-lg p-6" data-name="data-export" data-file="components/DataExport.js">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <div className="icon-download text-xl mr-2 text-blue-600"></div>
          Exportación de Datos
        </h3>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fecha inicio</label>
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fecha fin</label>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 mb-2">Estadísticas del Grupo</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>Total participantes: <span className="font-bold">{players.length}</span></div>
              <div>Juegos completados: <span className="font-bold">{players.filter(p => !p.objectData.isActive).length}</span></div>
              <div>Puntuación promedio: <span className="font-bold">{Math.round(players.reduce((sum, p) => sum + p.objectData.score, 0) / players.length) || 0}</span></div>
              <div>Tasa de finalización: <span className="font-bold">{Math.round((players.filter(p => !p.objectData.isActive).length / players.length) * 100) || 0}%</span></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <button
              onClick={exportToCSV}
              disabled={isLoading}
              className="quiz-button bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
            >
              <div className="icon-file-text mr-2"></div>
              Exportar CSV
            </button>
            <button
              onClick={generatePDFReport}
              disabled={isLoading}
              className="quiz-button bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
            >
              <div className="icon-file-text mr-2"></div>
              Generar Reporte
            </button>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-semibold text-red-700 mb-2 flex items-center">
              <div className="icon-alert-triangle text-xl mr-2"></div>
              Zona de Administración
            </h4>
            <button
              onClick={resetActivePlayers}
              disabled={isLoading}
              className="w-full quiz-button bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
            >
              <div className="icon-trash-2 mr-2"></div>
              Resetear Todos los Jugadores
            </button>
            <p className="text-xs text-red-500 mt-2">
              ⚠️ Esta acción eliminará permanentemente todos los datos de jugadores
            </p>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('DataExport component error:', error);
    return null;
  }
}