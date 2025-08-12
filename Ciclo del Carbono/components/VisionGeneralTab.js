function VisionGeneralTab({ topic }) {
  const getTopicData = (topicId) => {
    const data = {
      'fotosintesis-oxigenica': {
        descripcion: 'Proceso metabólico mediante el cual las plantas, algas y cianobacterias capturan energía lumínica para convertir CO₂ y H₂O en glucosa, liberando O₂ como subproducto.',
        duracion: 'Continuo durante las horas de luz',
        organismos: 'Plantas superiores, algas, cianobacterias',
        lugar_celular: 'Cloroplastos (tilacoides y estroma)',
        balance_carbono: 'Fijación global: ~120 Pg C/año terrestre, ~50 Pg C/año oceánica',
        balance_energetico: 'Endergónico (+686 kcal/mol)',
        condiciones_redox: 'Reducción del CO₂, oxidación del H₂O',
        balance_estequiometrico: '6CO₂ + 6H₂O + luz → C₆H₁₂O₆ + 6O₂',
        importancia_ecologica: 'Base de todas las cadenas alimentarias, produce 99% del O₂ atmosférico, principal sumidero de CO₂ global, mantiene el equilibrio atmosférico, sustenta la vida aerobia en la Tierra.',
        factores_inhibitorios: 'Baja intensidad lumínica, temperaturas extremas (<5°C o >45°C), déficit hídrico, concentraciones altas de O₂ (fotorrespiración), contaminación atmosférica (SO₂, O₃), deficiencias nutricionales (N, P, Fe, Mg).',
        interacciones_bioquimicas: 'Acoplado con respiración celular (ciclo C-O₂), ciclo del nitrógeno (asimilación de NO₃⁻/NH₄⁺), ciclo del fósforo (ATP/ADP), ciclo del azufre (síntesis de aminoácidos), ciclo del agua (transpiración).'
      },
      'fotosintesis-anoxigenica': {
        descripcion: 'Proceso fotosintético que no produce oxígeno, utiliza donadores de electrones como H₂S, H₂ o compuestos orgánicos en lugar de agua.',
        duracion: 'Continuo en presencia de luz',
        organismos: 'Bacterias púrpuras del azufre, bacterias verdes del azufre',
        lugar_celular: 'Cromatóforos, clorosomas',
        balance_carbono: 'Fijación estimada: ~0.1-0.5 Pg C/año en ambientes especializados',
        balance_energetico: 'Endergónico (variable según donador)',
        condiciones_redox: 'Reducción del CO₂, oxidación de H₂S o compuestos orgánicos',
        balance_estequiometrico: 'CO₂ + 2H₂S + luz → (CH₂O) + H₂O + 2S',
        importancia_ecologica: 'Colonización de nichos anóxicos extremos, reciclaje de azufre en sedimentos, base de ecosistemas quimiosintéticos, precursor evolutivo de fotosíntesis oxigénica, mantiene productividad en ambientes sin O₂.',
        factores_inhibitorios: 'Presencia de oxígeno molecular, agotamiento de H₂S/donadores, competencia con bacterias sulfato-reductoras, pH extremos (<4 o >9), temperaturas fuera del rango óptimo (15-45°C), toxicidad por metales pesados.',
        interacciones_bioquimicas: 'Acoplado con ciclo del azufre (oxidación H₂S→S⁰→SO₄²⁻), ciclo del hierro (oxidación Fe²⁺), respiración anaerobia (competencia por sustratos), metanogénesis (ambientes reductores), ciclo del nitrógeno (fijación de N₂ en algunas especies).'
      },
      'respiracion-aerobia': {
        descripcion: 'Proceso catabólico que oxida completamente la glucosa en presencia de oxígeno para generar ATP, CO₂ y H₂O.',
        duracion: 'Continuo',
        organismos: 'Organismos aerobios (plantas, animales, hongos, bacterias)',
        lugar_celular: 'Mitocondrias (citoplasma, matriz mitocondrial)',
        balance_carbono: 'Emisión global: ~60 Pg C/año (respiración autótrofa), ~60 Pg C/año (respiración heterótrofa)',
        balance_energetico: 'Exergónico (-686 kcal/mol)',
        condiciones_redox: 'Oxidación de glucosa, reducción del O₂',
        balance_estequiometrico: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 36-38 ATP',
        importancia_ecologica: 'Motor del reciclaje de carbono orgánico, liberación de nutrientes minerales, mantenimiento del equilibrio C-O₂ atmosférico, base energética de ecosistemas, descomposición de materia orgánica, regulación de pH en suelos y aguas.',
        factores_inhibitorios: 'Hipoxia/anoxia, temperaturas extremas (<0°C o >50°C), pH extremos (<5 o >9), inhibidores metabólicos (cianuro, monóxido de carbono), contaminantes orgánicos, desbalances nutricionales, estrés osmótico.',
        interacciones_bioquimicas: 'Balanceado con fotosíntesis (ciclo C-O₂), acoplado al ciclo del nitrógeno (mineralización de N orgánico), ciclo del fósforo (liberación de PO₄³⁻), ciclo del azufre (mineralización de S orgánico), ciclo hidrológico (producción de H₂O metabólica).'
      },
      'respiracion-anaerobia': {
        descripcion: 'Proceso respiratorio que utiliza aceptores de electrones distintos al oxígeno (NO₃⁻, SO₄²⁻, CO₂) para la oxidación de sustratos orgánicos.',
        duracion: 'Continuo en ambientes anóxicos',
        organismos: 'Bacterias anaerobias facultativas y obligadas',
        lugar_celular: 'Membrana celular, citoplasma',
        balance_carbono: 'Emisión estimada: ~15-20 Pg C/año (sedimentos marinos), ~5-10 Pg C/año (suelos anóxicos)',
        balance_energetico: 'Exergónico (menor rendimiento que respiración aerobia)',
        condiciones_redox: 'Oxidación de sustratos orgánicos, reducción de aceptores alternativos',
        balance_estequiometrico: 'C₆H₁₂O₆ + 6NO₃⁻ → 6CO₂ + 6H₂O + 3N₂ + ATP',
        importancia_ecologica: 'Reciclaje de C en ambientes anóxicos, desnitrificación (pérdida de N), sulfato-reducción (producción H₂S), mantenimiento de cadenas tróficas anaerobias, detoxificación de compuestos orgánicos, regulación redox en sedimentos.',
        factores_inhibitorios: 'Presencia de oxígeno (inhibición competitiva), agotamiento de aceptores de electrones, pH extremos, acumulación de productos tóxicos (H₂S, NH₃), temperaturas extremas, competencia microbiana interespecífica.',
        interacciones_bioquimicas: 'Ciclo del nitrógeno (desnitrificación NO₃⁻→N₂, producción N₂O), ciclo del azufre (sulfato-reducción, producción H₂S), ciclo del hierro (reducción Fe³⁺→Fe²⁺), metanogénesis (competencia por sustratos), fermentación (producción de ácidos orgánicos).'
      },
      'quimiosintesis': {
        descripcion: 'Proceso autótrofo que utiliza energía química de la oxidación de compuestos inorgánicos para fijar CO₂ y sintetizar compuestos orgánicos.',
        duracion: 'Continuo en presencia de sustratos químicos',
        organismos: 'Bacterias quimioautótrofas, arqueas',
        lugar_celular: 'Membrana celular, citoplasma',
        balance_carbono: 'Fijación estimada: ~0.5-1.0 Pg C/año (fuentes hidrotermales), ~0.1-0.3 Pg C/año (suelos)',
        balance_energetico: 'Exergónico en oxidación, endergónico en fijación',
        condiciones_redox: 'Oxidación de NH₃, H₂S, Fe²⁺, etc.',
        balance_estequiometrico: 'NH₃ + O₂ + CO₂ → NO₂⁻ + H₂O + (CH₂O)',
        importancia_ecologica: 'Base de ecosistemas independientes de luz solar, reciclaje de elementos inorgánicos, soporte de biodiversidad en ambientes extremos, nitrificación en suelos (disponibilidad de NO₃⁻), oxidación de contaminantes, estabilización de pH.',
        factores_inhibitorios: 'Agotamiento de sustratos inorgánicos, inhibición por productos (NO₂⁻ tóxico), competencia con organismos heterótrofos, pH extremos, temperaturas fuera del rango óptimo, presencia de inhibidores metabólicos.',
        interacciones_bioquimicas: 'Ciclo del nitrógeno (nitrificación NH₃→NO₂⁻→NO₃⁻), ciclo del azufre (oxidación H₂S→SO₄²⁻), ciclo del hierro (oxidación Fe²⁺→Fe³⁺), ciclo del carbono (fijación autótrofa de CO₂), respiración aerobia (consumo de O₂), fotosíntesis (competencia por CO₂).'
      },
      'metanogenesis': {
        descripcion: 'Proceso anaerobio mediante el cual las arqueas metanogénicas producen metano a partir de CO₂, acetato u otros sustratos orgánicos.',
        duracion: 'Continuo en ambientes anaerobios',
        organismos: 'Arqueas metanogénicas',
        lugar_celular: 'Citoplasma, membrana celular',
        balance_carbono: 'Producción global: ~0.6 Pg C/año (humedales), ~0.1 Pg C/año (rumiantes), ~0.05 Pg C/año (arrozales)',
        balance_energetico: 'Exergónico (bajo rendimiento energético)',
        condiciones_redox: 'Reducción extrema del carbono',
        balance_estequiometrico: 'CO₂ + 4H₂ → CH₄ + 2H₂O',
        importancia_ecologica: 'Reciclaje final de C orgánico en ambientes anóxicos, fuente principal de CH₄ atmosférico, regulación de pH en sedimentos, eliminación de H₂ (sintrofía), soporte energético en ecosistemas anóxicos, contribución al efecto invernadero.',
        factores_inhibitorios: 'Presencia de oxígeno, concentraciones altas de SO₄²⁻ (competencia), pH extremos (<6 o >8), temperaturas extremas, presencia de antibióticos/biocidas, acumulación de ácidos grasos volátiles, salinidad extrema.',
        interacciones_bioquimicas: 'Acoplado con fermentación (consumo de acetato, H₂), competencia con sulfato-reducción, sintrofía con bacterias acetogénicas, ciclo del carbono (producción CH₄), transferencia interespecífica de H₂, respiración anaerobia (secuencia redox).'
      },
      'metanotrofia': {
        descripcion: 'Proceso mediante el cual las bacterias metanotróficas oxidan metano como fuente de carbono y energía.',
        duracion: 'Continuo en presencia de CH₄ y O₂',
        organismos: 'Bacterias metanotróficas',
        lugar_celular: 'Membranas intracitoplásmicas, citoplasma',
        balance_carbono: 'Oxidación estimada: ~0.3-0.5 Pg C/año (filtro biológico de CH₄)',
        balance_energetico: 'Exergónico',
        condiciones_redox: 'Oxidación del metano',
        balance_estequiometrico: 'CH₄ + 2O₂ → CO₂ + 2H₂O',
        importancia_ecologica: 'Filtro biológico principal del CH₄ atmosférico, reducción del potencial de calentamiento global, reciclaje de C en interfaces óxico-anóxicas, base de redes tróficas especializadas, regulación de emisiones de CH₄ en ecosistemas.',
        factores_inhibitorios: 'Limitación de O₂ o CH₄, competencia con bacterias nitrificantes (por MMO), inhibición por NH₄⁺, pH extremos, temperaturas extremas, presencia de metales pesados, contaminación por hidrocarburos.',
        interacciones_bioquimicas: 'Acoplado con metanogénesis (oxidación-reducción CH₄), competencia con nitrificación (por enzima MMO), ciclo del nitrógeno (co-oxidación NH₃), respiración aerobia (consumo O₂), fotosíntesis (en interfaces acuáticas), ciclo del azufre (ambientes marinos).'
      },
      'vias-alternativas': {
        descripcion: 'Rutas metabólicas alternativas para la fijación de carbono, como la vía del acetil-CoA, 3-hidroxipropionato, y otras vías presentes en microorganismos.',
        duracion: 'Variable según el organismo y condiciones',
        organismos: 'Bacterias y arqueas especializadas',
        lugar_celular: 'Citoplasma, compartimentos especializados',
        balance_carbono: 'Fijación estimada: ~0.1-0.2 Pg C/año (ambientes extremos y especializados)',
        balance_energetico: 'Variable según la vía específica',
        condiciones_redox: 'Diversos estados redox según la ruta',
        balance_estequiometrico: '2CO₂ + 4H₂ → Acetil-CoA + 2H₂O',
        importancia_ecologica: 'Fijación de C en condiciones extremas donde Calvin no funciona, soporte de ecosistemas primordiales, diversificación metabólica, colonización de nichos especializados, evolución temprana de autotrofía, resistencia a condiciones adversas.',
        factores_inhibitorios: 'Limitación de cofactores específicos (biotina, B₁₂), pH extremos, temperaturas fuera del rango óptimo, inhibición por O₂ (vías anaerobias), agotamiento de donadores de electrones, competencia con vías convencionales.',
        interacciones_bioquimicas: 'Complementarias al ciclo de Calvin, acopladas con respiración anaerobia, integradas con ciclos de azufre y hierro, interacción con metanogénesis, fermentación (producción de precursores), quimiosíntesis (fuente de energía reductora).'
      }
    };
    return data[topicId] || data['fotosintesis-oxigenica'];
  };

  try {
    const topicData = getTopicData(topic);

    const infoSections = [
      { label: 'Descripción', value: topicData.descripcion, icon: 'info' },
      { label: 'Duración', value: topicData.duracion, icon: 'clock' },
      { label: 'Organismos', value: topicData.organismos, icon: 'users' },
      { label: 'Lugar Celular', value: topicData.lugar_celular, icon: 'map-pin' },
      { label: 'Balance de Carbono Anual', value: topicData.balance_carbono, icon: 'scale' },
      { label: 'Balance Energético', value: topicData.balance_energetico, icon: 'zap' },
      { label: 'Condiciones Redox', value: topicData.condiciones_redox, icon: 'refresh-cw' },
      { label: 'Balance Estequiométrico', value: topicData.balance_estequiometrico, icon: 'formula', isFormula: true },
      { label: 'Importancia Ecológica', value: topicData.importancia_ecologica, icon: 'globe', isLarge: true },
      { label: 'Factores Inhibitorios', value: topicData.factores_inhibitorios, icon: 'alert-triangle', isLarge: true },
      { label: 'Interacciones Biogeoquímicas', value: topicData.interacciones_bioquimicas, icon: 'git-branch', isLarge: true }
    ];

    return React.createElement('div', {
      className: "space-y-6",
      'data-name': "vision-general-tab",
      'data-file': "components/VisionGeneralTab.js"
    },
      React.createElement('h2', {
        className: "text-2xl font-semibold text-[var(--text-primary)] mb-6"
      }, "Visión General del Proceso"),
      React.createElement('div', {
        className: "grid grid-cols-1 md:grid-cols-2 gap-4"
      },
        infoSections.map(function(section, index) {
          return React.createElement('div', {
            key: index,
            className: "bg-gray-50 rounded-lg p-4 border border-gray-200"
          },
            React.createElement('div', {
              className: "flex items-center gap-3 mb-2"
            },
              React.createElement('div', {
                className: "icon-" + section.icon + " text-lg text-[var(--primary-color)]"
              }),
              React.createElement('h3', {
                className: "font-semibold text-[var(--text-primary)]"
              }, section.label)
            ),
            React.createElement('div', {
              className: section.isFormula 
                ? "bg-blue-50 p-3 rounded border font-mono text-blue-800" 
                : section.isLarge 
                  ? "text-[var(--text-secondary)] leading-relaxed text-sm"
                  : "text-[var(--text-secondary)] leading-relaxed"
            }, section.value || 'No disponible')
          );
        })
      )
    );
  } catch (error) {
    console.error('VisionGeneralTab component error:', error);
    return React.createElement('div', {
      className: "text-center py-8 text-red-600"
    }, 'Error al cargar la visión general');
  }
}