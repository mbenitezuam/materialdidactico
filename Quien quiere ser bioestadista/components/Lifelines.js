function Lifelines({ lifelines, onUseLifeline, disabled }) {
  try {
    const lifelineIcons = {
      fiftyFifty: 'icon-scissors',
      expert: 'icon-phone',
      skip: 'icon-skip-forward'
    };

    const lifelineNames = {
      fiftyFifty: '50/50',
      expert: 'Llamar experto',
      skip: 'Cambiar pregunta'
    };

    return (
      <div className="bg-white shadow-lg rounded-lg p-4 mb-6" data-name="lifelines" data-file="components/Lifelines.js">
        <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
          <div className="icon-life-buoy text-xl mr-2"></div>
          Comodines
        </h3>
        
        <div className="grid grid-cols-3 gap-3">
          {Object.entries(lifelines).map(([key, available]) => (
            <button
              key={key}
              onClick={() => onUseLifeline(key)}
              disabled={!available || disabled}
              className={`lifeline-button flex flex-col items-center p-3 ${
                !available ? 'bg-gray-300 text-gray-500' : ''
              }`}
            >
              <div className={`${lifelineIcons[key]} text-xl mb-1`}></div>
              <span className="text-xs text-center">{lifelineNames[key]}</span>
            </button>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Lifelines component error:', error);
    return null;
  }
}