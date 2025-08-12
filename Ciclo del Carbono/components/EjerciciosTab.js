function EjerciciosTab({ topic }) {
  const [currentQuestion, setCurrentQuestion] = React.useState(0);
  const [selectedAnswer, setSelectedAnswer] = React.useState(null);
  const [showFeedback, setShowFeedback] = React.useState(false);
  const [score, setScore] = React.useState(0);
  const [answers, setAnswers] = React.useState([]);
  const [exerciseCompleted, setExerciseCompleted] = React.useState(false);

  try {
    const getQuestionsByTopic = (topicId) => {
      const questionSets = {
        'fotosintesis-oxigenica': [
          {
            question: '¿Cuál es la función principal del complejo de evolución de oxígeno (OEC) en PSII?',
            options: ['Absorber luz roja', 'Oxidar moléculas de agua', 'Reducir CO₂', 'Sintetizar ATP'],
            correct: 1,
            explanation: 'El OEC cataliza la oxidación del agua (2H₂O → O₂ + 4H⁺ + 4e⁻), siendo la fuente primaria del oxígeno atmosférico.'
          },
          {
            question: '¿Qué cofactor metálico es esencial en el centro activo de RuBisCO?',
            options: ['Fe²⁺', 'Mn²⁺', 'Mg²⁺', 'Cu²⁺'],
            correct: 2,
            explanation: 'El Mg²⁺ es esencial para la actividad catalítica de RuBisCO en la fijación de CO₂.'
          },
          {
            question: '¿Cuántas moléculas de ATP se requieren para regenerar una molécula de RuBP?',
            options: ['1', '2', '3', '6'],
            correct: 2,
            explanation: 'Se necesitan 3 ATP para regenerar RuBP a partir de 5 moléculas de G3P en el ciclo de Calvin.'
          },
          {
            question: '¿Qué proceso regula la actividad de RuBisCO mediante modificaciones redox?',
            options: ['Fosforilación', 'Metilación', 'Sistema tiorredoxina', 'Ubiquitinación'],
            correct: 2,
            explanation: 'El sistema tiorredoxina activa RuBisCO en presencia de luz mediante reducción de puentes disulfuro.'
          },
          {
            question: '¿Cuál es el potencial redox estándar de la oxidación del agua en PSII?',
            options: ['+0.82 V', '+1.23 V', '+1.56 V', '+0.95 V'],
            correct: 1,
            explanation: 'El potencial redox estándar para 2H₂O → O₂ + 4H⁺ + 4e⁻ es +1.23 V.'
          },
          {
            question: '¿Qué intermediario inestable se forma durante la carboxilación por RuBisCO?',
            options: ['3-PGA', '2-carboxi-3-ceto-arabinitol-1,5-bifosfato', 'G3P', 'Ribulosa-5-P'],
            correct: 1,
            explanation: 'Se forma este intermediario que se hidroliza inmediatamente a dos moléculas de 3-PGA.'
          },
          {
            question: '¿Cuál es la relación estequiométrica NADPH:ATP en el ciclo de Calvin?',
            options: ['1:1', '2:3', '3:2', '1:2'],
            correct: 1,
            explanation: 'Se requieren 2 NADPH y 3 ATP para fijar una molécula de CO₂ en el ciclo de Calvin.'
          },
          {
            question: '¿Qué ion haluro es cofactor en el cluster Mn₄CaO₅ del OEC?',
            options: ['Cl⁻', 'Br⁻', 'I⁻', 'F⁻'],
            correct: 0,
            explanation: 'El ion cloruro (Cl⁻) es esencial para la función del cluster Mn₄CaO₅ en la fotólisis del agua.'
          },
          {
            question: '¿Cuántos fotones se requieren teóricamente para fijar una molécula de CO₂?',
            options: ['4', '6', '8', '12'],
            correct: 2,
            explanation: 'Se requieren 8 fotones: 4 en PSI y 4 en PSII para generar 2 NADPH y 3 ATP necesarios.'
          },
          {
            question: '¿Qué enzima cataliza la fosforilación del 3-PGA en el ciclo de Calvin?',
            options: ['RuBisCO', '3-fosfoglicerato cinasa', 'Aldolasa', 'Transaldolasa'],
            correct: 1,
            explanation: 'La 3-fosfoglicerato cinasa cataliza: 3-PGA + ATP → 1,3-bifosfoglicerato + ADP.'
          }
        ],
        'fotosintesis-anoxigenica': [
          {
            question: '¿Qué donador de electrones utilizan específicamente las bacterias púrpuras del azufre?',
            options: ['H₂O', 'H₂S', 'NH₃', 'CH₄'],
            correct: 1,
            explanation: 'Las bacterias púrpuras del azufre utilizan H₂S como donador de electrones, oxidándolo a azufre elemental sin producir oxígeno.'
          },
          {
            question: '¿En qué estructuras celulares específicas se localiza la bacterioclorofila en bacterias púrpuras?',
            options: ['Cloroplastos', 'Cromatóforos', 'Nucleoide', 'Ribosomas'],
            correct: 1,
            explanation: 'Los cromatóforos son invaginaciones especializadas de la membrana celular que contienen los complejos fotosintéticos bacterianos.'
          },
          {
            question: '¿Qué rango de longitud de onda absorben principalmente las bacterioclorofilas?',
            options: ['400-500 nm (azul)', '650-700 nm (rojo)', '700-900 nm (infrarrojo cercano)', '300-400 nm (UV)'],
            correct: 2,
            explanation: 'Las bacterioclorofilas absorben principalmente en el infrarrojo cercano (700-900 nm), permitiendo fotosíntesis en ambientes con poca luz visible.'
          },
          {
            question: '¿Cuál es el producto directo de la oxidación de H₂S en fotosíntesis anoxigénica?',
            options: ['SO₄²⁻ (sulfato)', 'S⁰ (azufre elemental)', 'H₂SO₃ (ácido sulfuroso)', 'HS⁻ (bisulfuro)'],
            correct: 1,
            explanation: 'El H₂S se oxida directamente a azufre elemental (S⁰) que se acumula como gránulos intracelulares visibles al microscopio.'
          },
          {
            question: '¿Qué tipo de metabolismo nutricional caracteriza a las bacterias fotosintéticas anoxigénicas?',
            options: ['Autótrofo obligado', 'Heterótrofo obligado', 'Mixótrofo facultativo', 'Quimioautótrofo'],
            correct: 2,
            explanation: 'Son mixótrofas facultativas: pueden alternar entre fotoautotrofía (usando CO₂) y fotoheterotrofía (usando compuestos orgánicos) según disponibilidad.'
          },
          {
            question: '¿En qué tipo de ambientes prosperan típicamente estas bacterias fotosintéticas?',
            options: ['Océano superficial oxigenado', 'Sedimentos anóxicos ricos en sulfuro', 'Suelos secos y áridos', 'Atmósfera superior'],
            correct: 1,
            explanation: 'Prosperan en sedimentos anóxicos, fuentes termales sulfurosas y lagunas salinas donde hay H₂S disponible y ausencia de oxígeno.'
          },
          {
            question: '¿Cuántos fotosistemas poseen las bacterias fotosintéticas anoxigénicas?',
            options: ['Ningún fotosistema', 'Un solo fotosistema', 'Dos fotosistemas como plantas', 'Tres fotosistemas'],
            correct: 1,
            explanation: 'Poseen un solo tipo de centro de reacción fotosintético, a diferencia de plantas y cianobacterias que tienen dos fotosistemas.'
          },
          {
            question: '¿Qué ventaja evolutiva clave proporcionó la fotosíntesis anoxigénica?',
            options: ['Mayor eficiencia energética', 'Capacidad de producir O₂', 'Colonización de nichos anóxicos', 'Fijación simultánea de N₂'],
            correct: 2,
            explanation: 'Permitió la colonización y explotación de nichos anóxicos ricos en sulfuro donde la fotosíntesis oxigénica no puede operar.'
          },
          {
            question: '¿Cuál es la diferencia fundamental en el balance redox respecto a fotosíntesis oxigénica?',
            options: ['No hay diferencia', 'No oxida donadores de electrones', 'No reduce CO₂', 'No libera oxígeno molecular'],
            correct: 3,
            explanation: 'La diferencia clave es que no libera O₂ porque no oxida agua, sino otros donadores como H₂S, resultando en productos como azufre elemental.'
          },
          {
            question: '¿Qué pigmento accesorio es característico de bacterias verdes del azufre?',
            options: ['Clorofila a', 'Bacterioclorofila a', 'Bacterioclorofila c en clorosomas', 'Ficocianina'],
            correct: 2,
            explanation: 'La bacterioclorofila c organizada en clorosomas es característica de bacterias verdes del azufre, maximizando la captura de luz en ambientes pobres en luz.'
          }
        ],
        'respiracion-aerobia': [
          {
            question: '¿Cuántas moléculas de ATP se producen por molécula de glucosa en respiración aerobia completa?',
            options: ['2', '32', '36-38', '40'],
            correct: 2,
            explanation: 'La respiración aerobia produce entre 36-38 ATP por glucosa: 2 en glucólisis, 2 en Krebs, y 32-34 en cadena respiratoria.'
          },
          {
            question: '¿En qué compartimento celular ocurre específicamente el ciclo de Krebs?',
            options: ['Citoplasma', 'Matriz mitocondrial', 'Espacio intermembrana', 'Membrana externa'],
            correct: 1,
            explanation: 'El ciclo de Krebs ocurre en la matriz mitocondrial donde están todas las enzimas del ciclo.'
          },
          {
            question: '¿Cuál es la enzima reguladora clave de la glucólisis?',
            options: ['Hexocinasa', 'Fosfofructocinasa', 'Piruvato cinasa', 'Aldolasa'],
            correct: 1,
            explanation: 'La fosfofructocinasa es el principal punto de control, inhibida por ATP y citrato.'
          },
          {
            question: '¿Qué complejo de la cadena respiratoria bombea más protones al espacio intermembrana?',
            options: ['Complejo I', 'Complejo II', 'Complejo III', 'Complejo IV'],
            correct: 0,
            explanation: 'El Complejo I (NADH deshidrogenasa) bombea 4 protones por cada NADH oxidado.'
          },
          {
            question: '¿Cuál es el aceptor final de electrones en respiración aerobia?',
            options: ['NAD⁺', 'FAD', 'O₂', 'Citocromo c'],
            correct: 2,
            explanation: 'El oxígeno molecular (O₂) es el aceptor final, reduciéndose a agua en el Complejo IV.'
          },
          {
            question: '¿Qué coenzima se reduce en la oxidación del isocitrato en el ciclo de Krebs?',
            options: ['NAD⁺', 'FAD', 'CoA', 'TPP'],
            correct: 0,
            explanation: 'La isocitrato deshidrogenasa reduce NAD⁺ a NADH en esta reacción del ciclo de Krebs.'
          },
          {
            question: '¿Cuántas vueltas del ciclo de Krebs se requieren para oxidar completamente una glucosa?',
            options: ['1', '2', '3', '6'],
            correct: 1,
            explanation: 'Se requieren 2 vueltas porque cada glucosa produce 2 moléculas de acetil-CoA en la glucólisis.'
          },
          {
            question: '¿Qué proceso acopla la oxidación de NADH con la síntesis de ATP?',
            options: ['Glucólisis', 'Fosforilación oxidativa', 'Ciclo de Krebs', 'Fermentación'],
            correct: 1,
            explanation: 'La fosforilación oxidativa acopla el transporte de electrones con la síntesis de ATP vía ATP sintasa.'
          },
          {
            question: '¿Cuál es el rendimiento energético de FADH₂ comparado con NADH?',
            options: ['Igual', 'Mayor', 'Menor', 'No produce ATP'],
            correct: 2,
            explanation: 'FADH₂ produce ~2 ATP vs ~3 ATP de NADH porque entra después en la cadena respiratoria.'
          },
          {
            question: '¿Qué producto inhibe por retroalimentación la enzima piruvato deshidrogenasa?',
            options: ['ADP', 'NAD⁺', 'Acetil-CoA', 'Pi'],
            correct: 2,
            explanation: 'El acetil-CoA inhibe por retroalimentación negativa la piruvato deshidrogenasa.'
          }
        ],
        'respiracion-anaerobia': [
          {
            question: '¿Cuál es el aceptor final de electrones en la desnitrificación completa?',
            options: ['O₂', 'NO₃⁻', 'N₂', 'NH₃'],
            correct: 2,
            explanation: 'En desnitrificación completa, el nitrato se reduce secuencialmente hasta N₂ como producto final.'
          },
          {
            question: '¿Qué cofactor metálico contiene la nitrato reductasa?',
            options: ['Hierro', 'Molibdeno', 'Cobre', 'Zinc'],
            correct: 1,
            explanation: 'La nitrato reductasa contiene molibdeno en su sitio activo para catalizar NO₃⁻ → NO₂⁻.'
          },
          {
            question: '¿Cuál es la secuencia correcta de reducción en desnitrificación?',
            options: ['NO₃⁻→NO₂⁻→N₂O→NO→N₂', 'NO₃⁻→NO₂⁻→NO→N₂O→N₂', 'NO₃⁻→NO→NO₂⁻→N₂O→N₂', 'NO₃⁻→N₂O→NO₂⁻→NO→N₂'],
            correct: 1,
            explanation: 'La secuencia es: NO₃⁻ → NO₂⁻ → NO → N₂O → N₂, cada paso catalizado por enzimas específicas.'
          },
          {
            question: '¿Qué tipo de bacteria realiza sulfato-reducción?',
            options: ['Aerobias obligadas', 'Anaerobias obligadas', 'Facultativas', 'Microaerófilas'],
            correct: 1,
            explanation: 'Las bacterias sulfato-reductoras son anaerobias obligadas que requieren ambientes estrictamente sin oxígeno.'
          },
          {
            question: '¿Cuál es el producto final de la reducción completa de sulfato?',
            options: ['SO₃²⁻', 'S⁰', 'H₂S', 'S₂O₃²⁻'],
            correct: 2,
            explanation: 'El sulfato se reduce completamente a sulfuro de hidrógeno (H₂S) en condiciones anaerobias.'
          },
          {
            question: '¿Qué coenzima característica contiene la sulfito reductasa?',
            options: ['Hemo b', 'Sirohemo', 'Clorofila', 'Bacterioclorofila'],
            correct: 1,
            explanation: 'El sirohemo es el grupo prostético específico de la sulfito reductasa en bacterias sulfato-reductoras.'
          },
          {
            question: '¿Cuál es el rendimiento energético de respiración anaerobia vs aerobia?',
            options: ['Mayor', 'Igual', 'Menor', 'Variable según pH'],
            correct: 2,
            explanation: 'La respiración anaerobia produce menos ATP porque los aceptores alternativos tienen menor potencial redox que O₂.'
          },
          {
            question: '¿En qué ambientes predomina la respiración anaerobia?',
            options: ['Océano superficial', 'Sedimentos anóxicos', 'Atmósfera', 'Hojas de plantas'],
            correct: 1,
            explanation: 'Predomina en sedimentos anóxicos, suelos inundados y ambientes con bajo o nulo oxígeno.'
          },
          {
            question: '¿Qué gas de efecto invernadero puede producirse en desnitrificación incompleta?',
            options: ['CO₂', 'CH₄', 'N₂O', 'H₂S'],
            correct: 2,
            explanation: 'El óxido nitroso (N₂O) se produce cuando la desnitrificación no procede hasta N₂.'
          },
          {
            question: '¿Cuál es la función ecológica principal de la respiración anaerobia?',
            options: ['Producir oxígeno', 'Reciclar nutrientes', 'Fijar carbono', 'Producir biomasa'],
            correct: 1,
            explanation: 'Es fundamental para reciclar nitrógeno y azufre en ecosistemas anóxicos donde no hay respiración aerobia.'
          }
        ],
        'quimiosintesis': [
          {
            question: '¿Cuál es la fuente de energía primaria en quimiosíntesis?',
            options: ['Luz solar', 'Oxidación de compuestos inorgánicos', 'Fermentación', 'Respiración'],
            correct: 1,
            explanation: 'La quimiosíntesis obtiene energía exclusivamente de la oxidación de compuestos inorgánicos como NH₃, H₂S, Fe²⁺.'
          },
          {
            question: '¿Qué enzima cataliza la oxidación inicial de amoniaco en bacterias nitrificantes?',
            options: ['Nitrato reductasa', 'Amoniaco monooxigenasa', 'Nitrito oxidasa', 'Hidroxilamina reductasa'],
            correct: 1,
            explanation: 'La amoniaco monooxigenasa (AMO) cataliza: NH₃ + O₂ + 2H⁺ + 2e⁻ → NH₂OH + H₂O.'
          },
          {
            question: '¿Cuál es el intermediario tóxico en la oxidación de amoniaco?',
            options: ['NO₂⁻', 'NO₃⁻', 'NH₂OH', 'N₂O'],
            correct: 2,
            explanation: 'La hidroxilamina (NH₂OH) es tóxica y debe oxidarse rápidamente a nitrito por la hidroxilamina oxidorreductasa.'
          },
          {
            question: '¿Qué tipo de metabolismo del carbono caracteriza a las bacterias quimioautótrofas?',
            options: ['Heterótrofo obligado', 'Autótrofo obligado', 'Mixótrofo', 'Fotoheterótrofo'],
            correct: 1,
            explanation: 'Son autótrofas obligadas: fijan CO₂ exclusivamente usando energía química de oxidaciones inorgánicas.'
          },
          {
            question: '¿En qué ambientes extremos son cruciales las bacterias del azufre quimiosintéticas?',
            options: ['Océano superficial', 'Fuentes hidrotermales', 'Atmósfera', 'Hielo polar'],
            correct: 1,
            explanation: 'Son clave en fuentes hidrotermales profundas donde oxidan H₂S en ausencia total de luz solar.'
          },
          {
            question: '¿Cuál es la ecuación de la oxidación parcial de sulfuro de hidrógeno?',
            options: ['H₂S + O₂ → H₂O + S⁰', 'H₂S + 2O₂ → H₂SO₄', 'H₂S + ½O₂ → H₂O + S⁰', 'H₂S → H₂ + S⁰'],
            correct: 2,
            explanation: 'La oxidación parcial es: H₂S + ½O₂ → H₂O + S⁰, liberando energía para fijar CO₂.'
          },
          {
            question: '¿Qué papel específico tienen las bacterias nitrificantes en el ciclo del nitrógeno?',
            options: ['Fijación de N₂', 'Oxidación de NH₃ a NO₃⁻', 'Reducción de NO₃⁻', 'Producción de NH₃'],
            correct: 1,
            explanation: 'Oxidan NH₃ → NO₂⁻ → NO₃⁻ en dos pasos, convirtiendo formas reducidas en oxidadas del nitrógeno.'
          },
          {
            question: '¿Cuál es la eficiencia energética de quimiosíntesis vs fotosíntesis?',
            options: ['Mayor', 'Igual', 'Considerablemente menor', 'Variable según temperatura'],
            correct: 2,
            explanation: 'Es considerablemente menor porque las oxidaciones inorgánicas liberan mucha menos energía que la luz solar.'
          },
          {
            question: '¿Qué bacteria acidófila oxida hierro ferroso a férrico?',
            options: ['Nitrosomonas', 'Thiobacillus', 'Acidithiobacillus ferrooxidans', 'Beggiatoa'],
            correct: 2,
            explanation: 'Acidithiobacillus ferrooxidans oxida Fe²⁺ → Fe³⁺ en ambientes extremadamente ácidos (pH < 2).'
          },
          {
            question: '¿Cuál es la importancia evolutiva de la quimiosíntesis?',
            options: ['Solo produce biomasa', 'Sostiene ecosistemas sin luz', 'Solo recicla nutrientes', 'Solo produce oxígeno'],
            correct: 1,
            explanation: 'Sostiene ecosistemas completos independientes de la luz solar, como en fuentes hidrotermales profundas.'
          }
        ],
        'metanogenesis': [
          {
            question: '¿Qué dominio de microorganismos realiza exclusivamente metanogénesis?',
            options: ['Bacteria', 'Archaea', 'Eukarya', 'Virus'],
            correct: 1,
            explanation: 'Solo las arqueas metanogénicas pueden producir metano como proceso metabólico central.'
          },
          {
            question: '¿Cuál es la enzima terminal única en la formación de metano?',
            options: ['Metano monooxigenasa', 'Metil-CoM reductasa', 'Acetil-CoA sintasa', 'Formiato deshidrogenasa'],
            correct: 1,
            explanation: 'La metil-CoM reductasa cataliza el paso final: CH₃-CoM + CoB-SH → CH₄ + CoM-S-S-CoB.'
          },
          {
            question: '¿Qué metal único contiene la metil-CoM reductasa?',
            options: ['Hierro', 'Molibdeno', 'Níquel', 'Cobalto'],
            correct: 2,
            explanation: 'Contiene níquel (Ni) en el factor F430, cofactor único y esencial para la reducción final a metano.'
          },
          {
            question: '¿Cuál es la coenzima fluorescente característica de arqueas metanogénicas?',
            options: ['NAD⁺', 'FAD', 'F420', 'CoA'],
            correct: 2,
            explanation: 'La coenzima F420 es única de arqueas metanogénicas, fluorescente azul-verde, y transporta electrones.'
          },
          {
            question: '¿En qué condiciones redox extremas ocurre la metanogénesis?',
            options: ['Oxidantes (+200 mV)', 'Neutras (0 mV)', 'Reductoras (-200 mV)', 'Muy reductoras (-400 mV)'],
            correct: 3,
            explanation: 'Requiere potenciales extremadamente reductores (< -300 mV) para reducir CO₂ hasta CH₄.'
          },
          {
            question: '¿Cuál es la ruta metanogénica más común en sedimentos anóxicos?',
            options: ['Hidrogenotrófica', 'Aceticlástica', 'Metilotrópica', 'Formatotrófica'],
            correct: 1,
            explanation: 'La ruta aceticlástica (CH₃COOH → CH₄ + CO₂) es predominante en sedimentos anóxicos.'
          },
          {
            question: '¿Qué cofactor único transporta grupos metilo en metanogénesis?',
            options: ['Metanofurano', 'Coenzima M', 'Tetrahidrofolato', 'S-adenosilmetionina'],
            correct: 1,
            explanation: 'La coenzima M (HS-CoM) es específica de arqueas y transporta grupos metilo hacia la metil-CoM reductasa.'
          },
          {
            question: '¿En qué tipo de ambientes naturales predomina la metanogénesis?',
            options: ['Océanos oxigenados', 'Pantanos y sedimentos', 'Desiertos', 'Atmósfera'],
            correct: 1,
            explanation: 'Predomina en pantanos, sedimentos lacustres y marinos anóxicos, y tracto digestivo de rumiantes.'
          },
          {
            question: '¿Cuál es el impacto ambiental principal del metano biogénico?',
            options: ['Destrucción de ozono', 'Efecto invernadero', 'Lluvia ácida', 'Eutrofización'],
            correct: 1,
            explanation: 'El CH₄ es un gas de efecto invernadero 25 veces más potente que CO₂ en escala de 100 años.'
          },
          {
            question: '¿Qué inhibe específicamente la metanogénesis en ambientes naturales?',
            options: ['Alta temperatura', 'Presencia de oxígeno', 'pH básico', 'Alta salinidad'],
            correct: 1,
            explanation: 'La presencia de oxígeno inhibe completamente la metanogénesis porque las arqueas son anaerobias estrictas.'
          }
        ],
        'metanotrofia': [
          {
            question: '¿Qué enzima única inicia la oxidación del metano en bacterias metanotróficas?',
            options: ['Metil-CoM reductasa', 'Metano monooxigenasa', 'Metanol deshidrogenasa', 'Formiato deshidrogenasa'],
            correct: 1,
            explanation: 'La metano monooxigenasa (MMO) cataliza: CH₄ + O₂ + NADH + H⁺ → CH₃OH + NAD⁺ + H₂O.'
          },
          {
            question: '¿Cuáles son los dos tipos principales de metano monooxigenasa?',
            options: ['Soluble y particulada', 'Citoplásmica y periplásmica', 'Constitutiva e inducible', 'Aerobia y anaerobia'],
            correct: 0,
            explanation: 'MMO soluble (sMMO) con hierro y MMO particulada (pMMO) con cobre, cada una con diferentes afinidades por CH₄.'
          },
          {
            question: '¿Qué cofactor protético único contiene la metanol deshidrogenasa?',
            options: ['FAD', 'NAD⁺', 'PQQ', 'Hemo'],
            correct: 2,
            explanation: 'La pirroloquinolina quinona (PQQ) es el cofactor específico de la metanol deshidrogenasa bacteriana.'
          },
          {
            question: '¿Cuál es la secuencia de oxidación completa del metano?',
            options: ['CH₄→CH₃OH→HCHO→HCOOH→CO₂', 'CH₄→HCHO→CH₃OH→HCOOH→CO₂', 'CH₄→HCOOH→HCHO→CH₃OH→CO₂', 'CH₄→CO₂ directamente'],
            correct: 0,
            explanation: 'La secuencia es: CH₄ → CH₃OH → HCHO → HCOOH → CO₂, cada paso con enzimas específicas.'
          },
          {
            question: '¿Qué estructuras celulares especializadas tienen las bacterias metanotróficas?',
            options: ['Cloroplastos', 'Membranas intracitoplásmicas', 'Vacuolas', 'Flagelos'],
            correct: 1,
            explanation: 'Poseen extensas membranas intracitoplásmicas que contienen la MMO particulada y otros componentes.'
          },
          {
            question: '¿Cuál es la vía de asimilación de carbono predominante en metanotrofía?',
            options: ['Ciclo de Calvin', 'Vía de la serina', 'Vía de la ribulosa monofosfato', 'Vía del acetil-CoA'],
            correct: 2,
            explanation: 'La vía RuMP (ribulosa monofosfato) es predominante para incorporar formaldehído en biomasa.'
          },
          {
            question: '¿En qué interfaces ambientales son cruciales las bacterias metanotróficas?',
            options: ['Superficie oceánica', 'Interfaces óxico-anóxicas', 'Atmósfera superior', 'Hielo polar'],
            correct: 1,
            explanation: 'Son cruciales en interfaces donde el CH₄ anaerobio encuentra O₂, como sedimentos acuáticos.'
          },
          {
            question: '¿Qué función ecológica clave desempeña la metanotrofía?',
            options: ['Producir metano', 'Filtro biológico de CH₄', 'Fijar nitrógeno', 'Producir oxígeno'],
            correct: 1,
            explanation: 'Actúa como filtro biológico, oxidando gran parte del CH₄ antes de que alcance la atmósfera.'
          },
          {
            question: '¿Qué tipo de simbiosis establecen algunas bacterias metanotróficas?',
            options: ['Con plantas', 'Con arqueas metanogénicas', 'Con hongos', 'Con algas'],
            correct: 1,
            explanation: 'Forman consorcios con arqueas metanogénicas en sedimentos, creando ciclos acoplados CH₄-CO₂.'
          },
          {
            question: '¿Cuál es la limitación principal para el crecimiento metanotrófico?',
            options: ['Temperatura', 'Disponibilidad simultánea de CH₄ y O₂', 'pH', 'Salinidad'],
            correct: 1,
            explanation: 'Requieren CH₄ y O₂ simultáneamente, pero estos gases raramente coexisten en altas concentraciones.'
          }
        ],
        'vias-alternativas': [
          {
            question: '¿Cuál es la característica única de la vía Wood-Ljungdahl del acetil-CoA?',
            options: ['Usa luz', 'Fija CO₂ reductivamente', 'Produce oxígeno', 'Requiere azufre'],
            correct: 1,
            explanation: 'Es la única vía que fija CO₂ reductivamente para formar acetil-CoA usando CO deshidrogenasa/acetil-CoA sintasa.'
          },
          {
            question: '¿Qué metal es esencial en el sitio activo de la CO deshidrogenasa?',
            options: ['Hierro', 'Níquel-Hierro', 'Molibdeno', 'Cobre'],
            correct: 1,
            explanation: 'Contiene un cluster Ni-Fe-S único que cataliza la reducción de CO₂ a CO y la síntesis de acetil-CoA.'
          },
          {
            question: '¿En qué vía alternativa es esencial la biotina como cofactor?',
            options: ['Wood-Ljungdahl', 'Vía del 3-hidroxipropionato', 'Vía reductiva del citrato', 'Vía del glioxilato'],
            correct: 1,
            explanation: 'La biotina es cofactor esencial en las carboxilasas de la vía del 3-hidroxipropionato.'
          },
          {
            question: '¿Cuál es el producto clave de la vía del 3-hidroxipropionato?',
            options: ['Acetil-CoA', 'Succinil-CoA', 'Piruvato', 'Oxaloacetato'],
            correct: 1,
            explanation: 'Esta vía produce succinil-CoA mediante dos carboxilaciones secuenciales y reacciones de reducción.'
          },
          {
            question: '¿Qué organismos utilizan principalmente la vía reductiva del ácido cítrico?',
            options: ['Plantas', 'Bacterias verdes del azufre', 'Animales', 'Hongos'],
            correct: 1,
            explanation: 'Las bacterias verdes del azufre (Chlorobiaceae) usan esta vía operando el ciclo de Krebs en reversa.'
          },
          {
            question: '¿Cuál es la ventaja energética de la vía Wood-Ljungdahl?',
            options: ['Más ATP', 'Menor gasto energético', 'Mayor velocidad', 'Más específica'],
            correct: 1,
            explanation: 'Es la vía de fijación de CO₂ más eficiente energéticamente, requiriendo menos ATP por CO₂ fijado.'
          },
          {
            question: '¿Qué cofactor único de arqueas participa en la vía del 3-hidroxipropionato?',
            options: ['Vitamina B₁₂', 'Tetrahidrofolato', 'Metanofurano', 'Coenzima F420'],
            correct: 0,
            explanation: 'La vitamina B₁₂ es cofactor de la metilmalonil-CoA mutasa en arqueas termoacidófilas.'
          },
          {
            question: '¿En qué condiciones ambientales operan principalmente estas vías alternativas?',
            options: ['Aerobias', 'Anaerobias extremas', 'Neutrófilas', 'Psicrófilas'],
            correct: 1,
            explanation: 'Operan en condiciones anaerobias extremas donde las vías convencionales no son viables.'
          },
          {
            question: '¿Cuál es la importancia evolutiva de estas vías alternativas?',
            options: ['Solo en laboratorio', 'Primeros sistemas de fijación', 'Solo en plantas', 'Solo en océanos'],
            correct: 1,
            explanation: 'Representan algunos de los primeros sistemas de fijación de CO₂ en la evolución de la vida.'
          },
          {
            question: '¿Qué vía permite la fijación de CO₂ en ambientes extremadamente ácidos?',
            options: ['Calvin', 'Wood-Ljungdahl', '3-hidroxipropionato', 'Reductiva del citrato'],
            correct: 2,
            explanation: 'La vía del 3-hidroxipropionato opera en arqueas termoacidófilas que viven en ambientes extremadamente ácidos.'
          }
        ]
      };
      
      return questionSets[topicId] || questionSets['fotosintesis-oxigenica'];
    };

    const questions = getQuestionsByTopic(topic);

    const handleAnswerSelect = (answerIndex) => {
      if (showFeedback) return;
      
      setSelectedAnswer(answerIndex);
      const isCorrect = answerIndex === questions[currentQuestion].correct;
      const newAnswers = [...answers, { questionIndex: currentQuestion, selected: answerIndex, correct: isCorrect }];
      setAnswers(newAnswers);
      
      if (isCorrect) {
        setScore(score + 1);
      }
      
      setShowFeedback(true);
    };

    const handleNextQuestion = () => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
      } else {
        setExerciseCompleted(true);
      }
    };

    const resetExercise = () => {
      setCurrentQuestion(0);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setScore(0);
      setAnswers([]);
      setExerciseCompleted(false);
    };

    if (exerciseCompleted) {
      const percentage = Math.round((score / questions.length) * 100);
      const getRecommendation = (percentage) => {
        if (percentage >= 80) return "¡Excelente! Dominas bien este proceso metabólico.";
        if (percentage >= 60) return "Buen trabajo. Revisa los conceptos donde tuviste errores.";
        return "Te recomendamos repasar la sección de Visión General y Mapas de Flujo.";
      };

      return React.createElement('div', {
        className: "text-center py-8",
        'data-name': "ejercicios-completed",
        'data-file': "components/EjerciciosTab.js"
      },
        React.createElement('div', {
          className: "icon-trophy text-6xl text-yellow-500 mb-6"
        }),
        React.createElement('h2', {
          className: "text-3xl font-bold text-[var(--text-primary)] mb-4"
        }, "¡Ejercicio Completado!"),
        React.createElement('div', {
          className: "bg-gray-50 rounded-lg p-6 mb-6 max-w-md mx-auto"
        },
          React.createElement('div', {
            className: "text-4xl font-bold text-[var(--primary-color)] mb-2"
          }, `${score}/${questions.length}`),
          React.createElement('div', {
            className: "text-lg text-[var(--text-secondary)] mb-4"
          }, `${percentage}% de aciertos`),
          React.createElement('p', {
            className: "text-[var(--text-secondary)]"
          }, getRecommendation(percentage))
        ),
        React.createElement('button', {
          onClick: resetExercise,
          className: "btn-primary"
        }, "Reiniciar Ejercicio")
      );
    }

    return React.createElement('div', {
      className: "space-y-6",
      'data-name': "ejercicios-tab",
      'data-file': "components/EjerciciosTab.js"
    },
      React.createElement('div', {
        className: "flex items-center justify-between mb-6"
      },
        React.createElement('h2', {
          className: "text-2xl font-semibold text-[var(--text-primary)]"
        }, "Ejercicios Interactivos"),
        React.createElement('div', {
          className: "text-sm text-[var(--text-secondary)]"
        }, `Pregunta ${currentQuestion + 1} de ${questions.length}`)
      ),
      React.createElement('div', {
        className: "w-full bg-gray-200 rounded-full h-2 mb-6"
      },
        React.createElement('div', {
          className: "bg-[var(--primary-color)] h-2 rounded-full transition-all duration-300",
          style: { width: `${((currentQuestion + 1) / questions.length) * 100}%` }
        })
      ),
      React.createElement('div', {
        className: "card"
      },
        React.createElement('h3', {
          className: "text-lg font-semibold text-[var(--text-primary)] mb-6"
        }, questions[currentQuestion].question),
        React.createElement('div', {
          className: "space-y-3 mb-6"
        },
          questions[currentQuestion].options.map((option, index) =>
            React.createElement('button', {
              key: index,
              onClick: () => handleAnswerSelect(index),
              disabled: showFeedback,
              className: `w-full text-left p-4 rounded-lg border-2 transition-colors ${
                selectedAnswer === index 
                  ? (index === questions[currentQuestion].correct ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50')
                  : 'border-gray-200 hover:border-gray-300'
              } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`
            },
              React.createElement('div', {
                className: "flex items-center gap-3"
              },
                React.createElement('div', {
                  className: `w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedAnswer === index 
                      ? (index === questions[currentQuestion].correct ? 'border-green-500 bg-green-500' : 'border-red-500 bg-red-500')
                      : 'border-gray-300'
                  }`
                },
                  selectedAnswer === index && React.createElement('div', {
                    className: `icon-${index === questions[currentQuestion].correct ? 'check' : 'x'} text-white text-sm`
                  })
                ),
                React.createElement('span', null, option)
              )
            )
          )
        ),
        showFeedback && React.createElement('div', {
          className: `p-4 rounded-lg mb-6 ${
            selectedAnswer === questions[currentQuestion].correct 
              ? 'bg-green-50 border border-green-200' 
              : 'bg-red-50 border border-red-200'
          }`
        },
          React.createElement('div', {
            className: `flex items-center gap-2 mb-2 ${
              selectedAnswer === questions[currentQuestion].correct ? 'text-green-800' : 'text-red-800'
            }`
          },
            React.createElement('div', {
              className: `icon-${selectedAnswer === questions[currentQuestion].correct ? 'check-circle' : 'x-circle'} text-lg`
            }),
            React.createElement('span', {
              className: "font-semibold"
            }, selectedAnswer === questions[currentQuestion].correct ? '¡Correcto!' : 'Incorrecto')
          ),
          React.createElement('p', {
            className: selectedAnswer === questions[currentQuestion].correct ? 'text-green-700' : 'text-red-700'
          }, questions[currentQuestion].explanation)
        ),
        showFeedback && React.createElement('div', {
          className: "flex justify-end"
        },
          React.createElement('button', {
            onClick: handleNextQuestion,
            className: "btn-primary"
          }, currentQuestion < questions.length - 1 ? "Siguiente Pregunta" : "Finalizar Ejercicio")
        )
      )
    );
  } catch (error) {
    console.error('EjerciciosTab component error:', error);
    return React.createElement('div', {
      className: "text-center py-8 text-red-600"
    }, 'Error al cargar los ejercicios');
  }
}