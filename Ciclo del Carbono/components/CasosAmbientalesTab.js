function CasosAmbientalesTab({ topic }) {
  const [selectedEcosystem, setSelectedEcosystem] = React.useState('oceanico');
  
  try {
    const getEcosystemCases = (topicId) => {
      const casesData = {
        'fotosintesis-oxigenica': {
          oceanico: {
            title: 'Fitoplancton en el Golfo de México',
            description: 'Las diatomeas y dinoflagelados realizan fotosíntesis oxigénica en aguas superficiales, fijando CO₂ atmosférico y produciendo oxígeno.',
            process: 'El fitoplancton utiliza luz solar para convertir CO₂ disuelto + H₂O → glucosa + O₂, siendo responsable del 50% del oxígeno atmosférico.',
            problems: ['Acidificación oceánica reduce eficiencia fotosintética', 'Calentamiento global altera distribución del fitoplancton', 'Contaminación por nutrientes causa eutrofización'],
            impact: 'Reducción en la capacidad de fijación de CO₂ oceánico, disminuyendo el sumidero de carbono más grande del planeta.',
            examples: 'Florecimientos de Trichodesmium en el Caribe mexicano, productividad primaria en la Corriente de Yucatán'
          },
          estuarino: {
            title: 'Manglares de la Laguna de Términos, Campeche',
            description: 'Los manglares (Rhizophora, Avicennia) realizan fotosíntesis en condiciones salinas, almacenando grandes cantidades de carbono.',
            process: 'Fotosíntesis C3 adaptada a salinidad, con alta eficiencia en captura de CO₂ y almacenamiento en biomasa y sedimentos.',
            problems: ['Deforestación para acuacultura', 'Cambio en patrones de salinidad', 'Contaminación por hidrocarburos'],
            impact: 'Los manglares almacenan 3-4 veces más carbono que bosques terrestres. Su pérdida libera CO₂ almacenado durante siglos.',
            examples: 'Reserva de la Biosfera Ría Celestún, manglares de Sian Ka\'an, sistema lagunar Carmen-Pajonal-Machona'
          },
          humedales: {
            title: 'Humedales de Cuatro Ciénegas, Coahuila',
            description: 'Cianobacterias y plantas acuáticas endémicas realizan fotosíntesis en condiciones únicas de alta salinidad y oligotrofía.',
            process: 'Fotosíntesis oxigénica por estromatolitos vivos y plantas acuáticas especializadas en condiciones extremas.',
            problems: ['Sobreexplotación de acuíferos', 'Introducción de especies invasoras', 'Contaminación agrícola'],
            impact: 'Pérdida de ecosistemas únicos que funcionan como análogos de ambientes primordiales, afectando ciclos biogeoquímicos locales.',
            examples: 'Pozas azules con tapetes microbianos, Sporobolus airoides adaptado a salinidad, comunidades de Bacopa'
          },
          lagos: {
            title: 'Lago de Pátzcuaro, Michoacán',
            description: 'Fitoplancton y macrófitas acuáticas realizan fotosíntesis en este lago endorreico de alta montaña.',
            process: 'Fotosíntesis en gradientes de profundidad, con diferentes especies adaptadas a distintas intensidades lumínicas.',
            problems: ['Eutrofización por descargas urbanas', 'Introducción de especies exóticas', 'Reducción del nivel del agua'],
            impact: 'Alteración de la productividad primaria y cambios en la capacidad de secuestro de carbono del ecosistema lacustre.',
            examples: 'Proliferación de Eichhornia crassipes, comunidades de Chara, fitoplancton dominado por cianobacterias'
          },
          bosques: {
            title: 'Bosque de Coníferas de la Sierra Madre Occidental',
            description: 'Pinus, Abies y Pseudotsuga realizan fotosíntesis C3 eficiente en altitudes elevadas con temperaturas frías.',
            process: 'Fotosíntesis adaptada a bajas temperaturas y alta radiación UV, con acumulación de carbono en biomasa leñosa.',
            problems: ['Incendios forestales intensificados', 'Plagas por cambio climático', 'Deforestación ilegal'],
            impact: 'Los bosques templados almacenan 60% del carbono forestal de México. Su pérdida reduce significativamente el secuestro nacional.',
            examples: 'Bosques de Pinus hartwegii en el Pico de Orizaba, oyameles del Nevado de Toluca, bosques mixtos de Durango'
          },
          selvas: {
            title: 'Selva Lacandona, Chiapas',
            description: 'Diversidad extrema de plantas con fotosíntesis C3, desde dosel hasta sotobosque, en gradientes lumínicos complejos.',
            process: 'Fotosíntesis en múltiples estratos con adaptaciones específicas: plantas de sol en dosel, plantas de sombra en sotobosque.',
            problems: ['Deforestación para ganadería', 'Fragmentación del hábitat', 'Cambio climático y sequías'],
            impact: 'Las selvas tropicales fijan 30% del carbono terrestre global. Su pérdida acelera el cambio climático.',
            examples: 'Cecropia en claros de luz, epífitas en dosel, palmas del sotobosque, lianas trepadoras'
          },
          desiertos: {
            title: 'Desierto Sonorense, Sonora',
            description: 'Plantas CAM como cactáceas realizan fotosíntesis temporal separada para conservar agua en condiciones áridas.',
            process: 'Fotosíntesis CAM: apertura estomática nocturna, fijación de CO₂ como malato, liberación diurna para ciclo de Calvin.',
            problems: ['Intensificación de sequías', 'Desarrollo urbano', 'Especies invasoras'],
            impact: 'Los desiertos almacenan carbono principalmente en suelos. El cambio climático puede convertirlos en fuentes de CO₂.',
            examples: 'Carnegiea gigantea (saguaro), Fouquieria splendens (ocotillo), Larrea tridentata (gobernadora)'
          }
        },
        'fotosintesis-anoxigenica': {
          oceanico: {
            title: 'Bacterias Púrpuras del Azufre en Fuentes Hidrotermales del Golfo de California',
            description: 'Bacterias quimiosintéticas y fotosintéticas anoxigénicas prosperan en emanaciones de H₂S de dorsales oceánicas.',
            process: 'Fotosíntesis usando H₂S como donador de electrones: CO₂ + 2H₂S + luz → (CH₂O) + H₂O + 2S, sin producir oxígeno.',
            problems: ['Minería submarina potencial', 'Cambios en circulación oceánica', 'Acidificación oceánica'],
            impact: 'Estas bacterias son base de ecosistemas únicos independientes de la fotosíntesis solar, cruciales para la diversidad marina profunda.',
            examples: 'Cuenca de Guaymas, dorsal del Pacífico Oriental, comunidades de *Riftia pachyptila*'
          },
          estuarino: {
            title: 'Sedimentos Anóxicos de la Laguna Madre, Tamaulipas',
            description: 'Bacterias fotosintéticas anoxigénicas en sedimentos hipersalinos donde se agota el oxígeno.',
            process: 'Bacterias púrpuras utilizan compuestos orgánicos y H₂S en capas anóxicas iluminadas de sedimentos.',
            problems: ['Hipersalinización por evaporación', 'Contaminación por actividades petroleras', 'Alteración de flujos de agua'],
            impact: 'Cambios en estas comunidades afectan el reciclaje de nutrientes y la productividad del ecosistema estuarino.',
            examples: 'Tapetes microbianos estratificados, comunidades de *Chromatium*, bacterias verdes del azufre'
          },
          humedales: {
            title: 'Ciénegas de Lerma, Estado de México',
            description: 'Bacterias fotosintéticas en sedimentos anóxicos de humedales de alta montaña con aguas ricas en sulfatos.',
            process: 'Fotosíntesis anoxigénica en interfaces óxico-anóxicas donde la luz penetra sedimentos ricos en H₂S.',
            problems: ['Drenaje para agricultura', 'Contaminación urbana e industrial', 'Sobreexplotación de acuíferos'],
            impact: 'Pérdida de procesos biogeoquímicos únicos que contribuyen al reciclaje de azufre y carbono en ecosistemas de montaña.',
            examples: 'Bacterias púrpuras no del azufre, comunidades de *Rhodospirillum*, tapetes de cianobacterias'
          },
          lagos: {
            title: 'Lago Alchichica, Puebla (Maar Volcánico)',
            description: 'Lago salino-alcalino con comunidades de bacterias fotosintéticas anoxigénicas en zonas profundas.',
            process: 'Estratificación química permite fotosíntesis anoxigénica en capas profundas iluminadas pero sin oxígeno.',
            problems: ['Extracción de agua para riego', 'Cambio climático altera estratificación', 'Introducción de especies exóticas'],
            impact: 'Alteración de la estratificación química única que sostiene comunidades microbianas especializadas.',
            examples: 'Bacterias púrpuras del azufre en quimioclina, estromatolitos, comunidades halófilas'
          },
          bosques: {
            title: 'Suelos Anóxicos del Bosque Mesófilo de Veracruz',
            description: 'Bacterias fotosintéticas anoxigénicas en suelos encharcados permanentemente bajo dosel cerrado.',
            process: 'Fotosíntesis anoxigénica en micrositios iluminados de suelos saturados con compuestos orgánicos en descomposición.',
            problems: ['Deforestación y fragmentación', 'Cambio en patrones de precipitación', 'Conversión a pastizales'],
            impact: 'Pérdida de procesos microbianos únicos que contribuyen al reciclaje de carbono en suelos forestales.',
            examples: 'Bacterias púrpuras no del azufre en suelos, comunidades anaerobias facultativas'
          },
          selvas: {
            title: 'Cenotes de la Península de Yucatán',
            description: 'Bacterias fotosintéticas anoxigénicas en haloclines de cenotes donde agua dulce se encuentra con salada.',
            process: 'Fotosíntesis anoxigénica en gradientes químicos únicos de cenotes con H₂S y compuestos orgánicos.',
            problems: ['Contaminación por desarrollos turísticos', 'Sobreexplotación de acuíferos', 'Cambio climático'],
            impact: 'Los cenotes son ecosistemas únicos; su alteración afecta procesos biogeoquímicos especializados.',
            examples: 'Cenote Angelita con haloclines, comunidades de bacterias púrpuras, tapetes microbianos'
          },
          desiertos: {
            title: 'Salinas de Guerrero Negro, Baja California',
            description: 'Comunidades extremófilas de bacterias fotosintéticas en salinas hipersalinas del desierto costero.',
            process: 'Fotosíntesis anoxigénica en condiciones de salinidad extrema usando compuestos orgánicos como donadores.',
            problems: ['Intensificación de la evaporación', 'Contaminación industrial', 'Cambios en nivel del mar'],
            impact: 'Estos ecosistemas extremos son análogos de ambientes primordiales y su pérdida reduce la diversidad microbiana.',
            examples: '*Halobacterium salinarum*, bacterias púrpuras halófilas, comunidades de arqueas'
          }
        },
        'quimiosintesis': {
          oceanico: {
            title: 'Fuentes Hidrotermales de la Cuenca de Guaymas, Golfo de California',
            description: 'Bacterias quimiosintéticas oxidan H₂S en fuentes hidrotermales profundas del golfo.',
            process: 'Quimiosíntesis: H₂S + O₂ → S⁰ + H₂O + energía; CO₂ + energía → materia orgánica.',
            problems: ['Minería submarina potencial', 'Cambios en circulación oceánica', 'Acidificación'],
            impact: 'Las bacterias quimiosintéticas fijan CO₂ en ecosistemas independientes de la luz solar.',
            examples: '*Thiobacillus*, *Beggiatoa*, comunidades de bacterias del azufre en chimeneas hidrotermales'
          },
          estuarino: {
            title: 'Bacterias Nitrificantes en Sedimentos de la Bahía de Chetumal, Quintana Roo',
            description: 'Bacterias nitrificantes oxidan amoniaco en sedimentos ricos en materia orgánica.',
            process: 'Nitrificación: NH₃ → NO₂⁻ → NO₃⁻, obteniendo energía para fijar CO₂.',
            problems: ['Eutrofización por desarrollo turístico', 'Contaminación por aguas residuales', 'Sedimentación'],
            impact: 'La nitrificación produce NO₃⁻ que puede causar eutrofización y libera N₂O, gas de efecto invernadero.',
            examples: '*Nitrosomonas*, *Nitrobacter*, bacterias nitrificantes en sedimentos estuarinos'
          },
          humedales: {
            title: 'Bacterias del Hierro en Ciénegas de Cuatro Ciénegas, Coahuila',
            description: 'Bacterias quimiosintéticas oxidan hierro ferroso en manantiales ricos en minerales.',
            process: 'Oxidación del hierro: Fe²⁺ → Fe³⁺ + e⁻, usando la energía para fijar CO₂.',
            problems: ['Sobreexplotación de acuíferos', 'Contaminación agrícola', 'Introducción de especies exóticas'],
            impact: 'Las bacterias del hierro contribuyen a la precipitación mineral y fijación de carbono en ecosistemas únicos.',
            examples: '*Acidithiobacillus ferrooxidans*, *Leptospirillum*, bacterias oxidantes del hierro'
          },
          lagos: {
            title: 'Bacterias del Azufre en el Lago Crater de Santa María del Oro, Nayarit',
            description: 'Bacterias quimiosintéticas en un lago volcánico con gradientes químicos únicos.',
            process: 'Oxidación de compuestos de azufre en gradientes redox del lago volcánico.',
            problems: ['Cambio climático altera estratificación', 'Contaminación por actividades turísticas', 'Introducción de especies'],
            impact: 'Las bacterias quimiosintéticas mantienen gradientes químicos únicos y contribuyen a la fijación de carbono.',
            examples: '*Thiobacillus*, bacterias del azufre en gradientes químicos lacustres'
          },
          bosques: {
            title: 'Bacterias Nitrificantes en Suelos del Bosque de Pino-Encino de Michoacán',
            description: 'Bacterias nitrificantes en suelos forestales con alta disponibilidad de amoniaco.',
            process: 'Nitrificación en suelos forestales: NH₄⁺ → NO₂⁻ → NO₃⁻, proporcionando nutrientes a plantas.',
            problems: ['Deposición de nitrógeno atmosférico', 'Deforestación', 'Cambio climático'],
            impact: 'La nitrificación forestal puede aumentar la lixiviación de NO₃⁻ y emisiones de N₂O.',
            examples: '*Nitrosomonas europaea*, *Nitrobacter winogradskyi* en suelos forestales'
          },
          selvas: {
            title: 'Bacterias Quimiosintéticas en Cenotes de Yucatán',
            description: 'Bacterias del azufre en cenotes con gradientes químicos entre agua dulce y salada.',
            process: 'Quimiosíntesis en haloclines y picnoclines de cenotes con H₂S y compuestos orgánicos.',
            problems: ['Contaminación por desarrollo turístico', 'Sobreexplotación de acuíferos', 'Cambio climático'],
            impact: 'Las bacterias quimiosintéticas en cenotes mantienen ecosistemas únicos y contribuyen a ciclos biogeoquímicos.',
            examples: '*Beggiatoa*, *Thiothrix* en haloclines de cenotes'
          },
          desiertos: {
            title: 'Bacterias Nitrificantes en Costras del Desierto Sonorense',
            description: 'Bacterias nitrificantes en costras biológicas de zonas áridas durante pulsos de humedad.',
            process: 'Nitrificación esporádica durante eventos de lluvia en costras cianobacterianas del desierto.',
            problems: ['Intensificación de sequías', 'Pisoteo por ganado', 'Desarrollo urbano'],
            impact: 'La nitrificación en desiertos es limitada pero importante para la disponibilidad de nutrientes.',
            examples: '*Nitrosomonas*, bacterias nitrificantes en costras biológicas del desierto'
          }
        },
        'respiracion-aerobia': {
          oceanico: {
            title: 'Zooplancton en el Mar de Cortés',
            description: 'Copépodos, krill y otros organismos planctónicos realizan respiración aerobia en aguas marinas ricas en oxígeno.',
            process: 'Respiración celular aerobia: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 36-38 ATP, liberando CO₂ al océano.',
            problems: ['Zonas muertas por hipoxia', 'Acidificación oceánica', 'Calentamiento de aguas superficiales'],
            impact: 'La respiración oceánica libera CO₂ al agua y atmósfera, contribuyendo al intercambio de carbono océano-atmósfera.',
            examples: '*Euphausia pacifica*, *Calanus pacificus*, comunidades de copépodos en surgencias'
          },
          estuarino: {
            title: 'Peces en el Sistema Lagunar de Alvarado, Veracruz',
            description: 'Peces estuarinos como róbalo y mojarra realizan respiración aerobia en gradientes de salinidad.',
            process: 'Respiración aerobia en branquias y tejidos, adaptada a cambios de salinidad y oxígeno disuelto.',
            problems: ['Contaminación por agroquímicos', 'Eutrofización y hipoxia', 'Pérdida de vegetación ribereña'],
            impact: 'La respiración de fauna acuática contribuye significativamente a la liberación de CO₂ en ecosistemas estuarinos.',
            examples: '*Centropomus undecimalis*, *Diapterus rhombeus*, *Mugil cephalus* en lagunas costeras'
          },
          humedales: {
            title: 'Aves Migratorias en Pantanos de Centla, Tabasco',
            description: 'Aves acuáticas migratorias realizan respiración aerobia intensa durante vuelos y alimentación.',
            process: 'Respiración aerobia de alta eficiencia en músculos de vuelo, con tasas metabólicas extremas durante migración.',
            problems: ['Pérdida de hábitat por drenaje', 'Contaminación por petróleo', 'Cambio climático altera rutas'],
            impact: 'Las aves migratorias transportan carbono entre ecosistemas, liberando CO₂ en diferentes regiones.',
            examples: '*Dendrocygna autumnalis*, *Anhinga anhinga*, *Phalacrocorax brasilianus*'
          },
          lagos: {
            title: 'Peces Endémicos del Lago de Chapala, Jalisco',
            description: 'Especies nativas como el pescado blanco realizan respiración aerobia en aguas dulces templadas.',
            process: 'Respiración aerobia adaptada a variaciones estacionales de temperatura y oxígeno disuelto.',
            problems: ['Contaminación industrial y urbana', 'Introducción de especies exóticas', 'Fluctuaciones del nivel del agua'],
            impact: 'La respiración de peces nativos contribuye al ciclo del carbono lacustre y su alteración afecta el equilibrio.',
            examples: '*Chirostoma chapala*, *Goodea atripinnis*, comunidades de charales endémicos'
          },
          bosques: {
            title: 'Fauna del Bosque de Niebla de Xalapa, Veracruz',
            description: 'Mamíferos, aves y reptiles realizan respiración aerobia en condiciones de alta humedad y temperatura estable.',
            process: 'Respiración aerobia eficiente en condiciones de alta humedad relativa y temperaturas moderadas.',
            problems: ['Fragmentación del hábitat', 'Deforestación para café', 'Cambio climático altera el régimen de niebla'],
            impact: 'La fauna del bosque mesófilo contribuye al reciclaje de carbono y su pérdida altera los flujos locales.',
            examples: '*Sciurus aureogaster*, *Turdus infuscatus*, *Sceloporus variabilis*'
          },
          selvas: {
            title: 'Primates de la Reserva de Montes Azules, Chiapas',
            description: '*Alouatta pigra* y *Ateles geoffroyi* realizan respiración aerobia en el dosel de la selva tropical.',
            process: 'Respiración aerobia en condiciones de alta temperatura y humedad, con adaptaciones metabólicas específicas.',
            problems: ['Deforestación ilegal', 'Fragmentación del hábitat', 'Caza furtiva'],
            impact: 'Los primates son dispersores de semillas clave; su respiración contribuye al ciclo del carbono forestal.',
            examples: '*Alouatta pigra* (mono aullador), *Ateles geoffroyi* (mono araña), *Nasua narica*'
          },
          desiertos: {
            title: 'Reptiles del Desierto Chihuahuense',
            description: 'Lagartijas y serpientes realizan respiración aerobia con adaptaciones para conservar agua y energía.',
            process: 'Respiración aerobia con tasas metabólicas reducidas y adaptaciones para minimizar pérdida de agua.',
            problems: ['Intensificación de sequías', 'Desarrollo urbano y minería', 'Especies invasoras'],
            impact: 'Los reptiles del desierto contribuyen modestamente al CO₂ pero son indicadores de salud del ecosistema.',
            examples: '*Crotaphytus collaris*, *Phrynosoma cornutum*, *Crotalus atrox*'
          }
        },
        'respiracion-anaerobia': {
          oceanico: {
            title: 'Bacterias Desnitrificantes en Zonas de Mínimo Oxígeno del Pacífico Mexicano',
            description: 'Bacterias realizan desnitrificación en zonas de mínimo oxígeno de la costa del Pacífico.',
            process: 'Respiración anaerobia: NO₃⁻ → NO₂⁻ → NO → N₂O → N₂, usando nitrato como aceptor de electrones.',
            problems: ['Expansión de zonas muertas', 'Acidificación oceánica', 'Calentamiento global'],
            impact: 'La desnitrificación oceánica produce N₂O, un potente gas de efecto invernadero, alterando ciclos de N y C.',
            examples: 'Zona de mínimo oxígeno frente a Baja California, bacterias *Pseudomonas*, *Paracoccus*'
          },
          estuarino: {
            title: 'Sedimentos Anóxicos de la Laguna de Tampamachoco, Veracruz',
            description: 'Bacterias sulfato-reductoras en sedimentos anóxicos de lagunas costeras tropicales.',
            process: 'Respiración anaerobia con sulfato: SO₄²⁻ + materia orgánica → H₂S + CO₂, en sedimentos sin oxígeno.',
            problems: ['Eutrofización por descargas urbanas', 'Contaminación por hidrocarburos', 'Pérdida de manglar'],
            impact: 'La sulfato-reducción produce H₂S tóxico y libera CO₂, alterando la química del agua y sedimentos.',
            examples: '*Desulfovibrio*, *Desulfobacter*, comunidades de bacterias sulfato-reductoras'
          },
          humedales: {
            title: 'Pantanos de Agua Dulce de Tabasco',
            description: 'Bacterias fermentativas y metanogénicas en sedimentos anóxicos de humedales tropicales.',
            process: 'Fermentación y respiración anaerobia en sedimentos saturados: materia orgánica → CH₄ + CO₂.',
            problems: ['Drenaje para ganadería', 'Contaminación petrolera', 'Cambio de uso de suelo'],
            impact: 'Los humedales anóxicos son fuentes importantes de CH₄, contribuyendo al efecto invernadero.',
            examples: '*Clostridium*, bacterias fermentativas, arqueas metanogénicas en sedimentos'
          },
          lagos: {
            title: 'Hipolimnion del Lago de Valle de Bravo, Estado de México',
            description: 'Bacterias anaerobias en capas profundas estratificadas de lagos eutrofizados.',
            process: 'Respiración anaerobia en hipolimnion anóxico usando nitrato y sulfato como aceptores de electrones.',
            problems: ['Eutrofización por descargas urbanas', 'Estratificación térmica prolongada', 'Contaminación difusa'],
            impact: 'La respiración anaerobia en lagos libera CH₄ y N₂O, gases de efecto invernadero potentes.',
            examples: 'Bacterias desnitrificantes, sulfato-reductoras en sedimentos lacustres'
          },
          bosques: {
            title: 'Suelos Encharcados del Bosque de Oyamel del Nevado de Toluca',
            description: 'Bacterias anaerobias en suelos saturados estacionalmente de bosques de alta montaña.',
            process: 'Respiración anaerobia en micrositios anóxicos de suelos forestales encharcados.',
            problems: ['Cambio climático altera precipitación', 'Deforestación', 'Compactación del suelo'],
            impact: 'Los suelos anóxicos forestales pueden convertirse en fuentes de N₂O, alterando el balance de GEI.',
            examples: 'Bacterias desnitrificantes en suelos, *Pseudomonas*, *Paracoccus denitrificans*'
          },
          selvas: {
            title: 'Suelos Inundados de la Selva de Los Tuxtlas, Veracruz',
            description: 'Bacterias anaerobias en suelos estacionalmente inundados de selva tropical húmeda.',
            process: 'Respiración anaerobia durante inundaciones estacionales, con fermentación de materia orgánica.',
            problems: ['Deforestación', 'Cambio en patrones de precipitación', 'Fragmentación'],
            impact: 'Los suelos inundados de selva liberan CH₄ y CO₂, contribuyendo a emisiones de gases de efecto invernadero.',
            examples: 'Bacterias fermentativas, *Clostridium*, comunidades anaerobias en suelos'
          },
          desiertos: {
            title: 'Costras Biológicas del Desierto de San Luis Potosí',
            description: 'Microorganismos anaerobios en costras biológicas de zonas áridas durante eventos de humedad.',
            process: 'Respiración anaerobia esporádica en micrositios húmedos de costras cianobacterianas.',
            problems: ['Pisoteo por ganado', 'Cambio climático', 'Desarrollo de infraestructura'],
            impact: 'Las costras biológicas alteradas pierden capacidad de fijar carbono y pueden liberar CO₂ almacenado.',
            examples: 'Bacterias anaerobias facultativas, comunidades de cianobacterias en costras'
          }
        },
        'metanogenesis': {
          oceanico: {
            title: 'Sedimentos Anóxicos del Golfo de México',
            description: 'Arqueas metanogénicas en sedimentos marinos profundos ricos en materia orgánica.',
            process: 'Metanogénesis: CH₃COOH → CH₄ + CO₂; CO₂ + 4H₂ → CH₄ + 2H₂O en sedimentos anóxicos.',
            problems: ['Extracción de hidrocarburos', 'Contaminación por derrames', 'Acidificación oceánica'],
            impact: 'La metanogénesis marina produce CH₄ que puede filtrarse a la atmósfera como gas de efecto invernadero.',
            examples: '*Methanosarcina*, *Methanobrevibacter* en sedimentos del talud continental'
          },
          estuarino: {
            title: 'Manglares de la Reserva de la Biosfera Ría Lagartos, Yucatán',
            description: 'Arqueas metanogénicas en sedimentos anóxicos de manglares con alta salinidad.',
            process: 'Metanogénesis aceticlástica e hidrogenotrófica en sedimentos salinos anóxicos de manglar.',
            problems: ['Desarrollo turístico', 'Cambio en patrones de salinidad', 'Contaminación por aguas residuales'],
            impact: 'Los manglares son fuentes significativas de CH₄, contribuyendo al efecto invernadero global.',
            examples: '*Methanosaeta*, *Methanobrevibacter* en sedimentos de manglar'
          },
          humedales: {
            title: 'Pantanos de Centla, Tabasco',
            description: 'Arqueas metanogénicas en sedimentos anóxicos de humedales tropicales de agua dulce.',
            process: 'Metanogénesis intensa en sedimentos saturados: materia orgánica → CH₄ + CO₂.',
            problems: ['Drenaje para ganadería', 'Contaminación petrolera', 'Cambio de uso de suelo'],
            impact: 'Los humedales tropicales son las fuentes naturales más importantes de CH₄ atmosférico.',
            examples: '*Methanobrevibacter*, *Methanosarcina barkeri* en sedimentos de pantano'
          },
          lagos: {
            title: 'Lago de Xochimilco, Ciudad de México',
            description: 'Arqueas metanogénicas en sedimentos anóxicos de lagos urbanos eutrofizados.',
            process: 'Metanogénesis en sedimentos ricos en materia orgánica de lagos poco profundos.',
            problems: ['Eutrofización severa', 'Contaminación urbana', 'Introducción de especies exóticas'],
            impact: 'Los lagos eutrofizados urbanos son fuentes puntuales importantes de CH₄ atmosférico.',
            examples: '*Methanobrevibacter arboriphilus*, arqueas metanogénicas en sedimentos lacustres'
          },
          bosques: {
            title: 'Suelos Anóxicos del Bosque Mesófilo de Hidalgo',
            description: 'Arqueas metanogénicas en suelos forestales saturados estacionalmente.',
            process: 'Metanogénesis en micrositios anóxicos de suelos forestales durante períodos húmedos.',
            problems: ['Deforestación', 'Cambio climático altera precipitación', 'Fragmentación'],
            impact: 'Los suelos forestales húmedos contribuyen modestamente a las emisiones de CH₄.',
            examples: '*Methanobrevibacter*, arqueas metanogénicas en suelos forestales'
          },
          selvas: {
            title: 'Suelos Inundados de la Selva Lacandona, Chiapas',
            description: 'Arqueas metanogénicas en suelos estacionalmente inundados de selva tropical.',
            process: 'Metanogénesis durante inundaciones estacionales en suelos de selva rica en materia orgánica.',
            problems: ['Deforestación', 'Fragmentación del hábitat', 'Cambio en patrones de lluvia'],
            impact: 'Los suelos inundados de selva tropical son fuentes estacionales importantes de CH₄.',
            examples: '*Methanosarcina*, *Methanobrevibacter* en suelos inundados'
          },
          desiertos: {
            title: 'Oasis del Desierto de Baja California',
            description: 'Arqueas metanogénicas en sedimentos anóxicos de oasis y aguajes del desierto.',
            process: 'Metanogénesis limitada en micrositios húmedos de oasis durante períodos de disponibilidad de agua.',
            problems: ['Sobreexplotación de acuíferos', 'Desarrollo turístico', 'Cambio climático'],
            impact: 'Los oasis del desierto contribuyen mínimamente al CH₄ pero son ecosistemas únicos.',
            examples: '*Methanobrevibacter*, arqueas metanogénicas en sedimentos de oasis'
          }
        },
        'metanotrofia': {
          oceanico: {
            title: 'Bacterias Metanotróficas en Filtraciones de Metano del Golfo de México',
            description: 'Bacterias metanotróficas oxidan metano en filtraciones naturales del fondo marino.',
            process: 'Metanotrofía: CH₄ + 2O₂ → CO₂ + 2H₂O, actuando como filtro biológico del metano.',
            problems: ['Extracción de hidrocarburos', 'Contaminación por derrames', 'Acidificación oceánica'],
            impact: 'Las bacterias metanotróficas marinas previenen que gran parte del CH₄ alcance la atmósfera.',
            examples: '*Methylococcus*, *Methylomonas* en filtraciones de metano del talud continental'
          },
          estuarino: {
            title: 'Sedimentos de la Laguna de Alvarado, Veracruz',
            description: 'Bacterias metanotróficas en interfaces óxico-anóxicas de sedimentos estuarinos.',
            process: 'Oxidación de metano en la interfaz entre sedimentos anóxicos productores de CH₄ y agua oxigenada.',
            problems: ['Eutrofización', 'Contaminación por agroquímicos', 'Pérdida de vegetación ribereña'],
            impact: 'La metanotrofía estuarina reduce las emisiones de CH₄ de sedimentos ricos en materia orgánica.',
            examples: '*Methylobacter*, *Methylomonas* en sedimentos estuarinos'
          },
          humedales: {
            title: 'Humedales de Agua Dulce de Tabasco',
            description: 'Bacterias metanotróficas en la rizosfera de plantas acuáticas de humedales tropicales.',
            process: 'Oxidación de metano en la rizosfera donde las raíces transportan oxígeno a sedimentos anóxicos.',
            problems: ['Drenaje para agricultura', 'Contaminación petrolera', 'Cambio de uso de suelo'],
            impact: 'Las bacterias metanotróficas en humedales reducen significativamente las emisiones de CH₄.',
            examples: '*Methylosinus*, *Methylocystis* en rizosfera de *Typha* y *Sagittaria*'
          },
          lagos: {
            title: 'Lago de Chapala, Jalisco',
            description: 'Bacterias metanotróficas en la interfaz agua-sedimento de lagos templados eutrofizados.',
            process: 'Metanotrofía en gradientes de oxígeno donde el CH₄ de sedimentos encuentra agua oxigenada.',
            problems: ['Eutrofización', 'Contaminación urbana e industrial', 'Fluctuaciones del nivel del agua'],
            impact: 'La metanotrofía lacustre actúa como filtro biológico, reduciendo emisiones de CH₄ de lagos.',
            examples: '*Methylobacter luteus*, *Methylomonas methanica* en interfaces lacustres'
          },
          bosques: {
            title: 'Suelos del Bosque de Oyamel del Ajusco, Ciudad de México',
            description: 'Bacterias metanotróficas en suelos forestales bien aireados que actúan como sumideros de CH₄.',
            process: 'Oxidación de metano atmosférico en suelos forestales aireados que actúan como sumideros.',
            problems: ['Contaminación atmosférica urbana', 'Deforestación', 'Compactación del suelo'],
            impact: 'Los suelos forestales bien drenados son sumideros importantes de CH₄ atmosférico.',
            examples: '*Methylocapsa acidiphila*, *Methylocystis* en suelos forestales'
          },
          selvas: {
            title: 'Suelos de la Reserva de la Biosfera El Triunfo, Chiapas',
            description: 'Bacterias metanotróficas en suelos de selva de niebla con alta diversidad microbiana.',
            process: 'Metanotrofía en suelos de selva húmeda con gradientes de oxígeno y alta actividad microbiana.',
            problems: ['Deforestación', 'Fragmentación', 'Cambio climático altera régimen de niebla'],
            impact: 'Los suelos de selva húmeda pueden actuar como sumideros de CH₄ dependiendo de las condiciones.',
            examples: '*Methylosinus trichosporium*, *Methylocystis parvus* en suelos de selva'
          },
          desiertos: {
            title: 'Suelos Áridos del Desierto de Mapimí, Durango',
            description: 'Bacterias metanotróficas en suelos desérticos que actúan como sumideros de CH₄ atmosférico.',
            process: 'Oxidación limitada de metano atmosférico en suelos secos con baja actividad microbiana.',
            problems: ['Desertificación', 'Sobrepastoreo', 'Desarrollo de infraestructura'],
            impact: 'Los suelos desérticos contribuyen modestamente como sumideros de CH₄ atmosférico.',
            examples: '*Methylocapsa*, bacterias metanotróficas resistentes a sequía'
          }
        },
        'vias-alternativas': {
          oceanico: {
            title: 'Arqueas en Sedimentos Profundos del Golfo de México',
            description: 'Arqueas utilizan vías alternativas de fijación de carbono en sedimentos marinos profundos.',
            process: 'Vía Wood-Ljungdahl: 2CO₂ + 4H₂ → acetil-CoA + 2H₂O, en condiciones extremadamente reductoras.',
            problems: ['Extracción de hidrocarburos', 'Contaminación por derrames', 'Acidificación oceánica'],
            impact: 'Las vías alternativas permiten fijación de carbono en ambientes donde el ciclo de Calvin no funciona.',
            examples: '*Methanosarcina*, *Archaeoglobus* en sedimentos profundos'
          },
          estuarino: {
            title: 'Bacterias Anaerobias en Sedimentos de la Laguna Madre, Tamaulipas',
            description: 'Bacterias utilizan la vía del 3-hidroxipropionato en sedimentos hipersalinos anóxicos.',
            process: 'Vía del 3-hidroxipropionato: 2CO₂ + acetil-CoA → succinil-CoA, usando biotina como cofactor.',
            problems: ['Hipersalinización', 'Contaminación petrolera', 'Alteración de flujos de agua'],
            impact: 'Las vías alternativas mantienen la fijación de carbono en condiciones químicas extremas.',
            examples: '*Chloroflexus*, bacterias termófilas en sedimentos salinos'
          },
          humedales: {
            title: 'Arqueas Termoacidófilas en Manantiales de Cuatro Ciénegas, Coahuila',
            description: 'Arqueas utilizan vías alternativas en manantiales con condiciones químicas extremas.',
            process: 'Vía reductiva del citrato: operación inversa del ciclo de Krebs para fijar CO₂.',
            problems: ['Sobreexplotación de acuíferos', 'Contaminación agrícola', 'Introducción de especies exóticas'],
            impact: 'Las vías alternativas son cruciales para mantener ecosistemas únicos con química extrema.',
            examples: '*Aquifex*, *Hydrogenobacter* en manantiales termales'
          },
          lagos: {
            title: 'Bacterias Verdes del Azufre en el Lago de Alchichica, Puebla',
            description: 'Bacterias utilizan la vía reductiva del citrato en lagos salino-alcalinos estratificados.',
            process: 'Vía reductiva del citrato: fijación de CO₂ operando el ciclo de Krebs en reversa.',
            problems: ['Extracción de agua para riego', 'Cambio climático altera estratificación', 'Introducción de especies'],
            impact: 'Las vías alternativas permiten fijación de carbono en condiciones químicas únicas de lagos volcánicos.',
            examples: '*Chlorobium*, bacterias verdes del azufre en quimioclinas'
          },
          bosques: {
            title: 'Bacterias Anaerobias en Suelos del Bosque de Coníferas de Durango',
            description: 'Bacterias utilizan vías alternativas en suelos forestales con condiciones anóxicas estacionales.',
            process: 'Vía del acetil-CoA: 2CO₂ → acetil-CoA en condiciones reductoras de suelos encharcados.',
            problems: ['Deforestación', 'Cambio climático altera precipitación', 'Incendios forestales'],
            impact: 'Las vías alternativas contribuyen a la fijación de carbono en micrositios anóxicos forestales.',
            examples: '*Clostridium*, bacterias acetogénicas en suelos forestales'
          },
          selvas: {
            title: 'Bacterias Termófilas en Cenotes Profundos de Yucatán',
            description: 'Bacterias utilizan la vía del 3-hidroxipropionato en cenotes con gradientes geotérmicos.',
            process: 'Vía del 3-hidroxipropionato: fijación de CO₂ usando carboxilasas dependientes de biotina.',
            problems: ['Contaminación por desarrollo turístico', 'Sobreexplotación de acuíferos', 'Cambio climático'],
            impact: 'Las vías alternativas mantienen ecosistemas únicos en cenotes con condiciones geoquímicas especiales.',
            examples: '*Chloroflexus aurantiacus*, bacterias termófilas en cenotes profundos'
          },
          desiertos: {
            title: 'Arqueas Halófilas en Salinas del Desierto de Atacama Mexicano',
            description: 'Arqueas utilizan vías alternativas en ambientes hipersalinos extremos del desierto.',
            process: 'Vía Wood-Ljungdahl modificada: fijación de CO₂ en condiciones de salinidad extrema.',
            problems: ['Intensificación de la evaporación', 'Minería de sales', 'Cambio climático'],
            impact: 'Las vías alternativas permiten vida y fijación de carbono en los ambientes más extremos de la Tierra.',
            examples: '*Halobacterium*, *Haloarcula* en costras salinas del desierto'
          }
        }
      };
      
      return casesData[topicId] || casesData['fotosintesis-oxigenica'];
    };

    const ecosystemCases = getEcosystemCases(topic);
    const ecosystems = [
      { id: 'oceanico', name: 'Oceánico', icon: 'waves' },
      { id: 'estuarino', name: 'Estuarino', icon: 'anchor' },
      { id: 'humedales', name: 'Humedales', icon: 'droplets' },
      { id: 'lagos', name: 'Lagos', icon: 'circle' },
      { id: 'bosques', name: 'Bosques', icon: 'trees' },
      { id: 'selvas', name: 'Selvas', icon: 'leaf' },
      { id: 'desiertos', name: 'Desiertos', icon: 'sun' }
    ];

    const currentCase = ecosystemCases[selectedEcosystem];

    return React.createElement('div', {
      className: "space-y-6",
      'data-name': "casos-ambientales-tab",
      'data-file': "components/CasosAmbientalesTab.js"
    },
      React.createElement('h2', {
        className: "text-2xl font-semibold text-[var(--text-primary)] mb-6"
      }, "Casos Ambientales en Ecosistemas Mexicanos"),
      React.createElement('div', {
        className: "flex flex-wrap gap-2 mb-6"
      },
        ecosystems.map((ecosystem) =>
          React.createElement('button', {
            key: ecosystem.id,
            onClick: () => setSelectedEcosystem(ecosystem.id),
            className: `flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedEcosystem === ecosystem.id 
                ? 'bg-[var(--primary-color)] text-white' 
                : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
            }`
          },
            React.createElement('div', {
              className: `icon-${ecosystem.icon} text-sm`
            }),
            ecosystem.name
          )
        )
      ),
      currentCase && React.createElement('div', {
        className: "card"
      },
        React.createElement('h3', {
          className: "text-xl font-semibold text-[var(--text-primary)] mb-4"
        }, currentCase.title),
        React.createElement('div', {
          className: "space-y-4"
        },
          React.createElement('div', {
            className: "bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400"
          },
            React.createElement('h4', {
              className: "font-semibold text-blue-800 mb-2"
            }, "Descripción del Ecosistema"),
            React.createElement('p', {
              className: "text-blue-700 leading-relaxed"
            }, currentCase.description)
          ),
          React.createElement('div', {
            className: "bg-green-50 p-4 rounded-lg border-l-4 border-green-400"
          },
            React.createElement('h4', {
              className: "font-semibold text-green-800 mb-2"
            }, "Proceso Metabólico"),
            React.createElement('p', {
              className: "text-green-700 leading-relaxed"
            }, currentCase.process)
          ),
          React.createElement('div', {
            className: "bg-red-50 p-4 rounded-lg border-l-4 border-red-400"
          },
            React.createElement('h4', {
              className: "font-semibold text-red-800 mb-2"
            }, "Problemas Ambientales Vigentes"),
            React.createElement('ul', {
              className: "text-red-700 space-y-1"
            },
              currentCase.problems.map((problem, index) =>
                React.createElement('li', {
                  key: index,
                  className: "flex items-start gap-2"
                },
                  React.createElement('div', {
                    className: "icon-alert-triangle text-sm mt-0.5 flex-shrink-0"
                  }),
                  problem
                )
              )
            )
          ),
          React.createElement('div', {
            className: "bg-orange-50 p-4 rounded-lg border-l-4 border-orange-400"
          },
            React.createElement('h4', {
              className: "font-semibold text-orange-800 mb-2"
            }, "Impacto en el Ciclo del Carbono"),
            React.createElement('p', {
              className: "text-orange-700 leading-relaxed"
            }, currentCase.impact)
          ),
          React.createElement('div', {
            className: "bg-purple-50 p-4 rounded-lg border-l-4 border-purple-400"
          },
            React.createElement('h4', {
              className: "font-semibold text-purple-800 mb-2"
            }, "Ejemplos Específicos"),
                React.createElement('p', {
                  className: "text-purple-700 leading-relaxed",
                  dangerouslySetInnerHTML: { __html: currentCase.examples.replace(/([A-Z][a-z]+ [a-z]+)/g, '<em>$1</em>') }
                })
          )
        )
      )
    );
  } catch (error) {
    console.error('CasosAmbientalesTab component error:', error);
    return React.createElement('div', {
      className: "text-center py-8 text-red-600"
    }, 'Error al cargar los casos ambientales');
  }
}