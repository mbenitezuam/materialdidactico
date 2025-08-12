function IntroductionPage({ onNavigate }) {
  try {
    const [selectedCheckpoint, setSelectedCheckpoint] = React.useState(null);

    const checkpointData = {
      'g1s': {
        name: 'Checkpoint G1/S (Punto de Restricción)',
        description: 'También conocido como punto de restricción, es el checkpoint más importante del ciclo celular. Evalúa si las condiciones son apropiadas para iniciar la replicación del ADN.',
        proteins: 'p53, Rb, CDK4/6, ciclina D, p21, p27, ATM, ATR',
        conditions: 'Integridad del ADN, disponibilidad de factores de crecimiento, tamaño celular adecuado, disponibilidad de nutrientes',
        consequences: 'Si se detectan problemas: activación de p53 → síntesis de p21 → inhibición de CDK → arrestó en G1 → reparación o apoptosis'
      },
      'g2m': {
        name: 'Checkpoint G2/M',
        description: 'Verifica que la replicación del ADN se haya completado correctamente y que no existan daños antes de permitir la entrada en mitosis.',
        proteins: 'ATM, ATR, Chk1, Chk2, p53, Wee1, Cdc25, ciclina B-CDK1',
        conditions: 'Replicación completa del ADN, ausencia de daños al ADN, duplicación correcta del centrosoma',
        consequences: 'Si hay problemas: activación de ATM/ATR → fosforilación de Chk1/2 → inhibición de Cdc25 → CDK1 permanece inactivo → arrestó en G2'
      },
      'm': {
        name: 'Checkpoint del Huso (Spindle Assembly Checkpoint)',
        description: 'Asegura que todos los cromosomas estén correctamente unidos al huso mitótico antes de permitir la separación de cromátidas hermanas.',
        proteins: 'Mad2, BubR1, Bub1, Bub3, APC/C, separasa, securina',
        conditions: 'Todos los cinetocoros unidos a microtúbulos, tensión apropiada en cinetocoros, huso bipolar formado',
        consequences: 'Cromosomas no unidos → señal de "espera" → inhibición de APC/C → securina protege cohesinas → no hay separación hasta que todo esté correcto'
      }
    };

    const phases = [
      {
        phase: 'G1 (Gap 1)',
        processes: 'Síntesis de proteínas ribosómicas, enzimas para replicación, crecimiento celular, acumulación de ciclinas D',
        objective: 'Preparar la célula para la replicación del ADN mediante crecimiento y síntesis de componentes necesarios'
      },
      {
        phase: 'S (Síntesis)',
        processes: 'Replicación del ADN, síntesis de histonas, formación de cohesinas, sistemas de reparación activos',
        objective: 'Duplicar fielmente el material genético manteniendo la estabilidad cromosómica'
      },
      {
        phase: 'G2 (Gap 2)',
        processes: 'Síntesis de tubulinas, acumulación de ciclina B, maduración del centrosoma, síntesis de reguladores mitóticos',
        objective: 'Preparar la célula para la mitosis mediante síntesis del aparato de división y control de calidad'
      },
      {
        phase: 'Mitosis',
        processes: 'Condensación cromosómica, ensamblaje del huso, segregación de cromosomas, desintegración de la envoltura nuclear',
        objective: 'Distribuir equitativamente las cromátidas hermanas entre dos núcleos hijos'
      },
      {
        phase: 'Citocinesis',
        processes: 'Formación del anillo contráctil, división del citoplasma, distribución de organelos, formación de membranas',
        objective: 'Dividir físicamente el citoplasma completando la formación de dos células independientes'
      },
      {
        phase: 'G0 (Quiescencia)',
        processes: 'Metabolismo de mantenimiento, funciones especializadas, respuesta a señales externas',
        objective: 'Mantener funciones celulares especializadas conservando energía hasta recibir señales de reactivación'
      }
    ];

    return (
      <div className="max-w-6xl mx-auto px-4 py-8" data-name="introduction-page" data-file="components/IntroductionPage.js">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
            Introducción al ciclo celular
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-3xl mx-auto">
            Comprende los fundamentos del proceso más importante para la vida: la división celular y sus mecanismos de control
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="card">
            <h2 className="text-2xl font-semibold mb-4 text-[var(--primary-color)]">
              ¿Qué es el ciclo celular?
            </h2>
            <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
              El ciclo celular es una secuencia ordenada y altamente regulada de eventos moleculares que culmina en la división de una célula madre en dos células hijas genéticamente idénticas. Este proceso fundamental es esencial para el crecimiento, desarrollo, reparación tisular y mantenimiento de todos los organismos vivos.
            </p>
            <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
              La duración del ciclo varía enormemente: desde 8-10 minutos en embriones tempranos hasta varios años en células altamente diferenciadas. Esta variabilidad refleja las diferentes necesidades fisiológicas y los complejos mecanismos de control que aseguran la división celular solo cuando es apropiado.
            </p>
            <div className="bg-[var(--secondary-color)] rounded-lg p-4">
              <h3 className="font-semibold text-[var(--text-primary)] mb-2">Características clave:</h3>
              <ul className="text-sm text-[var(--text-secondary)] space-y-1">
                <li>• Proceso altamente conservado evolutivamente</li>
                <li>• Regulado por checkpoints de control de calidad</li>
                <li>• Coordina crecimiento celular con división</li>
                <li>• Responde a señales internas y externas</li>
              </ul>
            </div>
          </div>

          <div className="card">
            <h2 className="text-2xl font-semibold mb-4 text-[var(--primary-color)]">
              Regulación molecular
            </h2>
            <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
              El ciclo celular está controlado por un sistema de regulación molecular basado en complejos ciclina-CDK (quinasas dependientes de ciclinas) que actúan como interruptores moleculares, activándose y desactivándose en momentos específicos.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--accent-color)] bg-opacity-10 flex items-center justify-center">
                  <div className="icon-dna text-sm text-[var(--accent-color)]"></div>
                </div>
                <div>
                  <h4 className="font-medium text-[var(--text-primary)]">Complejos ciclina-CDK</h4>
                  <p className="text-sm text-[var(--text-secondary)]">Motores moleculares que impulsan la progresión del ciclo</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--primary-color)] bg-opacity-10 flex items-center justify-center">
                  <div className="icon-shield-check text-sm text-[var(--primary-color)]"></div>
                </div>
                <div>
                  <h4 className="font-medium text-[var(--text-primary)]">Checkpoints de control</h4>
                  <p className="text-sm text-[var(--text-secondary)]">Sistemas de vigilancia que detectan errores</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500 bg-opacity-10 flex items-center justify-center">
                  <div className="icon-activity text-sm text-orange-500"></div>
                </div>
                <div>
                  <h4 className="font-medium text-[var(--text-primary)]">Señales externas</h4>
                  <p className="text-sm text-[var(--text-secondary)]">Factores de crecimiento y señales ambientales</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-[var(--primary-color)]">
            Fases del ciclo celular y sus procesos moleculares
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[var(--secondary-color)]">
                  <th className="border border-[var(--border-color)] p-4 text-left font-semibold">Fase del ciclo</th>
                  <th className="border border-[var(--border-color)] p-4 text-left font-semibold">Procesos moleculares</th>
                  <th className="border border-[var(--border-color)] p-4 text-left font-semibold">Objetivo fisiológico</th>
                </tr>
              </thead>
              <tbody>
                {phases.map((phase, index) => (
                  <tr key={index} className="hover:bg-[var(--secondary-color)]">
                    <td className="border border-[var(--border-color)] p-4 font-medium text-[var(--primary-color)]">
                      {phase.phase}
                    </td>
                    <td className="border border-[var(--border-color)] p-4 text-sm text-[var(--text-secondary)]">
                      {phase.processes}
                    </td>
                    <td className="border border-[var(--border-color)] p-4 text-sm text-[var(--text-secondary)]">
                      {phase.objective}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-[var(--primary-color)]">
            Puntos de control (checkpoints)
          </h2>
          <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
            Los checkpoints son mecanismos de control de calidad que detectan problemas y detienen la progresión del ciclo hasta que se resuelvan. Haz clic en cada checkpoint para ver información detallada.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <button 
              onClick={() => setSelectedCheckpoint('g1s')}
              className="text-center p-4 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
            >
              <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mx-auto mb-3">
                <div className="icon-shield-check text-xl text-red-600"></div>
              </div>
              <h3 className="font-medium mb-2">Checkpoint G1/S</h3>
              <p className="text-sm text-[var(--text-secondary)]">Verifica condiciones para replicación</p>
            </button>
            <button 
              onClick={() => setSelectedCheckpoint('g2m')}
              className="text-center p-4 rounded-lg hover:bg-yellow-50 transition-colors cursor-pointer"
            >
              <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center mx-auto mb-3">
                <div className="icon-shield-check text-xl text-yellow-600"></div>
              </div>
              <h3 className="font-medium mb-2">Checkpoint G2/M</h3>
              <p className="text-sm text-[var(--text-secondary)]">Confirma replicación completa</p>
            </button>
            <button 
              onClick={() => setSelectedCheckpoint('m')}
              className="text-center p-4 rounded-lg hover:bg-green-50 transition-colors cursor-pointer"
            >
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mx-auto mb-3">
                <div className="icon-shield-check text-xl text-green-600"></div>
              </div>
              <h3 className="font-medium mb-2">Checkpoint del huso</h3>
              <p className="text-sm text-[var(--text-secondary)]">Asegura división correcta</p>
            </button>
          </div>
          
          {selectedCheckpoint && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-lg font-semibold text-blue-800">{checkpointData[selectedCheckpoint].name}</h4>
                <button 
                  onClick={() => setSelectedCheckpoint(null)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <div className="icon-x text-lg"></div>
                </button>
              </div>
              <p className="text-blue-700 mb-4">{checkpointData[selectedCheckpoint].description}</p>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <h5 className="font-medium text-blue-800 mb-2">Proteínas clave:</h5>
                  <p className="text-sm text-blue-600">{checkpointData[selectedCheckpoint].proteins}</p>
                </div>
                <div>
                  <h5 className="font-medium text-blue-800 mb-2">Condiciones evaluadas:</h5>
                  <p className="text-sm text-blue-600">{checkpointData[selectedCheckpoint].conditions}</p>
                </div>
                <div>
                  <h5 className="font-medium text-blue-800 mb-2">Consecuencias de activación:</h5>
                  <p className="text-sm text-blue-600">{checkpointData[selectedCheckpoint].consequences}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="card mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-[var(--primary-color)]">
            Aplicación en la práctica profesional
          </h2>
          <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
            El conocimiento del ciclo celular es fundamental en múltiples disciplinas profesionales, desde el diagnóstico y tratamiento de enfermedades hasta el desarrollo de nuevas tecnologías y terapias.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[var(--secondary-color)] rounded-lg p-4">
              <h4 className="font-semibold text-[var(--text-primary)] mb-2">Medicina</h4>
              <p className="text-xs text-[var(--text-secondary)]">Diagnóstico oncológico mediante análisis de proliferación celular, desarrollo de terapias dirigidas contra checkpoints, medicina regenerativa con células madre, y comprensión de enfermedades genéticas que afectan la división celular.</p>
            </div>
            <div className="bg-[var(--secondary-color)] rounded-lg p-4">
              <h4 className="font-semibold text-[var(--text-primary)] mb-2">Veterinaria</h4>
              <p className="text-xs text-[var(--text-secondary)]">Patología comparada de tumores en animales, técnicas de reproducción asistida, mejoramiento genético animal, diagnóstico de malformaciones congénitas, y desarrollo de modelos animales para investigación biomédica.</p>
            </div>
            <div className="bg-[var(--secondary-color)] rounded-lg p-4">
              <h4 className="font-semibold text-[var(--text-primary)] mb-2">Agronomía</h4>
              <p className="text-xs text-[var(--text-secondary)]">Mejoramiento genético de cultivos mediante poliploidía, cultivo de tejidos vegetales in vitro, desarrollo de variedades resistentes a enfermedades, propagación clonal, y biotecnología aplicada a la agricultura.</p>
            </div>
            <div className="bg-[var(--secondary-color)] rounded-lg p-4">
              <h4 className="font-semibold text-[var(--text-primary)] mb-2">QFB</h4>
              <p className="text-xs text-[var(--text-secondary)]">Desarrollo de fármacos antitumorales dirigidos al ciclo celular, diseño de inhibidores de quinasas, biotecnología farmacéutica, control de calidad de productos biológicos, y desarrollo de biomarcadores diagnósticos.</p>
            </div>
            <div className="bg-[var(--secondary-color)] rounded-lg p-4">
              <h4 className="font-semibold text-[var(--text-primary)] mb-2">Estomatología</h4>
              <p className="text-xs text-[var(--text-secondary)]">Regeneración de tejidos periodontales, diagnóstico y tratamiento de cánceres orales, terapia con células madre para regeneración ósea, cicatrización de heridas orales, y desarrollo de biomateriales.</p>
            </div>
            <div className="bg-[var(--secondary-color)] rounded-lg p-4">
              <h4 className="font-semibold text-[var(--text-primary)] mb-2">Nutrición</h4>
              <p className="text-xs text-[var(--text-secondary)]">Papel de micronutrientes en la división celular, antioxidantes y protección del ADN, nutrición en pacientes oncológicos, suplementación durante embarazo para prevenir defectos del tubo neural, y nutrigenómica.</p>
            </div>
            <div className="bg-[var(--secondary-color)] rounded-lg p-4">
              <h4 className="font-semibold text-[var(--text-primary)] mb-2">Enfermería</h4>
              <p className="text-xs text-[var(--text-secondary)]">Cuidados especializados en pacientes oncológicos durante quimioterapia, manejo de efectos secundarios en tejidos de renovación rápida, educación sobre cicatrización de heridas, y seguimiento de pacientes con trastornos hematológicos.</p>
            </div>
            <div className="bg-[var(--secondary-color)] rounded-lg p-4">
              <h4 className="font-semibold text-[var(--text-primary)] mb-2">Biología</h4>
              <p className="text-xs text-[var(--text-secondary)]">Investigación básica sobre mecanismos de control del ciclo celular, desarrollo de modelos experimentales, biotecnología aplicada, conservación de especies mediante técnicas reproductivas, y estudios evolutivos de la división celular.</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button 
            onClick={() => onNavigate('modules')}
            className="btn-primary flex items-center justify-center gap-2 mx-auto"
          >
            Acceder a los módulos
            <div className="icon-arrow-right text-lg"></div>
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('IntroductionPage component error:', error);
    return null;
  }
}