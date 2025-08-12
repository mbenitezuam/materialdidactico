function GameConfiguration() {
  try {
    const [config, setConfig] = React.useState({
      timePerQuestion: 30,
      maxLives: 3,
      basicPoints: 10,
      intermediatePoints: 20,
      advancedPoints: 30,
      passPercentage: 60,
      enableTimer: true,
      enableLifelines: true
    });
    const [isSaving, setIsSaving] = React.useState(false);

    React.useEffect(() => {
      const loadConfig = async () => {
        try {
          if (typeof window.trickleListObjects === 'function') {
            const configData = await window.trickleListObjects('game_config', 1, true);
            if (configData && configData.items && configData.items.length > 0) {
              setConfig(configData.items[0].objectData);
            }
          }
        } catch (error) {
          console.error('Error loading config:', error);
          // Keep default config if loading fails
        }
      };
      loadConfig();
    }, []);

    const saveConfiguration = async () => {
      setIsSaving(true);
      try {
        if (typeof window.trickleListObjects === 'function' && typeof window.trickleUpdateObject === 'function' && typeof window.trickleCreateObject === 'function') {
          const existingConfig = await window.trickleListObjects('game_config', 1, true);
          
          if (existingConfig.items.length > 0) {
            await window.trickleUpdateObject('game_config', existingConfig.items[0].objectId, config);
          } else {
            await window.trickleCreateObject('game_config', config);
          }
        } else {
          throw new Error('Database functions not available');
        }
        
        alert('Configuración guardada exitosamente');
      } catch (error) {
        alert('Error al guardar la configuración');
      } finally {
        setIsSaving(false);
      }
    };

    const resetToDefaults = () => {
      setConfig({
        timePerQuestion: 30,
        maxLives: 3,
        basicPoints: 10,
        intermediatePoints: 20,
        advancedPoints: 30,
        passPercentage: 60,
        enableTimer: true,
        enableLifelines: true
      });
    };

    return (
      <div className="bg-white shadow-lg rounded-lg p-6" data-name="game-configuration" data-file="components/GameConfiguration.js">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <div className="icon-settings text-xl mr-2 text-gray-600"></div>
          Configuración del Juego
        </h3>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tiempo por pregunta (segundos)
              </label>
              <input
                type="number"
                min="10"
                max="300"
                value={config.timePerQuestion}
                onChange={(e) => setConfig({...config, timePerQuestion: parseInt(e.target.value)})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Número de vidas
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={config.maxLives}
                onChange={(e) => setConfig({...config, maxLives: parseInt(e.target.value)})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Puntuación por Nivel</h4>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Básico</label>
                <input
                  type="number"
                  min="1"
                  value={config.basicPoints}
                  onChange={(e) => setConfig({...config, basicPoints: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Intermedio</label>
                <input
                  type="number"
                  min="1"
                  value={config.intermediatePoints}
                  onChange={(e) => setConfig({...config, intermediatePoints: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Avanzado</label>
                <input
                  type="number"
                  min="1"
                  value={config.advancedPoints}
                  onChange={(e) => setConfig({...config, advancedPoints: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Porcentaje mínimo para aprobar (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={config.passPercentage}
              onChange={(e) => setConfig({...config, passPercentage: parseInt(e.target.value)})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-gray-800">Opciones del Juego</h4>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="enableTimer"
                checked={config.enableTimer}
                onChange={(e) => setConfig({...config, enableTimer: e.target.checked})}
                className="mr-2"
              />
              <label htmlFor="enableTimer" className="text-sm text-gray-700">
                Habilitar temporizador
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="enableLifelines"
                checked={config.enableLifelines}
                onChange={(e) => setConfig({...config, enableLifelines: e.target.checked})}
                className="mr-2"
              />
              <label htmlFor="enableLifelines" className="text-sm text-gray-700">
                Habilitar comodines
              </label>
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={saveConfiguration}
              disabled={isSaving}
              className="flex-1 quiz-button bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {isSaving ? 'Guardando...' : 'Guardar Configuración'}
            </button>
            <button
              onClick={resetToDefaults}
              className="flex-1 quiz-button bg-gray-600 text-white hover:bg-gray-700"
            >
              Restaurar Valores por Defecto
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('GameConfiguration component error:', error);
    return null;
  }
}