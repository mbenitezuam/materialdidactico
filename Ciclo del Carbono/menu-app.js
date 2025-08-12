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

function MenuApp() {
  try {
    const topics = [
      {
        id: 'fotosintesis-oxigenica',
        title: 'Fotosíntesis Oxigénica',
        description: 'Fase luminosa y ciclo de Calvin en plantas y cianobacterias',
        icon: 'sun',
        color: 'bg-yellow-500',
        reaction: '6CO₂ + 6H₂O + luz → C₆H₁₂O₆ + 6O₂'
      },
      {
        id: 'fotosintesis-anoxigenica',
        title: 'Fotosíntesis Anoxigénica',
        description: 'Fotosíntesis sin producción de oxígeno en bacterias',
        icon: 'moon',
        color: 'bg-purple-500',
        reaction: 'CO₂ + 2H₂S + luz → (CH₂O) + H₂O + 2S'
      },
      {
        id: 'respiracion-aerobia',
        title: 'Respiración Celular Aerobia',
        description: 'Glucólisis, ciclo de Krebs y cadena transportadora',
        icon: 'heart',
        color: 'bg-red-500',
        reaction: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 36-38 ATP'
      },
      {
        id: 'respiracion-anaerobia',
        title: 'Respiración Anaerobia y Fermentación',
        description: 'Procesos metabólicos sin oxígeno',
        icon: 'flask',
        color: 'bg-orange-500',
        reaction: 'C₆H₁₂O₆ + 6NO₃⁻ → 6CO₂ + 6H₂O + 3N₂'
      },
      {
        id: 'quimiosintesis',
        title: 'Quimiosíntesis',
        description: 'Fijación de carbono en bacterias quimioautótrofas',
        icon: 'zap',
        color: 'bg-blue-500',
        reaction: 'NH₃ + O₂ + CO₂ → NO₂⁻ + H₂O + (CH₂O)'
      },
      {
        id: 'metanogenesis',
        title: 'Metanogénesis',
        description: 'Producción de metano por arqueas metanogénicas',
        icon: 'flame',
        color: 'bg-green-500',
        reaction: 'CO₂ + 4H₂ → CH₄ + 2H₂O'
      },
      {
        id: 'metanotrofia',
        title: 'Metanotrofía',
        description: 'Oxidación de CH₄ en bacterias metanotróficas',
        icon: 'wind',
        color: 'bg-cyan-500',
        reaction: 'CH₄ + 2O₂ → CO₂ + 2H₂O'
      },
      {
        id: 'vias-alternativas',
        title: 'Vías de Fijación Alternativas',
        description: 'Vía del acetil-CoA, 3-hidroxipropionato y otras',
        icon: 'route',
        color: 'bg-indigo-500',
        reaction: '2CO₂ + 4H₂ → Acetil-CoA + 2H₂O'
      }
    ];

    const handleTopicClick = (topicId) => {
      window.location.href = `contenido.html?topic=${topicId}`;
    };

    return React.createElement('div', {
      className: "min-h-screen bg-[var(--background-color)]",
      'data-name': "menu-app",
      'data-file': "menu-app.js"
    },
      React.createElement(Navigation, { currentPage: 'menu' }),
      React.createElement('main', {
        className: "max-w-6xl mx-auto px-4 py-8"
      },
        React.createElement('div', {
          className: "text-center mb-12"
        },
          React.createElement('h1', {
            className: "text-4xl font-bold text-[var(--text-primary)] mb-4"
          }, "Contenidos del Ciclo del Carbono"),
          React.createElement('p', {
            className: "text-lg text-[var(--text-secondary)] max-w-2xl mx-auto"
          }, "Explora los diferentes aspectos del ciclo del carbono a través de módulos interactivos diseñados para un aprendizaje progresivo.")
        ),
        React.createElement('div', {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        },
          topics.map((topic) =>
            React.createElement(TopicCard, {
              key: topic.id,
              topic: topic,
              onClick: () => handleTopicClick(topic.id)
            })
          )
        )
      )
    );
  } catch (error) {
    console.error('MenuApp component error:', error);
    return null;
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
      root.render(React.createElement(ErrorBoundary, null, React.createElement(MenuApp)));
    } catch (error) {
      console.error('App initialization error:', error);
      const rootElement = document.getElementById('root');
      if (rootElement) {
        rootElement.innerHTML = '<div class="p-4 text-red-600">Error al cargar la aplicación. Por favor, recarga la página.</div>';
      }
    }
  }, 200);
});
