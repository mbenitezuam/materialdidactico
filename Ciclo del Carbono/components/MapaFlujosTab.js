function MapaFlujosTab({ topic }) {
  const [expandedCards, setExpandedCards] = React.useState({});

  const toggleCard = (index) => {
    setExpandedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  try {
    const getTopicReactions = (topicId) => {
      const topicReactionsData = {
        'fotosintesis-oxigenica': [
          {
            equation: '2H₂O + 4hν → O₂ + 4H⁺ + 4e⁻',
            type: 'Fotólisis del agua',
            description: 'El fotosistema II absorbe luz y utiliza esta energía para dividir moléculas de agua, liberando oxígeno, protones y electrones. Este proceso es la fuente primaria del oxígeno atmosférico.',
            enzyme: 'Complejo de evolución de oxígeno (OEC)',
            cofactors: ['Clorofila P680', 'Mn₄CaO₅', 'Tirosina Z', 'Plastoquinona', 'Feofitina', 'Ca²⁺', 'Cl⁻'],
            products: ['O₂', 'Protones', 'Electrones'],
            energy: '+1.23 V (potencial redox)',
            redox: 'Oxidación del H₂O → O₂',
            regulation: 'Regulación por intensidad lumínica, estado redox de plastoquinona, pH del lumen tilacoidal',
            detailedReactions: [
              {
                equation: 'P680 + hν → P680*',
                type: 'Excitación del centro de reacción',
                enzyme: 'Complejo del fotosistema II',
                cofactors: ['Clorofila P680', 'Antenas colectoras'],
                description: 'Absorción de luz y excitación de la clorofila P680'
              },
              {
                equation: 'P680* → P680⁺ + e⁻',
                type: 'Separación de cargas primaria',
                enzyme: 'Centro de reacción PSII',
                cofactors: ['Feofitina', 'Plastoquinona QA'],
                description: 'Transferencia de electrones desde P680 excitado'
              },
              {
                equation: '2H₂O + Mn₄CaO₅ → O₂ + 4H⁺ + 4e⁻ + Mn₄CaO₅',
                type: 'Oxidación del agua',
                enzyme: 'Complejo de evolución de oxígeno',
                cofactors: ['Mn₄CaO₅', 'Ca²⁺', 'Cl⁻', 'Tirosina Z'],
                description: 'Ciclo de Kok para la oxidación secuencial del agua'
              }
            ]
          },
          {
            equation: 'CO₂ + RuBP + H₂O → 2(3-PGA)',
            type: 'Fijación de CO₂ (Ciclo Calvin)',
            description: 'La enzima RuBisCO cataliza la fijación del CO₂ atmosférico al compuesto RuBP, iniciando el ciclo de Calvin-Benson para la síntesis de carbohidratos.',
            enzyme: 'RuBisCO (Ribulosa-1,5-bifosfato carboxilasa/oxigenasa)',
            cofactors: ['Mg²⁺', 'CO₂', 'RuBP', 'ATP', 'NADPH', 'Rubisco activasa', 'K⁺'],
            products: ['3-fosfoglicerato'],
            energy: 'Requiere ATP y NADPH',
            redox: 'Reducción del CO₂',
            regulation: 'Activación por luz vía tiorredoxina, regulación por pH estromal, concentración de Mg²⁺',
            detailedReactions: [
              {
                equation: 'CO₂ + RuBP → 2-carboxi-3-ceto-arabinitol-1,5-bifosfato',
                type: 'Carboxilación',
                enzyme: 'RuBisCO (sitio activo)',
                cofactors: ['Mg²⁺', 'CO₂', 'RuBP'],
                description: 'Adición de CO₂ a la ribulosa-1,5-bifosfato'
              },
              {
                equation: '3-PGA + ATP → 1,3-bifosfoglicerato + ADP',
                type: 'Fosforilación',
                enzyme: '3-fosfoglicerato cinasa',
                cofactors: ['ATP', 'Mg²⁺'],
                description: 'Activación del 3-PGA mediante fosforilación'
              },
              {
                equation: '1,3-bifosfoglicerato + NADPH + H⁺ → G3P + NADP⁺ + Pi',
                type: 'Reducción',
                enzyme: 'Gliceraldehído-3-fosfato deshidrogenasa',
                cofactors: ['NADPH', 'Pi'],
                description: 'Reducción a gliceraldehído-3-fosfato usando NADPH'
              }
            ]
          }
        ],
        'fotosintesis-anoxigenica': [
          {
            equation: 'CO₂ + 2H₂S + luz → (CH₂O) + H₂O + 2S',
            type: 'Fotosíntesis con H₂S',
            description: 'Las bacterias púrpuras del azufre utilizan H₂S como donador de electrones en lugar de agua, sin producir oxígeno.',
            enzyme: 'Complejos fotosintéticos bacterianos',
            cofactors: ['Bacterioclorofila', 'H₂S', 'Citocromo c', 'Quinonas'],
            products: ['Carbohidratos', 'Azufre elemental'],
            energy: 'Variable según donador',
            redox: 'Oxidación del H₂S → S',
            regulation: 'Regulación por luz, disponibilidad de H₂S, condiciones anaerobias',
            detailedReactions: [
              {
                equation: 'BChl + hν → BChl*',
                type: 'Excitación de bacterioclorofila',
                enzyme: 'Centro de reacción bacteriano',
                cofactors: ['Bacterioclorofila', 'Antenas colectoras'],
                description: 'Absorción de luz infrarroja por bacterioclorofila'
              },
              {
                equation: 'H₂S → 2H⁺ + S + 2e⁻',
                type: 'Oxidación del sulfuro de hidrógeno',
                enzyme: 'Sulfuro oxidasa',
                cofactors: ['H₂S', 'Citocromo c'],
                description: 'Oxidación del H₂S para obtener electrones'
              },
              {
                equation: 'CO₂ + 2e⁻ + 2H⁺ → (CH₂O) + H₂O',
                type: 'Reducción del CO₂',
                enzyme: 'RuBisCO bacteriana',
                cofactors: ['CO₂', 'NADH', 'ATP'],
                description: 'Fijación de CO₂ usando electrones del H₂S'
              }
            ]
          }
        ],
        'respiracion-aerobia': [
          {
            equation: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 36-38 ATP',
            type: 'Glucólisis',
            description: 'Primera etapa de la respiración que degrada glucosa a piruvato en el citoplasma, generando ATP y NADH.',
            enzyme: 'Hexocinasa, fosfofructocinasa, piruvato cinasa',
            cofactors: ['NAD⁺', 'ADP', 'Pi', 'Mg²⁺', 'K⁺'],
            products: ['Piruvato', 'ATP', 'NADH'],
            energy: 'Ganancia neta: 2 ATP',
            redox: 'Oxidación parcial de glucosa',
            regulation: 'Control alostérico por ATP/ADP, citrato, pH',
            detailedReactions: [
              {
                equation: 'C₆H₁₂O₆ + ATP → C₆H₁₂O₆-P + ADP',
                type: 'Fosforilación de glucosa',
                enzyme: 'Hexocinasa',
                cofactors: ['ATP', 'Mg²⁺'],
                description: 'Activación de glucosa mediante fosforilación'
              },
              {
                equation: 'Fructosa-6-P + ATP → Fructosa-1,6-biP + ADP',
                type: 'Fosforilación de fructosa-6-fosfato',
                enzyme: 'Fosfofructocinasa',
                cofactors: ['ATP', 'Mg²⁺'],
                description: 'Paso regulador clave de la glucólisis'
              },
              {
                equation: 'Fosfoenolpiruvato + ADP → Piruvato + ATP',
                type: 'Formación de piruvato',
                enzyme: 'Piruvato cinasa',
                cofactors: ['ADP', 'Mg²⁺', 'K⁺'],
                description: 'Generación de ATP y piruvato'
              }
            ]
          },
          {
            equation: 'Acetil-CoA + 3NAD⁺ + FAD + ADP + Pi → 2CO₂ + 3NADH + FADH₂ + ATP',
            type: 'Ciclo de Krebs',
            description: 'Oxidación completa del acetil-CoA en la matriz mitocondrial, generando CO₂ y coenzimas reducidas.',
            enzyme: 'Citrato sintasa, isocitrato deshidrogenasa, α-cetoglutarato deshidrogenasa',
            cofactors: ['CoA', 'NAD⁺', 'FAD', 'Mg²⁺', 'Ca²⁺'],
            products: ['CO₂', 'NADH', 'FADH₂', 'ATP'],
            energy: '1 ATP, 3 NADH, 1 FADH₂ por acetil-CoA',
            redox: 'Oxidación completa del acetil-CoA',
            regulation: 'Control por ATP/ADP, NADH/NAD⁺, Ca²⁺',
            detailedReactions: [
              {
                equation: 'Acetil-CoA + Oxaloacetato + H₂O → Citrato + CoA',
                type: 'Formación de citrato',
                enzyme: 'Citrato sintasa',
                cofactors: ['Acetil-CoA', 'Oxaloacetato', 'H₂O'],
                description: 'Condensación que inicia el ciclo'
              },
              {
                equation: 'Isocitrato + NAD⁺ → α-cetoglutarato + NADH + CO₂',
                type: 'Primera descarboxilación',
                enzyme: 'Isocitrato deshidrogenasa',
                cofactors: ['NAD⁺', 'Mg²⁺'],
                description: 'Primera liberación de CO₂ y formación de NADH'
              },
              {
                equation: 'α-cetoglutarato + NAD⁺ + CoA → Succinil-CoA + NADH + CO₂',
                type: 'Segunda descarboxilación',
                enzyme: 'α-cetoglutarato deshidrogenasa',
                cofactors: ['NAD⁺', 'CoA', 'TPP'],
                description: 'Segunda liberación de CO₂'
              }
            ]
          }
        ],
        'quimiosintesis': [
          {
            equation: 'NH₃ + O₂ → NO₂⁻ + H₂O + energía',
            type: 'Oxidación de amoniaco',
            description: 'Las bacterias nitrificantes oxidan amoniaco para obtener energía química que utilizan para fijar CO₂.',
            enzyme: 'Amoniaco monooxigenasa (AMO)',
            cofactors: ['O₂', 'Cu²⁺', 'Fe³⁺', 'Citocromo c'],
            products: ['Nitrito', 'Energía química'],
            energy: 'Exergónico (-275 kJ/mol)',
            redox: 'Oxidación del NH₃ → NO₂⁻',
            regulation: 'Regulación por O₂, pH, concentración de NH₃',
            detailedReactions: [
              {
                equation: 'NH₃ + O₂ + 2H⁺ + 2e⁻ → NH₂OH + H₂O',
                type: 'Formación de hidroxilamina',
                enzyme: 'Amoniaco monooxigenasa',
                cofactors: ['O₂', 'Cu²⁺', 'NADH'],
                description: 'Primera oxidación del amoniaco'
              },
              {
                equation: 'NH₂OH + H₂O → NO₂⁻ + 5H⁺ + 4e⁻',
                type: 'Oxidación de hidroxilamina',
                enzyme: 'Hidroxilamina oxidorreductasa',
                cofactors: ['Citocromo c', 'Fe³⁺'],
                description: 'Completación de la oxidación a nitrito'
              }
            ]
          },
          {
            equation: 'CO₂ + ATP + NADH → (CH₂O) + ADP + Pi + NAD⁺',
            type: 'Fijación quimiosintética de CO₂',
            description: 'Utilización de energía química para fijar CO₂ mediante el ciclo de Calvin o vías alternativas.',
            enzyme: 'RuBisCO, enzimas del ciclo de Calvin',
            cofactors: ['ATP', 'NADH', 'Mg²⁺', 'RuBP'],
            products: ['Compuestos orgánicos'],
            energy: 'Endergónico (requiere ATP)',
            redox: 'Reducción del CO₂',
            regulation: 'Disponibilidad de ATP/NADH, concentración de CO₂',
            detailedReactions: [
              {
                equation: 'CO₂ + RuBP → 2(3-PGA)',
                type: 'Carboxilación',
                enzyme: 'RuBisCO',
                cofactors: ['RuBP', 'Mg²⁺'],
                description: 'Fijación inicial de CO₂'
              },
              {
                equation: '3-PGA + ATP → 1,3-bifosfoglicerato + ADP',
                type: 'Fosforilación',
                enzyme: '3-fosfoglicerato cinasa',
                cofactors: ['ATP', 'Mg²⁺'],
                description: 'Activación con energía química'
              }
            ]
          }
        ],
        'metanogenesis': [
          {
            equation: 'CO₂ + 4H₂ → CH₄ + 2H₂O',
            type: 'Metanogénesis hidrogenotrófica',
            description: 'Las arqueas metanogénicas reducen CO₂ con H₂ para formar metano en ambientes anaerobios.',
            enzyme: 'Metil-CoM reductasa',
            cofactors: ['Coenzima F420', 'Coenzima M', 'H₂', 'Ni²⁺'],
            products: ['Metano', 'Agua'],
            energy: 'Exergónico (-131 kJ/mol)',
            redox: 'Reducción extrema del CO₂ → CH₄',
            regulation: 'Condiciones estrictamente anaerobias, pH, temperatura',
            detailedReactions: [
              {
                equation: 'CO₂ + MFR → CHO-MFR',
                type: 'Reducción inicial de CO₂',
                enzyme: 'Formil-MFR deshidrogenasa',
                cofactors: ['Metanofurano (MFR)', 'F420H₂'],
                description: 'Primera reducción del CO₂'
              },
              {
                equation: 'CH₃-CoM + CoB-SH → CH₄ + CoM-S-S-CoB',
                type: 'Formación de metano',
                enzyme: 'Metil-CoM reductasa',
                cofactors: ['Coenzima M', 'Coenzima B', 'Ni²⁺'],
                description: 'Paso final de reducción a metano'
              }
            ]
          }
        ],
        'respiracion-anaerobia': [
          {
            equation: 'C₆H₁₂O₆ + 6NO₃⁻ → 6CO₂ + 6H₂O + 3N₂',
            type: 'Respiración con nitrato',
            description: 'Las bacterias desnitrificantes utilizan nitrato como aceptor final de electrones en lugar de oxígeno.',
            enzyme: 'Nitrato reductasa, nitrito reductasa',
            cofactors: ['NO₃⁻', 'NADH', 'Mo', 'Fe-S', 'Citocromo c'],
            products: ['CO₂', 'N₂', 'H₂O'],
            energy: 'Exergónico (-570 kJ/mol)',
            redox: 'Oxidación de glucosa, reducción de NO₃⁻ → N₂',
            regulation: 'Ausencia de O₂, disponibilidad de NO₃⁻, pH',
            detailedReactions: [
              {
                equation: 'NO₃⁻ + 2H⁺ + 2e⁻ → NO₂⁻ + H₂O',
                type: 'Reducción de nitrato',
                enzyme: 'Nitrato reductasa',
                cofactors: ['Mo', 'Fe-S', 'NADH'],
                description: 'Primera reducción del nitrato a nitrito'
              },
              {
                equation: 'NO₂⁻ + H⁺ + e⁻ → NO + OH⁻',
                type: 'Reducción de nitrito',
                enzyme: 'Nitrito reductasa',
                cofactors: ['Cu²⁺', 'Hemo c'],
                description: 'Reducción de nitrito a óxido nítrico'
              },
              {
                equation: '2NO + 2H⁺ + 2e⁻ → N₂O + H₂O',
                type: 'Reducción de óxido nítrico',
                enzyme: 'Óxido nítrico reductasa',
                cofactors: ['Fe', 'Cu'],
                description: 'Formación de óxido nitroso'
              },
              {
                equation: 'N₂O + 2H⁺ + 2e⁻ → N₂ + H₂O',
                type: 'Reducción final a nitrógeno',
                enzyme: 'Óxido nitroso reductasa',
                cofactors: ['Cu²⁺'],
                description: 'Reducción final a nitrógeno molecular'
              }
            ]
          },
          {
            equation: 'C₂H₅OH + SO₄²⁻ → CH₃COO⁻ + HS⁻ + H₂O',
            type: 'Respiración con sulfato',
            description: 'Las bacterias sulfato-reductoras utilizan sulfato como aceptor de electrones oxidando compuestos orgánicos.',
            enzyme: 'ATP sulfurilasa, sulfato reductasa',
            cofactors: ['SO₄²⁻', 'ATP', 'Fe-S', 'Sirohemo'],
            products: ['Acetato', 'H₂S'],
            energy: 'Exergónico (-47 kJ/mol)',
            redox: 'Oxidación de etanol, reducción de SO₄²⁻ → H₂S',
            regulation: 'Condiciones anóxicas, disponibilidad de SO₄²⁻',
            detailedReactions: [
              {
                equation: 'SO₄²⁻ + ATP → APS + PPi',
                type: 'Activación del sulfato',
                enzyme: 'ATP sulfurilasa',
                cofactors: ['ATP', 'Mg²⁺'],
                description: 'Activación del sulfato a adenosín-5-fosfosulfato'
              },
              {
                equation: 'APS + 2e⁻ → AMP + SO₃²⁻',
                type: 'Reducción de APS',
                enzyme: 'APS reductasa',
                cofactors: ['Fe-S'],
                description: 'Reducción a sulfito'
              },
              {
                equation: 'SO₃²⁻ + 6e⁻ + 8H⁺ → H₂S + 3H₂O',
                type: 'Reducción de sulfito',
                enzyme: 'Sulfito reductasa',
                cofactors: ['Sirohemo', 'Fe-S'],
                description: 'Reducción final a sulfuro de hidrógeno'
              }
            ]
          }
        ],
        'metanotrofia': [
          {
            equation: 'CH₄ + O₂ → CH₃OH + H₂O',
            type: 'Oxidación de metano',
            description: 'Las bacterias metanotróficas oxidan metano como fuente de carbono y energía.',
            enzyme: 'Metano monooxigenasa (MMO)',
            cofactors: ['O₂', 'NADH', 'Cu²⁺', 'Fe²⁺'],
            products: ['Metanol'],
            energy: 'Exergónico (-818 kJ/mol)',
            redox: 'Oxidación del CH₄ → CH₃OH',
            regulation: 'Disponibilidad de O₂ y CH₄, temperatura',
            detailedReactions: [
              {
                equation: 'CH₄ + O₂ + NADH + H⁺ → CH₃OH + NAD⁺ + H₂O',
                type: 'Hidroxilación del metano',
                enzyme: 'Metano monooxigenasa',
                cofactors: ['O₂', 'NADH', 'Cu²⁺'],
                description: 'Oxidación inicial del metano a metanol'
              },
              {
                equation: 'CH₃OH + NAD⁺ → HCHO + NADH + H⁺',
                type: 'Oxidación de metanol',
                enzyme: 'Metanol deshidrogenasa',
                cofactors: ['NAD⁺', 'PQQ'],
                description: 'Oxidación de metanol a formaldehído'
              },
              {
                equation: 'HCHO + NAD⁺ + H₂O → HCOO⁻ + NADH + 2H⁺',
                type: 'Oxidación de formaldehído',
                enzyme: 'Formaldehído deshidrogenasa',
                cofactors: ['NAD⁺', 'GSH'],
                description: 'Oxidación de formaldehído a formiato'
              },
              {
                equation: 'HCOO⁻ + NAD⁺ → CO₂ + NADH',
                type: 'Oxidación de formiato',
                enzyme: 'Formiato deshidrogenasa',
                cofactors: ['NAD⁺', 'Mo'],
                description: 'Oxidación final a CO₂'
              }
            ]
          },
          {
            equation: 'HCHO + H₄F + NADPH → CH₃-H₄F + NADP⁺',
            type: 'Asimilación del carbono C₁',
            description: 'Incorporación del formaldehído en biomasa mediante el ciclo de la serina o RuMP.',
            enzyme: 'Hexulosa-6-fosfato sintasa, 3-hexulosa-6-fosfato isomerasa',
            cofactors: ['H₄F', 'NADPH', 'Ribulosa-5-P'],
            products: ['Biomasa celular'],
            energy: 'Requiere NADPH y ATP',
            redox: 'Reducción del C₁',
            regulation: 'Relación C/N, disponibilidad de cofactores',
            detailedReactions: [
              {
                equation: 'HCHO + Ribulosa-5-P → Hexulosa-6-P',
                type: 'Condensación aldólica',
                enzyme: 'Hexulosa-6-fosfato sintasa',
                cofactors: ['Ribulosa-5-P', 'Mg²⁺'],
                description: 'Incorporación del formaldehído al ciclo RuMP'
              },
              {
                equation: 'Hexulosa-6-P → Fructosa-6-P',
                type: 'Isomerización',
                enzyme: '3-hexulosa-6-fosfato isomerasa',
                cofactors: ['Mn²⁺'],
                description: 'Conversión a azúcar fosforilado'
              }
            ]
          }
        ],
        'vias-alternativas': [
          {
            equation: '2CO₂ + CoA + 2[H] → Acetil-CoA + H₂O',
            type: 'Vía del acetil-CoA (Wood-Ljungdahl)',
            description: 'Fijación reductiva de CO₂ para formar acetil-CoA mediante la vía del monóxido de carbono.',
            enzyme: 'CO deshidrogenasa/acetil-CoA sintasa',
            cofactors: ['Ni', 'Fe-S', 'Corrinoide', 'H₄F', 'CoA'],
            products: ['Acetil-CoA'],
            energy: 'Exergónico (-95 kJ/mol)',
            redox: 'Reducción del CO₂',
            regulation: 'Condiciones anaerobias, disponibilidad de H₂',
            detailedReactions: [
              {
                equation: 'CO₂ + 2[H] → CO + H₂O',
                type: 'Reducción de CO₂ a CO',
                enzyme: 'CO deshidrogenasa',
                cofactors: ['Ni-Fe-S'],
                description: 'Reducción del CO₂ a monóxido de carbono'
              },
              {
                equation: 'CO₂ + H₄F + 2[H] → CHO-H₄F + H₂O',
                type: 'Formación de formil-tetrahidrofolato',
                enzyme: 'Formil-H₄F sintasa',
                cofactors: ['H₄F', 'ATP'],
                description: 'Activación del CO₂ con tetrahidrofolato'
              },
              {
                equation: 'CHO-H₄F + [Co] → CH₃-[Co] + H₄F',
                type: 'Transferencia de metilo',
                enzyme: 'Metiltransferasa',
                cofactors: ['Corrinoide', 'H₄F'],
                description: 'Formación del grupo metilo'
              },
              {
                equation: 'CH₃-[Co] + CO + CoA → Acetil-CoA + [Co]',
                type: 'Síntesis de acetil-CoA',
                enzyme: 'Acetil-CoA sintasa',
                cofactors: ['Ni-Fe-S', 'CoA'],
                description: 'Condensación final para formar acetil-CoA'
              }
            ]
          },
          {
            equation: '2CO₂ + 3-hidroxipropionato → Succinil-CoA',
            type: 'Vía del 3-hidroxipropionato',
            description: 'Fijación de CO₂ mediante la formación de 3-hidroxipropionato y posterior conversión a succinil-CoA.',
            enzyme: 'Acetil-CoA carboxilasa, Propionil-CoA carboxilasa',
            cofactors: ['Biotina', 'ATP', 'CoA', 'NADPH'],
            products: ['Succinil-CoA'],
            energy: 'Requiere ATP y NADPH',
            redox: 'Reducción del CO₂',
            regulation: 'Disponibilidad de ATP, concentración de CO₂',
            detailedReactions: [
              {
                equation: 'Acetil-CoA + CO₂ + ATP → Malonil-CoA + ADP + Pi',
                type: 'Carboxilación de acetil-CoA',
                enzyme: 'Acetil-CoA carboxilasa',
                cofactors: ['Biotina', 'ATP', 'Mg²⁺'],
                description: 'Primera fijación de CO₂'
              },
              {
                equation: 'Malonil-CoA + 2NADPH → 3-hidroxipropionil-CoA + 2NADP⁺',
                type: 'Reducción de malonil-CoA',
                enzyme: 'Malonil-CoA reductasa',
                cofactors: ['NADPH'],
                description: 'Reducción a 3-hidroxipropionil-CoA'
              },
              {
                equation: 'Propionil-CoA + CO₂ + ATP → Metilmalonil-CoA + ADP + Pi',
                type: 'Carboxilación de propionil-CoA',
                enzyme: 'Propionil-CoA carboxilasa',
                cofactors: ['Biotina', 'ATP'],
                description: 'Segunda fijación de CO₂'
              },
              {
                equation: 'Metilmalonil-CoA → Succinil-CoA',
                type: 'Reordenamiento molecular',
                enzyme: 'Metilmalonil-CoA mutasa',
                cofactors: ['Vitamina B₁₂'],
                description: 'Conversión a succinil-CoA'
              }
            ]
          },
          {
            equation: '3CO₂ + 4H₂ → Piruvato + H₂O',
            type: 'Vía reductiva del ácido cítrico',
            description: 'Fijación reductiva de CO₂ operando el ciclo de Krebs en dirección inversa.',
            enzyme: 'ATP citrato liasa, α-cetoglutarato sintasa',
            cofactors: ['Ferredoxina', 'ATP', 'CoA', 'NADPH'],
            products: ['Piruvato', 'Acetil-CoA'],
            energy: 'Requiere ATP y poder reductor',
            redox: 'Reducción del CO₂',
            regulation: 'Condiciones reductoras, disponibilidad de ATP',
            detailedReactions: [
              {
                equation: 'CO₂ + Succinil-CoA + 2[H] → α-cetoglutarato + CoA + H₂O',
                type: 'Reducción reductiva',
                enzyme: 'α-cetoglutarato sintasa',
                cofactors: ['Ferredoxina reducida', 'CoA'],
                description: 'Fijación reductiva de CO₂'
              },
              {
                equation: 'α-cetoglutarato + CO₂ + CoA + 2[H] → Isocitril-CoA + H₂O',
                type: 'Carboxilación reductiva',
                enzyme: 'Isocitrato deshidrogenasa (reversa)',
                cofactors: ['NADPH', 'CoA'],
                description: 'Segunda fijación de CO₂'
              },
              {
                equation: 'Acetil-CoA + CO₂ + ATP → Piruvato + CoA + ADP + Pi',
                type: 'Carboxilación de acetil-CoA',
                enzyme: 'Piruvato sintasa',
                cofactors: ['ATP', 'Ferredoxina'],
                description: 'Formación de piruvato'
              }
            ]
          }
        ]
      };
      
      return topicReactionsData[topicId] || topicReactionsData['fotosintesis-oxigenica'];
    };

    const reactions = getTopicReactions(topic);

    return React.createElement('div', {
      className: "space-y-6",
      'data-name': "mapa-flujos-tab",
      'data-file': "components/MapaFlujosTab.js"
    },
      React.createElement('h2', {
        className: "text-2xl font-semibold text-[var(--text-primary)] mb-6"
      }, "Mapa de Flujos del Carbono"),
      React.createElement('div', {
        className: "grid gap-6"
      },
        reactions.map((reaction, index) =>
          React.createElement('div', {
            key: index,
            className: "card"
          },
            React.createElement('h3', {
              className: "text-lg font-semibold text-[var(--text-primary)] mb-4"
            }, reaction.type),
            React.createElement('div', {
              className: "space-y-4"
            },
              React.createElement('div', {
                className: "bg-gray-50 p-3 rounded-lg"
              },
                React.createElement('h4', {
                  className: "font-semibold text-sm text-[var(--text-primary)] mb-2"
                }, "Ecuación Química"),
                React.createElement('code', {
                  className: "text-sm text-blue-600 bg-blue-50 px-2 py-1 rounded"
                }, reaction.equation)
              ),
              reaction.description && React.createElement('div', {
                className: "bg-blue-50 p-3 rounded-lg"
              },
                React.createElement('h4', {
                  className: "font-semibold text-sm text-[var(--text-primary)] mb-2"
                }, "Descripción del Proceso"),
                React.createElement('p', {
                  className: "text-sm text-[var(--text-secondary)] leading-relaxed"
                }, reaction.description)
              ),
              React.createElement('div', {
                className: "grid grid-cols-1 md:grid-cols-2 gap-4"
              },
                React.createElement('div', {},
                  React.createElement('h4', {
                    className: "font-semibold text-sm text-[var(--text-primary)] mb-2"
                  }, "Enzima Principal"),
                  React.createElement('p', {
                    className: "text-sm text-[var(--text-secondary)]"
                  }, reaction.enzyme)
                ),
                React.createElement('div', {},
                  React.createElement('h4', {
                    className: "font-semibold text-sm text-[var(--text-primary)] mb-2"
                  }, "Balance Energético"),
                  React.createElement('p', {
                    className: "text-sm text-[var(--text-secondary)]"
                  }, reaction.energy)
                )
              ),
              React.createElement('div', {
                className: "bg-green-50 p-3 rounded-lg"
              },
                React.createElement('h4', {
                  className: "font-semibold text-sm text-[var(--text-primary)] mb-2"
                }, "Cofactores y Coenzimas"),
                React.createElement('div', {
                  className: "flex flex-wrap gap-1"
                },
                  reaction.cofactors.map((cofactor, idx) =>
                    React.createElement('span', {
                      key: idx,
                      className: "text-xs bg-green-100 text-green-800 px-2 py-1 rounded"
                    }, cofactor)
                  )
                )
              ),
              React.createElement('div', {
                className: "bg-orange-50 p-3 rounded-lg"
              },
                React.createElement('h4', {
                  className: "font-semibold text-sm text-[var(--text-primary)] mb-2"
                }, "Mecanismos de Regulación"),
                React.createElement('p', {
                  className: "text-sm text-[var(--text-secondary)] leading-relaxed"
                }, reaction.regulation)
              ),
              reaction.detailedReactions && React.createElement('div', {
                className: "border-t pt-4"
              },
                React.createElement('button', {
                  onClick: () => toggleCard(index),
                  className: "flex items-center gap-2 w-full text-left font-semibold text-[var(--primary-color)] hover:text-[var(--secondary-color)] transition-colors"
                },
                  React.createElement('div', {
                    className: `icon-${expandedCards[index] ? 'chevron-down' : 'chevron-right'} text-sm`
                  }),
                  "Ver desglose detallado de reacciones"
                ),
                expandedCards[index] && React.createElement('div', {
                  className: "mt-4 space-y-3"
                },
                  reaction.detailedReactions.map((detailReaction, detailIndex) =>
                    React.createElement('div', {
                      key: detailIndex,
                      className: "bg-purple-50 border-l-4 border-purple-400 p-3 rounded-r-lg"
                    },
                      React.createElement('h5', {
                        className: "font-semibold text-sm text-purple-800 mb-2"
                      }, detailReaction.type),
                      React.createElement('code', {
                        className: "text-xs text-purple-600 bg-purple-100 px-2 py-1 rounded block mb-2"
                      }, detailReaction.equation),
                      React.createElement('p', {
                        className: "text-xs text-purple-700 mb-2"
                      }, detailReaction.description),
                      React.createElement('div', {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-2 text-xs"
                      },
                        React.createElement('div', {},
                          React.createElement('span', {
                            className: "font-semibold text-purple-800"
                          }, "Enzima: "),
                          React.createElement('span', {
                            className: "text-purple-600"
                          }, detailReaction.enzyme)
                        ),
                        React.createElement('div', {},
                          React.createElement('span', {
                            className: "font-semibold text-purple-800"
                          }, "Cofactores: "),
                          React.createElement('span', {
                            className: "text-purple-600"
                          }, detailReaction.cofactors.join(', '))
                        )
                      )
                    )
                  )
                )
              )
            )
          )
        )
      )
    );
  } catch (error) {
    console.error('MapaFlujosTab component error:', error);
    return React.createElement('div', {
      className: "text-center py-8 text-red-600"
    }, 'Error al cargar el mapa de flujos');
  }
}