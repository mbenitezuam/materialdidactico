const moduleData = {
  g1: {
    id: 'g1',
    title: 'Fase G1',
    subtitle: 'Crecimiento y preparación',
    icon: 'growth',
    color: 'bg-blue-500',
    overview: {
      general: 'La fase G1 (Gap 1) representa el primer período de crecimiento activo del ciclo celular, caracterizado por un incremento significativo del volumen celular y la masa citoplasmática. Durante esta etapa, que puede durar desde horas hasta años dependiendo del tipo celular, la célula acumula los nutrientes necesarios, sintetiza enzimas específicas para la replicación del ADN y evalúa las condiciones ambientales para determinar si procede con la división celular.',
      duracionComparativa: {
        embrionarias: { duracion: '30 minutos - 2 horas', caracteristicas: 'Ciclo extremadamente rápido, mínimo crecimiento celular, alta actividad de CDK' },
        crecimientoRapido: { duracion: '6-12 horas', caracteristicas: 'Células intestinales, médula ósea, folículos pilosos - alta síntesis proteica' },
        crecimientoMedio: { duracion: '12-24 horas', caracteristicas: 'Hepatocitos, fibroblastos dérmicos - balance entre crecimiento y diferenciación' },
        crecimientoLento: { duracion: '2-7 días', caracteristicas: 'Células musculares lisas, algunos linfocitos - respuesta a estímulos específicos' },
        quiescentes: { duracion: 'Meses a años (G0)', caracteristicas: 'Neuronas, cardiomiocitos - alta diferenciación, baja actividad proliferativa' },
        cancerosas: { duracion: '4-8 horas', caracteristicas: 'Pérdida de control en checkpoints, síntesis desregulada de ciclinas' }
      },

      objetivo: 'El objetivo fisiológico principal de G1 es preparar meticulosamente la célula para la fase S de replicación del ADN. Esto incluye el crecimiento celular hasta alcanzar el tamaño óptimo, la síntesis masiva de proteínas ribosómicas y enzimas de replicación, la verificación de la integridad del ADN existente, y la evaluación de señales externas como factores de crecimiento y disponibilidad de nutrientes. Solo cuando todas estas condiciones se cumplen satisfactoriamente, la célula puede progresar hacia la fase S.',
      procesosMetabolicos: 'Durante la fase G1 se realizan cuatro procesos metabólicos principales de forma simultánea y coordinada. Primero, la glucólisis se intensifica hasta tres veces su velocidad basal para generar ATP y precursores como piruvato y ribosa-5-fosfato. Segundo, la síntesis proteica alcanza su máximo nivel representando el 85% de la actividad ribosómica total, consumiendo aminoácidos y ATP masivamente. Tercero, la biosíntesis de nucleótidos de novo produce purinas y pirimidinas que se almacenan como pool citoplasmático para la futura replicación del ADN. Cuarto, la biogénesis mitocondrial incrementa la producción de ATP hasta cinco veces para sostener los procesos anabólicos. Estos procesos ocurren simultáneamente porque comparten precursores comunes: la glucosa alimenta tanto la glucólisis como la síntesis de ribosa para nucleótidos, mientras que los aminoácidos se destinan tanto a proteínas como a bases nitrogenadas. Los productos finales se distribuyen estratégicamente: el ATP generado impulsa inmediatamente la síntesis proteica y el crecimiento celular, las proteínas ribosómicas se ensamblan para incrementar la capacidad traslacional, y los nucleótidos se acumulan en el citoplasma esperando la fase S. Los subproductos como CO2 y agua se eliminan por respiración celular, el lactato se recicla en el hígado, y los metabolitos intermediarios como el piruvato se reutilizan continuamente en el ciclo de Krebs para mantener el flujo energético constante que caracteriza esta fase de crecimiento activo.',
      regulacion: 'La regulación de G1 está controlada por el complejo ciclina D-CDK4/6, cuya activación fosforila la proteína Rb (retinoblastoma), liberando factores de transcripción E2F necesarios para la progresión del ciclo. La proteína p53 actúa como "guardián del genoma", detectando daños en el ADN y deteniendo el ciclo si es necesario. Los factores de crecimiento externos como EGF y PDGF activan cascadas de señalización que promueven la síntesis de ciclina D. El checkpoint G1/S, también conocido como punto de restricción, evalúa si las condiciones son apropiadas para iniciar la replicación del ADN.',
      contextoPatologico: {
        humano: 'En humanos, las alteraciones en G1 están fuertemente asociadas con el desarrollo de cáncer. Las mutaciones en p53 (presente en más del 50% de los cánceres) eliminan el control de calidad del ADN, mientras que las mutaciones en Rb permiten la progresión descontrolada hacia la fase S. El síndrome de Li-Fraumeni, causado por mutaciones hereditarias en p53, predispone a múltiples tipos de cáncer desde edades tempranas. Las leucemias frecuentemente presentan alteraciones en los genes de ciclinas D, resultando en proliferación descontrolada de células hematopoyéticas.',
        animal: 'En medicina veterinaria se observan patologías similares a las humanas. Los tumores en perros y gatos frecuentemente presentan mutaciones en los mismos genes reguladores de G1. En ganado bovino, las displasias y malformaciones congénitas pueden resultar de alteraciones genéticas que afectan la regulación normal de G1 durante el desarrollo embrionario, especialmente en razas con alta consanguinidad.',
        vegetal: 'En plantas, los tumores de corona causados por Agrobacterium tumefaciens resultan de la inserción de genes que alteran la regulación normal de G1 en células meristemáticas. El estrés hídrico, salino o por temperaturas extremas puede causar alteraciones en la progresión de G1 en tejidos meristemáticos, resultando en crecimiento anormal o detención del desarrollo.'
      },
      comunicacionExtracelular: 'La fase G1 es especialmente sensible a señales extracelulares. Los receptores tirosina quinasa (RTK) detectan factores de crecimiento y activan la vía mTOR, que integra información sobre disponibilidad de nutrientes y energía. Las cadherinas median el contacto célula-célula, transmitiendo señales de inhibición por contacto cuando la densidad celular es alta. Las integrinas conectan la célula con la matriz extracelular, proporcionando señales de anclaje necesarias para la supervivencia y proliferación celular. Estas señales convergen en la regulación de ciclina D y la decisión de progresar o no hacia la fase S.'
    },
    metabolicProcesses: {
      sintesisProteinas: {
        nombre: 'Síntesis de proteínas ribosómicas',
        descripcionIntegrada: 'Este proceso se desarrolla durante 2-4 horas continuas en múltiples compartimentos celulares de forma coordinada. En el núcleo, específicamente en el nucléolo, la ARN polimerasa I transcribe intensamente los genes ribosómicos para producir ARN ribosomal, mientras que en el citoplasma los ribosomas libres y los unidos al retículo endoplasmático rugoso traducen activamente las proteínas ribosómicas. Los promotores principales incluyen factores de crecimiento como mTOR que activan la transcripción ribosómica, y c-Myc que regula la expresión de genes ribosómicos. La regulación ocurre mediante la fosforilación de la ARN polimerasa I por CDK4/6 y la disponibilidad de aminoácidos que modula la actividad de mTOR. Los precursores necesarios son aminoácidos específicos (especialmente lisina y arginina para proteínas ribosómicas), GTP para la transcripción, y ATP para el ensamblaje. Las reacciones enzimáticas clave incluyen aminoacil-tRNA sintetasas para cargar aminoácidos, peptidil transferasa para formar enlaces peptídicos, y factores de elongación eEF1A y eEF2 para el proceso traslacional. Los productos finales son subunidades ribosómicas funcionales que se exportan del núcleo al citoplasma, donde se ensamblan en ribosomas maduros destinados a incrementar la capacidad de síntesis proteica para fases posteriores del ciclo celular.',
        organelos: 'Nucléolo (transcripción rARN), Retículo endoplasmático rugoso (síntesis proteica), Ribosomas libres (ensamblaje), Aparato de Golgi (procesamiento)',
        balanceEnergetico: 'Consumo: 4 ATP por enlace peptídico, 1 GTP por aminoácido. Total: ~200-300 ATP por proteína ribosomal. Balance neto: -25,000 ATP por ciclo completo',
        enzimas: 'ARN polimerasa I, Aminoacil-tRNA sintetasas, Peptidil transferasa, eEF1A, eEF2, Fibrilarina (modificación rARN), Exportina-1',
        productos: 'Subunidades 40S y 60S → Citoplasma para ensamblaje ribosomal. Proteínas ribosómicas → Incorporación a ribosomas maduros. ARN ribosomal procesado → Núcleo ribosomal',
        variacionesFisiologicas: 'Aumenta 3-5 veces en células de crecimiento rápido, disminuye en condiciones de estrés nutricional',
        alteracionesPatologia: 'Deficiencias en síndrome de Diamond-Blackfan, hiperactivación en cánceres con alta tasa proliferativa'
      },
      enzimasReplicacion: {
        nombre: 'Acumulación de enzimas para replicación',
        descripcionIntegrada: 'Durante las últimas 1-2 horas de G1, se intensifica la síntesis de enzimas replicativas en una coordinación precisa entre núcleo y citoplasma. En el citoplasma, los ribosomas traducen intensamente mARNs específicos para producir ADN polimerasas α, δ y ε, helicasas MCM2-7, primasa, ligasa y topoisomerasas, mientras que en el núcleo estas enzimas se ensamblan en complejos funcionales y se asocian con la cromatina en los orígenes de replicación. El principal promotor es el factor de transcripción E2F, liberado por la fosforilación de Rb mediante CDK4/6, que activa la expresión de genes de fase S. La regulación ocurre mediante CDK2 que fosforila las helicasas MCM para su activación, y mediante checkpoints que verifican la integridad del ADN antes de permitir la acumulación enzimática. Los precursores necesarios incluyen aminoácidos para la síntesis proteica, ATP para las modificaciones post-traduccionales, y cofactores metálicos como Mg2+ y Zn2+ para la actividad enzimática. Las reacciones enzimáticas clave involucran quinasas que fosforilan las enzimas replicativas, chaperonas que asisten su plegamiento correcto, y factores de carga que las posicionan en la cromatina. Los productos finales son complejos enzimáticos pre-replicativos completamente ensamblados y listos para iniciar la síntesis de ADN, que permanecen inactivos hasta recibir las señales apropiadas para la transición G1/S.',
        organelos: 'Ribosomas citoplasmáticos (síntesis), Núcleo (ensamblaje), Cromatina (asociación), Retículo endoplasmático (procesamiento)',
        balanceEnergetico: 'Consumo: 4 ATP por aminoácido incorporado, ATP para fosforilaciones. Total: ~150 ATP por enzima. Balance neto: -15,000 ATP por conjunto completo',
        enzimas: 'ADN polimerasas α/δ/ε, Helicasas MCM2-7, Primasa, ADN ligasa, Topoisomerasas I/II, CDK2, Factores de carga RFC, Chaperonas Hsp70/90',
        productos: 'Complejos pre-replicativos → Orígenes de replicación. Enzimas fosforiladas → Estado inactivo hasta fase S. Pool enzimático → Reserva citoplasmática',
        variacionesFisiologicas: 'Regulada por disponibilidad de nucleótidos y factores de crecimiento',
        alteracionesPatologia: 'Deficiencias en xeroderma pigmentoso, sobreexpresión en tumores con alta inestabilidad genómica'
      },
      crecimientoCelular: {
        nombre: 'Crecimiento del volumen celular',
        descripcionIntegrada: 'Este proceso ocurre de manera continua durante toda la fase G1 e involucra el crecimiento coordinado de todos los compartimentos celulares. En el retículo endoplasmático se sintetizan lípidos de membrana mediante acetil-CoA carboxilasa y ácido graso sintasa, mientras que en el citoplasma se produce la síntesis masiva de proteínas estructurales y enzimas. Las mitocondrias experimentan biogénesis activa coordinada entre el genoma nuclear y mitocondrial, incrementando los complejos de la cadena respiratoria para satisfacer las demandas energéticas crecientes. Los promotores principales incluyen la vía mTOR activada por factores de crecimiento y aminoácidos, IGF-1 que estimula la síntesis proteica, y factores de transcripción como SREBP que regulan la síntesis lipídica. La regulación ocurre mediante mTOR que integra señales nutricionales y energéticas, AMPK que monitorea el estado energético celular, y p53 que puede detener el crecimiento ante estrés. Los precursores necesarios son aminoácidos para proteínas, acetil-CoA para síntesis lipídica, glucosa para generar energía, y iones como K+ y Na+ para mantener el volumen osmótico. Las reacciones enzimáticas incluyen HMG-CoA reductasa para síntesis de colesterol, complejos ribosómicos para traducción proteica, y ATPasas para transporte iónico. Los productos finales son membranas expandidas, organelos duplicados, proteínas estructurales integradas, y un volumen celular incrementado que prepara la célula para la división, con subproductos como CO2 y calor que se eliminan mediante respiración y disipación térmica.',
        organelos: 'Retículo endoplasmático (síntesis lipídica), Mitocondrias (biogénesis), Aparato de Golgi (procesamiento), Ribosomas (síntesis proteica)',
        balanceEnergetico: 'Consumo: 30-40 ATP por ácido graso, 4 ATP por aminoácido. Producción: +200% ATP mitocondrial. Balance neto: +50,000 ATP neto',
        enzimas: 'Acetil-CoA carboxilasa, Ácido graso sintasa, HMG-CoA reductasa, mTOR, AMPK, Na+/K+-ATPasa, Complejos respiratorios I-IV',
        productos: 'Membranas expandidas → Aumento superficie celular. Organelos duplicados → Mayor capacidad metabólica. Proteínas estructurales → Citoesqueleto reforzado',
        variacionesFisiologicas: 'Varía según tipo celular: neuronas (mínimo), hepatocitos (moderado), células musculares (alto)',
        alteracionesPatologia: 'Atrofia en desnutrición, hipertrofia patológica en insuficiencia cardíaca'
      },
      sintesisCiclinas: {
        nombre: 'Síntesis de ciclinas D y E',
        descripcionIntegrada: 'La síntesis de ciclinas sigue un patrón temporal preciso donde la ciclina D se produce en las primeras horas de G1 y la ciclina E al final de esta fase. En el núcleo, la transcripción de genes de ciclinas es activada por factores de crecimiento a través de vías como Ras/MAPK, mientras que en el citoplasma los ribosomas traducen estos mARNs bajo regulación de microARNs específicos. Las ciclinas D funciona principalmente en el núcleo formando complejos con CDK4/6, mientras que la ciclina E se localiza tanto en núcleo como parcialmente en centrosomas asociándose con CDK2. Los promotores principales incluyen factores de crecimiento como EGF y PDGF que activan c-Myc y E2F, oncogenes como Ras que estimulan la transcripción de ciclina D, y señales de adhesión celular que modulan su estabilidad. La regulación ocurre mediante fosforilación que estabiliza las ciclinas, ubiquitin ligasas como SCF que las degradan cuando es necesario, y inhibidores como p21 y p27 que bloquean su actividad. Los precursores necesarios son aminoácidos para la síntesis proteica, ATP para modificaciones post-traduccionales, y cofactores como ubiquitina para su degradación controlada. Las reacciones enzimáticas clave incluyen quinasas CDK4/6 y CDK2 que fosforilan sustratos específicos, fosfatasas que modulan su actividad, y proteasomas que degradan ciclinas cuando su función termina. Los productos finales son complejos ciclina-CDK activos que fosforilan proteínas clave como Rb, liberando factores E2F necesarios para la progresión hacia fase S, con las ciclinas siendo posteriormente degradadas para permitir la progresión ordenada del ciclo celular.',
        organelos: 'Núcleo (transcripción y función), Ribosomas citoplasmáticos (traducción), Centrosomas (localización ciclina E), Proteasomas (degradación)',
        balanceEnergetico: 'Consumo: 4 ATP por aminoácido, ATP para fosforilaciones. Costo degradación: 1 ATP por ubiquitina. Balance neto: -800 ATP por ciclo',
        enzimas: 'CDK4/6, CDK2, SCF ubiquitin ligasa, Proteasoma 26S, Fosfatasas PP1/PP2A, c-Myc, E2F, Quinasas de fosforilación (GSK3β)',
        productos: 'Complejos ciclina D-CDK4/6 → Fosforilación de Rb. Complejos ciclina E-CDK2 → Transición G1/S. Factores E2F liberados → Activación genes fase S',
        variacionesFisiologicas: 'Niveles bajos en células quiescentes, altos en tejidos regenerativos',
        alteracionesPatologia: 'Sobreexpresión en cánceres de mama y pulmón, mutaciones en leucemias'
      }
    },
    exercises: [
      {
        question: "¿Cuál es la principal ciclina activa durante la fase G1?",
        options: ["Ciclina A", "Ciclina B", "Ciclina D", "Ciclina E"],
        correct: 2,
        feedback: "La ciclina D es la principal ciclina activa en G1, formando complejos con CDK4/6 para fosforilar la proteína Rb."
      },
      {
        question: "¿Qué proteína actúa como 'guardián del genoma' en G1?",
        options: ["Rb", "p53", "CDK4", "E2F"],
        correct: 1,
        feedback: "p53 detecta daños en el ADN y puede detener el ciclo celular en G1 para permitir reparación o inducir apoptosis."
      },
      {
        question: "El checkpoint G1/S también se conoce como:",
        options: ["Punto de restricción", "Checkpoint mitótico", "Punto de control G2", "Checkpoint de daño"],
        correct: 0,
        feedback: "El punto de restricción evalúa si las condiciones son apropiadas para iniciar la replicación del ADN."
      },
      {
        question: "¿Qué factor de transcripción es liberado cuando Rb es fosforilada?",
        options: ["p53", "c-Myc", "E2F", "NF-κB"],
        correct: 2,
        feedback: "E2F es liberado cuando Rb es fosforilada por CDK4/6, permitiendo la transcripción de genes necesarios para la fase S."
      },
      {
        question: "¿Cuál de estos procesos NO ocurre principalmente en G1?",
        options: ["Síntesis de proteínas ribosómicas", "Replicación del ADN", "Crecimiento celular", "Acumulación de enzimas"],
        correct: 1,
        feedback: "La replicación del ADN ocurre específicamente en la fase S, no en G1."
      },
      {
        question: "¿Qué inhibe la progresión de G1 a S cuando hay daño en el ADN?",
        options: ["p21", "ciclina D", "CDK4", "E2F"],
        correct: 0,
        feedback: "p21 es activada por p53 e inhibe los complejos ciclina-CDK, deteniendo la progresión del ciclo."
      },
      {
        question: "La duración de G1 en células embrionarias es:",
        options: ["30 minutos - 2 horas", "6-12 horas", "12-24 horas", "Días a semanas"],
        correct: 0,
        feedback: "Las células embrionarias tienen un ciclo extremadamente rápido con G1 muy corta para permitir división rápida."
      },
      {
        question: "¿Qué tipo de señales externas promueven la progresión de G1?",
        options: ["Factores de muerte celular", "Factores de crecimiento", "Inhibidores de contacto", "Señales de estrés"],
        correct: 1,
        feedback: "Los factores de crecimiento como EGF y PDGF activan vías que promueven la síntesis de ciclina D."
      },
      {
        question: "En el síndrome de Li-Fraumeni, ¿qué gen está mutado?",
        options: ["RB1", "TP53", "BRCA1", "APC"],
        correct: 1,
        feedback: "Las mutaciones hereditarias en TP53 (que codifica p53) predisponen a múltiples tipos de cáncer."
      },
      {
        question: "¿Cuál es el objetivo principal de la fase G1?",
        options: ["Replicar el ADN", "Dividir el citoplasma", "Preparar la célula para la fase S", "Condensar cromosomas"],
        correct: 2,
        feedback: "G1 prepara meticulosamente la célula para la replicación del ADN mediante crecimiento y síntesis de enzimas."
      }
    ],
    criticalThinking: [
      {
        question: "¿Qué pasaría si una célula perdiera completamente la función de p53 durante la fase G1?",
        hints: [
          "Considera el papel de p53 como 'guardián del genoma'",
          "Piensa en qué ocurre cuando hay daño al ADN sin detección",
          "Reflexiona sobre las consecuencias a largo plazo en la estabilidad genética"
        ],
        reasoning: "Para resolver esta pregunta, analiza: 1) La función normal de p53 en G1, 2) Los mecanismos de checkpoint que se perderían, 3) Las consecuencias celulares y tisulares de la pérdida de control"
      },
      {
        question: "¿Qué pasaría si los factores de crecimiento estuvieran constantemente activados en células normales durante G1?",
        hints: [
          "Considera cómo los factores de crecimiento regulan la ciclina D",
          "Piensa en el concepto de inhibición por contacto",
          "Reflexiona sobre el balance entre proliferación y diferenciación"
        ],
        reasoning: "Analiza: 1) El efecto en la síntesis de ciclina D y progresión del ciclo, 2) La pérdida de controles normales de crecimiento, 3) Las implicaciones para el desarrollo de tumores"
      },
      {
        question: "¿Qué pasaría si una célula no pudiera sintetizar proteínas ribosómicas durante G1?",
        hints: [
          "Considera la importancia de los ribosomas para la síntesis proteica",
          "Piensa en cómo esto afectaría el crecimiento celular",
          "Reflexiona sobre los checkpoints que podrían activarse"
        ],
        reasoning: "Evalúa: 1) El impacto en la capacidad traslacional celular, 2) Las consecuencias para el crecimiento y preparación para la fase S, 3) Los mecanismos de respuesta al estrés que se activarían"
      }
    ],
    caseStudies: {
      agronomia: {
        titulo: "Retraso en crecimiento de cultivo de tomate bajo estrés salino",
        contexto: "Un productor de tomates en invernadero observa que sus plantas presentan crecimiento lento y hojas pequeñas después de usar agua con alta concentración de sales para riego durante 3 semanas.",
        relevancia: "El estrés salino afecta la fase G1 de las células meristemáticas, reduciendo la síntesis de proteínas ribosómicas y la progresión del ciclo celular, lo que resulta en menor crecimiento vegetativo.",
        caracteristicas: "Análisis microscópico revela células meristemáticas con G1 prolongada, reducción en la síntesis de ciclina D, y activación de checkpoints de estrés que detienen la progresión hacia fase S.",
        medidas: "Implementar sistema de lavado de sales del sustrato, aplicar reguladores de crecimiento que reactiven la síntesis de ciclinas, y monitorear la recuperación del crecimiento apical mediante análisis citológico."
      },
      biologia: {
        titulo: "Pérdida de pluripotencia en cultivo de células madre embrionarias",
        contexto: "En un laboratorio de investigación, las células madre embrionarias de ratón pierden marcadores de pluripotencia después de 15 pasajes, mostrando diferenciación espontánea.",
        relevancia: "La fase G1 es crítica para mantener la pluripotencia, ya que la duración y regulación de esta fase determina si las células mantienen su estado indiferenciado o inician diferenciación.",
        caracteristicas: "Análisis de ciclo celular muestra prolongación de G1, aumento en la expresión de p21/p27, reducción de factores de transcripción Oct4 y Nanog, y cambios en la regulación de ciclina E.",
        medidas: "Optimizar condiciones de cultivo con factores LIF y BMP, reducir densidad celular para evitar inhibición por contacto, y suplementar con inhibidores de GSK3β para mantener la señalización Wnt activa."
      },
      enfermeria: {
        titulo: "Mucositis severa en paciente oncológico bajo quimioterapia",
        contexto: "Paciente de 45 años con cáncer de colon desarrolla mucositis grado 3 durante el segundo ciclo de FOLFOX, con úlceras orales extensas y dificultad para alimentarse.",
        relevancia: "Los agentes quimioterapéuticos afectan células de renovación rápida como las del epitelio oral, interfiriendo con la fase G1 y causando muerte celular en mucosa bucal.",
        caracteristicas: "Evaluación citológica muestra células epiteliales con G1 arrestada, activación masiva de p53, inducción de apoptosis en células basales, y reducción en la renovación epitelial.",
        medidas: "Implementar protocolo de higiene oral estricta, aplicar enjuagues con factores de crecimiento, administrar analgésicos tópicos, y considerar ajuste de dosis quimioterapéutica si es necesario."
      },
      estomatologia: {
        titulo: "Falla en regeneración ósea post-extracción en paciente diabético",
        contexto: "Paciente diabético de 55 años presenta cicatrización deficiente del alveolo después de extracción de molar, con retraso en la formación de hueso nuevo a las 8 semanas post-cirugía.",
        relevancia: "La hiperglucemia crónica afecta la fase G1 de osteoblastos y células del ligamento periodontal, alterando la síntesis de factores de crecimiento y proteínas de matriz extracelular.",
        caracteristicas: "Biopsia muestra osteoblastos con G1 prolongada, reducción en síntesis de colágeno tipo I, alteración en la respuesta a factores de crecimiento como BMP-2, y activación de vías de estrés oxidativo.",
        medidas: "Control estricto de glucemia, aplicación de matriz ósea con factores de crecimiento, uso de membranas de regeneración guiada, y seguimiento radiográfico seriado para evaluar neoformación ósea."
      },
      nutricion: {
        titulo: "Anemia megaloblástica en paciente vegetariano estricto",
        contexto: "Paciente vegano de 28 años presenta fatiga extrema, palidez y macrocitosis. Los análisis revelan anemia megaloblástica con niveles bajos de vitamina B12 y folato sérico.",
        relevancia: "La deficiencia de B12 y folato afecta la síntesis de nucleótidos durante G1, especialmente en células hematopoyéticas de médula ósea, alterando la maduración de eritroblastos.",
        caracteristicas: "Aspirado de médula ósea muestra eritroblastos megaloblásticos con G1 prolongada, síntesis defectuosa de ADN, acumulación de células inmaduras, y alteración en la síntesis de timidina.",
        medidas: "Suplementación inmediata con vitamina B12 intramuscular y ácido fólico oral, educación nutricional sobre fuentes vegetales de B12, monitoreo hematológico mensual, y evaluación de absorción intestinal."
      },
      medicina: {
        titulo: "Resistencia a terapia hormonal en cáncer de mama",
        contexto: "Paciente con cáncer de mama ER+ desarrolla resistencia a tamoxifeno después de 2 años de tratamiento, con progresión tumoral y metástasis hepáticas.",
        relevancia: "La resistencia al tamoxifeno involucra alteraciones en la regulación de G1, con mutaciones en genes como ESR1, amplificación de ciclina D1, y pérdida de función de Rb.",
        caracteristicas: "Análisis molecular del tumor muestra sobreexpresión de ciclina D1, mutaciones en el receptor de estrógenos, pérdida de inhibidores de CDK como p21, y activación de vías alternativas de proliferación.",
        medidas: "Cambio a inhibidores de aromatasa de tercera generación, combinación con inhibidores de CDK4/6 como palbociclib, evaluación de mutaciones ESR1 en ADN circulante, y consideración de terapias dirigidas."
      },
      qfb: {
        titulo: "Desarrollo de inhibidor selectivo de CDK4/6 para terapia antitumoral",
        contexto: "Empresa farmacéutica desarrolla un nuevo compuesto que muestra actividad inhibitoria selectiva contra CDK4/6, pero presenta toxicidad inesperada en estudios preclínicos.",
        relevancia: "Los inhibidores de CDK4/6 bloquean la transición G1/S, pero la selectividad es crucial para evitar efectos en células normales que dependen de estos complejos para renovación tisular.",
        caracteristicas: "Estudios farmacocinéticos muestran que el compuesto se acumula en tejidos de renovación rápida, causando arrestó prolongado en G1, toxicidad hematológica, y alteraciones en mucosas.",
        medidas: "Modificar la estructura química para mejorar selectividad tumoral, desarrollar formulaciones de liberación controlada, optimizar dosificación para ventana terapéutica, y evaluar biomarcadores de respuesta."
      },
      veterinaria: {
        titulo: "Retraso en cicatrización en perro con herida post-quirúrgica",
        contexto: "Pastor alemán de 8 años presenta cicatrización deficiente de herida quirúrgica abdominal 3 semanas post-esterilización, con bordes no adheridos y secreción serosanguinolenta.",
        relevancia: "La cicatrización requiere proliferación activa de fibroblastos y células epiteliales, procesos que dependen de una progresión normal de G1 para síntesis de factores de crecimiento y proteínas estructurales.",
        caracteristicas: "Biopsia de bordes de herida muestra fibroblastos con G1 arrestada, reducción en síntesis de colágeno, alteración en respuesta a PDGF y TGF-β, y infiltrado inflamatorio crónico.",
        medidas: "Limpieza quirúrgica de tejido necrótico, aplicación tópica de factores de crecimiento, terapia con láser de baja potencia para estimular proliferación celular, y antibioterapia dirigida según cultivo."
      }
    },
    diseases: [
      {
        nombre: "Síndrome de Li-Fraumeni",
        tipo: "Humana - Síndrome de predisposición al cáncer",
        descripcion: "Síndrome hereditario autosómico dominante causado por mutaciones en el gen TP53, que codifica la proteína p53, conocida como 'guardián del genoma'.",
        causas: "Mutaciones germinales en TP53 (>90% de casos), algunas variantes en CHEK2. La proteína p53 mutada no puede detener el ciclo celular en G1 ante daño al ADN.",
        sintomas: "Desarrollo de múltiples tumores primarios a edades tempranas: sarcomas de tejidos blandos, osteosarcomas, tumores cerebrales, cáncer de mama, leucemias y carcinomas adrenocorticales.",
        pronostico: "Penetrancia del 50% a los 30 años y 90% a los 50 años. Supervivencia a 5 años variable según tipo tumoral (20-80%). Riesgo de segundo tumor primario del 57% en 30 años.",
        epidemiologia: "Prevalencia: 1 en 5,000-20,000 individuos. Representa <1% de todos los cánceres pero 7-20% de sarcomas pediátricos. Más común en familias con historia de cáncer temprano."
      },
      {
        nombre: "Retinoblastoma hereditario",
        tipo: "Humana - Tumor ocular pediátrico",
        descripcion: "Tumor maligno intraocular más común en niños, causado por mutaciones en el gen RB1 que codifica la proteína Rb, regulador clave del checkpoint G1/S.",
        causas: "Mutaciones en RB1 (13q14). Forma hereditaria (40%): mutación germinal. Forma esporádica (60%): mutación somática. Pérdida de función de Rb permite progresión descontrolada G1→S.",
        sintomas: "Leucocoria (reflejo blanco pupilar), estrabismo, disminución visual, dolor ocular, proptosis. En casos avanzados: invasión del nervio óptico y metástasis.",
        pronostico: "Supervivencia global >95% en países desarrollados. Forma bilateral: riesgo de tumores secundarios del 36% a 50 años. Preservación visual en 90% si diagnóstico temprano.",
        epidemiologia: "Incidencia: 1 en 15,000-20,000 nacidos vivos. 300-400 casos nuevos/año en EE.UU. Edad media al diagnóstico: 18 meses (bilateral), 24 meses (unilateral)."
      },
      {
        nombre: "Anemia megaloblástica",
        tipo: "Humana - Trastorno hematológico",
        descripcion: "Anemia caracterizada por eritrocitos grandes e inmaduros debido a síntesis defectuosa de ADN durante la fase G1/S por deficiencia de folato o vitamina B12.",
        causas: "Deficiencia de vitamina B12 (anemia perniciosa, malabsorción, dieta vegana), deficiencia de folato (malnutrición, alcoholismo, medicamentos como metotrexato), alteraciones genéticas en metabolismo.",
        sintomas: "Fatiga, palidez, disnea, palpitaciones, síntomas neurológicos (B12): parestesias, ataxia, demencia. Glositis, ictericia leve, esplenomegalia.",
        pronostico: "Excelente con tratamiento adecuado. Reversión completa de anemia en 6-8 semanas. Síntomas neurológicos por B12 pueden ser irreversibles si no se trata tempranamente.",
        epidemiologia: "Prevalencia: 0.1-0.2% población general. Anemia perniciosa: 0.1% >60 años. Deficiencia folato: 2-5% embarazadas en países en desarrollo. Mayor en ancianos y vegetarianos estrictos."
      },
      {
        nombre: "Marchitez bacteriana del tomate",
        tipo: "Vegetal - Enfermedad bacteriana",
        descripcion: "Enfermedad vascular causada por Ralstonia solanacearum que afecta el ciclo celular en tejidos conductores, interfiriendo con la división celular normal en fase G1.",
        causas: "Infección por Ralstonia solanacearum a través de heridas en raíces. La bacteria produce toxinas que alteran la regulación del ciclo celular en células del xilema y floema.",
        sintomas: "Marchitez súbita sin amarillamiento, oscurecimiento vascular, exudado bacteriano blanco en cortes del tallo, muerte de la planta en 1-2 semanas.",
        pronostico: "Mortalidad del 90-100% en plantas infectadas. Pérdidas económicas del 10-90% según condiciones ambientales. No hay cura una vez establecida la infección.",
        epidemiologia: "Presente en >200 especies vegetales en regiones tropicales/subtropicales. Pérdidas anuales de $950 millones globalmente. Afecta 1.5 millones hectáreas de papa en países andinos."
      },
      {
        nombre: "Displasia de cadera en perros",
        tipo: "Animal - Trastorno del desarrollo",
        descripcion: "Malformación de la articulación coxofemoral causada por alteraciones en el ciclo celular de condrocitos durante el desarrollo, afectando la proliferación en fase G1.",
        causas: "Predisposición genética poligénica, factores ambientales (nutrición, ejercicio excesivo). Alteraciones en factores de crecimiento que regulan G1 en cartílago articular.",
        sintomas: "Cojera, dificultad para levantarse, reluctancia al ejercicio, atrofia muscular, dolor en manipulación de caderas, marcha anormal ('balanceo').",
        pronostico: "Variable según severidad. Casos leves: manejo conservador exitoso. Casos severos: requieren cirugía. Artritis secundaria inevitable a largo plazo.",
        epidemiologia: "Prevalencia: 3.5-73.8% según raza. Razas gigantes más afectadas: San Bernardo (48%), Mastín (46%). Pastor Alemán: 19%. Costo anual >$1.7 billones en EE.UU."
      }
    ]
  },
  s: {
    id: 's',
    title: 'Fase S',
    subtitle: 'Síntesis de ADN',
    icon: 'dna',
    color: 'bg-green-500',
    overview: {
      general: 'La fase S (Síntesis) constituye el período más crítico del ciclo celular, durante el cual ocurre la replicación semiconservativa del ADN nuclear. Este proceso, que típicamente dura 6-8 horas en células de mamíferos, debe duplicar con absoluta fidelidad los aproximadamente 3 mil millones de pares de bases del genoma humano. La replicación se inicia simultáneamente en múltiples orígenes de replicación distribuidos a lo largo de todos los cromosomas, asegurando que cada célula hija reciba una copia completa e idéntica del material genético.',
      duracionComparativa: {
        embrionarias: { duracion: '15-30 minutos', caracteristicas: 'Replicación ultrarrápida, múltiples orígenes activos simultáneamente' },
        crecimientoRapido: { duracion: '6-8 horas', caracteristicas: 'Células de médula ósea, intestinales - replicación eficiente y coordinada' },
        crecimientoMedio: { duracion: '8-12 horas', caracteristicas: 'Fibroblastos, células epiteliales - velocidad moderada de síntesis' },
        crecimientoLento: { duracion: '12-16 horas', caracteristicas: 'Células musculares, algunos linfocitos - replicación más pausada' },
        diferenciadas: { duracion: 'No aplica', caracteristicas: 'Neuronas, cardiomiocitos - no replican ADN en condiciones normales' },
        cancerosas: { duracion: '4-6 horas', caracteristicas: 'Replicación acelerada, posibles errores por velocidad excesiva' }
      },

      objetivo: 'El objetivo fundamental de la fase S es duplicar fielmente todo el genoma nuclear manteniendo la estabilidad genética y la integridad cromosómica. Esto requiere no solo la síntesis precisa de ADN, sino también la coordinación temporal de la síntesis de histonas para el empaquetamiento adecuado del ADN recién sintetizado, la formación de cohesinas que mantendrán unidas las cromátidas hermanas, y la activación de mecanismos de reparación para corregir cualquier error que pueda surgir durante la replicación.',
      procesosMetabolicos: 'La fase S demanda una síntesis masiva de desoxirribonucleótidos (dNTPs) a través de la activación de la ribonucleótido reductasa, el metabolismo intensivo de folatos y vitamina B12 para la síntesis de timidina, la producción de S-adenosilmetionina para las reacciones de metilación del ADN, y la síntesis coordinada de las cuatro histonas nucleares (H2A, H2B, H3 y H4) cuya producción debe incrementarse hasta 50 veces respecto a otras fases del ciclo.',
      regulacion: 'La regulación de la fase S está orquestada por el complejo ciclina A-CDK2, que fosforila múltiples sustratos incluyendo las proteínas MCM (helicasas que desenrollan el ADN), PCNA (sliding clamp que coordina la síntesis de ADN), y RPA (proteína de unión a ADN de cadena simple). El sistema ATR/Chk1 proporciona vigilancia replicativa, detectando horquillas de replicación bloqueadas y activando checkpoints intra-S. El "licensing" de orígenes de replicación asegura que cada segmento de ADN se replique exactamente una vez por ciclo celular.',
      contextoPatologico: {
        humano: 'La anemia megaloblástica resulta de deficiencias en folato o vitamina B12, causando síntesis defectuosa de timidina y replicación anormal del ADN. El xeroderma pigmentoso, causado por mutaciones en genes de reparación de ADN, resulta en acumulación de daños durante la fase S y alta predisposición al cáncer de piel. El síndrome de Werner, debido a mutaciones en helicasas de ADN, causa envejecimiento prematuro por replicación defectuosa. Los cánceres con inestabilidad microsatelital presentan defectos en la reparación de errores de replicación.',
        animal: 'En rumiantes, las deficiencias de folato causadas por dietas pobres o interferencia de parásitos intestinales resultan en anemia megaloblástica similar a la humana. Ciertas razas caninas como el Pastor Alemán presentan mayor incidencia de mutaciones en genes de reparación de ADN, predisponiéndolos a cánceres y envejecimiento prematuro. En equinos, la exposición a toxinas que interfieren con la síntesis de nucleótidos puede causar defectos en la replicación del ADN.',
        vegetal: 'El enanismo en plantas puede resultar de mutaciones que afectan la replicación del ADN en células meristemáticas, limitando la división celular. La radiación UV en cultivos de altura causa mutaciones por daño directo al ADN durante la fase S, especialmente en plantas con mecanismos de reparación deficientes. Algunos herbicidas actúan específicamente inhibiendo la síntesis de nucleótidos, bloqueando la fase S y causando muerte celular.'
      },
      comunicacionExtracelular: 'Durante la fase S, las células responden activamente al estrés replicativo mediante señalización autocrina y paracrina que puede ralentizar la replicación en células vecinas. Las señales de daño al ADN se transmiten a través de la activación de p53 y la secreción de citoquinas que alertan a tejidos circundantes. La comunicación intercelular a través de uniones gap permite la sincronización de la fase S en tejidos que requieren división coordinada. Los factores de crecimiento externos pueden modular la velocidad de replicación ajustando la disponibilidad de enzimas y precursores necesarios para la síntesis de ADN.'
    },
    metabolicProcesses: {
      replicacionADN: {
        nombre: 'Replicación del ADN',
        descripcionIntegrada: 'La replicación del ADN ocurre simultáneamente en aproximadamente 10,000 orígenes de replicación distribuidos por todo el genoma durante 6-8 horas continuas. En cada origen, las helicasas MCM2-7 desenrollan la doble hélice creando horquillas de replicación bidireccionales, mientras que las ADN polimerasas α, δ y ε sintetizan las cadenas líder y rezagada de forma coordinada. Los promotores principales incluyen CDK2 que fosforila las helicasas MCM para su activación, factores de transcripción E2F que regulan la expresión de genes replicativos, y el checkpoint intra-S mediado por ATR que detecta problemas replicativos. La regulación ocurre mediante el sistema de "licensing" que asegura que cada origen se active solo una vez por ciclo, la actividad de PCNA como sliding clamp que coordina múltiples enzimas, y las topoisomerasas que alivian la tensión por el desenrollamiento del ADN. Los precursores necesarios son los cuatro desoxirribonucleótidos trifosfato (dATP, dTTP, dGTP, dCTP), ATP para las helicasas y ligasas, y Mg2+ como cofactor enzimático. Las reacciones enzimáticas clave incluyen la síntesis de ADN por polimerasas con actividad correctora 3-5 exonucleasa, la unión de fragmentos de Okazaki por ADN ligasa, y la reparación inmediata de errores por sistemas de mismatch repair. Los productos finales son dos moléculas de ADN idénticas con cromátidas hermanas unidas por cohesinas, listas para la segregación en mitosis, con subproductos como pirofosfato que se hidroliza para impulsar la reacción.',
        organelos: 'Núcleo (cromatina), Focos de replicación (replisomas), Nucléolo (genes ribosómicos), Heterocromatina (replicación tardía)',
        balanceEnergetico: 'Consumo: 2 ATP por nucleótido incorporado, ATP para helicasas. Total: ~12 millones ATP. Balance neto: -12,000,000 ATP por genoma completo',
        enzimas: 'ADN polimerasas α/δ/ε, Helicasas MCM2-7, Primasa, ADN ligasa, Topoisomerasas I/II, PCNA, RPA, Exonucleasas 3-5',
        productos: 'Cromátidas hermanas → Unidas por cohesinas. ADN replicado → Empaquetado con histonas. Pirofosfato → Hidrólisis para energía',
        variacionesFisiologicas: 'Más lenta en heterocromatina, variable según longitud cromosómica',
        alteracionesPatologia: 'Errores en cáncer colorrectal hereditario, defectos en progeria, inhibición por quimioterapia'
      },
      sintesisHistonas: {
        nombre: 'Síntesis de histonas nucleares',
        descripcionIntegrada: 'La síntesis de histonas está estrictamente acoplada temporalmente con la replicación del ADN, incrementándose hasta 50 veces durante la fase S para empaquetar el ADN recién sintetizado. En el citoplasma, los ribosomas traducen intensamente los mARNs de histonas H2A, H2B, H3 y H4 bajo regulación específica del ciclo celular, mientras que en el núcleo estas histonas se ensamblan rápidamente en nucleosomas con el ADN replicado. Los promotores principales incluyen factores de transcripción E2F que activan los genes de histonas, el complejo NPAT/cyclin E que regula la transcripción específica de fase S, y señales de la replicación del ADN que coordinan ambos procesos. La regulación ocurre mediante la estabilización de mARNs de histonas por proteínas específicas como SLBP, la degradación rápida de histonas no utilizadas para evitar toxicidad, y modificaciones post-traduccionales que facilitan el ensamblaje cromático. Los precursores necesarios son aminoácidos específicos ricos en lisina y arginina, ATP para la síntesis proteica, y cofactores para las modificaciones como acetil-CoA y S-adenosilmetionina. Las reacciones enzimáticas incluyen histonas acetiltransferasas que modifican las histonas recién sintetizadas, chaperonas como CAF-1 y ASF1 que facilitan el ensamblaje nucleosomal, y histonas desacetilasas que modulan la estructura cromatínica. Los productos finales son nucleosomas maduros que empaquetan el ADN replicado manteniendo la estructura cromática, con histonas excedentes siendo degradadas por el proteasoma para prevenir la formación de agregados tóxicos.',
        organelos: 'Citoplasma (síntesis), Núcleo (ensamblaje), Cromatina (incorporación), Proteasomas (degradación excedentes)',
        balanceEnergetico: 'Consumo: 4 ATP por aminoácido, acetil-CoA para modificaciones. Total: ~400 ATP por nucleosoma. Balance neto: -2,000,000 ATP por genoma',
        enzimas: 'ARN polimerasa II, Histonas acetiltransferasas (HAT), CAF-1, ASF1, SLBP, Histonas desacetilasas (HDAC), Proteasoma 26S',
        productos: 'Nucleosomas maduros → Empaquetamiento cromático. Histonas modificadas → Regulación epigenética. Excedentes → Degradación proteasomal',
        variacionesFisiologicas: 'Incremento de 50 veces respecto a otras fases, regulación por ciclo celular',
        alteracionesPatologia: 'Alteraciones en leucemias, mutaciones en histonas en gliomas pediátricos'
      },
      sintesisNucleotidos: {
        nombre: 'Síntesis masiva de desoxirribonucleótidos',
        descripcionIntegrada: 'La síntesis de dNTPs se intensifica dramáticamente durante la fase S para proporcionar los precursores necesarios para la replicación del ADN. En el citoplasma, la ribonucleótido reductasa convierte ribonucleótidos en desoxirribonucleótidos, mientras que las vías de salvamento reciclan bases nitrogenadas y la síntesis de novo produce nucleótidos desde precursores simples. Los promotores principales incluyen la activación de ribonucleótido reductasa por CDK2, la regulación alostérica por ATP/dATP que controla la especificidad, y factores de transcripción que incrementan las enzimas de síntesis. La regulación ocurre mediante la compartimentalización subcelular que separa síntesis y utilización, inhibición por retroalimentación que previene desbalances, y la degradación de la subunidad R2 de ribonucleótido reductasa fuera de fase S. Los precursores necesarios son ribonucleósidos difosfato (CDP, UDP, ADP, GDP), NADPH como donador de electrones, folato y vitamina B12 para síntesis de timidina, y glutamina para síntesis de novo. Las reacciones enzimáticas clave incluyen ribonucleótido reductasa que cataliza la reducción de ribonucleótidos, timidilato sintasa que produce dTMP, dihidrofolato reductasa que recicla folato, y nucleósido difosfato quinasa que fosforila dNDPs a dNTPs. Los productos finales son pools equilibrados de dATP, dTTP, dGTP y dCTP almacenados en el citoplasma, listos para ser utilizados por las ADN polimerasas, con subproductos como dihidrofolato que se recicla continuamente.',
        organelos: 'Citoplasma (síntesis principal), Mitocondrias (pool separado), Núcleo (utilización), Peroxisomas (vías de salvamento)',
        balanceEnergetico: 'Consumo: 2 NADPH por dNTP, ATP para fosforilaciones. Total: ~8 NADPH por nucleótido. Balance neto: -48,000,000 NADPH equivalentes',
        enzimas: 'Ribonucleótido reductasa (R1/R2), Timidilato sintasa, Dihidrofolato reductasa, Nucleósido difosfato quinasa, PRPP sintetasa',
        productos: 'dNTPs equilibrados → Pool citoplasmático para replicación. Dihidrofolato → Reciclaje por DHFR. Bases libres → Vías de salvamento',
        variacionesFisiologicas: 'Aumenta 10-20 veces en fase S, regulada por disponibilidad de folato',
        alteracionesPatologia: 'Anemia megaloblástica por deficiencia de folato/B12, inhibición por metotrexato en quimioterapia'
      },
      reparacionADN: {
        nombre: 'Sistemas de reparación del ADN activos',
        descripcionIntegrada: 'Durante la replicación se activan múltiples sistemas de reparación que funcionan coordinadamente para mantener la fidelidad genética. En las horquillas de replicación, el sistema de mismatch repair detecta y corrige errores de apareamiento inmediatamente después de la síntesis, mientras que los sistemas de reparación por escisión corrigen daños en las bases. Los promotores principales incluyen PCNA que recluta factores de reparación a sitios de replicación, ATR quinasa que detecta problemas replicativos y activa checkpoints, y p53 que coordina la respuesta al daño del ADN. La regulación ocurre mediante la fosforilación de proteínas de reparación por quinasas de checkpoint, la ubiquitinación que marca proteínas para degradación o activación, y la acetilación de histonas que facilita el acceso a la cromatina dañada. Los precursores necesarios son dNTPs para síntesis reparativa, ATP para helicasas y ligasas de reparación, y NAD+ para enzimas PARP que detectan roturas. Las reacciones enzimáticas incluyen glicosilasas que eliminan bases dañadas, endonucleasas que cortan el ADN dañado, ADN polimerasas especializadas que sintetizan parches reparativos, y ligasas que sellan las roturas. Los productos finales son segmentos de ADN reparado con fidelidad restaurada, proteínas de checkpoint activadas que pueden detener el ciclo si es necesario, y señales de estrés que alertan a la célula sobre problemas genómicos.',
        organelos: 'Núcleo (cromatina), Horquillas de replicación (sitios activos), Focos de reparación (concentración enzimática)',
        balanceEnergetico: 'Consumo: ATP para helicasas, dNTPs para síntesis reparativa. Total: ~1000 ATP por evento. Balance neto: -500,000 ATP por fase S',
        enzimas: 'MSH2/6 (mismatch repair), PARP1/2, ATR/Chk1, BRCA1/2, Rad51, DNA-PK, Ligasa IV, Polimerasas especializadas',
        productos: 'ADN reparado → Fidelidad genética restaurada. Checkpoints activados → Detención del ciclo si necesario. Histonas modificadas → Marcas epigenéticas',
        variacionesFisiologicas: 'Más activa en regiones de replicación tardía, variable según exposición a mutágenos',
        alteracionesPatologia: 'Defectos en cáncer colorrectal hereditario, síndrome de Lynch, predisposición a cáncer por mutaciones BRCA'
      }
    },
    exercises: [
      {
        question: "¿Cuál es la característica principal de la replicación semiconservativa?",
        options: ["Ambas cadenas son nuevas", "Una cadena es original y una nueva", "Ambas cadenas son originales", "Se forman múltiples copias"],
        correct: 1,
        feedback: "En la replicación semiconservativa, cada molécula hija contiene una cadena original y una recién sintetizada."
      },
      {
        question: "¿Qué enzima es responsable de la síntesis de desoxirribonucleótidos?",
        options: ["ADN polimerasa", "Ribonucleótido reductasa", "Timidilato sintasa", "Helicasa"],
        correct: 1,
        feedback: "La ribonucleótido reductasa convierte ribonucleótidos en desoxirribonucleótidos necesarios para la síntesis de ADN."
      },
      {
        question: "¿Cuántas veces aumenta la síntesis de histonas durante la fase S?",
        options: ["5 veces", "10 veces", "25 veces", "50 veces"],
        correct: 3,
        feedback: "La síntesis de histonas aumenta hasta 50 veces para empaquetar el ADN recién replicado."
      },
      {
        question: "¿Qué checkpoint detecta problemas durante la replicación?",
        options: ["G1/S", "Intra-S", "G2/M", "Mitótico"],
        correct: 1,
        feedback: "El checkpoint intra-S mediado por ATR detecta horquillas de replicación bloqueadas y activa respuestas de reparación."
      },
      {
        question: "¿Cuál es la duración típica de la fase S en células de mamíferos?",
        options: ["2-4 horas", "6-8 horas", "10-12 horas", "15-20 horas"],
        correct: 1,
        feedback: "La fase S típicamente dura 6-8 horas en células de mamíferos para replicar todo el genoma."
      },
      {
        question: "¿Qué vitaminas son esenciales para la síntesis de timidina?",
        options: ["A y D", "B12 y folato", "C y E", "K y biotina"],
        correct: 1,
        feedback: "El folato y la vitamina B12 son esenciales para la síntesis de timidina a través del metabolismo de un carbono."
      },
      {
        question: "¿Cuántos orígenes de replicación aproximadamente se activan en células humanas?",
        options: ["1,000", "5,000", "10,000", "50,000"],
        correct: 2,
        feedback: "Aproximadamente 10,000 orígenes de replicación se activan simultáneamente en el genoma humano."
      },
      {
        question: "¿Qué enfermedad resulta de deficiencias en folato durante la fase S?",
        options: ["Anemia ferropénica", "Anemia megaloblástica", "Talasemia", "Anemia aplásica"],
        correct: 1,
        feedback: "La deficiencia de folato causa anemia megaloblástica por síntesis defectuosa de timidina y replicación anormal del ADN."
      },
      {
        question: "¿Qué sistema repara errores de apareamiento inmediatamente después de la replicación?",
        options: ["Reparación por escisión", "Mismatch repair", "Reparación homóloga", "NHEJ"],
        correct: 1,
        feedback: "El sistema de mismatch repair detecta y corrige errores de apareamiento inmediatamente después de la síntesis."
      },
      {
        question: "¿Qué complejo ciclina-CDK regula la fase S?",
        options: ["Ciclina D-CDK4/6", "Ciclina A-CDK2", "Ciclina B-CDK1", "Ciclina E-CDK2"],
        correct: 1,
        feedback: "El complejo ciclina A-CDK2 regula la progresión y eventos de la fase S, incluyendo la fosforilación de proteínas replicativas."
      }
    ],
    criticalThinking: [
      {
        question: "¿Qué pasaría si la replicación del ADN fuera completamente conservativa en lugar de semiconservativa?",
        hints: [
          "Considera cómo se distribuiría el ADN original vs. el nuevo",
          "Piensa en las implicaciones para la herencia epigenética",
          "Reflexiona sobre la detección de errores y reparación"
        ],
        reasoning: "Analiza: 1) El mecanismo de replicación conservativa, 2) Cómo afectaría la distribución de modificaciones epigenéticas, 3) Las consecuencias para la fidelidad y reparación del ADN"
      },
      {
        question: "¿Qué pasaría si una célula tuviera deficiencia severa de folato durante la fase S?",
        hints: [
          "Considera el papel del folato en la síntesis de timidina",
          "Piensa en cómo esto afectaría la replicación del ADN",
          "Reflexiona sobre los checkpoints que se activarían"
        ],
        reasoning: "Evalúa: 1) El impacto en la síntesis de nucleótidos, 2) Las consecuencias para la velocidad y fidelidad de replicación, 3) Los mecanismos de respuesta al estrés replicativo"
      },
      {
        question: "¿Qué pasaría si los sistemas de reparación de ADN estuvieran completamente inactivos durante la fase S?",
        hints: [
          "Considera los tipos de errores que ocurren durante la replicación",
          "Piensa en la acumulación de mutaciones",
          "Reflexiona sobre la viabilidad celular a largo plazo"
        ],
        reasoning: "Analiza: 1) Los tipos de daños que se acumularían, 2) El impacto en la estabilidad genómica, 3) Las consecuencias para la supervivencia celular y desarrollo de cáncer"
      }
    ],
    caseStudies: {
      agronomia: {
        titulo: "Esterilidad masculina en híbridos de maíz por defectos en microsporogénesis",
        contexto: "Empresa semillera detecta alta tasa de esterilidad polen en nueva línea híbrida de maíz, con anteras que no liberan polen viable y reducción del 70% en producción de semilla.",
        relevancia: "La microsporogénesis requiere replicación precisa del ADN durante la fase S en células madre de polen. Errores en esta fase causan aberraciones cromosómicas y esterilidad masculina.",
        caracteristicas: "Análisis citológico muestra microsporocitos con replicación incompleta de ADN, formación de puentes anafásicos, fragmentos cromosómicos, y aborto de microsporas en estadios tempranos.",
        medidas: "Análisis genético para identificar genes de reparación de ADN defectuosos, selección de líneas parentales con meiosis normal, y desarrollo de marcadores moleculares para detección temprana de esterilidad."
      },
      biologia: {
        titulo: "Resistencia a radiación UV en extremófilo Deinococcus radiodurans",
        contexto: "Investigación sobre mecanismos de resistencia a radiación en D. radiodurans para aplicaciones en biotecnología espacial, estudiando cómo repara masivamente su ADN fragmentado.",
        relevancia: "Este organismo puede reparar cientos de roturas de doble cadena durante la fase S, utilizando sistemas de reparación homóloga altamente eficientes que podrían aplicarse en biotecnología.",
        caracteristicas: "Análisis molecular muestra replicación del ADN acoplada a reparación homóloga masiva, sobreexpresión de RecA y proteínas SSB, y reconstitución completa del genoma en 2-3 horas post-irradiación.",
        medidas: "Clonación de genes de reparación para transferir a otros organismos, desarrollo de sistemas de expresión para proteínas de reparación, y aplicación en mejoramiento de cultivos resistentes a estrés."
      },
      enfermeria: {
        titulo: "Neutropenia severa en paciente tratado con metotrexato",
        contexto: "Paciente con artritis reumatoide desarrolla neutropenia severa (500 neutrófilos/μL) después de aumentar dosis de metotrexato, con riesgo alto de infecciones oportunistas.",
        relevancia: "El metotrexato inhibe la dihidrofolato reductasa, bloqueando la síntesis de timidina durante la fase S en células hematopoyéticas de rápida división como los neutrófilos.",
        caracteristicas: "Hemograma muestra pancitopenia con megaloblastosis, aspirado de médula ósea revela arrestó en fase S de precursores mieloides, y niveles elevados de homocisteína sérica.",
        medidas: "Suspensión temporal de metotrexato, administración de ácido folínico (leucovorín) para rescate, monitoreo diario de hemograma, y profilaxis antimicrobiana hasta recuperación hematológica."
      },
      estomatologia: {
        titulo: "Mucositis oral severa post-radioterapia en cáncer de cabeza y cuello",
        contexto: "Paciente con carcinoma escamocelular de lengua desarrolla mucositis grado 4 durante radioterapia, con ulceración extensa y dolor severo que impide alimentación oral.",
        relevancia: "La radiación ionizante causa roturas de doble cadena en ADN durante la fase S de células basales del epitelio oral, activando apoptosis masiva y pérdida de renovación epitelial.",
        caracteristicas: "Biopsia muestra células basales con daño masivo al ADN, activación de p53 y ATM, arrestó en fase S, y pérdida de capacidad regenerativa del epitelio estratificado.",
        medidas: "Interrupción temporal de radioterapia, aplicación tópica de factores de crecimiento epidérmico, enjuagues con alopurinol para reducir radicales libres, y soporte nutricional parenteral."
      },
      nutricion: {
        titulo: "Defectos del tubo neural por deficiencia de folato en embarazo",
        contexto: "Mujer embarazada de 22 años con dieta restrictiva presenta niveles bajos de folato sérico. Ultrasonido a las 20 semanas revela espina bífida en feto.",
        relevancia: "El folato es esencial para la síntesis de timidina durante la fase S en células del tubo neural embrionario. Su deficiencia causa errores de replicación y fallas en el cierre neural.",
        caracteristicas: "Análisis bioquímico muestra deficiencia de folato y B12, elevación de homocisteína, y estudios en modelos animales confirman alteraciones en replicación del ADN neural durante neurulación.",
        medidas: "Suplementación inmediata con ácido fólico 5mg/día, evaluación genética para defectos en metabolismo de folatos, consejería genética, y seguimiento obstétrico especializado para manejo de defecto neural."
      },
      medicina: {
        titulo: "Resistencia a gemcitabina en adenocarcinoma pancreático",
        contexto: "Paciente con cáncer de páncreas avanzado muestra progresión tumoral después de 4 ciclos de gemcitabina, con aumento de marcadores tumorales y nuevas lesiones hepáticas.",
        relevancia: "La gemcitabina es un análogo de nucleósido que se incorpora al ADN durante la fase S, causando terminación de cadena. La resistencia involucra alteraciones en enzimas de metabolismo de nucleótidos.",
        caracteristicas: "Análisis molecular del tumor muestra sobreexpresión de ribonucleótido reductasa, deficiencia en quinasas activadoras de gemcitabina, y mutaciones en genes de reparación de ADN como BRCA2.",
        medidas: "Cambio a esquema FOLFIRINOX, evaluación de mutaciones BRCA para terapia con inhibidores PARP, análisis de biomarcadores de resistencia, y consideración de ensayos clínicos con nuevos agentes."
      },
      qfb: {
        titulo: "Desarrollo de profármaco antiviral dirigido a polimerasa de hepatitis B",
        contexto: "Laboratorio farmacéutico desarrolla análogo de nucleósido para tratar hepatitis B crónica, pero encuentra toxicidad mitocondrial inesperada en estudios de fase II.",
        relevancia: "Los análogos de nucleósidos pueden interferir con la replicación del ADN mitocondrial durante la fase S, causando toxicidad en tejidos con alta demanda energética como hígado y músculo.",
        caracteristicas: "Estudios toxicológicos muestran depleción de ADN mitocondrial, disfunción de la cadena respiratoria, acidosis láctica, y hepatotoxicidad relacionada con inhibición de la polimerasa gamma mitocondrial.",
        medidas: "Modificación estructural para reducir afinidad por polimerasa gamma, desarrollo de formulaciones dirigidas específicamente a hepatocitos, y establecimiento de biomarcadores de toxicidad mitocondrial."
      },
      veterinaria: {
        titulo: "Inmunodeficiencia hereditaria en potros árabes por defecto en reparación de ADN",
        contexto: "Criador de caballos árabes observa alta mortalidad neonatal por infecciones recurrentes en potros de cierta línea genética, con inmunodeficiencia severa combinada.",
        relevancia: "La inmunodeficiencia combinada severa en árabes se debe a mutación en gen de reparación de ADN, afectando la recombinación V(D)J durante la fase S en linfocitos en desarrollo.",
        caracteristicas: "Análisis genético muestra mutación en gen de reparación de roturas de doble cadena, ausencia de linfocitos T y B maduros, y falla en recombinación de genes de inmunoglobulinas.",
        medidas: "Pruebas genéticas en reproductores para identificar portadores, eliminación de animales afectados de programas reproductivos, y desarrollo de protocolo de manejo para potros afectados con ambiente estéril."
      }
    },
    diseases: [
      {
        nombre: "Xeroderma pigmentoso",
        tipo: "Humana - Enfermedad genética de reparación del ADN",
        descripcion: "Trastorno autosómico recesivo caracterizado por defectos en la reparación por escisión de nucleótidos, causando acumulación de daños al ADN durante la fase S.",
        causas: "Mutaciones en genes XPA-XPG, POLH (XP-V). Deficiencia en reparación de dímeros de pirimidina causados por radiación UV durante la replicación del ADN en fase S.",
        sintomas: "Fotosensibilidad extrema, quemaduras solares severas, envejecimiento prematuro de la piel, múltiples cánceres cutáneos, cataratas, retraso del crecimiento, deterioro neurológico.",
        pronostico: "Expectativa de vida reducida (37 años promedio). Riesgo de cáncer de piel 1000 veces mayor. Forma neurológica: deterioro progresivo. Protección solar estricta mejora pronóstico.",
        epidemiologia: "Prevalencia: 1 en 250,000 en EE.UU., 1 en 22,000 en Japón. Mayor frecuencia en poblaciones consanguíneas. 800 casos reportados mundialmente. Diagnóstico promedio: 2-3 años."
      },
      {
        nombre: "Síndrome de Werner",
        tipo: "Humana - Síndrome de envejecimiento prematuro",
        descripcion: "Progeria del adulto causada por mutaciones en la helicasa WRN, esencial para la replicación del ADN y reparación durante la fase S.",
        causas: "Mutaciones en el gen WRN (8p12) que codifica una helicasa RecQ. La proteína defectuosa causa problemas en la replicación del ADN, especialmente en secuencias repetitivas.",
        sintomas: "Envejecimiento prematuro después de los 20 años: canicie, calvicie, cataratas, diabetes tipo 2, osteoporosis, aterosclerosis, úlceras cutáneas, voz aguda.",
        pronostico: "Expectativa de vida: 46-47 años. Muerte por infarto de miocardio (40%) o cáncer (20%). Calidad de vida deteriora progresivamente después de los 30 años.",
        epidemiologia: "Prevalencia: 1 en 200,000-1,000,000. Mayor frecuencia en Japón (1 en 100,000) y Cerdeña. >1,300 casos reportados globalmente. Consanguinidad aumenta riesgo 5-10 veces."
      },
      {
        nombre: "Anemia de Fanconi",
        tipo: "Humana - Síndrome de falla medular hereditaria",
        descripcion: "Trastorno genético que afecta la reparación de entrecruzamientos del ADN durante la fase S, causando inestabilidad cromosómica y falla medular progresiva.",
        causas: "Mutaciones en genes FANC (A-W), más común FANCA (60%). Defectos en reparación homóloga de roturas de doble cadena durante la replicación del ADN.",
        sintomas: "Malformaciones congénitas (pulgares ausentes, manchas café con leche), falla medular progresiva, predisposición a cánceres (leucemia, tumores sólidos), retraso del crecimiento.",
        pronostico: "Supervivencia mediana: 20-30 años. Falla medular en 90% a los 20 años. Riesgo de cáncer 500-700 veces mayor. Trasplante de médula ósea mejora supervivencia.",
        epidemiologia: "Incidencia: 1 en 100,000-350,000 nacimientos. Portadores: 1 en 181 (población general). Mayor en judíos ashkenazi (1 en 89), afrikaners, españoles gitanos."
      },
      {
        nombre: "Virus del mosaico del tabaco",
        tipo: "Vegetal - Enfermedad viral",
        descripcion: "Infección viral que interfiere con la replicación del ADN en células vegetales durante la fase S, causando alteraciones en la síntesis de ácidos nucleicos.",
        causas: "Infección por Tobacco mosaic virus (TMV). El virus interfiere con la maquinaria de replicación celular, compitiendo por nucleótidos y alterando la síntesis de ADN.",
        sintomas: "Mosaico de colores en hojas (verde claro/oscuro), deformación foliar, enanismo, reducción del rendimiento, necrosis en casos severos.",
        pronostico: "Pérdidas de rendimiento del 10-90% según variedad y condiciones. Infección sistémica irreversible. Plantas afectadas permanecen infectadas de por vida.",
        epidemiologia: "Presente mundialmente en >350 especies. Pérdidas anuales de $100 millones en tabaco. Afecta 30% de cultivos de solanáceas en regiones templadas. Transmisión mecánica 100% eficiente."
      },
      {
        nombre: "Inmunodeficiencia combinada severa equina",
        tipo: "Animal - Defecto inmunológico genético",
        descripcion: "Enfermedad hereditaria en caballos árabes causada por defectos en la recombinación V(D)J durante la fase S en linfocitos en desarrollo.",
        causas: "Mutación en el gen DNA-PKcs (cromosoma 9), esencial para la reparación de roturas de doble cadena durante la recombinación de genes de inmunoglobulinas.",
        sintomas: "Infecciones respiratorias recurrentes desde el nacimiento, diarrea crónica, neumonía, retraso del crecimiento, muerte antes de los 6 meses de edad.",
        pronostico: "Mortalidad del 100% antes de los 6 meses. No existe tratamiento efectivo. Muerte por infecciones oportunistas severas.",
        epidemiologia: "Frecuencia: 1 en 2,500 potros árabes. Portadores: 8-25% de caballos árabes registrados. Mayor prevalencia en líneas de sangre específicas. Pérdidas económicas significativas en crianza."
      }
    ]
  },
  g2: {
    id: 'g2',
    title: 'Fase G2',
    subtitle: 'Segundo crecimiento',
    icon: 'cpu',
    color: 'bg-purple-500',
    overview: {
      general: 'La fase G2 (Gap 2) representa el segundo período de crecimiento del ciclo celular, actuando como una fase crítica de control de calidad entre la replicación del ADN y la división nuclear. Durante este período, que típicamente dura 3-4 horas en células de mamíferos, la célula no solo continúa creciendo hasta alcanzar el tamaño apropiado para la división, sino que también sintetiza todas las proteínas necesarias para el complejo proceso de mitosis y somete el ADN recién replicado a rigurosos controles de integridad.',
      duracionComparativa: {
        embrionarias: { duracion: '10-20 minutos', caracteristicas: 'Checkpoint mínimo, rápida acumulación de ciclina B y proteínas mitóticas' },
        crecimientoRapido: { duracion: '3-4 horas', caracteristicas: 'Control de calidad eficiente, síntesis activa de tubulinas y reguladores' },
        crecimientoMedio: { duracion: '4-6 horas', caracteristicas: 'Checkpoint G2/M robusto, crecimiento celular moderado' },
        crecimientoLento: { duracion: '6-12 horas', caracteristicas: 'Verificación exhaustiva de integridad del ADN, crecimiento pausado' },
        estresadas: { duracion: '12-48 horas', caracteristicas: 'Activación prolongada de p53, reparación de daños al ADN' },
        cancerosas: { duracion: '2-3 horas', caracteristicas: 'Checkpoints defectuosos, progresión acelerada hacia mitosis' }
      },

      objetivo: 'El objetivo principal de G2 es asegurar que la célula esté completamente preparada para una división exitosa. Esto implica verificar meticulosamente que la replicación del ADN se haya completado sin errores, que no existan daños en el material genético, sintetizar todas las proteínas del aparato mitótico incluyendo tubulinas, proteínas motoras y reguladores del huso, duplicar y madurar los centrosomas que organizarán el huso mitótico, y confirmar que la célula ha alcanzado el tamaño y la masa apropiados para generar dos células hijas viables.',
      procesosMetabolicos: 'G2 se caracteriza por una síntesis intensiva de α y β tubulinas que formarán los microtúbulos del huso mitótico, producción masiva de proteínas motoras como dineína y quinesinas, metabolismo energético extremadamente elevado para generar el ATP necesario para la mitosis (que puede consumir hasta 10 veces más energía que otras fases), síntesis de proteínas reguladoras del ciclo celular incluyendo ciclina B, APC/C y condensinas, y producción de enzimas necesarias para la condensación cromosómica.',
      regulacion: 'La regulación de G2 está dominada por el complejo ciclina B-CDK1, también conocido como MPF (Factor Promotor de la Mitosis), cuya activación marca la transición hacia la mitosis. Las quinasas ATM y ATR funcionan como sensores de daño al ADN, activando cascadas de señalización que incluyen a Chk1 y Chk2, las cuales pueden fosforilar y activar p53 para detener el ciclo si se detectan problemas. La quinasa Wee1 mantiene inactivo a CDK1 mediante fosforilación inhibitoria, mientras que la fosfatasa Cdc25 lo activa removiendo estas fosforilaciones cuando las condiciones son apropiadas.',
      contextoPatologico: {
        humano: 'La ataxia telangiectasia, causada por mutaciones en el gen ATM, resulta en defectos severos en el checkpoint G2/M, llevando a inestabilidad cromosómica y alta predisposición al cáncer. El síndrome de Bloom, debido a mutaciones en la helicasa BLM, causa intercambios cromosómicos excesivos durante G2. Muchos cánceres agresivos presentan defectos en el checkpoint G2/M, permitiendo que células con ADN dañado procedan a mitosis. El síndrome de Down muestra alteraciones características en la duración y regulación de G2.',
        animal: 'En bovinos, ciertos defectos genéticos causan inestabilidad cromosómica que se manifiesta especialmente durante G2, resultando en abortos y malformaciones. Los équidos pueden presentar defectos congénitos relacionados con alteraciones en la regulación de G2 durante el desarrollo embrionario, especialmente en razas con alta consanguinidad. Algunas razas caninas muestran predisposición a cánceres asociados con defectos en checkpoints de G2.',
        vegetal: 'Las fallas en el checkpoint G2/M en plantas pueden resultar en poliploidía, donde las células proceden a replicar su ADN sin dividirse, creando variedades con múltiples juegos cromosómicos. La esterilidad masculina en algunos cultivos resulta de defectos específicos en G2 durante la microsporogénesis, impidiendo la formación normal de polen. El estrés por metales pesados puede interferir con la regulación normal de G2 en plantas, causando aberraciones cromosómicas.'
      },
      comunicacionExtracelular: 'Durante G2, las células son especialmente sensibles a señales extracelulares que pueden influir en la decisión de proceder con la mitosis. Las citoquinas proinflamatorias pueden activar checkpoints de G2 como mecanismo de protección tisular. La respuesta a factores de estrés ambiental como radiación, toxinas o cambios de temperatura puede activar p53 y detener la progresión en G2. La comunicación a través de uniones gap permite que las células coordinen su entrada en mitosis, especialmente importante en tejidos que requieren división sincronizada. Las señales de densidad celular pueden activar inhibición por contacto, deteniendo la progresión de G2 cuando el espacio es limitado.'
    },
    metabolicProcesses: {
      sintesisTubulinas: {
        nombre: 'Síntesis de tubulinas para el huso mitótico',
        descripcionIntegrada: 'Durante las últimas 2-3 horas de G2, se intensifica dramáticamente la síntesis de α y β tubulinas para formar los microtúbulos del huso mitótico. En el citoplasma, los ribosomas libres y del retículo endoplasmático traducen intensamente los mARNs de TUBA1A, TUBB y otros genes de tubulina bajo regulación específica del ciclo celular, mientras que en el centrosoma estas tubulinas se ensamblan en microtúbulos que serán cruciales para la captura y segregación cromosómica. Los promotores principales incluyen factores de transcripción E2F que activan la expresión de genes de tubulina, c-Myc que regula la síntesis proteica general, y señales del centrosoma que coordinan la nucleación de microtúbulos. La regulación ocurre mediante modificaciones post-traduccionales como acetilación y tirosina que modulan la estabilidad de microtúbulos, chaperonas específicas que asisten el plegamiento correcto de tubulinas, y factores que controlan la nucleación desde el centrosoma. Los precursores necesarios son aminoácidos específicos para síntesis proteica, GTP para polimerización de microtúbulos, y ATP para modificaciones post-traduccionales. Las reacciones enzimáticas clave incluyen tubulina acetiltransferasa que estabiliza microtúbulos, tubulina tirosina ligasa que modula la dinámica, y γ-tubulina que nuclea nuevos microtúbulos desde el centrosoma. Los productos finales son microtúbulos dinámicos organizados desde el centrosoma que formarán el huso mitótico, con subproductos como tubulinas modificadas que se reciclan continuamente para mantener la dinámica del citoesqueleto.',
        organelos: 'Citoplasma (síntesis), Centrosoma (nucleación), Retículo endoplasmático (síntesis), Microtúbulos citoplasmáticos',
        balanceEnergetico: 'Consumo: 4 ATP por aminoácido, GTP para polimerización. Total: ~15,000 ATP por conjunto tubulinas. Balance neto: -150,000 ATP',
        enzimas: 'Tubulina acetiltransferasa, Tubulina desacetilasa, Tubulina tirosina ligasa, γ-TuRC, Chaperonas CCT, Factores de nucleación',
        productos: 'Microtúbulos dinámicos → Huso mitótico. Tubulinas modificadas → Estabilidad diferencial. Pool de tubulinas → Reserva citoplasmática',
        variacionesFisiologicas: 'Incremento de 5-10 veces respecto a otras fases, variable según tamaño celular',
        alteracionesPatologia: 'Defectos en microcefalia primaria, resistencia a taxanos en cáncer, neuropatías periféricas'
      },
      acumulacionCiclinaB: {
        nombre: 'Acumulación de ciclina B y formación del MPF',
        descripcionIntegrada: 'La síntesis de ciclina B ocurre gradualmente durante G2 con acumulación progresiva hasta alcanzar niveles críticos al final de esta fase. En el citoplasma, la ciclina B se sintetiza y almacena en estado inactivo formando complejos con CDK1, mientras que su activación está bloqueada por fosforilaciones inhibitorias de Wee1 quinasa hasta que las condiciones sean apropiadas para la entrada en mitosis. Los promotores principales incluyen factores de transcripción E2F liberados por la fosforilación de Rb, señales de integridad del ADN que permiten la progresión, y factores de crecimiento que mantienen la síntesis activa. La regulación ocurre mediante Wee1 quinasa que fosforila e inactiva CDK1, Cdc25 fosfatasa que remueve estas fosforilaciones activando el complejo, y checkpoints de daño al ADN que pueden bloquear la activación si es necesario. Los precursores necesarios son aminoácidos para síntesis de ciclina B, ATP para fosforilaciones regulatorias, y cofactores metálicos para la actividad quinasa. Las reacciones enzimáticas incluyen CDK1 que fosforila múltiples sustratos mitóticos, Wee1 que mantiene el control inhibitorio, y Cdc25 que activa el MPF cuando las condiciones son apropiadas. Los productos finales son complejos ciclina B-CDK1 activos (MPF) que fosforilan proteínas clave como histona H3, lamininas nucleares y condensinas, iniciando los eventos de la mitosis, con la ciclina B siendo posteriormente degradada por APC/C para permitir la salida de mitosis.',
        organelos: 'Citoplasma (síntesis y almacenamiento), Núcleo (translocación), Centrosoma (localización parcial)',
        balanceEnergetico: 'Consumo: 4 ATP por aminoácido, ATP para fosforilaciones. Total: ~2,000 ATP por ciclo. Balance neto: -20,000 ATP',
        enzimas: 'CDK1 (Cdc2), Wee1 quinasa, Cdc25 fosfatasa, APC/C, Separasa, Chaperonas Hsp90, Ubiquitin ligasas',
        productos: 'MPF activo → Entrada en mitosis. Sustratos fosforilados → Eventos mitóticos. Ciclina B degradada → Salida de mitosis',
        variacionesFisiologicas: 'Niveles bajos hasta final de G2, activación súbita, degradación rápida en anafase',
        alteracionesPatologia: 'Sobreexpresión en cánceres agresivos, defectos en checkpoint G2/M en tumores, resistencia a inhibidores de CDK'
      },
      duplicacionCentrosoma: {
        nombre: 'Duplicación y maduración del centrosoma',
        descripcionIntegrada: 'La duplicación del centrosoma se inicia en S tardía pero su maduración funcional ocurre durante G2, preparando dos centrosomas competentes para organizar el huso mitótico bipolar. En el centrosoma, el centriolo madre sirve como molde para la formación del centriolo hijo, mientras que el material pericentriolar se expande masivamente incorporando γ-tubulina, pericentrina y otras proteínas necesarias para la nucleación de microtúbulos. Los promotores principales incluyen PLK1 quinasa que regula la duplicación y maduración, Aurora A que controla la separación de centrosomas, y factores del ciclo celular que coordinan el timing con otras fases. La regulación ocurre mediante el sistema de "licensing" que asegura una sola duplicación por ciclo, quinasas que fosforilan proteínas centrosomales para su activación, y checkpoints que verifican la correcta duplicación antes de mitosis. Los precursores necesarios son aminoácidos para síntesis de proteínas centrosomales, ATP para modificaciones post-traduccionales, y γ-tubulina para complejos de nucleación. Las reacciones enzimáticas clave incluyen PLK1 que fosforila múltiples sustratos centrosomales, Aurora A que regula la maduración, y γ-TuRC que forma complejos de nucleación de microtúbulos. Los productos finales son dos centrosomas maduros y funcionales capaces de nuclear microtúbulos y formar un huso bipolar, con proteínas centrosomales fosforiladas que regulan su actividad durante la mitosis.',
        organelos: 'Centrosoma (centriolo madre y hijo), Material pericentriolar, Citoplasma circundante',
        balanceEnergetico: 'Consumo: ATP para síntesis proteica, fosforilaciones. Total: ~5,000 ATP por duplicación. Balance neto: -50,000 ATP',
        enzimas: 'PLK1 quinasa, Aurora A, γ-TuRC, Separasa, Pericentrina, Ninina, Factores de duplicación SAS-4/6',
        productos: 'Centrosomas duplicados → Polos del huso. Material pericentriolar → Nucleación microtúbulos. Proteínas fosforiladas → Actividad regulada',
        variacionesFisiologicas: 'Un evento por ciclo celular, timing preciso con progresión del ciclo',
        alteracionesPatologia: 'Amplificación centrosomal en cánceres, defectos en microcefalia primaria, inestabilidad cromosómica'
      },
      sintesisReguladores: {
        nombre: 'Síntesis de proteínas reguladoras mitóticas',
        descripcionIntegrada: 'Durante toda la fase G2 se sintetizan masivamente las proteínas reguladoras que orquestarán los eventos de la mitosis, alcanzando concentraciones máximas al final de esta fase. En el citoplasma se producen componentes del complejo APC/C, condensinas I y II, proteínas del cinetocoro, y quinasas mitóticas, mientras que en el núcleo se acumulan factores que regularán la condensación cromosómica y el checkpoint del huso. Los promotores principales incluyen factores de transcripción E2F que activan genes mitóticos, c-Myc que regula la síntesis proteica general, y señales del ciclo celular que coordinan la expresión temporal. La regulación ocurre mediante fosforilación que activa o inactiva estas proteínas según el contexto, ubiquitinación que controla su degradación, y localización subcelular que determina su función específica. Los precursores necesarios son aminoácidos para síntesis proteica, ATP para modificaciones post-traduccionales, y cofactores metálicos para actividad enzimática. Las reacciones enzimáticas incluyen Aurora B que fosforila condensinas y histonas, PLK1 que regula múltiples aspectos mitóticos, y APC/C que controlará la progresión de mitosis mediante degradación selectiva. Los productos finales son complejos proteicos funcionales listos para ejecutar la mitosis: condensinas para compactar cromosomas, APC/C para controlar transiciones, y quinasas para coordinar eventos temporales, con estas proteínas siendo posteriormente modificadas o degradadas para permitir progresión ordenada.',
        organelos: 'Citoplasma (síntesis), Núcleo (acumulación), Cinetocoros (localización específica), Centrosomas (quinasas)',
        balanceEnergetico: 'Consumo: 4 ATP por aminoácido, ATP para fosforilaciones. Total: ~25,000 ATP por conjunto. Balance neto: -250,000 ATP',
        enzimas: 'Aurora B, PLK1, Haspin quinasa, PP1/PP2A fosfatasas, Separasa, APC/C, Condensinas I/II, Proteínas del cinetocoro',
        productos: 'Condensinas → Compactación cromosómica. APC/C → Control de transiciones. Quinasas mitóticas → Coordinación temporal. Cinetocoros → Captura microtúbulos',
        variacionesFisiologicas: 'Expresión específica de fase G2, localización subcelular dinámica durante mitosis',
        alteracionesPatologia: 'Mutaciones en APC en cáncer colorrectal, defectos de condensinas en linfomas, alteraciones de Aurora en tumores sólidos'
      }
    },
    exercises: [
      {
        question: "¿Cuál es la función principal del checkpoint G2/M?",
        options: ["Verificar la replicación completa del ADN", "Controlar el tamaño celular", "Regular la síntesis proteica", "Activar la apoptosis"],
        correct: 0,
        feedback: "El checkpoint G2/M verifica que la replicación del ADN se haya completado correctamente antes de permitir la entrada en mitosis."
      },
      {
        question: "¿Qué complejo ciclina-CDK es conocido como MPF?",
        options: ["Ciclina D-CDK4", "Ciclina E-CDK2", "Ciclina A-CDK2", "Ciclina B-CDK1"],
        correct: 3,
        feedback: "El complejo ciclina B-CDK1 es el Factor Promotor de Mitosis (MPF) que regula la entrada en mitosis."
      },
      {
        question: "¿Qué quinasa mantiene inactivo a CDK1 durante G2?",
        options: ["Aurora A", "PLK1", "Wee1", "ATR"],
        correct: 2,
        feedback: "Wee1 quinasa fosforila e inactiva a CDK1, manteniéndolo inactivo hasta que las condiciones sean apropiadas."
      },
      {
        question: "¿Cuál es la duración típica de G2 en células de mamíferos?",
        options: ["1-2 horas", "3-4 horas", "6-8 horas", "10-12 horas"],
        correct: 1,
        feedback: "La fase G2 típicamente dura 3-4 horas en células de mamíferos en condiciones normales."
      },
      {
        question: "¿Qué proteínas se sintetizan intensivamente durante G2?",
        options: ["Histonas", "Tubulinas", "Ciclinas D", "Factores de transcripción"],
        correct: 1,
        feedback: "Las tubulinas α y β se sintetizan intensivamente para formar los microtúbulos del huso mitótico."
      },
      {
        question: "¿Qué fosfatasa activa a CDK1 removiendo fosforilaciones inhibitorias?",
        options: ["PP1", "PP2A", "Cdc25", "Calcineurina"],
        correct: 2,
        feedback: "La fosfatasa Cdc25 activa a CDK1 removiendo las fosforilaciones inhibitorias cuando las condiciones son apropiadas."
      },
      {
        question: "¿Qué síndrome resulta de mutaciones en el gen ATM?",
        options: ["Síndrome de Li-Fraumeni", "Ataxia telangiectasia", "Síndrome de Bloom", "Xeroderma pigmentoso"],
        correct: 1,
        feedback: "La ataxia telangiectasia resulta de mutaciones en ATM, causando defectos en el checkpoint G2/M."
      },
      {
        question: "Durante G2, ¿cuántas veces puede aumentar el consumo de ATP?",
        options: ["2 veces", "5 veces", "10 veces", "20 veces"],
        correct: 2,
        feedback: "El metabolismo energético puede elevarse hasta 10 veces para generar el ATP necesario para la mitosis."
      },
      {
        question: "¿Qué proceso ocurre con el centrosoma durante G2?",
        options: ["Duplicación", "Maduración", "Degradación", "Migración"],
        correct: 1,
        feedback: "Durante G2 ocurre la maduración del centrosoma duplicado, preparándolo para organizar el huso mitótico."
      },
      {
        question: "¿Qué tipo de células tienen G2 extremadamente corto?",
        options: ["Neuronas", "Células embrionarias", "Hepatocitos", "Linfocitos"],
        correct: 1,
        feedback: "Las células embrionarias tienen G2 muy corto (10-20 minutos) con checkpoints mínimos para división rápida."
      }
    ],
    criticalThinking: [
      {
        question: "¿Qué pasaría si el checkpoint G2/M estuviera completamente inactivo en una célula?",
        hints: [
          "Considera qué verifica este checkpoint antes de la mitosis",
          "Piensa en las consecuencias de entrar en mitosis con ADN dañado",
          "Reflexiona sobre la estabilidad cromosómica resultante"
        ],
        reasoning: "Analiza: 1) Los controles que se perderían, 2) Las consecuencias de mitosis prematura o con ADN defectuoso, 3) El impacto en la estabilidad genómica y desarrollo tumoral"
      },
      {
        question: "¿Qué pasaría si una célula no pudiera sintetizar tubulinas durante G2?",
        hints: [
          "Considera el papel de las tubulinas en la formación del huso mitótico",
          "Piensa en cómo esto afectaría la progresión hacia mitosis",
          "Reflexiona sobre los checkpoints que podrían activarse"
        ],
        reasoning: "Evalúa: 1) El impacto en la formación del aparato mitótico, 2) Las consecuencias para la segregación cromosómica, 3) Los mecanismos de detención del ciclo que se activarían"
      },
      {
        question: "¿Qué pasaría si el centrosoma se duplicara múltiples veces durante G2?",
        hints: [
          "Considera el papel del centrosoma en la organización del huso",
          "Piensa en cómo múltiples centrosomas afectarían la mitosis",
          "Reflexiona sobre las consecuencias para la segregación cromosómica"
        ],
        reasoning: "Analiza: 1) La formación de husos multipolares, 2) Las consecuencias para la distribución cromosómica, 3) El impacto en la viabilidad de las células hijas y desarrollo tumoral"
      }
    ],
    caseStudies: {
      agronomia: {
        titulo: "Malformación de frutos en tomate por estrés térmico durante floración",
        contexto: "Invernadero de tomates presenta alta incidencia de frutos deformados y con lóculos adicionales durante ola de calor, con temperaturas nocturnas superiores a 25°C por 2 semanas.",
        relevancia: "El estrés térmico durante G2 en células del ovario interfiere con la maduración del centrosoma y formación del huso mitótico, causando divisiones anómalas y malformación de frutos.",
        caracteristicas: "Análisis histológico muestra células del carpelo con centrosomas supernumerarios, formación de husos multipolares, aneuploidía en tejidos del fruto, y alteración en el patrón normal de división celular.",
        medidas: "Implementar sistema de enfriamiento nocturno, aplicar aspersión foliar durante horas de calor, seleccionar variedades tolerantes a calor, y ajustar programa de fertilización para reducir estrés."
      },
      biologia: {
        titulo: "Adaptación al estrés UV en corales de aguas someras del Caribe",
        contexto: "Estudio de blanqueamiento coralino en arrecifes caribeños muestra que algunas especies mantienen zooxantelas funcionales bajo alta radiación UV, mientras otras las pierden masivamente.",
        relevancia: "La radiación UV activa checkpoints G2/M en zooxantelas simbióticas. Especies resistentes tienen mecanismos eficientes de reparación de ADN que permiten progresión normal del ciclo celular.",
        caracteristicas: "Análisis molecular muestra activación diferencial de ATR/Chk1 en zooxantelas, variación en expresión de genes de reparación de ADN, y diferencias en duración de G2 entre especies resistentes y susceptibles.",
        medidas: "Identificar genes de resistencia UV para programas de conservación, desarrollar marcadores moleculares de estrés, y establecer protocolos de monitoreo de salud coralina basados en ciclo celular."
      },
      enfermeria: {
        titulo: "Manejo de paciente adolescente con síndrome de Down y leucemia aguda",
        contexto: "Paciente de 16 años con síndrome de Down desarrolla leucemia linfoblástica aguda. Presenta respuesta atípica a quimioterapia con toxicidad severa y recuperación lenta.",
        relevancia: "El síndrome de Down involucra trisomía 21 con sobreexpresión de genes que afectan checkpoints G2/M, alterando la respuesta a agentes quimioterapéuticos y aumentando toxicidad.",
        caracteristicas: "Análisis citogenético confirma trisomía 21, estudios de ciclo celular muestran checkpoint G2/M hiperactivo, mayor sensibilidad a metotrexato, y recuperación hematológica prolongada.",
        medidas: "Reducir dosis de quimioterapia según protocolos específicos para síndrome de Down, monitoreo estricto de toxicidad, soporte nutricional intensivo, y seguimiento neurológico por riesgo de neurotoxicidad."
      },
      estomatologia: {
        titulo: "Hiperplasia gingival severa en paciente con fenitoína",
        contexto: "Paciente epiléptico de 35 años en tratamiento con fenitoína desarrolla hiperplasia gingival severa que dificulta higiene oral y masticación, con sangrado espontáneo.",
        relevancia: "La fenitoína altera la regulación de G2/M en fibroblastos gingivales, causando proliferación descontrolada, síntesis excesiva de colágeno, y formación de tejido hiperplásico.",
        caracteristicas: "Biopsia gingival muestra fibroblastos con G2 prolongada, sobreexpresión de ciclina B, alteración en checkpoint G2/M, síntesis aumentada de matriz extracelular, e infiltrado inflamatorio crónico.",
        medidas: "Gingivectomía para reducir tejido hiperplásico, optimización de higiene oral con técnicas específicas, coordinación con neurólogo para considerar cambio de anticonvulsivante, y seguimiento periodontal estricto."
      },
      nutricion: {
        titulo: "Hepatotoxicidad por paracetamol en paciente con desnutrición proteica",
        contexto: "Paciente desnutrido de 28 años desarrolla hepatotoxicidad severa después de dosis terapéuticas de paracetamol, con elevación masiva de transaminasas y coagulopatía.",
        relevancia: "La desnutrición proteica reduce la síntesis de glutatión y altera checkpoints G2/M en hepatocitos, aumentando susceptibilidad al daño oxidativo y falla en reparación de ADN.",
        caracteristicas: "Análisis hepático muestra depleción de glutatión, activación de checkpoints de daño al ADN, arrestó prolongado en G2, apoptosis masiva de hepatocitos, y falla en regeneración hepática.",
        medidas: "Administración inmediata de N-acetilcisteína, soporte nutricional con aminoácidos esenciales, suplementación con antioxidantes, monitoreo de función hepática, y evaluación para trasplante si necesario."
      },
      medicina: {
        titulo: "Falla terapéutica con inhibidores de checkpoint en melanoma metastásico",
        contexto: "Paciente con melanoma metastásico muestra progresión tumoral después de 6 meses de tratamiento con pembrolizumab, con aparición de nuevas lesiones cerebrales y pulmonares.",
        relevancia: "La resistencia a inhibidores de checkpoint PD-1 puede involucrar alteraciones en checkpoints G2/M que permiten a células tumorales evadir apoptosis y continuar proliferando.",
        caracteristicas: "Análisis del tumor muestra pérdida de expresión de PD-L1, mutaciones en genes de checkpoints como ATM/ATR, alteraciones en p53, y activación de vías alternativas de supervivencia.",
        medidas: "Biopsia de lesión progresiva para análisis molecular, consideración de terapia combinada con inhibidores de checkpoint G2/M, evaluación para ensayos clínicos, y manejo de metástasis cerebrales con radiocirugía."
      },
      qfb: {
        titulo: "Optimización de inhibidor de Wee1 quinasa para terapia antitumoral",
        contexto: "Compuesto inhibidor de Wee1 muestra actividad antitumoral prometedora en modelos preclínicos, pero presenta cardiotoxicidad dosis-limitante en estudios de fase I.",
        relevancia: "Wee1 quinasa regula el checkpoint G2/M. Su inhibición puede causar entrada prematura en mitosis tanto en células tumorales como en cardiomiocitos, causando toxicidad cardíaca.",
        caracteristicas: "Estudios farmacocinéticos muestran acumulación del fármaco en tejido cardíaco, análisis histológico revela cardiomiocitos con mitosis anómala, y electrocardiograma muestra arritmias ventriculares.",
        medidas: "Modificar estructura química para reducir penetración cardíaca, desarrollar nanopartículas dirigidas específicamente a tumores, optimizar esquema de dosificación, y establecer biomarcadores de cardiotoxicidad."
      },
      veterinaria: {
        titulo: "Efectos de micotoxinas en reproducción bovina en zona rural",
        contexto: "Ganadería bovina presenta alta tasa de abortos y malformaciones congénitas después de consumir forraje contaminado con aflatoxinas durante época de lluvias prolongadas.",
        relevancia: "Las aflatoxinas interfieren con checkpoints G2/M en células embrionarias, causando aberraciones cromosómicas, fallas en desarrollo, y muerte embrionaria durante organogénesis.",
        caracteristicas: "Análisis de forraje confirma niveles altos de aflatoxina B1, estudios embrionarios muestran células con checkpoint G2/M alterado, aneuploidía, y defectos en formación de órganos.",
        medidas: "Eliminación inmediata de forraje contaminado, análisis de micotoxinas en alimentos, suplementación con adsorbentes de toxinas, mejoramiento de condiciones de almacenamiento, y monitoreo reproductivo del hato."
      }
    },
    diseases: [
      {
        nombre: "Ataxia telangiectasia",
        tipo: "Humana - Síndrome neurodegenerativo",
        descripcion: "Trastorno autosómico recesivo causado por mutaciones en el gen ATM, que codifica una quinasa esencial para el checkpoint G2/M y respuesta al daño del ADN.",
        causas: "Mutaciones en ATM (11q22-23). La proteína ATM defectuosa no puede activar checkpoints G2/M ante daño al ADN, permitiendo división celular con material genético dañado.",
        sintomas: "Ataxia cerebelosa progresiva, telangiectasias oculocutáneas, inmunodeficiencia, predisposición a cánceres (linfomas, leucemias), radiosensibilidad extrema, retraso del crecimiento.",
        pronostico: "Expectativa de vida: 20-30 años. Muerte por cáncer (40%) o infecciones respiratorias. Deterioro neurológico progresivo e irreversible. Calidad de vida severamente afectada.",
        epidemiologia: "Incidencia: 1 en 40,000-100,000 nacimientos. Portadores: 1% población general. Mayor en poblaciones consanguíneas. >500 mutaciones ATM identificadas."
      },
      {
        nombre: "Síndrome de Bloom",
        tipo: "Humana - Síndrome de inestabilidad cromosómica",
        descripcion: "Trastorno genético causado por mutaciones en la helicasa BLM, que causa intercambios cromosómicos excesivos durante G2 y alta predisposición al cáncer.",
        causas: "Mutaciones en BLM (15q26.1) que codifica una helicasa RecQ. La proteína defectuosa causa inestabilidad cromosómica masiva durante G2, con intercambios entre cromátidas hermanas 10 veces mayor.",
        sintomas: "Retraso del crecimiento prenatal y postnatal, eritema facial en mariposa, predisposición a múltiples cánceres desde edad temprana, diabetes mellitus, infertilidad.",
        pronostico: "Expectativa de vida: 27 años promedio. Cáncer en 50% antes de los 30 años. Tipos: leucemias, linfomas, carcinomas. Muerte prematura por complicaciones oncológicas.",
        epidemiologia: "Incidencia: 1 en 48,000 en judíos ashkenazi, muy raro en otras poblaciones. <300 casos reportados mundialmente. Portadores ashkenazi: 1 en 110."
      },
      {
        nombre: "Poliposis adenomatosa familiar",
        tipo: "Humana - Síndrome de predisposición al cáncer colorrectal",
        descripcion: "Síndrome hereditario causado por mutaciones en APC que afectan el checkpoint G2/M, causando proliferación descontrolada en mucosa colónica.",
        causas: "Mutaciones en APC (5q22). La proteína APC mutada no puede regular adecuadamente el checkpoint del huso mitótico, permitiendo aneuploidía y transformación neoplásica.",
        sintomas: "Cientos a miles de pólipos adenomatosos colorrectales desde la adolescencia, cáncer colorrectal inevitable sin tratamiento, manifestaciones extracolónicas (pólipos duodenales, tumores desmoides).",
        pronostico: "Cáncer colorrectal en 100% sin colectomía profiláctica. Con cirugía preventiva: supervivencia normal. Riesgo de cáncer duodenal del 4-12% a largo plazo.",
        epidemiologia: "Incidencia: 1 en 7,000-22,000 nacimientos. Representa 1% de todos los cánceres colorrectales. Penetrancia del 100% a los 35-40 años."
      },
      {
        nombre: "Agalla de la corona",
        tipo: "Vegetal - Enfermedad bacteriana",
        descripcion: "Tumor vegetal causado por Agrobacterium tumefaciens que altera el checkpoint G2/M en células meristemáticas, causando proliferación descontrolada.",
        causas: "Infección por Agrobacterium tumefaciens que transfiere genes oncogénicos (T-DNA) al genoma vegetal. Estos genes alteran la regulación de G2/M causando división celular descontrolada.",
        sintomas: "Tumores o agallas en cuello de la raíz, ramas y tronco. Crecimiento anormal, marchitez, reducción del vigor, muerte de plantas jóvenes en casos severos.",
        pronostico: "Crónico e incurable una vez establecido. Reduce rendimiento 10-50%. Plantas afectadas permanecen infectadas. Propagación a plantas sanas por heridas.",
        epidemiologia: "Presente mundialmente en >600 especies vegetales. Pérdidas anuales de $260 millones en fruticultura. Afecta especialmente rosáceas, vitáceas y solanáceas."
      },
      {
        nombre: "Linfoma bovino",
        tipo: "Animal - Neoplasia hematológica",
        descripcion: "Tumor linfoide en bovinos causado por el virus de la leucemia bovina (BLV) que interfiere con checkpoints G2/M en linfocitos B.",
        causas: "Infección por virus de la leucemia bovina (BLV, retrovirus). El virus integra su genoma causando alteraciones en regulación del ciclo celular, especialmente checkpoints G2/M.",
        sintomas: "Linfadenopatía generalizada, pérdida de peso, disminución de la producción láctea, tumores en diversos órganos, anemia, muerte en 2-6 meses tras síntomas clínicos.",
        pronostico: "Mortalidad del 100% una vez desarrollado linfoma. Fase asintomática puede durar años. 1-5% de animales infectados desarrollan linfoma. No existe tratamiento efectivo.",
        epidemiologia: "Prevalencia: 50-90% en rebaños lecheros en países endémicos. Pérdidas anuales de $525 millones en EE.UU. Transmisión por vectores hematófagos y fómites contaminados."
      }
    ]
  },
  mitosis: {
    id: 'mitosis',
    title: 'Mitosis',
    subtitle: 'División nuclear',
    icon: 'target',
    color: 'bg-red-500',
    overview: {
      general: 'La mitosis es el proceso de división nuclear que distribuye equitativamente las cromátidas hermanas entre dos núcleos hijos. Este proceso altamente regulado se divide en cinco fases: profase, prometafase, metafase, anafase y telofase, cada una con eventos moleculares específicos que aseguran la segregación correcta de los cromosomas.',
      duracionComparativa: {
        embrionarias: { duracion: '5-15 minutos', caracteristicas: 'Mitosis ultrarrápida, checkpoints mínimos' },
        crecimientoRapido: { duracion: '30-60 minutos', caracteristicas: 'División eficiente en tejidos proliferativos' },
        crecimientoMedio: { duracion: '1-2 horas', caracteristicas: 'Checkpoints robustos, división controlada' },
        cancerosas: { duracion: '15-45 minutos', caracteristicas: 'Checkpoints defectuosos, alta tasa de errores' }
      },
      objetivo: 'Distribuir equitativamente el material genético duplicado entre dos células hijas, manteniendo la estabilidad cromosómica y la integridad del genoma.',
      procesosMetabolicos: 'La mitosis requiere condensación cromosómica masiva, ensamblaje del huso mitótico, fosforilación de cientos de proteínas por quinasas mitóticas, y reorganización completa del citoesqueleto y organelos.',
      regulacion: 'Controlada por el complejo ciclina B-CDK1, quinasas Aurora A/B, PLK1, y el checkpoint del huso que asegura la correcta unión de cromosomas antes de la segregación.',
      contextoPatologico: {
        humano: 'Errores mitóticos causan aneuploidía asociada con cáncer, síndrome de Down, y envejecimiento. Defectos en quinasas mitóticas resultan en inestabilidad cromosómica.',
        animal: 'Problemas mitóticos en animales domésticos causan malformaciones congénitas y abortos. La exposición a toxinas puede interferir con la división celular.',
        vegetal: 'Errores mitóticos en plantas pueden generar poliploidía, útil en mejoramiento genético pero problemática en reproducción sexual.'
      },
      comunicacionExtracelular: 'Las células mitóticas secretan señales que alertan a células vecinas, pueden activar respuestas inmunes si hay errores, y coordinan la división en tejidos mediante factores paracrinos.'
    },
    metabolicProcesses: {
      condensacionCromosomica: {
        nombre: 'Condensación cromosómica',
        descripcionIntegrada: 'Los cromosomas se condensan hasta 10,000 veces su longitud interfásica mediante la acción de condensinas I y II activadas por fosforilación.',
        organelos: 'Núcleo (cromatina), Cromosomas condensados',
        balanceEnergetico: 'Consumo: ATP para ATPasas SMC. Balance neto: -50,000 ATP',
        enzimas: 'Condensina I/II, Topoisomerasa II, Histona H3 quinasa, Aurora B',
        productos: 'Cromosomas condensados → Segregación eficiente. Cromatina compactada → Protección durante división',
        variacionesFisiologicas: 'Variable según longitud cromosómica',
        alteracionesPatologia: 'Defectos en condensinas causan aberraciones cromosómicas'
      },
      ensamblajehuso: {
        nombre: 'Ensamblaje del huso mitótico',
        descripcionIntegrada: 'Formación del aparato bipolar que captura y segrega cromosomas mediante microtúbulos dinámicos organizados desde los centrosomas.',
        organelos: 'Centrosomas, Cinetocoros, Citoplasma',
        balanceEnergetico: 'Consumo: GTP para polimerización. Balance neto: -100,000 GTP',
        enzimas: 'Aurora A/B, PLK1, APC/C, Proteínas motoras (dineína, quinesina)',
        productos: 'Huso bipolar → Captura cromosómica. Cinetocoros → Unión microtúbulos',
        variacionesFisiologicas: 'Tamaño variable según tipo celular',
        alteracionesPatologia: 'Defectos causan no-disyunción y aneuploidía'
      }
    },
    exercises: [
      {
        question: "¿Cuáles son las cinco fases de la mitosis en orden?",
        options: ["Profase, metafase, anafase, telofase, citocinesis", "Profase, prometafase, metafase, anafase, telofase", "Interfase, profase, metafase, anafase, telofase", "G1, S, G2, profase, metafase"],
        correct: 1,
        feedback: "Las cinco fases de la mitosis son: profase, prometafase, metafase, anafase y telofase."
      },
      {
        question: "¿Cuántas veces se condensan los cromosomas durante la mitosis?",
        options: ["100 veces", "1,000 veces", "10,000 veces", "100,000 veces"],
        correct: 2,
        feedback: "Los cromosomas se condensan hasta 10,000 veces su longitud interfásica mediante condensinas."
      },
      {
        question: "¿Qué checkpoint asegura que todos los cromosomas estén unidos al huso?",
        options: ["G1/S", "Intra-S", "G2/M", "Checkpoint del huso"],
        correct: 3,
        feedback: "El checkpoint del huso verifica que todos los cromosomas estén correctamente unidos antes de permitir la segregación."
      },
      {
        question: "¿Qué quinasa es crucial para la condensación cromosómica?",
        options: ["CDK1", "Aurora B", "PLK1", "ATR"],
        correct: 1,
        feedback: "Aurora B quinasa es esencial para la condensación cromosómica y la función del cinetocoro."
      },
      {
        question: "¿En qué fase se forma el huso mitótico?",
        options: ["Profase", "Prometafase", "Metafase", "Anafase"],
        correct: 1,
        feedback: "El huso mitótico se ensambla principalmente durante la prometafase cuando se desintegra la envoltura nuclear."
      },
      {
        question: "¿Qué estructura conecta las cromátidas hermanas?",
        options: ["Cinetocoros", "Cohesinas", "Condensinas", "Centrómeros"],
        correct: 1,
        feedback: "Las cohesinas mantienen unidas las cromátidas hermanas hasta que son cortadas por separasa en anafase."
      },
      {
        question: "¿Cuál es la duración típica de la mitosis en células humanas?",
        options: ["5-15 minutos", "30-60 minutos", "2-4 horas", "6-8 horas"],
        correct: 1,
        feedback: "La mitosis típicamente dura 30-60 minutos en células humanas con checkpoints normales."
      },
      {
        question: "¿Qué puede causar aneuploidía?",
        options: ["Condensación excesiva", "Errores en la segregación", "Síntesis rápida de histonas", "Checkpoint muy activo"],
        correct: 1,
        feedback: "Los errores en la segregación cromosómica durante la mitosis pueden resultar en aneuploidía."
      },
      {
        question: "¿Qué complejo degrada las cohesinas en anafase?",
        options: ["Proteasoma", "APC/C", "SCF", "Condensinas"],
        correct: 1,
        feedback: "El complejo APC/C activa la separasa que corta las cohesinas, permitiendo la separación de cromátidas."
      },
      {
        question: "¿En qué fase se reconstituye la envoltura nuclear?",
        options: ["Prometafase", "Metafase", "Anafase", "Telofase"],
        correct: 3,
        feedback: "La envoltura nuclear se reconstituye durante la telofase alrededor de cada conjunto de cromosomas."
      }
    ],
    criticalThinking: [
      {
        question: "¿Qué pasaría si el checkpoint del huso mitótico no funcionara y las células procedieran a anafase sin verificar la unión de cromosomas?",
        hints: [
          "Considera qué verifica el checkpoint del huso",
          "Piensa en las consecuencias de la segregación prematura",
          "Reflexiona sobre la distribución cromosómica resultante"
        ],
        reasoning: "Analiza: 1) Los mecanismos normales del checkpoint del huso, 2) Las consecuencias de la no-disyunción cromosómica, 3) El impacto en la generación de aneuploidía y cáncer"
      },
      {
        question: "¿Qué pasaría si los cromosomas no se condensaran adecuadamente durante la mitosis?",
        hints: [
          "Considera por qué es necesaria la condensación cromosómica",
          "Piensa en cómo esto afectaría la segregación",
          "Reflexiona sobre la integridad del material genético"
        ],
        reasoning: "Evalúa: 1) La función de la condensación en la segregación, 2) Las consecuencias de cromosomas mal compactados, 3) El impacto en la fidelidad de la división celular"
      },
      {
        question: "¿Qué pasaría si las cohesinas no fueran degradadas durante la anafase?",
        hints: [
          "Considera el papel de las cohesinas en mantener unidas las cromátidas",
          "Piensa en qué ocurre cuando no se separan las cromátidas hermanas",
          "Reflexiona sobre las consecuencias para las células hijas"
        ],
        reasoning: "Analiza: 1) El mecanismo normal de separación de cromátidas, 2) Las consecuencias de la falta de separación, 3) El impacto en la distribución del material genético"
      }
    ],
    caseStudies: {
      medicina: {
        titulo: "Inestabilidad cromosómica en cáncer colorrectal con mutación APC",
        contexto: "Paciente de 52 años con poliposis adenomatosa familiar desarrolla cáncer colorrectal con alta inestabilidad cromosómica y resistencia a quimioterapia convencional.",
        relevancia: "Las mutaciones en APC alteran el checkpoint del huso mitótico, permitiendo que células con cromosomas mal distribuidos sobrevivan, generando aneuploidía masiva y heterogeneidad tumoral.",
        caracteristicas: "Análisis citogenético muestra cariotipo hiperdiplóide con múltiples aberraciones, estudios de mitosis revelan segregación cromosómica anómala, y secuenciación identifica pérdida de función de APC.",
        medidas: "Terapia dirigida con inhibidores de quinasas mitóticas, análisis de biomarcadores de inestabilidad cromosómica para selección de tratamiento, y seguimiento con citometría de flujo para monitorear aneuploidía."
      },
      veterinaria: {
        titulo: "Malformaciones congénitas en terneros por exposición materna a herbicidas",
        contexto: "Ganadería presenta alta incidencia de terneros con malformaciones del sistema nervioso central después de que las vacas gestantes pastaran en campos tratados con herbicidas organofosforados.",
        relevancia: "Los organofosforados interfieren con quinasas mitóticas durante el desarrollo embrionario, causando errores en la segregación cromosómica y malformaciones del tubo neural.",
        caracteristicas: "Análisis histopatológico muestra células embrionarias con mitosis aberrantes, formación de husos multipolares, aneuploidía en tejido neural, y defectos en cierre del tubo neural.",
        medidas: "Suspender uso de organofosforados durante gestación, implementar zonas de exclusión para ganado gestante, monitoreo reproductivo del hato, y análisis genético de descendencia afectada."
      },
      agronomia: {
        titulo: "Producción de variedades poliploides de fresa mediante colchicina",
        contexto: "Programa de mejoramiento genético busca desarrollar fresas triploides sin semillas para mercado comercial, utilizando tratamiento con colchicina para inducir poliploidía.",
        relevancia: "La colchicina bloquea la formación del huso mitótico impidiendo la segregación cromosómica, resultando en células con múltiples juegos cromosómicos y frutos sin semillas viables.",
        caracteristicas: "Análisis citológico confirma células triploides (3n=24), frutos de mayor tamaño sin semillas desarrolladas, mayor contenido de azúcares, pero reducción en viabilidad de polen.",
        medidas: "Optimizar concentración de colchicina para máxima supervivencia, seleccionar plantas con mejor vigor vegetativo, propagación vegetativa para mantener genotipos triploides, y evaluación agronómica de rendimiento."
      },
      biologia: {
        titulo: "Evolución de resistencia a antimitóticos en poblaciones de Drosophila",
        contexto: "Estudio evolutivo en laboratorio expone poblaciones de Drosophila a concentraciones subletales de colchicina durante 50 generaciones para estudiar adaptación a estrés mitótico.",
        relevancia: "La presión selectiva sobre la mitosis puede generar mutaciones compensatorias en genes del huso mitótico, revelando mecanismos evolutivos de resistencia a agentes antimitóticos.",
        caracteristicas: "Análisis genómico muestra mutaciones en genes de tubulina y proteínas motoras, aumento en expresión de quinasas de checkpoint, y desarrollo de mitosis más robusta ante estrés.",
        medidas: "Secuenciación genómica comparativa entre poblaciones control y tratadas, análisis funcional de mutaciones identificadas, y estudios de fitness para evaluar costos evolutivos de resistencia."
      },
      enfermeria: {
        titulo: "Cuidados especializados en paciente con leucemia tratada con vincristina",
        contexto: "Paciente pediátrico de 8 años con leucemia linfoblástica aguda desarrolla neuropatía periférica severa durante tratamiento con vincristina, afectando movilidad y calidad de vida.",
        relevancia: "La vincristina interfiere con microtúbulos tanto en células tumorales como en neuronas, causando neuropatía por alteración del transporte axonal que depende de la función mitótica normal.",
        caracteristicas: "Evaluación neurológica muestra pérdida de reflejos tendinosos, debilidad distal, parestesias, y análisis electrofisiológico confirma neuropatía axonal sensitivomotora.",
        medidas: "Reducción de dosis de vincristina según protocolo, fisioterapia intensiva para mantener función motora, manejo del dolor neuropático, y seguimiento neurológico para evaluar recuperación."
      },
      estomatologia: {
        titulo: "Proliferación anómala en carcinoma oral por defectos mitóticos",
        contexto: "Paciente de 65 años fumador presenta carcinoma escamocelular de lengua con crecimiento acelerado y alta capacidad metastásica, resistente a radioterapia convencional.",
        relevancia: "Los carcinomas orales agresivos frecuentemente presentan defectos en checkpoints mitóticos, permitiendo proliferación descontrolada y resistencia a tratamientos que dependen de apoptosis inducida por daño.",
        caracteristicas: "Biopsia muestra células con mitosis aberrantes, aneuploidía masiva, sobreexpresión de Aurora quinasas, y pérdida de función de p53 que compromete checkpoints mitóticos.",
        medidas: "Terapia combinada con inhibidores de Aurora quinasas, radioterapia hiperfraccionada para superar resistencia, evaluación molecular para terapias dirigidas, y seguimiento estrecho de respuesta tumoral."
      },
      nutricion: {
        titulo: "Efecto protector de antioxidantes en división celular durante quimioterapia",
        contexto: "Estudio nutricional evalúa si la suplementación con antioxidantes puede reducir efectos secundarios de quimioterapia sin comprometer eficacia antitumoral en pacientes oncológicos.",
        relevancia: "Los antioxidantes pueden proteger células normales del daño mitótico causado por quimioterapia, pero existe controversia sobre si también protegen células tumorales reduciendo eficacia del tratamiento.",
        caracteristicas: "Análisis de marcadores de estrés oxidativo muestra reducción en células normales suplementadas, estudios de mitosis revelan menor daño cromosómico, pero mantenimiento de efecto antitumoral.",
        medidas: "Protocolo de suplementación con vitaminas C y E durante quimioterapia, monitoreo de marcadores de estrés oxidativo, evaluación de respuesta tumoral, y seguimiento de efectos secundarios hematológicos."
      },
      qfb: {
        titulo: "Desarrollo de inhibidor selectivo de Aurora B quinasa para cáncer",
        contexto: "Empresa biotecnológica desarrolla nuevo inhibidor de Aurora B con selectividad mejorada, pero enfrenta desafíos de toxicidad hematológica en estudios clínicos fase I.",
        relevancia: "Aurora B es esencial para la segregación cromosómica correcta durante mitosis. Su inhibición selectiva en células tumorales vs. normales es crucial para ventana terapéutica adecuada.",
        caracteristicas: "Estudios preclínicos muestran potente actividad antitumoral, pero análisis farmacocinéticos revelan acumulación en médula ósea causando trombocitopenia y neutropenia dosis-limitantes.",
        medidas: "Modificación de formulación para reducir exposición en médula ósea, desarrollo de sistemas de liberación dirigida al tumor, optimización de esquemas de dosificación intermitente, y biomarcadores predictivos de toxicidad."
      }
    },
    diseases: [
      {
        nombre: "Síndrome de Down",
        tipo: "Humana - Aneuploidía cromosómica",
        descripcion: "Trastorno genético causado por trisomía del cromosoma 21, resultado de errores en la segregación cromosómica durante la mitosis o meiosis.",
        causas: "No disyunción del cromosoma 21 durante meiosis materna (95%), translocación robertsoniana (4%), mosaicismo (1%). Riesgo aumenta con edad materna avanzada.",
        sintomas: "Discapacidad intelectual, rasgos faciales característicos, hipotonía, cardiopatías congénitas (40%), defectos gastrointestinales, mayor riesgo de leucemia y Alzheimer.",
        pronostico: "Expectativa de vida: 60-70 años (mejoró de 25 años en 1980). Calidad de vida variable. 80% vive independientemente con apoyo. Complicaciones cardíacas principales causa de muerte.",
        epidemiologia: "Incidencia: 1 en 700-800 nacimientos. Aumenta con edad materna: 1/1,250 (25 años) a 1/100 (40 años). Prevalencia: 400,000 personas en EE.UU."
      },
      {
        nombre: "Microcefalia primaria autosómica recesiva",
        tipo: "Humana - Trastorno del desarrollo cerebral",
        descripcion: "Grupo de trastornos causados por defectos en proteínas del centrosoma y huso mitótico durante la neurogénesis, resultando en reducción del tamaño cerebral.",
        causas: "Mutaciones en genes MCPH1-MCPH25 (ASPM, CDK5RAP2, CENPJ, otros). Defectos en centrosomas y quinasas mitóticas causan división anormal de progenitores neurales.",
        sintomas: "Microcefalia severa (perímetro cefálico <-3 DE), discapacidad intelectual profunda, convulsiones, retraso motor, estatura baja, rasgos faciales distintivos.",
        pronostico: "Discapacidad intelectual permanente y severa. Expectativa de vida reducida por complicaciones neurológicas. Desarrollo motor muy limitado. Requiere cuidados de por vida.",
        epidemiologia: "Incidencia: 1 en 30,000-250,000 nacimientos. Mayor en poblaciones consanguíneas (1 en 10,000). ASPM es la forma más común (40% de casos)."
      },
      {
        nombre: "Cáncer colorrectal con inestabilidad cromosómica",
        tipo: "Humana - Neoplasia con aneuploidía",
        descripcion: "Subtipo de cáncer colorrectal caracterizado por aneuploidía masiva debido a defectos en el checkpoint del huso mitótico y segregación cromosómica.",
        causas: "Mutaciones en APC, TP53, KRAS que afectan checkpoints mitóticos. Defectos en proteínas del cinetocoro y checkpoint del huso permiten aneuploidía progresiva.",
        sintomas: "Sangrado rectal, cambios en hábitos intestinales, dolor abdominal, pérdida de peso, anemia. Tumores típicamente voluminosos y heterogéneos.",
        pronostico: "Supervivencia a 5 años: 65% (todos los estadios). Estadio I: 90%, Estadio IV: 14%. Inestabilidad cromosómica asociada con peor pronóstico y resistencia a terapia.",
        epidemiologia: "Tercera causa de cáncer mundialmente. 1.9 millones casos nuevos/año. Representa 85% de cánceres colorrectales. Incidencia aumenta con edad (pico 60-70 años)."
      },
      {
        nombre: "Poliploidía en fresa cultivada",
        tipo: "Vegetal - Alteración cromosómica",
        descripcion: "Condición en fresas comerciales (Fragaria × ananassa) que son octoploides debido a errores históricos en la mitosis durante hibridación interespecífica.",
        causas: "Hibridación entre especies diploides seguida de duplicación cromosómica por fallas en mitosis. Errores en citocinesis durante desarrollo reproductivo mantienen poliploidía.",
        sintomas: "Frutos grandes sin semillas viables, vigor vegetativo aumentado, flores más grandes, menor fertilidad, propagación principalmente vegetativa.",
        pronostico: "Ventajoso comercialmente por frutos grandes y sin semillas. Desventaja: dependencia de propagación vegetativa, menor diversidad genética, susceptibilidad a enfermedades.",
        epidemiologia: "100% de fresas comerciales son octoploides. Producción mundial: 9 millones toneladas/año. Valor económico: $5 billones anuales. Cultivadas en >75 países."
      },
      {
        nombre: "Síndrome de Wobbler en perros",
        tipo: "Animal - Malformación espinal",
        descripcion: "Malformación cervical en razas grandes causada por alteraciones en la mitosis de células del cartílago durante el desarrollo embrionario.",
        causas: "Predisposición genética que afecta la división de condrocitos durante desarrollo vertebral. Errores mitóticos causan formación anormal de cartílago articular cervical.",
        sintomas: "Ataxia de miembros posteriores, debilidad, incoordinación, dificultad para caminar, dolor cervical, progresión a tetraparesia en casos severos.",
        pronostico: "Variable según severidad. Casos leves: manejo conservador. Casos severos: cirugía necesaria. Sin tratamiento: progresión a parálisis. Calidad de vida comprometida.",
        epidemiologia: "Prevalencia: 2.5% en Doberman, 5% en Gran Danés. Machos más afectados (3:1). Edad de presentación: 6 meses-9 años. Costo tratamiento: $3,000-15,000."
      }
    ]
  },
  citocinesis: {
    id: 'citocinesis',
    title: 'Citocinesis',
    subtitle: 'División citoplasmática',
    icon: 'scissors',
    color: 'bg-orange-500',
    overview: {
      general: 'La citocinesis es el proceso de división física del citoplasma que sigue a la mitosis, resultando en dos células hijas independientes. En células animales ocurre mediante constricción por un anillo contráctil de actina-miosina, mientras que en plantas se forma una nueva pared celular.',
      duracionComparativa: {
        animales: { duracion: '10-30 minutos', caracteristicas: 'Constricción por anillo contráctil' },
        vegetales: { duracion: '30-60 minutos', caracteristicas: 'Formación de fragmoplasto y pared celular' },
        levaduras: { duracion: '5-15 minutos', caracteristicas: 'Formación de septo de quitina' }
      },
      objetivo: 'Dividir físicamente el citoplasma y organelos entre dos células hijas, completando el proceso de división celular iniciado por la mitosis.',
      procesosMetabolicos: 'Requiere ensamblaje del anillo contráctil, reorganización del citoesqueleto, distribución de organelos, y síntesis de nueva membrana plasmática.',
      regulacion: 'Controlada por la zona central del huso, quinasas Aurora B y PLK1, y la GTPasa RhoA que regula la formación del anillo contráctil.',
      contextoPatologico: {
        humano: 'Fallas en citocinesis causan binucleación, tetraploidía y predisposición al cáncer. Defectos hereditarios en proteínas contráctiles causan miopatías.',
        animal: 'Problemas en citocinesis durante el desarrollo embrionario resultan en malformaciones y muerte embrionaria en especies domésticas.',
        vegetal: 'Defectos en formación de pared celular causan debilidad estructural y susceptibilidad a patógenos en cultivos.'
      },
      comunicacionExtracelular: 'Las células en citocinesis liberan señales que coordinan la división en tejidos, pueden activar respuestas de reparación si hay fallas, y establecen nuevas conexiones intercelulares.'
    },
    metabolicProcesses: {
      anilloContractil: {
        nombre: 'Formación del anillo contráctil',
        descripcionIntegrada: 'Ensamblaje de filamentos de actina y miosina II en el ecuador celular para generar la fuerza constrictiva que divide la célula.',
        organelos: 'Citoplasma ecuatorial, Membrana plasmática',
        balanceEnergetico: 'Consumo: ATP para contracción actina-miosina. Balance neto: -25,000 ATP',
        enzimas: 'Miosina II, Formina, RhoA GTPasa, Aurora B, Septinas',
        productos: 'Anillo contráctil → Constricción celular. Surco de división → Separación física',
        variacionesFisiologicas: 'Variable según tamaño celular y tipo de tejido',
        alteracionesPatologia: 'Defectos causan binucleación y tetraploidía'
      },
      distribucionOrganelos: {
        nombre: 'Distribución de organelos',
        descripcionIntegrada: 'Reparto equitativo de mitocondrias, retículo endoplasmático y otros organelos entre células hijas mediante mecanismos activos y pasivos.',
        organelos: 'Mitocondrias, RE, Aparato de Golgi, Vesículas',
        balanceEnergetico: 'Consumo: ATP para transporte activo. Balance neto: -10,000 ATP',
        enzimas: 'Motores moleculares, Dinamina, Proteínas de fusión, Quinasas reguladoras',
        productos: 'Organelos distribuidos → Células hijas funcionales. Membranas repartidas → Integridad celular',
        variacionesFisiologicas: 'Distribución asimétrica en algunos tipos celulares',
        alteracionesPatologia: 'Distribución desigual causa disfunción celular'
      }
    },
    exercises: [
      {
        question: "¿Cómo se divide el citoplasma en células animales?",
        options: ["Formación de pared celular", "Anillo contráctil de actina-miosina", "Fragmentación", "Gemación"],
        correct: 1,
        feedback: "En células animales, un anillo contráctil de actina-miosina se forma en el ecuador celular para dividir el citoplasma."
      },
      {
        question: "¿Qué GTPasa regula la formación del anillo contráctil?",
        options: ["Ras", "Rab", "RhoA", "Ran"],
        correct: 2,
        feedback: "RhoA GTPasa regula la formación y contracción del anillo de actina-miosina durante la citocinesis."
      },
      {
        question: "¿Cuál es la duración típica de la citocinesis en células animales?",
        options: ["1-5 minutos", "10-30 minutos", "1-2 horas", "3-4 horas"],
        correct: 1,
        feedback: "La citocinesis en células animales típicamente dura 10-30 minutos para completar la división física."
      },
      {
        question: "¿Cómo se forma la nueva pared celular en plantas?",
        options: ["Anillo contráctil", "Fragmoplasto", "Constricción", "Gemación"],
        correct: 1,
        feedback: "En plantas, el fragmoplasto forma una nueva pared celular desde el centro hacia afuera."
      },
      {
        question: "¿Qué puede resultar de fallas en la citocinesis?",
        options: ["Apoptosis", "Binucleación", "Diferenciación", "Quiescencia"],
        correct: 1,
        feedback: "Las fallas en citocinesis pueden resultar en células binucleadas y eventualmente tetraploidía."
      },
      {
        question: "¿Qué quinasa regula el timing de la citocinesis?",
        options: ["CDK1", "Aurora B", "PLK1", "Todas las anteriores"],
        correct: 3,
        feedback: "CDK1, Aurora B y PLK1 trabajan coordinadamente para regular el timing y progresión de la citocinesis."
      },
      {
        question: "¿Dónde se forma el anillo contráctil?",
        options: ["En los polos celulares", "En el ecuador celular", "En el núcleo", "En el citoplasma"],
        correct: 1,
        feedback: "El anillo contráctil se forma en el ecuador celular, perpendicular al huso mitótico."
      },
      {
        question: "¿Qué organelos deben distribuirse durante la citocinesis?",
        options: ["Solo mitocondrias", "Solo retículo endoplasmático", "Mitocondrias y RE principalmente", "Solo ribosomas"],
        correct: 2,
        feedback: "Las mitocondrias y el retículo endoplasmático son los principales organelos que deben distribuirse equitativamente."
      },
      {
        question: "¿Cuánto ATP aproximadamente consume la citocinesis?",
        options: ["1,000 ATP", "10,000 ATP", "25,000 ATP", "100,000 ATP"],
        correct: 2,
        feedback: "La citocinesis consume aproximadamente 25,000 ATP principalmente para la contracción del anillo de actina-miosina."
      },
      {
        question: "¿Qué diferencia principal existe entre citocinesis animal y vegetal?",
        options: ["Duración del proceso", "Consumo energético", "Mecanismo de división", "Distribución de organelos"],
        correct: 2,
        feedback: "La principal diferencia es el mecanismo: constricción por anillo contráctil en animales vs. formación de pared celular en plantas."
      }
    ],
    criticalThinking: [
      {
        question: "¿Qué pasaría si el anillo contráctil de actina-miosina no se formara correctamente durante la citocinesis?",
        hints: [
          "Considera el papel del anillo contráctil en la división",
          "Piensa en las consecuencias de una citocinesis incompleta",
          "Reflexiona sobre el destino de una célula binucleada"
        ],
        reasoning: "Analiza: 1) El mecanismo normal de formación del anillo contráctil, 2) Las consecuencias de la falla en citocinesis, 3) El impacto de la binucleación en ciclos celulares futuros"
      },
      {
        question: "¿Qué pasaría si los organelos no se distribuyeran equitativamente durante la citocinesis?",
        hints: [
          "Considera qué organelos son críticos para la función celular",
          "Piensa en las consecuencias de la distribución asimétrica",
          "Reflexiona sobre la viabilidad de las células hijas"
        ],
        reasoning: "Evalúa: 1) Los mecanismos de distribución de organelos, 2) Las consecuencias funcionales de la distribución desigual, 3) El impacto en la supervivencia y función de las células hijas"
      },
      {
        question: "¿Qué pasaría si la citocinesis ocurriera antes de que se completara la mitosis?",
        hints: [
          "Considera la coordinación temporal entre mitosis y citocinesis",
          "Piensa en las consecuencias de una división prematura del citoplasma",
          "Reflexiona sobre la distribución cromosómica resultante"
        ],
        reasoning: "Analiza: 1) La importancia del timing en la división celular, 2) Las consecuencias de la descoordinación temporal, 3) El impacto en la distribución del material genético y viabilidad celular"
      }
    ],
    caseStudies: {
      medicina: {
        titulo: "Tetraploidía en hepatocarcinoma asociada a fallas en citocinesis",
        contexto: "Paciente con cirrosis hepática desarrolla hepatocarcinoma con células tetraploides detectadas por citometría de flujo, asociado a pronóstico desfavorable y resistencia a sorafenib.",
        relevancia: "Las fallas en citocinesis generan células binucleadas que pueden duplicar su ADN sin dividirse, creando tetraploidía que confiere ventajas proliferativas y resistencia a apoptosis en tumores hepáticos.",
        caracteristicas: "Análisis histológico muestra hepatocitos binucleados y multinucleados, citometría confirma población tetraploide, y estudios moleculares revelan alteraciones en genes reguladores de citocinesis como SEPT9.",
        medidas: "Evaluación de tetraploidía como biomarcador pronóstico, consideración de terapias dirigidas a células poliploides, monitoreo de progresión tumoral, y evaluación para trasplante hepático según criterios expandidos."
      },
      veterinaria: {
        titulo: "Hidroencefalia congénita en cachorros por defectos en citocinesis neural",
        contexto: "Criador de bulldogs franceses reporta alta incidencia de hidroencefalia congénita en camadas, con cachorros que presentan cabezas agrandadas y síntomas neurológicos desde el nacimiento.",
        relevancia: "Los defectos en citocinesis durante el desarrollo del sistema nervioso pueden causar fallas en la formación normal de ventrículos cerebrales, resultando en acumulación de líquido cefalorraquídeo.",
        caracteristicas: "Resonancia magnética muestra dilatación ventricular severa, análisis histológico revela células ependimarias binucleadas, y estudios genéticos identifican mutaciones en genes de citocinesis neural.",
        medidas: "Implementar screening genético en reproductores, eliminación de portadores del programa reproductivo, manejo paliativo de cachorros afectados, y desarrollo de protocolo de detección temprana por ultrasonido."
      },
      agronomia: {
        titulo: "Inducción controlada de poliploidía en sandía para frutos sin semillas",
        contexto: "Programa comercial de mejoramiento desarrolla sandías triploides sin semillas mediante cruzamiento de plantas tetraploides con diploides, optimizando técnicas de inducción de poliploidía.",
        relevancia: "La citocinesis alterada permite generar plantas tetraploides que al cruzarse con diploides producen triploides estériles, resultando en frutos comercialmente valiosos sin semillas viables.",
        caracteristicas: "Análisis citológico confirma plantas madre tetraploides (4n=44), descendencia triploide (3n=33) con esterilidad masculina, frutos sin semillas desarrolladas pero con mayor contenido de azúcar.",
        medidas: "Optimización de protocolos de inducción de tetraploidía con colchicina, selección de genotipos con mejor vigor y producción, desarrollo de técnicas de propagación vegetativa, y evaluación de calidad post-cosecha."
      },
      biologia: {
        titulo: "Evolución de mecanismos de citocinesis en levaduras bajo estrés osmótico",
        contexto: "Investigación evolutiva estudia adaptación de Saccharomyces cerevisiae a estrés salino extremo durante 200 generaciones, analizando cambios en genes relacionados con citocinesis.",
        relevancia: "El estrés osmótico puede interferir con la formación del anillo contráctil durante citocinesis. La evolución de resistencia revela mecanismos adaptativos en la división celular eucariota.",
        caracteristicas: "Análisis genómico muestra mutaciones en genes de septinas y forminas, mayor expresión de proteínas del anillo contráctil, y desarrollo de citocinesis más robusta bajo estrés osmótico.",
        medidas: "Secuenciación de genomas evolucionados vs. ancestrales, análisis funcional de mutaciones adaptativas, estudios de expresión génica durante citocinesis, y evaluación de fitness en diferentes condiciones de estrés."
      },
      enfermeria: {
        titulo: "Monitoreo de paciente con mielofibrosis y megacariocitos anómalos",
        contexto: "Paciente de 68 años con mielofibrosis primaria presenta megacariocitos con citocinesis defectuosa en médula ósea, resultando en trombocitopenia severa y riesgo hemorrágico.",
        relevancia: "En mielofibrosis, los megacariocitos frecuentemente presentan fallas en citocinesis, produciendo células multinucleadas que no liberan plaquetas normalmente, causando trombocitopenia paradójica.",
        caracteristicas: "Biopsia de médula ósea muestra megacariocitos multinucleados gigantes, recuento plaquetario bajo (<50,000/μL), y estudios de función plaquetaria revelan agregación defectuosa.",
        medidas: "Monitoreo estricto de recuento plaquetario, precauciones hemorrágicas estrictas, transfusiones de plaquetas según indicación, tratamiento con agonistas de trombopoyetina, y evaluación para trasplante de médula ósea."
      },
      estomatologia: {
        titulo: "Regeneración periodontal con células madre mesenquimales y factores de crecimiento",
        contexto: "Paciente con periodontitis avanzada recibe terapia regenerativa con células madre mesenquimales de tejido adiposo para regenerar hueso alveolar y ligamento periodontal perdidos.",
        relevancia: "La regeneración periodontal exitosa requiere citocinesis coordinada de osteoblastos, cementoblastos y fibroblastos del ligamento periodontal para restaurar la arquitectura tisular compleja.",
        caracteristicas: "Análisis histológico a 6 meses muestra nueva formación ósea, regeneración de ligamento periodontal, y estudios de proliferación celular confirman citocinesis activa en tejidos regenerados.",
        medidas: "Protocolo de aislamiento y expansión de células madre mesenquimales, aplicación combinada con matriz ósea y factores de crecimiento, seguimiento radiográfico seriado, y evaluación clínica de ganancia de inserción."
      },
      nutricion: {
        titulo: "Deficiencia de zinc y alteraciones en citocinesis en niños desnutridos",
        contexto: "Estudio nutricional en población infantil con desnutrición crónica revela alta prevalencia de deficiencia de zinc asociada con retraso en crecimiento y alteraciones inmunológicas.",
        relevancia: "El zinc es cofactor esencial para enzimas involucradas en citocinesis. Su deficiencia puede alterar la división celular normal, afectando crecimiento, cicatrización e inmunidad en niños.",
        caracteristicas: "Análisis de laboratorio muestra niveles bajos de zinc sérico, estudios de proliferación linfocitaria revelan citocinesis defectuosa, y evaluación antropométrica confirma retraso en crecimiento.",
        medidas: "Suplementación con zinc elemental según recomendaciones pediátricas, educación nutricional sobre fuentes dietéticas de zinc, monitoreo de crecimiento y desarrollo, y seguimiento de función inmunológica."
      },
      qfb: {
        titulo: "Desarrollo de inhibidor de septinas como agente antifúngico",
        contexto: "Laboratorio farmacéutico desarrolla nuevo antifúngico dirigido a septinas, proteínas esenciales para citocinesis en hongos patógenos pero menos críticas en células humanas.",
        relevancia: "Las septinas fúngicas difieren estructuralmente de las humanas, ofreciendo oportunidad para desarrollar antifúngicos selectivos que interfieren específicamente con citocinesis de patógenos.",
        caracteristicas: "Estudios in vitro muestran potente actividad contra Candida y Aspergillus, mínima toxicidad en células humanas, y mecanismo de acción confirmado por microscopia de células fúngicas con citocinesis bloqueada.",
        medidas: "Optimización de estructura química para mejorar biodisponibilidad oral, estudios de toxicología para confirmar selectividad, desarrollo de formulaciones para diferentes vías de administración, y preparación para estudios clínicos fase I."
      }
    },
    diseases: [
      {
        nombre: "Hepatocarcinoma con tetraploidía",
        tipo: "Humana - Neoplasia hepática",
        descripcion: "Subtipo de cáncer hepático caracterizado por células tetraploides resultado de fallas recurrentes en citocinesis, asociado con peor pronóstico.",
        causas: "Fallas en citocinesis por defectos en septinas, forminas y reguladores del anillo contráctil. Células binucleadas duplican ADN sin dividirse, generando tetraploidía.",
        sintomas: "Dolor abdominal superior, hepatomegalia, pérdida de peso, ictericia, ascitis, masa palpable en hipocondrio derecho, deterioro de función hepática.",
        pronostico: "Supervivencia mediana: 6-20 meses según estadio. Tetraploidía asociada con mayor agresividad, resistencia a terapia y peor supervivencia global.",
        epidemiologia: "Sexta causa de cáncer mundialmente. 905,000 casos nuevos/año. Tetraploidía en 30-60% de hepatocarcinomas. Mayor en hombres (3:1), pico 50-70 años."
      },
      {
        nombre: "Miopatía centronuclear",
        tipo: "Humana - Miopatía congénita",
        descripcion: "Grupo de miopatías causadas por defectos en genes que regulan la citocinesis en mioblastos, resultando en fibras musculares con núcleos centralizados.",
        causas: "Mutaciones en MTM1 (X-linked), DNM2, BIN1, RYR1, TTN. Defectos en proteínas que regulan citocinesis y organización del citoesqueleto en células musculares.",
        sintomas: "Hipotonía neonatal, debilidad muscular progresiva, retraso motor, ptosis, oftalmoplejía, dificultades respiratorias, cardiomiopatía en algunos casos.",
        pronostico: "Variable según subtipo. Forma X-linked: muerte en primer año. Formas autosómicas: debilidad progresiva, expectativa de vida reducida. No existe cura.",
        epidemiologia: "Incidencia: 1 en 50,000 nacimientos. Forma X-linked más severa (60% casos). Forma autosómica dominante: inicio adulto. Subdiagnóstico frecuente."
      },
      {
        nombre: "Síndrome de Bardet-Biedl",
        tipo: "Humana - Ciliopatía con defectos en citocinesis",
        descripcion: "Trastorno multisistémico causado por defectos en proteínas ciliares que también regulan citocinesis, afectando múltiples órganos durante el desarrollo.",
        causas: "Mutaciones en genes BBS1-BBS22. Las proteínas BBSome regulan tanto función ciliar como citocinesis, especialmente en células epiteliales y neurales.",
        sintomas: "Obesidad, retinitis pigmentosa, polidactilia, hipogonadismo, nefropatía, discapacidad intelectual, diabetes mellitus tipo 2.",
        pronostico: "Expectativa de vida reducida por complicaciones renales y cardiovasculares. Ceguera progresiva inevitable. Calidad de vida variable con manejo multidisciplinario.",
        epidemiologia: "Incidencia: 1 en 100,000-160,000 nacimientos. Mayor en poblaciones consanguíneas (1 en 13,500 en Terranova). >300 mutaciones identificadas."
      },
      {
        nombre: "Cáncer de la corona en frutales",
        tipo: "Vegetal - Neoplasia bacteriana",
        descripcion: "Tumor vegetal causado por Agrobacterium tumefaciens que interfiere con citocinesis normal, causando proliferación celular descontrolada en tejidos leñosos.",
        causas: "Transferencia de T-DNA que codifica genes que alteran regulación hormonal y citocinesis. Infección a través de heridas en cuello de raíz o injertos.",
        sintomas: "Agallas o tumores en cuello de raíz, ramas y tronco, marchitez, reducción del vigor, muerte de plantas jóvenes, reducción de producción frutal.",
        pronostico: "Infección crónica irreversible. Mortalidad del 50-80% en plantas jóvenes. Reducción de rendimiento del 20-60% en plantas adultas afectadas.",
        epidemiologia: "Presente en >600 especies vegetales. Pérdidas anuales de $260 millones en fruticultura mundial. Afecta 15-30% de viveros sin control sanitario."
      },
      {
        nombre: "Síndrome de duplicación mesonéfrica en bovinos",
        tipo: "Animal - Malformación congénita",
        descripcion: "Defecto congénito en bovinos caracterizado por duplicación de estructuras del tracto reproductivo debido a fallas en citocinesis durante organogénesis.",
        causas: "Defectos genéticos que afectan citocinesis durante desarrollo de conductos de Müller y Wolff. Factores ambientales durante gestación pueden contribuir.",
        sintomas: "Útero doble, vagina doble, complicaciones reproductivas, distocia, retención placentaria, infertilidad, abortos recurrentes.",
        pronostico: "Fertilidad reducida del 30-70%. Complicaciones obstétricas frecuentes. Algunos casos requieren corrección quirúrgica. Valor reproductivo comprometido.",
        epidemiologia: "Incidencia: 0.1-0.5% en ganado bovino. Mayor en razas Holstein y Angus. Pérdidas económicas por infertilidad y complicaciones reproductivas."
      }
    ]
  },
  g0: {
    id: 'g0',
    title: 'Fase G0',
    subtitle: 'Quiescencia',
    icon: 'pause-circle',
    color: 'bg-gray-500',
    overview: {
      general: 'La fase G0 representa un estado de quiescencia donde las células salen temporalmente del ciclo celular activo pero mantienen sus funciones especializadas. Las células pueden permanecer en G0 por días, meses o incluso años, y algunas nunca regresan al ciclo celular.',
      duracionComparativa: {
        temporalG0: { duracion: 'Días a semanas', caracteristicas: 'Células que pueden reactivarse (hepatocitos, linfocitos)' },
        permanenteG0: { duracion: 'Meses a años', caracteristicas: 'Células altamente diferenciadas (neuronas, cardiomiocitos)' },
        senescencia: { duracion: 'Permanente', caracteristicas: 'Células envejecidas con daño acumulado' }
      },
      objetivo: 'Mantener funciones celulares especializadas mientras se conserva energía y se evita la división innecesaria, permitiendo respuesta a señales de reactivación cuando sea apropiado.',
      procesosMetabolicos: 'Metabolismo reducido enfocado en mantenimiento, síntesis de proteínas específicas de función, reparación de daños, y respuesta a señales ambientales.',
      regulacion: 'Controlada por inhibidores de CDK como p21 y p27, factores de transcripción específicos de diferenciación, y señales de contacto celular.',
      contextoPatologico: {
        humano: 'La pérdida de control de G0 contribuye al cáncer cuando células quiescentes reentran inapropiadamente al ciclo. La senescencia prematura causa envejecimiento acelerado.',
        animal: 'En hibernación, muchas células entran en G0 profundo. Problemas en la regulación de G0 afectan la regeneración tisular en animales.',
        vegetal: 'Las semillas mantienen células en G0 durante dormancia. El estrés ambiental puede inducir entrada a G0 como mecanismo de supervivencia.'
      },
      comunicacionExtracelular: 'Las células en G0 responden activamente a señales de crecimiento, citoquinas, y factores ambientales que pueden inducir reentrada al ciclo o profundizar la quiescencia.'
    },
    metabolicProcesses: {
      mantenimientoBasal: {
        nombre: 'Metabolismo de mantenimiento basal',
        descripcionIntegrada: 'Actividad metabólica mínima enfocada en mantener la viabilidad celular y funciones especializadas con consumo energético reducido.',
        organelos: 'Mitocondrias (reducidas), Ribosomas (disminuidos), Núcleo (activo selectivo)',
        balanceEnergetico: 'Consumo: 10-20% del metabolismo activo. Balance neto: +5,000 ATP conservados',
        enzimas: 'Enzimas de mantenimiento, Sistemas antioxidantes, Chaperonas, p21/p27',
        productos: 'Homeostasis celular → Viabilidad a largo plazo. Proteínas especializadas → Función diferenciada',
        variacionesFisiologicas: 'Variable según tipo celular y grado de diferenciación',
        alteracionesPatologia: 'Defectos en mantenimiento causan senescencia prematura'
      },
      respuestaSeñales: {
        nombre: 'Sistema de respuesta a señales externas',
        descripcionIntegrada: 'Mantenimiento de receptores y vías de señalización para detectar estímulos que requieran reactivación del ciclo celular.',
        organelos: 'Membrana plasmática, Núcleo, Citoplasma',
        balanceEnergetico: 'Consumo: ATP para señalización. Balance neto: -2,000 ATP',
        enzimas: 'Receptores de superficie, Quinasas de señalización, Factores de transcripción',
        productos: 'Señales detectadas → Respuesta apropiada. Factores activados → Reentrada al ciclo si necesario',
        variacionesFisiologicas: 'Sensibilidad variable según historia celular',
        alteracionesPatologia: 'Pérdida de respuesta contribuye a disfunción tisular'
      }
    },
    exercises: [
      {
        question: "¿Qué caracteriza principalmente a la fase G0?",
        options: ["División activa", "Quiescencia celular", "Replicación de ADN", "Síntesis de histonas"],
        correct: 1,
        feedback: "G0 es un estado de quiescencia donde las células salen del ciclo celular activo pero mantienen sus funciones."
      },
      {
        question: "¿Qué inhibidores de CDK regulan la entrada a G0?",
        options: ["p53 y Rb", "p21 y p27", "ciclina D y E", "CDK4 y CDK6"],
        correct: 1,
        feedback: "Los inhibidores p21 y p27 bloquean los complejos ciclina-CDK, promoviendo la entrada a G0."
      },
      {
        question: "¿Qué tipo de células permanecen permanentemente en G0?",
        options: ["Hepatocitos", "Linfocitos", "Neuronas", "Células intestinales"],
        correct: 2,
        feedback: "Las neuronas y cardiomiocitos permanecen en G0 permanente debido a su alta diferenciación."
      },
      {
        question: "¿Cuánto puede reducirse el metabolismo en G0?",
        options: ["10-20% del activo", "50% del activo", "80% del activo", "Igual al activo"],
        correct: 0,
        feedback: "En G0, el metabolismo se reduce al 10-20% del nivel activo, enfocándose en mantenimiento básico."
      },
      {
        question: "¿Qué puede inducir la reentrada desde G0 al ciclo celular?",
        options: ["Daño al ADN", "Factores de crecimiento", "Estrés oxidativo", "Senescencia"],
        correct: 1,
        feedback: "Los factores de crecimiento pueden estimular la reentrada de células quiescentes al ciclo celular activo."
      },
      {
        question: "¿Qué diferencia G0 temporal de G0 permanente?",
        options: ["Duración solamente", "Capacidad de reactivación", "Tipo de célula", "Localización tisular"],
        correct: 1,
        feedback: "G0 temporal permite reactivación mientras que G0 permanente implica pérdida de capacidad proliferativa."
      },
      {
        question: "¿Qué proceso caracteriza la senescencia celular?",
        options: ["G0 temporal", "G0 permanente irreversible", "Entrada en apoptosis", "Diferenciación"],
        correct: 1,
        feedback: "La senescencia es un estado de G0 permanente irreversible con daño celular acumulado."
      },
      {
        question: "¿Qué ventaja evolutiva proporciona G0?",
        options: ["División más rápida", "Conservación de energía", "Mayor síntesis proteica", "Reparación de ADN"],
        correct: 1,
        feedback: "G0 permite conservar energía y recursos mientras se mantienen funciones especializadas."
      },
      {
        question: "¿En qué condición las semillas permanecen en G0?",
        options: ["Germinación", "Crecimiento", "Dormancia", "Floración"],
        correct: 2,
        feedback: "Las semillas mantienen sus células en G0 durante la dormancia como mecanismo de supervivencia."
      },
      {
        question: "¿Qué relación tiene G0 con el cáncer?",
        options: ["Previene el cáncer", "Causa cáncer", "Pérdida de control de G0 contribuye al cáncer", "No hay relación"],
        correct: 2,
        feedback: "La pérdida de control de G0 permite que células quiescentes reentren inapropiadamente al ciclo, contribuyendo al cáncer."
      }
    ],
    criticalThinking: [
      {
        question: "¿Qué pasaría si todas las células del cuerpo perdieran la capacidad de entrar en G0?",
        hints: [
          "Considera el papel de G0 en la conservación de energía",
          "Piensa en las consecuencias de la proliferación descontrolada",
          "Reflexiona sobre la diferenciación y función celular especializada"
        ],
        reasoning: "Analiza: 1) Las funciones normales de G0, 2) Las consecuencias metabólicas y proliferativas, 3) El impacto en la homeostasis tisular y desarrollo tumoral"
      },
      {
        question: "¿Qué pasaría si las neuronas pudieran salir de G0 y reentrar al ciclo celular?",
        hints: [
          "Considera por qué las neuronas normalmente no se dividen",
          "Piensa en las consecuencias de la división neuronal",
          "Reflexiona sobre la conectividad y función del sistema nervioso"
        ],
        reasoning: "Evalúa: 1) Las razones evolutivas para la quiescencia neuronal, 2) Las consecuencias de la proliferación neuronal, 3) El impacto en la función cerebral y conectividad sináptica"
      },
      {
        question: "¿Qué pasaría si las células madre no pudieran mantener un estado de G0 y se vieran obligadas a dividirse constantemente?",
        hints: [
          "Considera el papel de G0 en preservar las células madre",
          "Piensa en las consecuencias del agotamiento de células madre",
          "Reflexiona sobre la capacidad regenerativa de los tejidos"
        ],
        reasoning: "Analiza: 1) La importancia de la quiescencia en células madre, 2) Las consecuencias del agotamiento del pool de células madre, 3) El impacto en la regeneración tisular y envejecimiento"
      }
    ],
    caseStudies: {
      medicina: {
        titulo: "Reactivación de células madre hematopoyéticas en aplasia medular",
        contexto: "Paciente de 35 años desarrolla aplasia medular severa post-quimioterapia, con células madre hematopoyéticas en estado de quiescencia profunda que no responden a factores de crecimiento convencionales.",
        relevancia: "Las células madre hematopoyéticas permanecen en G0 para preservar su capacidad regenerativa. Su reactivación controlada es crucial para la recuperación hematológica después de daño medular.",
        caracteristicas: "Biopsia de médula ósea muestra hipocelularidad severa, células madre CD34+ en estado quiescente con alta expresión de p21/p27, y falla en respuesta a G-CSF y eritropoyetina.",
        medidas: "Terapia con eltrombopag para reactivar células madre, trasplante de células madre mesenquimales para crear nicho favorable, seguimiento con citometría de flujo de poblaciones progenitoras, y evaluación para trasplante alogénico si no hay respuesta."
      },
      veterinaria: {
        titulo: "Torpor estacional en murciélagos y conservación energética",
        contexto: "Estudio de hibernación en murciélagos durante invierno revela que la mayoría de sus células entran en G0 profundo, reduciendo drásticamente el metabolismo para sobrevivir sin alimentación.",
        relevancia: "Durante el torpor, las células reducen su actividad metabólica entrando en G0, lo que permite supervivencia prolongada con reservas energéticas limitadas, un modelo para entender quiescencia celular.",
        caracteristicas: "Análisis de tejidos durante hibernación muestra células en G0 con metabolismo reducido al 5% del normal, expresión aumentada de inhibidores de CDK, y preservación de función celular durante meses.",
        medidas: "Monitoreo no invasivo de temperatura corporal y metabolismo, análisis molecular de genes de quiescencia durante diferentes fases de hibernación, y estudios comparativos con especies no hibernantes."
      },
      agronomia: {
        titulo: "Ruptura de dormancia en semillas de arroz para uniformidad de germinación",
        contexto: "Productor de arroz enfrenta germinación desuniforme en campo debido a dormancia prolongada de semillas, causando pérdidas de rendimiento por competencia desigual entre plantas.",
        relevancia: "La dormancia de semillas involucra células en G0 que deben reactivarse coordinadamente para germinación uniforme. El control de este proceso es crucial para producción agrícola eficiente.",
        caracteristicas: "Análisis de semillas muestra células embrionarias en G0 con baja actividad metabólica, niveles altos de ABA (ácido abscísico), y expresión de genes de dormancia como DOG1.",
        medidas: "Tratamiento de semillas con giberelinas para romper dormancia, estratificación controlada en frío húmedo, aplicación de reguladores de crecimiento, y selección de variedades con dormancia reducida."
      },
      biologia: {
        titulo: "Supervivencia de bacterias en estado viable pero no cultivable (VBNC)",
        contexto: "Investigación de Vibrio cholerae en aguas marinas muestra que bajo estrés nutricional las bacterias entran en estado VBNC, similar a G0, manteniendo viabilidad sin capacidad reproductiva.",
        relevancia: "El estado VBNC representa una forma de quiescencia bacteriana equivalente a G0 eucariota, permitiendo supervivencia a largo plazo en condiciones adversas con potencial de reactivación.",
        caracteristicas: "Análisis microbiológico muestra células viables por tinción pero no cultivables en medios estándar, metabolismo basal mínimo, y capacidad de reactivación bajo condiciones favorables.",
        medidas: "Desarrollo de métodos de detección de células VBNC, estudios de condiciones de reactivación, análisis molecular de genes de supervivencia, y evaluación de implicaciones en salud pública."
      },
      enfermeria: {
        titulo: "Cuidados geriátricos en paciente con senescencia celular acelerada",
        contexto: "Paciente de 78 años con múltiples comorbilidades presenta signos de senescencia celular acelerada, con células en G0 permanente que contribuyen a inflamación crónica y deterioro funcional.",
        relevancia: "La senescencia celular implica entrada irreversible a G0 con secreción de factores proinflamatorios. El manejo de pacientes con senescencia acelerada requiere cuidados especializados.",
        caracteristicas: "Evaluación geriátrica muestra fragilidad, inflamación crónica elevada (IL-6, TNF-α), telómeros acortados, y biomarcadores de senescencia como p16 y β-galactosidasa.",
        medidas: "Implementar programa de ejercicio adaptado para reducir inflamación, optimizar nutrición con antioxidantes, manejo integral de comorbilidades, y seguimiento de biomarcadores de envejecimiento."
      },
      estomatologia: {
        titulo: "Reactivación de células madre periodontales en regeneración guiada",
        contexto: "Paciente con defecto óseo periodontal severo recibe terapia de regeneración tisular guiada, requiriendo reactivación de células madre periodontales quiescentes para reparación exitosa.",
        relevancia: "Las células madre del ligamento periodontal permanecen en G0 hasta ser activadas por señales de daño tisular. Su reactivación controlada es esencial para regeneración periodontal.",
        caracteristicas: "Biopsia inicial muestra células madre STRO-1+ en estado quiescente, análisis post-tratamiento revela reactivación con expresión de marcadores de proliferación Ki-67, y formación de nuevo hueso y ligamento.",
        medidas: "Aplicación de factores de crecimiento (PDGF, BMP-2) para reactivar células madre, uso de membranas de barrera para guiar regeneración, seguimiento radiográfico de neoformación ósea, y evaluación clínica de ganancia de inserción."
      },
      nutricion: {
        titulo: "Restricción calórica y extensión de quiescencia celular en longevidad",
        contexto: "Estudio longitudinal evalúa efectos de restricción calórica moderada en adultos mayores, analizando su impacto en quiescencia celular y marcadores de envejecimiento.",
        relevancia: "La restricción calórica puede promover entrada a G0 y reducir senescencia celular, potencialmente extendiendo longevidad saludable mediante conservación de células madre y reducción de inflamación.",
        caracteristicas: "Análisis de participantes muestra reducción en marcadores de senescencia, telómeros más largos, menor inflamación sistémica, y mejor preservación de función de células madre.",
        medidas: "Implementar protocolo de restricción calórica supervisada (75% de ingesta normal), suplementación con micronutrientes esenciales, monitoreo de biomarcadores de envejecimiento, y seguimiento de función cognitiva y física."
      },
      qfb: {
        titulo: "Desarrollo de senolíticos para eliminar células senescentes",
        contexto: "Empresa biotecnológica desarrolla fármacos senolíticos que selectivamente eliminan células en senescencia (G0 permanente) para tratar enfermedades relacionadas con envejecimiento.",
        relevancia: "Las células senescentes en G0 permanente secretan factores que dañan tejidos circundantes. Los senolíticos pueden mejorar función tisular eliminando selectivamente estas células disfuncionales.",
        caracteristicas: "Estudios preclínicos muestran eliminación selectiva de células senescentes, reducción de inflamación tisular, mejora en función de órganos, y extensión de healthspan en modelos animales.",
        medidas: "Optimización de selectividad para células senescentes vs. quiescentes normales, estudios de toxicología a largo plazo, desarrollo de biomarcadores de eficacia, y preparación para ensayos clínicos en enfermedades del envejecimiento."
      }
    },
    diseases: [
      {
        nombre: "Síndrome de progeria de Hutchinson-Gilford",
        tipo: "Humana - Síndrome de envejecimiento prematuro",
        descripcion: "Trastorno genético raro que causa envejecimiento acelerado debido a defectos en laminina A, afectando la capacidad de células para mantener quiescencia en G0.",
        causas: "Mutación en LMNA que produce progerina, proteína tóxica que altera la envoltura nuclear y fuerza salida prematura de G0, causando senescencia acelerada.",
        sintomas: "Envejecimiento rápido desde los 2 años: alopecia, piel arrugada, arteriosclerosis, osteoporosis, retraso del crecimiento, pérdida de grasa subcutánea.",
        pronostico: "Expectativa de vida: 14.6 años promedio. Muerte por complicaciones cardiovasculares (infarto, accidente cerebrovascular). No existe cura efectiva.",
        epidemiologia: "Incidencia: 1 en 4-8 millones nacimientos. 400-500 casos conocidos mundialmente. Sin predilección étnica o geográfica. 90% casos esporádicos."
      },
      {
        nombre: "Aplasia medular idiopática",
        tipo: "Humana - Falla de células madre hematopoyéticas",
        descripcion: "Síndrome de falla medular donde células madre hematopoyéticas entran en G0 profundo y no pueden reactivarse, causando pancitopenia severa.",
        causas: "Autoinmunidad contra células madre, exposición a toxinas, infecciones virales, predisposición genética. Células madre quedan arrestadas en G0 irreversible.",
        sintomas: "Fatiga severa, infecciones recurrentes, sangrados, palidez, petequias, disnea, taquicardia, hepatoesplenomegalia ausente.",
        pronostico: "Sin tratamiento: mortalidad >90% en 2 años. Con inmunosupresión: supervivencia 80% a 5 años. Trasplante: supervivencia 90% si donante compatible.",
        epidemiologia: "Incidencia: 2-6 casos por millón/año. Distribución bimodal: pico 15-25 años y >60 años. Mayor en Asia (2-3 veces). Mortalidad sin tratamiento: 70% primer año."
      },
      {
        nombre: "Cáncer de mama triple negativo",
        tipo: "Humana - Neoplasia con pérdida de quiescencia",
        descripcion: "Subtipo agresivo de cáncer de mama caracterizado por pérdida de control de G0, permitiendo proliferación descontrolada de células epiteliales mamarias.",
        causas: "Mutaciones en TP53, BRCA1, RB1 que eliminan checkpoints de entrada a G0. Pérdida de inhibidores de CDK permite reentrada inapropiada al ciclo celular.",
        sintomas: "Masa palpable de crecimiento rápido, cambios en piel, retracción del pezón, adenopatías axilares, dolor mamario, secreción sanguinolenta.",
        pronostico: "Supervivencia a 5 años: 77% (todos los estadios). Más agresivo que otros subtipos. Mayor riesgo de recurrencia en primeros 3 años. Respuesta variable a quimioterapia.",
        epidemiologia: "Representa 15-20% de cánceres de mama. Mayor en mujeres jóvenes (<40 años), afroamericanas e hispanas. Incidencia: 30-40 casos por 100,000 mujeres/año."
      },
      {
        nombre: "Dormancia prolongada en semillas de malezas",
        tipo: "Vegetal - Alteración en quiescencia",
        descripcion: "Condición en semillas de malezas donde las células embrionarias permanecen en G0 por años, resistiendo métodos de control y germinando esporádicamente.",
        causas: "Sobreexpresión de inhibidores de CDK y genes de dormancia como DOG1, ABI3. Factores ambientales y genéticos mantienen células en G0 profundo.",
        sintomas: "Germinación irregular y prolongada, resistencia a tratamientos pre-emergentes, persistencia en banco de semillas, emergencia después de disturbios del suelo.",
        pronostico: "Persistencia en suelo: 5-40 años según especie. Viabilidad mantenida en condiciones adversas. Problema crónico para agricultura con pérdidas de rendimiento continuas.",
        epidemiologia: "Afecta >250 especies de malezas mundialmente. Pérdidas agrícolas: $95 billones anuales. Amaranthus palmeri persiste 40 años, Avena fatua 10-15 años en suelo."
      },
      {
        nombre: "Hibernación patológica en osos",
        tipo: "Animal - Alteración del torpor",
        descripcion: "Condición donde osos no pueden salir adecuadamente de hibernación debido a alteraciones en reactivación de células desde G0, causando letargo prolongado.",
        causas: "Disrupción endocrina, cambio climático, contaminación ambiental, estrés nutricional. Células no pueden reactivarse desde G0 al final del invierno.",
        sintomas: "Letargo prolongado más allá de primavera, pérdida de peso excesiva, debilidad, desorientación, falla reproductiva, mortalidad aumentada.",
        pronostico: "Mortalidad del 30-60% en casos severos. Recuperación posible con intervención temprana. Impacto en poblaciones silvestres por cambio climático.",
        epidemiologia: "Reportado en 15-25% de poblaciones de osos polares y negros en regiones afectadas por cambio climático. Aumento del 300% en últimos 20 años."
      }
    ]
  }
};

// Función para obtener datos del módulo
const getModuleData = (moduleId) => {
  return moduleData[moduleId] || null;
};

// Función para obtener lista de todos los módulos
const getAllModules = () => {
  return Object.keys(moduleData).map(key => ({
    id: key,
    title: moduleData[key].title,
    subtitle: moduleData[key].subtitle,
    icon: moduleData[key].icon,
    color: moduleData[key].color
  }));
};