function ModulesPage({ onNavigate }) {
  try {
    const modules = [
      {
        id: 'g1',
        title: 'Fase G1',
        subtitle: 'Crecimiento y preparación',
        description: 'Primera fase de crecimiento donde la célula aumenta su tamaño y sintetiza enzimas necesarias.',
        icon: 'growth',
        color: 'bg-blue-500',
        bgColor: 'bg-blue-50'
      },
      {
        id: 's',
        title: 'Fase S',
        subtitle: 'Síntesis de ADN',
        description: 'Replicación del material genético para asegurar que cada célula hija reciba una copia completa.',
        icon: 'dna',
        color: 'bg-green-500',
        bgColor: 'bg-green-50'
      },
      {
        id: 'g2',
        title: 'Fase G2',
        subtitle: 'Segundo crecimiento',
        description: 'La célula continúa creciendo y sintetiza proteínas necesarias para la división.',
        icon: 'cpu',
        color: 'bg-purple-500',
        bgColor: 'bg-purple-50'
      },
      {
        id: 'mitosis',
        title: 'Mitosis',
        subtitle: 'División nuclear',
        description: 'División del núcleo en profase, metafase, anafase y telofase.',
        icon: 'target',
        color: 'bg-red-500',
        bgColor: 'bg-red-50'
      },
      {
        id: 'citocinesis',
        title: 'Citocinesis',
        subtitle: 'División citoplasmática',
        description: 'División del citoplasma para formar dos células hijas independientes.',
        icon: 'scissors',
        color: 'bg-orange-500',
        bgColor: 'bg-orange-50'
      },
      {
        id: 'g0',
        title: 'Fase G0',
        subtitle: 'Quiescencia',
        description: 'Estado de reposo donde las células no se dividen pero mantienen sus funciones.',
        icon: 'pause-circle',
        color: 'bg-gray-500',
        bgColor: 'bg-gray-50'
      }
    ];

    const handleModuleClick = (moduleId) => {
      onNavigate('module-detail', moduleId);
    };

    return (
      <div className="max-w-6xl mx-auto px-4 py-8" data-name="modules-page" data-file="components/ModulesPage.js">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
            Módulos del ciclo celular
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-3xl mx-auto">
            Explora cada fase del ciclo celular a través de módulos interactivos especializados
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {modules.map((module) => (
            <div 
              key={module.id}
              onClick={() => handleModuleClick(module.id)}
              className={`module-card ${module.bgColor} border-l-4 border-l-${module.color.replace('bg-', '')}`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-lg ${module.color} flex items-center justify-center`}>
                  <div className={`icon-${module.icon} text-xl text-white`}></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">
                    {module.title}
                  </h3>
                  <p className="text-sm font-medium text-[var(--primary-color)] mb-2">
                    {module.subtitle}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {module.description}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <div className="icon-arrow-right text-lg text-[var(--text-secondary)]"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-4 text-center">
            Progresión del ciclo celular
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">G1</span>
              </div>
              <div className="icon-arrow-right text-[var(--text-secondary)]"></div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">S</span>
              </div>
              <div className="icon-arrow-right text-[var(--text-secondary)]"></div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">G2</span>
              </div>
              <div className="icon-arrow-right text-[var(--text-secondary)]"></div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">M</span>
              </div>
              <div className="icon-arrow-right text-[var(--text-secondary)]"></div>
            </div>
            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
              <span className="text-white text-xs font-bold">C</span>
            </div>
          </div>
          <p className="text-center text-sm text-[var(--text-secondary)] mt-4">
            G1 → S → G2 → Mitosis → Citocinesis (G0 como estado alternativo)
          </p>
        </div>

        <div className="text-center">
          <button 
            onClick={() => onNavigate('welcome')}
            className="btn-secondary flex items-center justify-center gap-2 mx-auto"
          >
            <div className="icon-home text-lg"></div>
            Volver al inicio
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ModulesPage component error:', error);
    return null;
  }
}