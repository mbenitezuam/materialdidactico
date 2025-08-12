class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return React.createElement('div', { 
        className: 'p-4 text-red-600' 
      }, 'Something went wrong.');
    }
    return this.props.children;
  }
}

function GlosarioApp() {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('todos');

  try {
    const glossaryTerms = [
      // PROCESOS METABÓLICOS FUNDAMENTALES
      {
        term: 'Acetil-CoA',
        definition: 'Molécula clave en el metabolismo que contiene un grupo acetilo unido a la coenzima A. Es el producto final de la glucólisis y el punto de entrada al ciclo de Krebs.',
        category: 'metabolismo',
        relatedProcesses: ['Respiración aerobia', 'Vías alternativas']
      },
      {
        term: 'Glucólisis',
        definition: 'Vía metabólica que degrada glucosa a piruvato en el citoplasma, generando ATP y NADH sin requerir oxígeno.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia', 'Respiración anaerobia']
      },
      {
        term: 'Ciclo de Calvin',
        definition: 'Serie de reacciones bioquímicas que fijan CO₂ atmosférico en compuestos orgánicos usando ATP y NADPH producidos en las reacciones lumínicas.',
        category: 'procesos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Ciclo de Krebs',
        definition: 'Serie cíclica de reacciones que oxida acetil-CoA a CO₂, generando NADH, FADH₂ y ATP en la matriz mitocondrial.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Fosforilación oxidativa',
        definition: 'Proceso que acopla el transporte de electrones en la cadena respiratoria con la síntesis de ATP mediante la ATP sintasa.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Desnitrificación',
        definition: 'Proceso de respiración anaerobia donde el nitrato (NO₃⁻) se reduce secuencialmente hasta nitrógeno molecular (N₂).',
        category: 'procesos',
        relatedProcesses: ['Respiración anaerobia']
      },
      {
        term: 'Fermentación',
        definition: 'Proceso metabólico anaerobio que regenera NAD⁺ oxidando NADH sin cadena de transporte de electrones.',
        category: 'procesos',
        relatedProcesses: ['Respiración anaerobia']
      },
      {
        term: 'Quimiosíntesis',
        definition: 'Proceso autótrofo que utiliza energía química de oxidaciones inorgánicas para fijar CO₂.',
        category: 'procesos',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: 'Fotofosforilación',
        definition: 'Síntesis de ATP usando energía lumínica en cloroplastos, puede ser cíclica o no cíclica.',
        category: 'procesos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Nitrificación',
        definition: 'Proceso de oxidación de amoniaco a nitrato en dos etapas realizadas por bacterias especializadas.',
        category: 'procesos',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: 'Sulfato-reducción',
        definition: 'Respiración anaerobia que utiliza sulfato como aceptor final de electrones, produciendo sulfuro.',
        category: 'procesos',
        relatedProcesses: ['Respiración anaerobia']
      },
      {
        term: 'Acetogénesis',
        definition: 'Proceso anaerobio que produce acetato a partir de CO₂ y H₂ mediante la vía Wood-Ljungdahl.',
        category: 'procesos',
        relatedProcesses: ['Vías alternativas']
      },
      {
        term: 'Metanogénesis',
        definition: 'Proceso anaerobio realizado por arqueas que produce metano a partir de CO₂, acetato u otros sustratos orgánicos.',
        category: 'procesos',
        relatedProcesses: ['Metanogénesis']
      },
      {
        term: 'Metanotrofía',
        definition: 'Proceso mediante el cual bacterias especializadas oxidan metano como fuente de carbono y energía.',
        category: 'procesos',
        relatedProcesses: ['Metanotrofía']
      },
      {
        term: 'Transporte de electrones',
        definition: 'Secuencia de reacciones redox que transfieren electrones desde donadores hasta aceptores finales.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia', 'Fotosíntesis oxigénica']
      },

      // ENZIMAS CLAVE
      {
        term: 'RuBisCO',
        definition: 'Ribulosa-1,5-bifosfato carboxilasa/oxigenasa, enzima que cataliza la fijación de CO₂ al RuBP en el ciclo de Calvin.',
        category: 'enzimas',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Quimiosíntesis']
      },
      {
        term: 'ATP sintasa',
        definition: 'Complejo enzimático que sintetiza ATP usando el gradiente de protones generado por la cadena respiratoria.',
        category: 'enzimas',
        relatedProcesses: ['Respiración aerobia', 'Fotosíntesis oxigénica']
      },
      {
        term: 'Complejo de evolución de oxígeno (OEC)',
        definition: 'Complejo enzimático en el fotosistema II que cataliza la oxidación del agua, liberando oxígeno, protones y electrones.',
        category: 'enzimas',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Metil-CoM reductasa',
        definition: 'Enzima terminal única en la metanogénesis que cataliza la reducción final de metil-CoM a metano, contiene el cofactor F430.',
        category: 'enzimas',
        relatedProcesses: ['Metanogénesis']
      },
      {
        term: 'Metano monooxigenasa (MMO)',
        definition: 'Enzima que cataliza la oxidación inicial del metano a metanol. Existe en formas soluble (sMMO) y particulada (pMMO).',
        category: 'enzimas',
        relatedProcesses: ['Metanotrofía']
      },
      {
        term: 'Nitrato reductasa',
        definition: 'Enzima que contiene molibdeno y cataliza la reducción de nitrato (NO₃⁻) a nitrito (NO₂⁻) en respiración anaerobia.',
        category: 'enzimas',
        relatedProcesses: ['Respiración anaerobia']
      },
      {
        term: 'Sulfato reductasa',
        definition: 'Enzima que cataliza la reducción de sulfato (SO₄²⁻) a sulfito (SO₃²⁻) en bacterias sulfato-reductoras.',
        category: 'enzimas',
        relatedProcesses: ['Respiración anaerobia']
      },
      {
        term: 'Amoniaco monooxigenasa',
        definition: 'Enzima que cataliza la oxidación de amoniaco a hidroxilamina en bacterias nitrificantes.',
        category: 'enzimas',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: 'Fosfoenolpiruvato carboxilasa',
        definition: 'Enzima que fija CO₂ a fosfoenolpiruvato en plantas C4 y CAM, primera enzima de estas vías.',
        category: 'enzimas',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Piruvato deshidrogenasa',
        definition: 'Complejo enzimático que convierte piruvato en acetil-CoA, enlazando glucólisis con ciclo de Krebs.',
        category: 'enzimas',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'CO deshidrogenasa',
        definition: 'Enzima que cataliza la oxidación de CO a CO₂ o la reducción inversa en la vía Wood-Ljungdahl.',
        category: 'enzimas',
        relatedProcesses: ['Vías alternativas']
      },
      {
        term: 'Acetil-CoA carboxilasa',
        definition: 'Enzima dependiente de biotina que carboxila acetil-CoA en la vía del 3-hidroxipropionato.',
        category: 'enzimas',
        relatedProcesses: ['Vías alternativas']
      },
      {
        term: 'Hidroxilamina oxidorreductasa',
        definition: 'Enzima que oxida hidroxilamina a nitrito en el segundo paso de la oxidación del amoniaco.',
        category: 'enzimas',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: 'Nitrito oxidasa',
        definition: 'Enzima que oxida nitrito a nitrato en bacterias del género Nitrobacter.',
        category: 'enzimas',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: 'Hexocinasa',
        definition: 'Enzima que cataliza la fosforilación de glucosa en el primer paso de la glucólisis.',
        category: 'enzimas',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Fosfofructocinasa',
        definition: 'Enzima reguladora clave de la glucólisis que fosforila fructosa-6-fosfato.',
        category: 'enzimas',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Citrato sintasa',
        definition: 'Enzima que cataliza la condensación de acetil-CoA y oxaloacetato para formar citrato.',
        category: 'enzimas',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Isocitrato deshidrogenasa',
        definition: 'Enzima reguladora del ciclo de Krebs que convierte isocitrato en α-cetoglutarato.',
        category: 'enzimas',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Succinato deshidrogenasa',
        definition: 'Enzima del ciclo de Krebs que también forma parte del complejo II de la cadena respiratoria.',
        category: 'enzimas',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Metanol deshidrogenasa',
        definition: 'Enzima que contiene PQQ y cataliza la oxidación de metanol a formaldehído en bacterias metanotróficas.',
        category: 'enzimas',
        relatedProcesses: ['Metanotrofía']
      },

      // MICROORGANISMOS
      {
        term: 'Acidithiobacillus ferrooxidans',
        definition: 'Bacteria quimioautótrofa extremadamente acidófila que oxida hierro ferroso (Fe²⁺) a férrico (Fe³⁺) para obtener energía.',
        category: 'microorganismos',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: 'Metanobrevibacter',
        definition: 'Género de arqueas metanogénicas hidrogenotróficas comunes en sedimentos anóxicos y tracto digestivo de rumiantes.',
        category: 'microorganismos',
        relatedProcesses: ['Metanogénesis']
      },
      {
        term: 'Metanosarcina',
        definition: 'Género de arqueas metanogénicas versátiles que pueden usar múltiples sustratos (acetato, metanol, metilaminas) para producir metano.',
        category: 'microorganismos',
        relatedProcesses: ['Metanogénesis']
      },
      {
        term: 'Methylococcus',
        definition: 'Género de bacterias metanotróficas que oxidan metano como única fuente de carbono y energía, comunes en ambientes marinos.',
        category: 'microorganismos',
        relatedProcesses: ['Metanotrofía']
      },
      {
        term: 'Nitrobacter',
        definition: 'Género de bacterias nitrificantes que oxidan nitrito (NO₂⁻) a nitrato (NO₃⁻) como fuente de energía.',
        category: 'microorganismos',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: 'Nitrosomonas',
        definition: 'Género de bacterias nitrificantes que oxidan amoniaco (NH₃) a nitrito (NO₂⁻) como fuente de energía.',
        category: 'microorganismos',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: 'Thiobacillus',
        definition: 'Género de bacterias quimioautótrofas que oxidan compuestos de azufre como H₂S o azufre elemental para obtener energía.',
        category: 'microorganismos',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: 'Beggiatoa',
        definition: 'Género de bacterias filamentosas que oxidan sulfuro de hidrógeno (H₂S) como fuente de energía, comunes en ambientes ricos en azufre.',
        category: 'microorganismos',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: 'Halobacterium',
        definition: 'Género de arqueas halófilas extremas que viven en ambientes hipersalinos y pueden realizar fotosíntesis usando bacteriorrodopsina.',
        category: 'microorganismos',
        relatedProcesses: ['Vías alternativas']
      },
      {
        term: 'Chlorobium',
        definition: 'Género de bacterias verdes del azufre que realizan fotosíntesis anoxigénica usando H₂S como donador de electrones.',
        category: 'microorganismos',
        relatedProcesses: ['Fotosíntesis anoxigénica']
      },
      {
        term: 'Chromatium',
        definition: 'Género de bacterias púrpuras del azufre que realizan fotosíntesis anoxigénica en ambientes acuáticos ricos en H₂S.',
        category: 'microorganismos',
        relatedProcesses: ['Fotosíntesis anoxigénica']
      },
      {
        term: 'Desulfovibrio',
        definition: 'Género de bacterias sulfato-reductoras anaerobias que reducen sulfato a sulfuro en sedimentos.',
        category: 'microorganismos',
        relatedProcesses: ['Respiración anaerobia']
      },
      {
        term: 'Methanothermobacter',
        definition: 'Género de arqueas metanogénicas termófilas que prosperan en ambientes de alta temperatura.',
        category: 'microorganismos',
        relatedProcesses: ['Metanogénesis']
      },
      {
        term: 'Methylosinus',
        definition: 'Género de bacterias metanotróficas que forman quistes y pueden fijar nitrógeno atmosférico.',
        category: 'microorganismos',
        relatedProcesses: ['Metanotrofía']
      },
      {
        term: 'Aquifex',
        definition: 'Género de bacterias hipertermófilas quimioautótrofas que oxidan hidrógeno molecular.',
        category: 'microorganismos',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: 'Paracoccus',
        definition: 'Género de bacterias desnitrificantes que reducen nitrato a nitrógeno molecular.',
        category: 'microorganismos',
        relatedProcesses: ['Respiración anaerobia']
      },
      {
        term: 'Clostridium',
        definition: 'Género de bacterias anaerobias que realizan fermentación y pueden producir acetato.',
        category: 'microorganismos',
        relatedProcesses: ['Respiración anaerobia']
      },
      {
        term: 'Methylobacter',
        definition: 'Género de bacterias metanotróficas marinas que oxidan metano en sedimentos costeros.',
        category: 'microorganismos',
        relatedProcesses: ['Metanotrofía']
      },
      {
        term: 'Archaeoglobus',
        definition: 'Género de arqueas hipertermófilas que reducen sulfato y pueden usar vías alternativas de carbono.',
        category: 'microorganismos',
        relatedProcesses: ['Respiración anaerobia', 'Vías alternativas']
      },

      // COFACTORES Y COENZIMAS
      {
        term: 'Coenzima F420',
        definition: 'Cofactor fluorescente único de arqueas metanogénicas que transporta electrones y es esencial para la reducción de CO₂ a metano.',
        category: 'cofactores',
        relatedProcesses: ['Metanogénesis']
      },
      {
        term: 'Coenzima M (CoM)',
        definition: 'Transportador de grupos metilo específico de arqueas metanogénicas, esencial para la formación final de metano.',
        category: 'cofactores',
        relatedProcesses: ['Metanogénesis']
      },
      {
        term: 'Factor F430',
        definition: 'Cofactor único que contiene níquel, presente en la metil-CoM reductasa y esencial para la reducción final de metil-CoM a metano.',
        category: 'cofactores',
        relatedProcesses: ['Metanogénesis']
      },
      {
        term: 'Ferredoxina',
        definition: 'Proteína que contiene hierro-azufre y actúa como transportador de electrones en procesos como la fotosíntesis y fijación de nitrógeno.',
        category: 'cofactores',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Vías alternativas']
      },
      {
        term: 'Pirroloquinolina quinona (PQQ)',
        definition: 'Cofactor específico de la metanol deshidrogenasa bacteriana, esencial para la oxidación de metanol en bacterias metanotróficas.',
        category: 'cofactores',
        relatedProcesses: ['Metanotrofía']
      },
      {
        term: 'Sirohemo',
        definition: 'Grupo prostético específico de la sulfito reductasa en bacterias sulfato-reductoras, esencial para la reducción de sulfito a sulfuro.',
        category: 'cofactores',
        relatedProcesses: ['Respiración anaerobia']
      },
      {
        term: 'NAD⁺/NADH',
        definition: 'Dinucleótido de nicotinamida y adenina, coenzima que transporta electrones en reacciones metabólicas.',
        category: 'cofactores',
        relatedProcesses: ['Respiración aerobia', 'Fotosíntesis oxigénica']
      },
      {
        term: 'NADP⁺/NADPH',
        definition: 'Fosfato de dinucleótido de nicotinamida y adenina, coenzima reductora principal en biosíntesis.',
        category: 'cofactores',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Quimiosíntesis']
      },
      {
        term: 'FAD/FADH₂',
        definition: 'Dinucleótido de flavina y adenina, coenzima que acepta electrones en el ciclo de Krebs.',
        category: 'cofactores',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Coenzima A (CoA)',
        definition: 'Coenzima que transporta grupos acilo en el metabolismo, esencial para el ciclo de Krebs.',
        category: 'cofactores',
        relatedProcesses: ['Respiración aerobia', 'Vías alternativas']
      },
      {
        term: 'Biotina',
        definition: 'Vitamina que actúa como cofactor en reacciones de carboxilación, esencial en vías alternativas.',
        category: 'cofactores',
        relatedProcesses: ['Vías alternativas']
      },
      {
        term: 'Tetrahidrofolato',
        definition: 'Coenzima que transporta unidades de un carbono en la vía Wood-Ljungdahl.',
        category: 'cofactores',
        relatedProcesses: ['Vías alternativas']
      },
      {
        term: 'Metanofurano',
        definition: 'Cofactor específico de arqueas que transporta grupos formilo en la metanogénesis.',
        category: 'cofactores',
        relatedProcesses: ['Metanogénesis']
      },
      {
        term: 'Coenzima B',
        definition: 'Cofactor de arqueas metanogénicas que participa en la reacción final de formación de metano.',
        category: 'cofactores',
        relatedProcesses: ['Metanogénesis']
      },
      {
        term: 'Plastoquinona',
        definition: 'Transportador de electrones en la cadena fotosintética de cloroplastos.',
        category: 'cofactores',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Citocromo c',
        definition: 'Proteína transportadora de electrones en la cadena respiratoria mitocondrial.',
        category: 'cofactores',
        relatedProcesses: ['Respiración aerobia']
      },

      // PIGMENTOS
      {
        term: 'Bacterioclorofila',
        definition: 'Pigmento fotosintético presente en bacterias que absorbe principalmente luz infrarroja (700-900 nm), permitiendo fotosíntesis en ambientes con poca luz visible.',
        category: 'pigmentos',
        relatedProcesses: ['Fotosíntesis anoxigénica']
      },
      {
        term: 'Clorofila a',
        definition: 'Pigmento fotosintético principal en plantas y cianobacterias, absorbe luz roja y azul.',
        category: 'pigmentos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Clorofila b',
        definition: 'Pigmento accesorio en plantas que expande el rango de absorción lumínica.',
        category: 'pigmentos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Bacteriorrodopsina',
        definition: 'Proteína fotosintética de arqueas halófilas que bombea protones usando energía lumínica.',
        category: 'pigmentos',
        relatedProcesses: ['Vías alternativas']
      },
      {
        term: 'Ficocianina',
        definition: 'Pigmento accesorio azul en cianobacterias que captura luz para fotosíntesis.',
        category: 'pigmentos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Ficoeritrina',
        definition: 'Pigmento accesorio rojo en algas rojas y algunas cianobacterias.',
        category: 'pigmentos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Carotenoides',
        definition: 'Pigmentos accesorios que protegen contra fotodaño y amplían absorción lumínica.',
        category: 'pigmentos',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Fotosíntesis anoxigénica']
      },

      // ESTRUCTURAS CELULARES
      {
        term: 'Cromatóforos',
        definition: 'Invaginaciones especializadas de la membrana celular bacteriana que contienen los complejos fotosintéticos y bacterioclorofilas.',
        category: 'estructuras',
        relatedProcesses: ['Fotosíntesis anoxigénica']
      },
      {
        term: 'Clorosomas',
        definition: 'Organelos fotosintéticos únicos de bacterias verdes del azufre que contienen bacterioclorofila c.',
        category: 'estructuras',
        relatedProcesses: ['Fotosíntesis anoxigénica']
      },
      {
        term: 'Tilacoides',
        definition: 'Sacos membranosos en cloroplastos donde ocurren las reacciones lumínicas de la fotosíntesis.',
        category: 'estructuras',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Estroma',
        definition: 'Matriz fluida del cloroplasto donde ocurre el ciclo de Calvin.',
        category: 'estructuras',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Matriz mitocondrial',
        definition: 'Espacio interno de las mitocondrias donde ocurre el ciclo de Krebs.',
        category: 'estructuras',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Cristae',
        definition: 'Pliegues de la membrana interna mitocondrial donde se localiza la cadena respiratoria.',
        category: 'estructuras',
        relatedProcesses: ['Respiración aerobia']
      },

      // METABOLITOS CLAVE
      {
        term: 'Hidroxilamina (NH₂OH)',
        definition: 'Intermediario tóxico en la oxidación de amoniaco que debe ser rápidamente oxidado a nitrito por la hidroxilamina oxidorreductasa.',
        category: 'metabolitos',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: '3-fosfoglicerato (3-PGA)',
        definition: 'Primer producto estable de la fijación de CO₂ en el ciclo de Calvin.',
        category: 'metabolitos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Ribulosa-1,5-bifosfato (RuBP)',
        definition: 'Aceptor de CO₂ en el ciclo de Calvin, regenerado al final del ciclo.',
        category: 'metabolitos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Fosfoenolpiruvato (PEP)',
        definition: 'Metabolito que acepta CO₂ en plantas C4 y CAM.',
        category: 'metabolitos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Oxaloacetato',
        definition: 'Producto de la fijación de CO₂ en plantas C4 y precursor del ciclo de Krebs.',
        category: 'metabolitos',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Respiración aerobia']
      },

      // VÍAS ALTERNATIVAS DE FIJACIÓN
      {
        term: 'Vía del 3-hidroxipropionato',
        definition: 'Ruta alternativa de fijación de CO₂ que utiliza carboxilasas dependientes de biotina para formar succinil-CoA.',
        category: 'procesos',
        relatedProcesses: ['Vías alternativas']
      },
      {
        term: 'Vía reductiva del citrato',
        definition: 'Ruta de fijación de CO₂ que opera el ciclo de Krebs en dirección inversa, común en bacterias verdes del azufre.',
        category: 'procesos',
        relatedProcesses: ['Vías alternativas']
      },
      {
        term: 'Vía Wood-Ljungdahl',
        definition: 'Ruta de fijación de CO₂ más eficiente energéticamente que reduce CO₂ reductivamente para formar acetil-CoA.',
        category: 'procesos',
        relatedProcesses: ['Vías alternativas']
      },

      // TÉRMINOS ADICIONALES ESPECIALIZADOS
      {
        term: 'Fotosistema I (PSI)',
        definition: 'Complejo fotosintético que absorbe luz a 700 nm y reduce NADP⁺ a NADPH.',
        category: 'estructuras',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Fotosistema II (PSII)',
        definition: 'Complejo fotosintético que absorbe luz a 680 nm y oxida agua para liberar oxígeno.',
        category: 'estructuras',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Ciclo C4',
        definition: 'Vía fotosintética que concentra CO₂ para mejorar la eficiencia de RuBisCO en climas cálidos.',
        category: 'procesos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Metabolismo CAM',
        definition: 'Metabolismo ácido de crasuláceas que separa temporalmente la fijación de CO₂ para conservar agua.',
        category: 'procesos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'β-oxidación',
        definition: 'Proceso que degrada ácidos grasos a acetil-CoA para entrar al ciclo de Krebs.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Gluconeogénesis',
        definition: 'Síntesis de glucosa a partir de precursores no carbohidratados.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Anammox',
        definition: 'Oxidación anaerobia del amoniaco, proceso que combina NH₄⁺ y NO₂⁻ para formar N₂.',
        category: 'procesos',
        relatedProcesses: ['Respiración anaerobia']
      },
      
      // NUEVOS TÉRMINOS ESPECIALIZADOS
      {
        term: 'Aceptor Terminal de Electrones',
        definition: 'Compuesto químico que acepta electrones al final de una cadena de transporte de electrones durante la respiración celular, generalmente el oxígeno en procesos aeróbicos.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia', 'Respiración anaerobia']
      },
      {
        term: 'Acetoclástica',
        definition: 'Vía metabólica de la metanogénesis donde el acetato se divide en metano y dióxido de carbono.',
        category: 'procesos',
        relatedProcesses: ['Metanogénesis']
      },
      {
        term: 'Acidificación del Océano',
        definition: 'Disminución del pH del agua de mar causada por la absorción del exceso de dióxido de carbono atmosférico, lo que lleva a una reducción en la concentración de iones carbonato.',
        category: 'ambientales',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Advección',
        definition: 'Transporte de una propiedad atmosférica o oceánica (como el calor o el carbono) por el movimiento horizontal o vertical de la masa de aire o agua.',
        category: 'ambientales',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Ambientes Anóxicos',
        definition: 'Ambientes o zonas que carecen completamente de oxígeno molecular.',
        category: 'ambientales',
        relatedProcesses: ['Respiración anaerobia', 'Metanogénesis', 'Fotosíntesis anoxigénica']
      },
      {
        term: 'Archaea Metanogénicas',
        definition: 'Grupo de microorganismos procariotas, del dominio Archaea, que producen metano como subproducto de su metabolismo en condiciones anóxicas.',
        category: 'microorganismos',
        relatedProcesses: ['Metanogénesis']
      },
      {
        term: 'Batipelágico',
        definition: 'Zona del océano profundo (generalmente entre 1000 y 4000 metros de profundidad) caracterizada por oscuridad total y bajas temperaturas.',
        category: 'ambientales',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: 'Bioclimático',
        definition: 'Relacionado con los factores climáticos que afectan la vida y los ecosistemas.',
        category: 'ambientales',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Biogás',
        definition: 'Mezcla de gases combustibles, principalmente metano y dióxido de carbono, producidos por la descomposición anaeróbica de materia orgánica.',
        category: 'metabolitos',
        relatedProcesses: ['Metanogénesis', 'Respiración anaerobia']
      },
      {
        term: 'Biomasa',
        definition: 'Cantidad total de materia orgánica viva o recién muerta en un área o ecosistema.',
        category: 'ambientales',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Respiración aerobia']
      },
      {
        term: 'Biosfera Continental',
        definition: 'La parte de la biosfera que abarca los ecosistemas terrestres, incluyendo vegetación y suelos.',
        category: 'ambientales',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Respiración aerobia']
      },
      {
        term: 'Bioturbación',
        definition: 'La alteración de los sedimentos por la actividad biológica de organismos vivos, como la excavación o el movimiento.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Bomba Biológica',
        definition: 'Proceso oceánico que transfiere carbono de las aguas superficiales a las profundidades del océano a través de la producción de materia orgánica por el fitoplancton y su posterior hundimiento y remineralización.',
        category: 'procesos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Bomba de Solubilidad',
        definition: 'Mecanismo físico-químico en el océano por el cual el CO2 se disuelve más en aguas frías, que luego se hunden y transportan el carbono a las profundidades.',
        category: 'procesos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Bomba Química',
        definition: 'Propiedad del sistema carbonato del agua de mar que permite absorber y almacenar CO2 en forma de bicarbonato y carbonato.',
        category: 'procesos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Calcificación',
        definition: 'Proceso de formación de estructuras de carbonato de calcio (CaCO3) por organismos marinos, como corales y cocolitofóridos.',
        category: 'procesos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Carbono Fósil',
        definition: 'Carbono almacenado en combustibles fósiles (carbón, petróleo, gas natural) formados a lo largo de millones de años a partir de materia orgánica enterrada.',
        category: 'metabolitos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Concentración de Nutrientes',
        definition: 'Disponibilidad de elementos esenciales (como nitrógeno, fósforo, hierro) para el crecimiento de organismos, especialmente fitoplancton.',
        category: 'ambientales',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Quimiosíntesis']
      },
      {
        term: 'Co-oxidación',
        definition: 'Proceso en el que una enzima oxida un sustrato no específico además de su sustrato principal; por ejemplo, la metano-monooxigenasa puede oxidar otros compuestos además del metano.',
        category: 'procesos',
        relatedProcesses: ['Metanotrofía']
      },
      {
        term: 'Detrito',
        definition: 'Materia orgánica muerta o en descomposición, así como los organismos asociados con su descomposición.',
        category: 'metabolitos',
        relatedProcesses: ['Respiración aerobia', 'Respiración anaerobia']
      },
      {
        term: 'Diagénesis',
        definition: 'Procesos físicos, químicos y biológicos que transforman los sedimentos en rocas sedimentarias.',
        category: 'procesos',
        relatedProcesses: ['Respiración anaerobia']
      },
      {
        term: 'DIC (Carbono Inorgánico Disuelto)',
        definition: 'Todo el carbono inorgánico presente en el agua de mar, incluyendo CO2 disuelto, bicarbonato y carbonato.',
        category: 'metabolitos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Disolución Oxidativa',
        definition: 'Proceso de disolución de rocas o minerales que implica la oxidación de compuestos.',
        category: 'procesos',
        relatedProcesses: ['Quimiosíntesis']
      },
      {
        term: 'DOM (Materia Orgánica Disuelta)',
        definition: 'Compuestos orgánicos disueltos en el agua, a diferencia de los que forman partículas.',
        category: 'metabolitos',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Respiración aerobia']
      },
      {
        term: 'Efecto Cebado (Priming Effect)',
        definition: 'Fenómeno en el suelo donde la adición de materia orgánica fresca estimula la descomposición de la materia orgánica más antigua y recalcitrante.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Efecto Invernadero',
        definition: 'Calentamiento de la atmósfera terrestre por la retención de calor debido a la presencia de gases como el CO2 y el CH4.',
        category: 'ambientales',
        relatedProcesses: ['Metanogénesis', 'Respiración aerobia']
      },
      {
        term: 'Ecosistema de Sedimentos',
        definition: 'Conjunto de organismos y su entorno físico y químico dentro de los sedimentos marinos o lacustres.',
        category: 'ambientales',
        relatedProcesses: ['Respiración anaerobia', 'Metanogénesis']
      },
      {
        term: 'Estrategia k',
        definition: 'Estrategia de crecimiento en ecología que favorece la supervivencia a largo plazo en ambientes estables, con organismos que tienen tasas de reproducción más lentas y mayor inversión parental.',
        category: 'ambientales',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Estrategia r',
        definition: 'Estrategia de crecimiento en ecología que favorece la reproducción rápida y la colonización en ambientes inestables o cambiantes.',
        category: 'ambientales',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Eufótica (Zona Eufótica)',
        definition: 'Capa superficial del océano o lago donde hay suficiente luz para que ocurra la fotosíntesis neta.',
        category: 'ambientales',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Exudados Radiculares',
        definition: 'Sustancias orgánicas liberadas por las raíces de las plantas en el suelo.',
        category: 'metabolitos',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Respiración aerobia']
      },
      {
        term: 'Fitobentos',
        definition: 'Organismos fotosintéticos que viven asociados al fondo marino o lacustre.',
        category: 'microorganismos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Fitoplancton',
        definition: 'Organismos fotosintéticos microscópicos, principalmente unicelulares, que viven en la columna de agua de océanos y lagos, y constituyen la base de la cadena alimentaria acuática.',
        category: 'microorganismos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Flujos Netos',
        definition: 'La diferencia entre la entrada y salida de carbono en un reservorio o sistema.',
        category: 'procesos',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Respiración aerobia']
      },
      {
        term: 'Georrespiración',
        definition: 'Proceso de oxidación de materia orgánica fósil atrapada en rocas, liberando CO2 y H2O.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Glucosa',
        definition: 'Monosacárido simple, una fuente principal de energía y un componente básico de muchos carbohidratos complejos.',
        category: 'metabolitos',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Respiración aerobia']
      },
      {
        term: 'GPP (Producción Primaria Bruta)',
        definition: 'Tasa total de fijación de carbono orgánico por los autótrofos en un ecosistema, incluyendo el carbono utilizado por la respiración autótrofa.',
        category: 'procesos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Gradientes Redox (Oxidorreducción)',
        definition: 'Cambios en el potencial de oxidación-reducción a través de un medio, lo que determina qué procesos metabólicos son termodinámicamente favorables.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia', 'Respiración anaerobia', 'Quimiosíntesis']
      },
      {
        term: 'Hidrófobas/Hidrófilas',
        definition: 'Propiedades de las moléculas de ser repelidas por el agua (hidrófobas) o atraídas por ella (hidrófilas).',
        category: 'metabolitos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Hidrólisis Enzimática',
        definition: 'Proceso químico en el que las enzimas utilizan agua para descomponer macromoléculas en unidades más pequeñas.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Hidrosfera',
        definition: 'La masa total de agua en, sobre y debajo de la superficie de un planeta.',
        category: 'ambientales',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Humedales',
        definition: 'Ecosistemas terrestres que están permanentemente o estacionalmente saturados de agua, favoreciendo condiciones anóxicas y la producción de metano.',
        category: 'ambientales',
        relatedProcesses: ['Metanogénesis', 'Respiración anaerobia']
      },
      {
        term: 'Humificación',
        definition: 'Proceso de formación de humus a partir de la descomposición de materia orgánica en el suelo.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Humus',
        definition: 'Materia orgánica estable y oscura en el suelo, resultante de la descomposición y transformación de residuos vegetales y animales.',
        category: 'metabolitos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Interfase Agua-Sedimento',
        definition: 'La zona de transición entre la columna de agua y los sedimentos, donde ocurren importantes procesos biogeoquímicos.',
        category: 'ambientales',
        relatedProcesses: ['Respiración anaerobia', 'Metanogénesis', 'Metanotrofía']
      },
      {
        term: 'Lignina',
        definition: 'Polímero complejo y recalcitrante presente en las paredes celulares de las plantas, resistente a la descomposición.',
        category: 'metabolitos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Litosfera',
        definition: 'La capa más externa y rígida de la Tierra, que incluye la corteza y la parte superior del manto, donde se almacena el carbono fósil.',
        category: 'ambientales',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Macrofauna/Meiofauna',
        definition: 'Grupos de organismos bentónicos clasificados por su tamaño: macrofauna (>1 mm) y meiofauna (0.063-1 mm).',
        category: 'microorganismos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Manto Microbiano',
        definition: 'Capas densas de microorganismos que crecen en una superficie, como en los sedimentos o en la rizosfera.',
        category: 'estructuras',
        relatedProcesses: ['Respiración aerobia', 'Respiración anaerobia']
      },
      {
        term: 'Materia Orgánica Humificada',
        definition: 'Fracción de materia orgánica en el suelo que ha sufrido un proceso de humificación, haciéndola más estable y recalcitrante.',
        category: 'metabolitos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Materia Orgánica Particulada (POM)',
        definition: 'Materia orgánica que existe como partículas sólidas en el agua.',
        category: 'metabolitos',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Respiración aerobia']
      },
      {
        term: 'Metabolismo Aeróbico',
        definition: 'Procesos metabólicos que requieren oxígeno para producir energía.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Metabolismo Anaeróbico',
        definition: 'Procesos metabólicos que ocurren en ausencia de oxígeno.',
        category: 'procesos',
        relatedProcesses: ['Respiración anaerobia', 'Metanogénesis']
      },
      {
        term: 'Metamorfismo',
        definition: 'Transformación de rocas por calor, presión y fluidos químicamente activos.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Metanoarqueas',
        definition: 'Ver Archaea Metanogénicas.',
        category: 'microorganismos',
        relatedProcesses: ['Metanogénesis']
      },
      {
        term: 'Metanotrofos',
        definition: 'Microorganismos (principalmente bacterias) que utilizan metano como su única fuente de carbono y energía, oxidándolo a CO2 en presencia de oxígeno.',
        category: 'microorganismos',
        relatedProcesses: ['Metanotrofía']
      },
      {
        term: 'Sintrofía',
        definition: 'Relación metabólica cooperativa entre dos o más microorganismos, donde uno produce un sustrato que es consumido por el otro.',
        category: 'procesos',
        relatedProcesses: ['Metanogénesis', 'Respiración anaerobia']
      },
      {
        term: 'Sumidero de Carbono',
        definition: 'Un proceso, actividad o mecanismo que elimina un gas de efecto invernadero, un aerosol o un precursor de un gas de efecto invernadero de la atmósfera.',
        category: 'procesos',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Surgencia (Upwelling)',
        definition: 'Fenómeno oceanográfico por el cual masas de agua profundas y ricas en nutrientes ascienden a la superficie.',
        category: 'ambientales',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Tiempo de Residencia',
        definition: 'El tiempo promedio que una sustancia permanece en un reservorio o compartimento dado.',
        category: 'procesos',
        relatedProcesses: ['Fotosíntesis oxigénica', 'Respiración aerobia']
      },
      {
        term: 'Transferencia Interespecífica de Hidrógeno',
        definition: 'Mecanismo de sintrofía donde el hidrógeno producido por un grupo de microorganismos es consumido por otro, facilitando las reacciones termodinámicamente desfavorables.',
        category: 'procesos',
        relatedProcesses: ['Metanogénesis', 'Respiración anaerobia']
      },
      {
        term: 'Turbidez',
        definition: 'Claridad del agua, inversamente relacionada con la cantidad de material en suspensión.',
        category: 'ambientales',
        relatedProcesses: ['Fotosíntesis oxigénica']
      },
      {
        term: 'Vulcanismo',
        definition: 'Actividad geológica que implica la erupción de material fundido (magma) y gases a la superficie de la Tierra.',
        category: 'procesos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Zoobentos',
        definition: 'Organismos animales que viven en o sobre el fondo marino o lacustre.',
        category: 'microorganismos',
        relatedProcesses: ['Respiración aerobia']
      },
      {
        term: 'Zooplancton',
        definition: 'Organismos animales microscópicos que flotan en la columna de agua, alimentándose de fitoplancton y otros pequeños organismos.',
        category: 'microorganismos',
        relatedProcesses: ['Respiración aerobia', 'Fotosíntesis oxigénica']
      }
    ];

    const categories = [
      { id: 'todos', name: 'Todas las categorías' },
      { id: 'procesos', name: 'Procesos metabólicos' },
      { id: 'enzimas', name: 'Enzimas' },
      { id: 'microorganismos', name: 'Microorganismos' },
      { id: 'cofactores', name: 'Cofactores y coenzimas' },
      { id: 'pigmentos', name: 'Pigmentos' },
      { id: 'estructuras', name: 'Estructuras celulares' },
      { id: 'metabolitos', name: 'Metabolitos' },
      { id: 'metabolismo', name: 'Metabolismo general' },
      { id: 'ambientales', name: 'Factores ambientales' }
    ];

    const filteredTerms = glossaryTerms.filter(function(term) {
      const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          term.definition.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'todos' || term.category === selectedCategory;
      return matchesSearch && matchesCategory;
    }).sort(function(a, b) {
      return a.term.toLowerCase().localeCompare(b.term.toLowerCase());
    });

    return React.createElement('div', {
      className: "min-h-screen bg-[var(--background-color)]",
      'data-name': "glosario-app",
      'data-file': "glosario-app.js"
    },
      React.createElement(Navigation, { currentPage: 'glosario' }),
      React.createElement('main', {
        className: "max-w-6xl mx-auto px-4 py-8"
      },
        React.createElement('div', {
          className: "mb-8"
        },
          React.createElement('div', {
            className: "flex items-center gap-4 mb-6"
          },
            React.createElement('button', {
              onClick: function() { window.location.href = 'introduccion.html'; },
              className: "flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors"
            },
              React.createElement('div', {
                className: "icon-arrow-left text-sm"
              }),
              "Volver a introducción"
            )
          ),
          React.createElement('h1', {
            className: "text-3xl font-bold text-[var(--text-primary)] mb-4"
          }, "Glosario Especializado"),
          React.createElement('p', {
            className: "text-lg text-[var(--text-secondary)] mb-6"
          }, "Términos especializados del ciclo del carbono y procesos biogeoquímicos relacionados"),
          React.createElement('div', {
            className: "flex flex-col md:flex-row gap-4 mb-6"
          },
            React.createElement('div', {
              className: "flex-1"
            },
              React.createElement('div', {
                className: "flex items-center gap-2 bg-white rounded-lg border border-gray-300 px-4 py-2"
              },
                React.createElement('div', {
                  className: "icon-search text-gray-400"
                }),
                React.createElement('input', {
                  type: 'text',
                  placeholder: 'Buscar términos...',
                  value: searchTerm,
                  onChange: function(e) { setSearchTerm(e.target.value); },
                  className: "w-full outline-none"
                })
              )
            ),
            React.createElement('select', {
              value: selectedCategory,
              onChange: function(e) { setSelectedCategory(e.target.value); },
              className: "px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
            },
              categories.map(function(category) {
                return React.createElement('option', {
                  key: category.id,
                  value: category.id
                }, category.name);
              })
            )
          )
        ),
        React.createElement('div', {
          className: "grid gap-4"
        },
          filteredTerms.length === 0 && React.createElement('div', {
            className: "text-center py-8 text-[var(--text-secondary)]"
          }, "No se encontraron términos que coincidan con tu búsqueda."),
          filteredTerms.map(function(term, index) {
            return React.createElement('div', {
              key: index,
              className: "glossary-term"
            },
              React.createElement('h3', {
                className: "text-lg font-semibold text-[var(--text-primary)] mb-2"
              }, term.term),
              React.createElement('p', {
                className: "text-[var(--text-secondary)] mb-3 leading-relaxed"
              }, term.definition),
              React.createElement('div', {
                className: "flex flex-wrap gap-2"
              },
                term.relatedProcesses.map(function(process, idx) {
                  return React.createElement('span', {
                    key: idx,
                    className: "text-xs bg-[var(--primary-color)] bg-opacity-10 text-[var(--primary-color)] px-2 py-1 rounded"
                  }, process);
                })
              )
            );
          })
        )
      )
    );
  } catch (error) {
    console.error('GlosarioApp component error:', error);
    return React.createElement('div', {
      className: "text-center py-8 text-red-600"
    }, 'Error al cargar el glosario');
  }
}

// Wait for DOM and React to be ready
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(function() {
    try {
      const rootElement = document.getElementById('root');
      if (!rootElement) {
        console.error('Root element not found');
        return;
      }
      
      if (typeof React === 'undefined' || typeof ReactDOM === 'undefined') {
        console.error('React libraries not loaded');
        return;
      }
      
      const root = ReactDOM.createRoot(rootElement);
      root.render(React.createElement(ErrorBoundary, null, React.createElement(GlosarioApp)));
    } catch (error) {
      console.error('App initialization error:', error);
      const rootElement = document.getElementById('root');
      if (rootElement) {
        rootElement.innerHTML = '<div class="p-4 text-red-600">Error al cargar la aplicación. Por favor, recarga la página.</div>';
      }
    }
  }, 200);
});
