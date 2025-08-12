function ModuleDetailPage({ moduleId, onNavigate }) {
  try {
    const moduleInfo = getModuleData ? getModuleData(moduleId) : null;
    const [activeSection, setActiveSection] = React.useState('overview');
    
    if (!moduleInfo) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Módulo no encontrado</h1>
          <button onClick={() => onNavigate('modules')} className="btn-primary">
            Volver a Módulos
          </button>
        </div>
      );
    }

    const sections = [
      { id: 'overview', title: 'Visión general', icon: 'eye' },
      { id: 'metabolic', title: 'Procesos metabólicos', icon: 'activity' },
      { id: 'exercises', title: 'Ejercicios', icon: 'book-open' },
      { id: 'critical', title: 'Pensamiento crítico', icon: 'brain' },
      { id: 'cases', title: 'Estudios de casos', icon: 'users' },
      { id: 'diseases', title: 'Enfermedades', icon: 'alert-triangle' }
    ];

    const renderSection = () => {
      switch(activeSection) {
        case 'overview':
          return (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-semibold mb-4 text-[var(--primary-color)]">Descripción General</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{moduleInfo.overview.general}</p>
              </div>



              {moduleInfo.overview.duracionComparativa && (
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4 text-[var(--accent-color)]">Duración comparativa por tipo celular</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-[var(--secondary-color)]">
                          <th className="border border-[var(--border-color)] p-3 text-left font-semibold">Tipo celular</th>
                          <th className="border border-[var(--border-color)] p-3 text-left font-semibold">Duración</th>
                          <th className="border border-[var(--border-color)] p-3 text-left font-semibold">Características</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(moduleInfo.overview.duracionComparativa).map(([tipo, data]) => (
                          <tr key={tipo} className="hover:bg-[var(--secondary-color)]">
                            <td className="border border-[var(--border-color)] p-3 font-medium capitalize">
                              {tipo.replace(/([A-Z])/g, ' $1').toLowerCase()}
                            </td>
                            <td className="border border-[var(--border-color)] p-3 text-[var(--primary-color)] font-medium">
                              {data.duracion}
                            </td>
                            <td className="border border-[var(--border-color)] p-3 text-sm text-[var(--text-secondary)]">
                              {data.caracteristicas}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
              
              <div className="card">
                <h3 className="text-lg font-semibold mb-3 text-[var(--accent-color)]">Objetivo fisiológico</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{moduleInfo.overview.objetivo}</p>
              </div>
              
              <div className="card">
                <h3 className="text-lg font-semibold mb-3 text-[var(--accent-color)]">Procesos metabólicos predominantes</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{moduleInfo.overview.procesosMetabolicos}</p>
              </div>
              
              <div className="card">
                <h3 className="text-lg font-semibold mb-3 text-[var(--accent-color)]">Mecanismos de regulación</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{moduleInfo.overview.regulacion}</p>
              </div>
              
              <div className="card">
                <h3 className="text-lg font-semibold mb-3 text-[var(--accent-color)]">Contexto patológico</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-red-50 rounded-lg p-4">
                    <h4 className="font-medium text-red-700 mb-2">Humano</h4>
                    <p className="text-sm text-red-600">{moduleInfo.overview.contextoPatologico.humano}</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-medium text-blue-700 mb-2">Animal</h4>
                    <p className="text-sm text-blue-600">{moduleInfo.overview.contextoPatologico.animal}</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4">
                    <h4 className="font-medium text-green-700 mb-2">Vegetal</h4>
                    <p className="text-sm text-green-600">{moduleInfo.overview.contextoPatologico.vegetal}</p>
                  </div>
                </div>
              </div>
              
              <div className="card">
                <h3 className="text-lg font-semibold mb-3 text-[var(--accent-color)]">Comunicación e interacción extracelular</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{moduleInfo.overview.comunicacionExtracelular}</p>
              </div>
            </div>
          );

        case 'metabolic':
          return (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-semibold mb-4 text-[var(--primary-color)]">Procesos metabólicos</h3>
                <div className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                  <p className="mb-4">
                    {moduleInfo.overview.procesosMetabolicos}
                  </p>
                </div>
              </div>
              
              {Object.entries(moduleInfo.metabolicProcesses).map(([key, process]) => (
                <div key={key} className="card">
                  <h4 className="text-lg font-semibold mb-4 text-[var(--accent-color)]">{process.nombre}</h4>
                  

                  
                  <div className="space-y-3">
                    <div className="bg-[var(--secondary-color)] rounded-lg p-4">
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{process.descripcionIntegrada}</p>
                    </div>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div className="bg-blue-50 rounded-lg p-3">
                        <h5 className="font-medium text-blue-700 mb-1">Organelos implicados</h5>
                        <p className="text-xs text-blue-600">{process.organelos}</p>
                      </div>
                      <div className="bg-green-50 rounded-lg p-3">
                        <h5 className="font-medium text-green-700 mb-1">Balance energético</h5>
                        <p className="text-xs text-green-600">{process.balanceEnergetico}</p>
                      </div>
                      <div className="bg-purple-50 rounded-lg p-3">
                        <h5 className="font-medium text-purple-700 mb-1">Enzimas principales</h5>
                        <p className="text-xs text-purple-600">{process.enzimas}</p>
                      </div>
                      <div className="bg-orange-50 rounded-lg p-3">
                        <h5 className="font-medium text-orange-700 mb-1">Productos y destino</h5>
                        <p className="text-xs text-orange-600">{process.productos}</p>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-3">
                      <div className="bg-yellow-50 rounded-lg p-3">
                        <h5 className="font-medium text-yellow-700 mb-1">Variaciones fisiológicas</h5>
                        <p className="text-xs text-yellow-600">{process.variacionesFisiologicas}</p>
                      </div>
                      <div className="bg-red-50 rounded-lg p-3">
                        <h5 className="font-medium text-red-700 mb-1">Alteraciones y patología</h5>
                        <p className="text-xs text-red-600">{process.alteracionesPatologia}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );

        case 'exercises':
          return <ExerciseSection exercises={moduleInfo.exercises} />;

        case 'critical':
          return <CriticalThinkingSection questions={moduleInfo.criticalThinking} />;

        case 'cases':
          return (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-semibold mb-4 text-[var(--primary-color)]">Estudios de casos por licenciatura</h3>
                <p className="text-[var(--text-secondary)] mb-6">
                  Situaciones reales de la práctica profesional que requieren conocimientos sobre esta fase del ciclo celular.
                </p>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-6">
                {Object.entries(moduleInfo.caseStudies).map(([field, caseStudy]) => (
                  <div key={field} className="card">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-[var(--primary-color)] flex items-center justify-center">
                        <div className="icon-user-check text-lg text-white"></div>
                      </div>
                      <h4 className="text-lg font-semibold text-[var(--primary-color)] capitalize">
                        {field === 'qfb' ? 'QFB' : field}
                      </h4>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-medium text-[var(--text-primary)] mb-2">{caseStudy.titulo}</h5>
                      </div>
                      
                      <div className="bg-blue-50 rounded-lg p-3">
                        <h6 className="font-medium text-blue-800 mb-1 text-sm">Contexto del caso:</h6>
                        <p className="text-sm text-blue-700">{caseStudy.contexto}</p>
                      </div>
                      
                      <div className="bg-green-50 rounded-lg p-3">
                        <h6 className="font-medium text-green-800 mb-1 text-sm">Relevancia del problema:</h6>
                        <p className="text-sm text-green-700">{caseStudy.relevancia}</p>
                      </div>
                      
                      <div className="bg-orange-50 rounded-lg p-3">
                        <h6 className="font-medium text-orange-800 mb-1 text-sm">Características encontradas:</h6>
                        <p className="text-sm text-orange-700">{caseStudy.caracteristicas}</p>
                      </div>
                      
                      <div className="bg-purple-50 rounded-lg p-3">
                        <h6 className="font-medium text-purple-800 mb-1 text-sm">Medidas de acción:</h6>
                        <p className="text-sm text-purple-700">{caseStudy.medidas}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );

        case 'diseases':
          return (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-semibold mb-4 text-[var(--primary-color)]">Enfermedades asociadas</h3>
                <p className="text-[var(--text-secondary)] mb-6">
                  Enfermedades en humanos, plantas y animales relacionadas con alteraciones en esta fase del ciclo celular.
                </p>
              </div>
              
              <div className="grid gap-6">
                {moduleInfo.diseases.map((disease, index) => (
                  <div key={index} className="card">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-red-500 flex items-center justify-center flex-shrink-0">
                        <div className="icon-alert-triangle text-xl text-white"></div>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-[var(--text-primary)] mb-1">{disease.nombre}</h4>
                        <span className="text-sm font-medium text-red-600 bg-red-100 px-2 py-1 rounded">{disease.tipo}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-blue-50 rounded-lg p-4">
                        <h6 className="font-medium text-blue-800 mb-2 text-sm">Descripción:</h6>
                        <p className="text-sm text-blue-700">{disease.descripcion}</p>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-orange-50 rounded-lg p-3">
                          <h6 className="font-medium text-orange-800 mb-2 text-sm">Causas:</h6>
                          <p className="text-sm text-orange-700">{disease.causas}</p>
                        </div>
                        
                        <div className="bg-purple-50 rounded-lg p-3">
                          <h6 className="font-medium text-purple-800 mb-2 text-sm">Síntomas:</h6>
                          <p className="text-sm text-purple-700">{disease.sintomas}</p>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-green-50 rounded-lg p-3">
                          <h6 className="font-medium text-green-800 mb-2 text-sm">Pronóstico:</h6>
                          <p className="text-sm text-green-700">{disease.pronostico}</p>
                        </div>
                        
                        <div className="bg-indigo-50 rounded-lg p-3">
                          <h6 className="font-medium text-indigo-800 mb-2 text-sm">Epidemiología:</h6>
                          <p className="text-sm text-indigo-700">{disease.epidemiologia}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );

        default:
          return null;
      }
    };

    // Orden de módulos para navegación
    const moduleOrder = ['g1', 's', 'g2', 'mitosis', 'citocinesis', 'g0'];
    const currentIndex = moduleOrder.indexOf(moduleId);
    const nextModuleId = currentIndex < moduleOrder.length - 1 ? moduleOrder[currentIndex + 1] : null;
    const prevModuleId = currentIndex > 0 ? moduleOrder[currentIndex - 1] : null;

    return (
      <div className="max-w-6xl mx-auto px-4 py-8" data-name="module-detail" data-file="components/ModuleDetailPage.js">
        <div className="mb-6">
          <button 
            onClick={() => onNavigate('modules')}
            className="btn-secondary flex items-center gap-2 mb-4"
          >
            <div className="icon-arrow-left text-lg"></div>
            Volver a Módulos
          </button>
          
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-16 h-16 rounded-lg ${moduleInfo.color} flex items-center justify-center`}>
              <div className={`icon-${moduleInfo.icon} text-2xl text-white`}></div>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[var(--text-primary)]">{moduleInfo.title}</h1>
              <p className="text-lg text-[var(--text-secondary)]">{moduleInfo.subtitle}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeSection === section.id
                  ? 'bg-[var(--primary-color)] text-white'
                  : 'bg-white text-[var(--text-secondary)] hover:bg-[var(--secondary-color)]'
              }`}
            >
              <div className={`icon-${section.icon} text-sm`}></div>
              {section.title}
            </button>
          ))}
        </div>

        {renderSection()}
        
        {/* Navegación entre módulos */}
        <div className="mt-8 pt-6 border-t border-[var(--border-color)]">
          <div className="flex justify-between items-center">
            <div className="flex-1">
              {prevModuleId && (
                <button
                  onClick={() => onNavigate('module-detail', prevModuleId)}
                  className="btn-secondary flex items-center gap-2"
                >
                  <div className="icon-arrow-left text-lg"></div>
                  Módulo anterior
                </button>
              )}
            </div>
            
            <div className="flex-1 text-center">
              <button
                onClick={() => onNavigate('modules')}
                className="btn-secondary flex items-center gap-2 mx-auto"
              >
                <div className="icon-grid-3x3 text-lg"></div>
                Ver todos los módulos
              </button>
            </div>
            
            <div className="flex-1 text-right">
              {nextModuleId ? (
                <button
                  onClick={() => onNavigate('module-detail', nextModuleId)}
                  className="btn-primary flex items-center gap-2 ml-auto"
                >
                  Siguiente módulo
                  <div className="icon-arrow-right text-lg"></div>
                </button>
              ) : (
                <button
                  onClick={() => onNavigate('welcome')}
                  className="btn-primary flex items-center gap-2 ml-auto"
                >
                  Completar ciclo
                  <div className="icon-check-circle text-lg"></div>
                </button>
              )}
            </div>
          </div>
          
          {/* Indicador de progreso */}
          <div className="mt-4">
            <div className="flex items-center justify-center gap-2">
              {moduleOrder.map((modId, index) => (
                <div key={modId} className="flex items-center">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      index <= currentIndex 
                        ? 'bg-[var(--primary-color)]' 
                        : 'bg-gray-300'
                    }`}
                  ></div>
                  {index < moduleOrder.length - 1 && (
                    <div className={`w-8 h-0.5 ${
                      index < currentIndex 
                        ? 'bg-[var(--primary-color)]' 
                        : 'bg-gray-300'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-[var(--text-secondary)] mt-2">
              Módulo {currentIndex + 1} de {moduleOrder.length}
            </p>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ModuleDetailPage component error:', error);
    return null;
  }
}
