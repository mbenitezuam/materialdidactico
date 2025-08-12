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
        className: 'p-4 text-red-600 text-center' 
      }, 'Algo salió mal. Por favor, recarga la página.');
    }
    return this.props.children;
  }
}

function ContenidoApp() {
  try {
    const [activeTab, setActiveTab] = React.useState('vision-general');
    const urlParams = new URLSearchParams(window.location.search);
    const topic = urlParams.get('topic') || 'conceptos-basicos';

    const tabs = [
      { id: 'vision-general', name: 'Visión General', icon: 'eye' },
      { id: 'mapa-flujos', name: 'Mapa de Flujos', icon: 'git-branch' },
      { id: 'flujos-globales', name: 'Flujos Globales', icon: 'globe' },
      { id: 'ejercicios', name: 'Ejercicios', icon: 'clipboard-check' },
      { id: 'influencia-ambiental', name: 'Influencia Ambiental', icon: 'leaf' },
      { id: 'casos-ambientales', name: 'Casos Ambientales', icon: 'map-pin' },
      { id: 'pensamiento-critico', name: 'Pensamiento Crítico', icon: 'brain' },
      { id: 'datos-curiosos', name: 'Datos Curiosos', icon: 'lightbulb' },
      { id: 'mis-notas', name: 'Mis Notas', icon: 'notebook' }
    ];

    const topicTitles = {
      'fotosintesis-oxigenica': 'Fotosíntesis Oxigénica',
      'fotosintesis-anoxigenica': 'Fotosíntesis Anoxigénica',
      'respiracion-aerobia': 'Respiración Celular Aerobia',
      'respiracion-anaerobia': 'Respiración Anaerobia y Fermentación',
      'quimiosintesis': 'Quimiosíntesis',
      'metanogenesis': 'Metanogénesis',
      'metanotrofia': 'Metanotrofía',
      'vias-alternativas': 'Vías de Fijación Alternativas del Carbono'
    };

    return React.createElement('div', {
      className: "min-h-screen bg-[var(--background-color)]",
      'data-name': "contenido-app",
      'data-file': "contenido-app.js"
    },
      React.createElement(Navigation, { currentPage: 'contenido' }),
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
              onClick: () => window.location.href = 'menu.html',
              className: "flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors"
            },
              React.createElement('div', {
                className: "icon-arrow-left text-sm"
              }),
              "Volver al menú"
            )
          ),
          React.createElement('h1', {
            className: "text-3xl font-bold text-[var(--text-primary)] mb-4"
          }, topicTitles[topic] || 'Contenido'),
          React.createElement('div', {
            className: "flex flex-wrap gap-2"
          },
            React.createElement('button', {
              onClick: () => setActiveTab('vision-general'),
              className: `tab-button ${activeTab === 'vision-general' ? 'tab-active' : 'tab-inactive'}`
            },
              React.createElement('div', {
                className: "flex items-center gap-2"
              },
                React.createElement('div', {
                  className: "icon-eye text-sm"
                }),
                "Visión General"
              )
            ),
            React.createElement('button', {
              onClick: () => setActiveTab('mapa-flujos'),
              className: `tab-button ${activeTab === 'mapa-flujos' ? 'tab-active' : 'tab-inactive'}`
            },
              React.createElement('div', {
                className: "flex items-center gap-2"
              },
                React.createElement('div', {
                  className: "icon-git-branch text-sm"
                }),
                "Mapa de Flujos"
              )
            ),
            React.createElement('button', {
              onClick: () => setActiveTab('ejercicios'),
              className: `tab-button ${activeTab === 'ejercicios' ? 'tab-active' : 'tab-inactive'}`
            },
              React.createElement('div', {
                className: "flex items-center gap-2"
              },
                React.createElement('div', {
                  className: "icon-clipboard-check text-sm"
                }),
                "Ejercicios"
              )
            ),
            React.createElement('button', {
              onClick: () => setActiveTab('casos-ambientales'),
              className: `tab-button ${activeTab === 'casos-ambientales' ? 'tab-active' : 'tab-inactive'}`
            },
              React.createElement('div', {
                className: "flex items-center gap-2"
              },
                React.createElement('div', {
                  className: "icon-map-pin text-sm"
                }),
                "Casos Ambientales"
              )
            ),
            React.createElement('button', {
              onClick: () => setActiveTab('pensamiento-critico'),
              className: `tab-button ${activeTab === 'pensamiento-critico' ? 'tab-active' : 'tab-inactive'}`
            },
              React.createElement('div', {
                className: "flex items-center gap-2"
              },
                React.createElement('div', {
                  className: "icon-brain text-sm"
                }),
                "Pensamiento Crítico"
              )
            )
          )
        ),
        React.createElement('div', {
          className: "card"
        },
          React.createElement(TabContent, {
            topic: topic,
            activeTab: activeTab
          })
        )
      )
    );
  } catch (error) {
    console.error('ContenidoApp component error:', error);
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
      root.render(React.createElement(ErrorBoundary, null, React.createElement(ContenidoApp)));
    } catch (error) {
      console.error('App initialization error:', error);
      const rootElement = document.getElementById('root');
      if (rootElement) {
        rootElement.innerHTML = '<div class="p-4 text-red-600">Error al cargar la aplicación. Por favor, recarga la página.</div>';
      }
    }
  }, 200);
});
