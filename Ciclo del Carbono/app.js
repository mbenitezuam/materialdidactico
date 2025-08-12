class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
    this.componentDidCatch = this.componentDidCatch.bind(this);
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

function App() {
  const [linkCopied, setLinkCopied] = React.useState(false);
  
  const handleStartClick = React.useCallback(() => {
    window.location.href = 'introduccion.html';
  }, []);

  const copyLink = React.useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } else {
      // Fallback for browsers without clipboard API
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    }
  }, []);

  return React.createElement('div', {
    className: "min-h-screen",
    'data-name': "app", 
    'data-file': "app.js"
  },
    React.createElement('div', {
      className: "gradient-bg min-h-screen flex flex-col"
    },
      React.createElement(WelcomeHeader),
      React.createElement('main', {
        className: "flex-1 px-4 py-12"
      },
        React.createElement('div', {
          className: "max-w-6xl mx-auto"
        },
          // Hero Section
          React.createElement('div', {
            className: "text-center mb-16"
          },
            React.createElement('div', {
              className: "card bg-white/95 backdrop-blur-sm max-w-4xl mx-auto"
            },
              React.createElement('div', {
                className: "mb-8"
              },
                // Carbon Element Icon
                React.createElement('div', {
                  className: "w-32 h-32 mb-6 bg-white rounded-lg border-2 border-[var(--primary-color)] flex flex-col justify-center shadow-lg relative"
                },
                  React.createElement('div', {
                    className: "absolute top-1 left-2 text-xs font-bold text-[var(--text-secondary)]"
                  }, "6"),
                  React.createElement('div', {
                    className: "text-center"
                  },
                    React.createElement('div', {
                      className: "text-4xl font-bold text-[var(--primary-color)] leading-none"
                    }, "C"),
                    React.createElement('div', {
                      className: "text-xs font-semibold text-[var(--text-secondary)] mt-1"
                    }, "CARBONO"),
                    React.createElement('div', {
                      className: "text-sm font-bold text-[var(--text-secondary)] mt-1"
                    }, "12.011")
                  ),
                  React.createElement('div', {
                    className: "absolute bottom-1 right-2 text-xs text-[var(--text-secondary)]"
                  }, "[He] 2s² 2p²")
                ),
                React.createElement('h1', {
                  className: "text-4xl md:text-5xl font-bold mb-6 text-[var(--text-primary)]"
                }, "El Ciclo del Carbono"),
                React.createElement('p', {
                  className: "text-lg md:text-xl text-[var(--text-secondary)] mb-8 leading-relaxed"
                }, "Plataforma interactiva para el estudio del ciclo del Carbono en la biosfera. Desde los procesos de óxido-reducción a nivel celular, hasta su dinámica en los ecosistemas."),
                React.createElement('div', {
                  className: "flex flex-col sm:flex-row gap-4 justify-center"
                },
                  React.createElement('button', {
                    onClick: handleStartClick,
                    className: "btn-primary text-xl px-8 py-4 inline-flex items-center gap-3"
                  },
                    React.createElement('div', {
                      className: "icon-play text-xl"
                    }),
                    "Comenzar Exploración"
                  ),
                  React.createElement('button', {
                    onClick: copyLink,
                    className: linkCopied ? "bg-green-600 text-white px-6 py-4 rounded-lg font-medium transition-colors text-lg" : "bg-white border-2 border-[var(--primary-color)] text-[var(--primary-color)] px-6 py-4 rounded-lg font-medium hover:bg-[var(--primary-color)] hover:text-white transition-colors text-lg inline-flex items-center gap-3"
                  },
                    React.createElement('div', {
                      className: linkCopied ? "icon-check text-lg" : "icon-share text-lg"
                    }),
                    linkCopied ? "¡Enlace copiado!" : "Compartir"
                  )
                )
              )
            )
          ),
          
          // Description and Instructions Section
          React.createElement('div', {
            className: "grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
          },
            // About the Application
            React.createElement('div', {
              className: "card"
            },
              React.createElement('div', {
                className: "flex items-center gap-3 mb-4"
              },
                React.createElement('div', {
                  className: "w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center"
                },
                  React.createElement('div', {
                    className: "icon-info text-xl text-blue-600"
                  })
                ),
                React.createElement('h2', {
                  className: "text-2xl font-bold text-[var(--text-primary)]"
                }, "Acerca de la Aplicación")
              ),
              React.createElement('p', {
                className: "text-[var(--text-secondary)] leading-relaxed mb-4"
              }, "Esta plataforma educativa interactiva te permite explorar los procesos biogeoquímicos del ciclo del carbono a través de contenidos especializados, ejercicios prácticos y casos de estudio de ecosistemas mexicanos."),
              React.createElement('div', {
                className: "space-y-2"
              },
                React.createElement('div', {
                  className: "flex items-center gap-2 text-sm text-[var(--text-secondary)]"
                },
                  React.createElement('div', {
                    className: "icon-check-circle text-green-600"
                  }),
                  "8 procesos metabólicos especializados"
                ),
                React.createElement('div', {
                  className: "flex items-center gap-2 text-sm text-[var(--text-secondary)]"
                },
                  React.createElement('div', {
                    className: "icon-check-circle text-green-600"
                  }),
                  "Casos ambientales de ecosistemas mexicanos"
                ),
                React.createElement('div', {
                  className: "flex items-center gap-2 text-sm text-[var(--text-secondary)]"
                },
                  React.createElement('div', {
                    className: "icon-check-circle text-green-600"
                  }),
                  "Ejercicios interactivos y pensamiento crítico"
                ),
                React.createElement('div', {
                  className: "flex items-center gap-2 text-sm text-[var(--text-secondary)]"
                },
                  React.createElement('div', {
                    className: "icon-check-circle text-green-600"
                  }),
                  "Glosario especializado con 100+ términos"
                )
              )
            ),
            
            // Usage Instructions
            React.createElement('div', {
              className: "card"
            },
              React.createElement('div', {
                className: "flex items-center gap-3 mb-4"
              },
                React.createElement('div', {
                  className: "w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center"
                },
                  React.createElement('div', {
                    className: "icon-compass text-xl text-purple-600"
                  })
                ),
                React.createElement('h2', {
                  className: "text-2xl font-bold text-[var(--text-primary)]"
                }, "Cómo Usar la Plataforma")
              ),
              React.createElement('div', {
                className: "space-y-3"
              },
                React.createElement('div', {
                  className: "flex items-start gap-3"
                },
                  React.createElement('div', {
                    className: "w-6 h-6 bg-[var(--primary-color)] text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1"
                  }, "1"),
                  React.createElement('div', {},
                    React.createElement('h4', {
                      className: "font-semibold text-[var(--text-primary)]"
                    }, "Comienza con la Introducción"),
                    React.createElement('p', {
                      className: "text-sm text-[var(--text-secondary)]"
                    }, "Familiarízate con los fundamentos biogeoquímicos del ciclo del carbono")
                  )
                ),
                React.createElement('div', {
                  className: "flex items-start gap-3"
                },
                  React.createElement('div', {
                    className: "w-6 h-6 bg-[var(--primary-color)] text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1"
                  }, "2"),
                  React.createElement('div', {},
                    React.createElement('h4', {
                      className: "font-semibold text-[var(--text-primary)]"
                    }, "Explora los Contenidos"),
                    React.createElement('p', {
                      className: "text-sm text-[var(--text-secondary)]"
                    }, "Selecciona procesos metabólicos específicos y estudia sus mapas de flujos")
                  )
                ),
                React.createElement('div', {
                  className: "flex items-start gap-3"
                },
                  React.createElement('div', {
                    className: "w-6 h-6 bg-[var(--primary-color)] text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1"
                  }, "3"),
                  React.createElement('div', {},
                    React.createElement('h4', {
                      className: "font-semibold text-[var(--text-primary)]"
                    }, "Practica y Reflexiona"),
                    React.createElement('p', {
                      className: "text-sm text-[var(--text-secondary)]"
                    }, "Resuelve ejercicios y analiza casos ambientales para desarrollar pensamiento crítico")
                  )
                ),
                React.createElement('div', {
                  className: "flex items-start gap-3"
                },
                  React.createElement('div', {
                    className: "w-6 h-6 bg-[var(--primary-color)] text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1"
                  }, "4"),
                  React.createElement('div', {},
                    React.createElement('h4', {
                      className: "font-semibold text-[var(--text-primary)]"
                    }, "Consulta el Glosario"),
                    React.createElement('p', {
                      className: "text-sm text-[var(--text-secondary)]"
                    }, "Utiliza el glosario especializado para aclarar términos técnicos")
                  )
                )
              )
            )
          ),
          
          // Author Information
          React.createElement('div', {
            className: "max-w-4xl mx-auto"
          },
            React.createElement(AuthorInfo)
          )
        )
      )
    )
  );
}

// Wait for DOM and React to be ready
document.addEventListener('DOMContentLoaded', function() {
  // Wait a bit for React to be fully loaded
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

      // Check if createRoot is available (React 18)
      if (typeof ReactDOM.createRoot === 'function') {
        const root = ReactDOM.createRoot(rootElement);
        root.render(React.createElement(ErrorBoundary, null, React.createElement(App)));
      } else {
        // Fallback for older React versions
        ReactDOM.render(React.createElement(ErrorBoundary, null, React.createElement(App)), rootElement);
      }
    } catch (error) {
      console.error('App initialization error:', error);
      const rootElement = document.getElementById('root');
      if (rootElement) {
        rootElement.innerHTML = '<div class="p-4 text-red-600">Error al cargar la aplicación. Por favor, recarga la página.</div>';
      }
    }
  }, 500);
});
