function WelcomePage({ onNavigate, onShare }) {
  try {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8" data-name="welcome-page" data-file="components/WelcomePage.js">
        {/* Sección principal de bienvenida */}
        <div className="mb-12">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 flex-shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Círculo exterior */}
                <circle cx="50" cy="50" r="45" fill="none" stroke="#2563eb" strokeWidth="3"/>
                
                {/* Fase G1 */}
                <path d="M 50 5 A 45 45 0 0 1 86.6 25" fill="none" stroke="#3b82f6" strokeWidth="8" strokeLinecap="round"/>
                <text x="75" y="15" fontSize="8" fill="#3b82f6" fontWeight="bold">G1</text>
                
                {/* Fase S */}
                <path d="M 86.6 25 A 45 45 0 0 1 86.6 75" fill="none" stroke="#10b981" strokeWidth="8" strokeLinecap="round"/>
                <text x="90" y="52" fontSize="8" fill="#10b981" fontWeight="bold">S</text>
                
                {/* Fase G2 */}
                <path d="M 86.6 75 A 45 45 0 0 1 50 95" fill="none" stroke="#8b5cf6" strokeWidth="8" strokeLinecap="round"/>
                <text x="75" y="90" fontSize="8" fill="#8b5cf6" fontWeight="bold">G2</text>
                
                {/* Mitosis */}
                <path d="M 50 95 A 45 45 0 0 1 13.4 75" fill="none" stroke="#ef4444" strokeWidth="8" strokeLinecap="round"/>
                <text x="20" y="90" fontSize="8" fill="#ef4444" fontWeight="bold">M</text>
                
                {/* Citocinesis */}
                <path d="M 13.4 75 A 45 45 0 0 1 13.4 25" fill="none" stroke="#f97316" strokeWidth="8" strokeLinecap="round"/>
                <text x="5" y="52" fontSize="8" fill="#f97316" fontWeight="bold">C</text>
                
                {/* Completar el círculo */}
                <path d="M 13.4 25 A 45 45 0 0 1 50 5" fill="none" stroke="#6b7280" strokeWidth="8" strokeLinecap="round"/>
                <text x="20" y="15" fontSize="8" fill="#6b7280" fontWeight="bold">G0</text>
                
                {/* Centro con cromosomas */}
                <circle cx="50" cy="50" r="15" fill="#f1f5f9" stroke="#64748b" strokeWidth="1"/>
                <path d="M 45 45 Q 50 40 55 45 Q 50 50 45 45" fill="#2563eb"/>
                <path d="M 45 55 Q 50 60 55 55 Q 50 50 45 55" fill="#2563eb"/>
                
                {/* Checkpoints */}
                <circle cx="68" cy="18" r="2" fill="#dc2626"/>
                <circle cx="88" cy="50" r="2" fill="#dc2626"/>
                <circle cx="68" cy="82" r="2" fill="#dc2626"/>
              </svg>
            </div>
            <div className="flex-1">
              <h1 className="text-5xl font-bold text-[var(--text-primary)] mb-4">Ciclo celular</h1>
              <p className="text-xl text-[var(--text-secondary)] leading-relaxed mb-8">Una plataforma educativa interactiva diseñada para estudiantes que cursan el Módulo Procesos Celulares Fundamentales y que desean dominar los conceptos fundamentales del ciclo celular.</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onShare}
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <div className="icon-share-2 text-lg"></div>
              Compartir app
            </button>
            <button 
              onClick={() => onNavigate('introduction')}
              className="btn-primary flex items-center justify-center gap-2"
            >
              Comenzar aprendizaje
              <div className="icon-arrow-right text-lg"></div>
            </button>
          </div>
        </div>

        {/* Acerca de la aplicación */}
        <div className="card mb-8">
          <h2 className="text-3xl font-bold text-[var(--primary-color)] mb-6">Acerca de la aplicación</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">Descripción</h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">Esta plataforma educativa combina contenido teórico con ejercicios interactivos, estudios de casos reales y análisis crítico para proporcionar una experiencia de aprendizaje integral y significativa.</p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">Características principales</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-[var(--secondary-color)] rounded-lg p-4">
                  <h4 className="font-medium text-[var(--text-primary)] mb-2">Contenido especializado</h4>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Módulos detallados para cada fase del ciclo celular con información molecular actualizada
                  </p>
                </div>
                <div className="bg-[var(--secondary-color)] rounded-lg p-4">
                  <h4 className="font-medium text-[var(--text-primary)] mb-2">Casos clínicos</h4>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Estudios de casos reales para diferentes carreras profesionales
                  </p>
                </div>
                <div className="bg-[var(--secondary-color)] rounded-lg p-4">
                  <h4 className="font-medium text-[var(--text-primary)] mb-2">Ejercicios interactivos</h4>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Evaluaciones con retroalimentación inmediata para reforzar el aprendizaje
                  </p>
                </div>
                <div className="bg-[var(--secondary-color)] rounded-lg p-4">
                  <h4 className="font-medium text-[var(--text-primary)] mb-2">Pensamiento crítico</h4>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Preguntas abiertas evaluadas por IA para desarrollar análisis profundo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <WelcomePageGuide />
        <WelcomePageCredits />
      </div>
    );
  } catch (error) {
    console.error('WelcomePage component error:', error);
    return null;
  }
}
