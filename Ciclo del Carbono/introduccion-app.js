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

function IntroduccionApp() {
  try {

    return React.createElement('div', {
      className: "min-h-screen bg-[var(--background-color)]",
      'data-name': "introduccion-app",
      'data-file': "introduccion-app.js"
    },
      React.createElement(Navigation, { currentPage: 'introduccion' }),
      React.createElement('main', {
        className: "max-w-4xl mx-auto px-4 py-8"
      },
        React.createElement('div', {
          className: "space-y-8"
        },
          React.createElement('div', {
            className: "card"
          },
            React.createElement('h1', {
              className: "text-4xl font-bold mb-6 text-[var(--text-primary)]"
            }, "El Ciclo Biogeoquímico del Carbono"),
            React.createElement('div', {
              className: "grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
            },
              React.createElement('div', {
                className: "space-y-4"
              },
                React.createElement('h2', {
                  className: "text-2xl font-semibold text-[var(--text-primary)] mb-4"
                }, "Fundamentos Biogeoquímicos"),
                React.createElement('p', {
                  className: "text-[var(--text-secondary)] leading-relaxed"
                }, "El ciclo del carbono constituye uno de los procesos biogeoquímicos más complejos y fundamentales de la biosfera terrestre. Este sistema dinámico involucra el intercambio continuo de carbono entre cuatro reservorios principales: la atmósfera (CO₂, CH₄), la hidrosfera (CO₂ disuelto, HCO₃⁻, CO₃²⁻), la geosfera (carbonatos, combustibles fósiles) y la biosfera (biomasa viva y materia orgánica)."),
                React.createElement('p', {
                  className: "text-[var(--text-secondary)] leading-relaxed"
                }, "Los flujos de carbono están controlados por procesos metabólicos especializados que operan en escalas temporales desde microsegundos (reacciones enzimáticas) hasta millones de años (formación de rocas carbonatadas). La comprensión de estos procesos es crucial para predecir respuestas ecosistémicas al cambio climático.")
              ),
              React.createElement('div', {
                className: "bg-blue-50 p-6 rounded-lg border-l-4 border-blue-400"
              },
                React.createElement('h3', {
                  className: "text-lg font-semibold text-blue-800 mb-3"
                }, "Reservorios Globales de Carbono"),
                React.createElement('div', {
                  className: "space-y-2 text-sm"
                },
                  React.createElement('div', {
                    className: "flex justify-between"
                  },
                    React.createElement('span', {
                      className: "text-blue-700"
                    }, "Atmósfera:"),
                    React.createElement('span', {
                      className: "font-medium text-blue-900"
                    }, "~850 Pg C")
                  ),
                  React.createElement('div', {
                    className: "flex justify-between"
                  },
                    React.createElement('span', {
                      className: "text-blue-700"
                    }, "Océanos:"),
                    React.createElement('span', {
                      className: "font-medium text-blue-900"
                    }, "~38,000 Pg C")
                  ),
                  React.createElement('div', {
                    className: "flex justify-between"
                  },
                    React.createElement('span', {
                      className: "text-blue-700"
                    }, "Biomasa terrestre:"),
                    React.createElement('span', {
                      className: "font-medium text-blue-900"
                    }, "~550 Pg C")
                  ),
                  React.createElement('div', {
                    className: "flex justify-between"
                  },
                    React.createElement('span', {
                      className: "text-blue-700"
                    }, "Suelos:"),
                    React.createElement('span', {
                      className: "font-medium text-blue-900"
                    }, "~1,600 Pg C")
                  ),
                  React.createElement('div', {
                    className: "flex justify-between"
                  },
                    React.createElement('span', {
                      className: "text-blue-700"
                    }, "Combustibles fósiles:"),
                    React.createElement('span', {
                      className: "font-medium text-blue-900"
                    }, "~4,000 Pg C")
                  )
                )
              )
            )
          ),
          React.createElement('div', {
            className: "card"
          },
            React.createElement('h2', {
              className: "text-2xl font-semibold text-[var(--text-primary)] mb-6"
            }, "Esquema Conceptual del Ciclo del Carbono"),
            React.createElement('div', {
              className: "bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-lg border"
            },
              React.createElement('div', {
                className: "grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
              },
                React.createElement('div', {
                  className: "text-center"
                },
                  React.createElement('div', {
                    className: "w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3"
                  },
                    React.createElement('div', {
                      className: "icon-cloud text-2xl text-white"
                    })
                  ),
                  React.createElement('h3', {
                    className: "font-semibold text-blue-800 mb-2"
                  }, "ATMÓSFERA"),
                  React.createElement('p', {
                    className: "text-xs text-blue-700"
                  }, "CO₂: 420 ppm"),
                  React.createElement('p', {
                    className: "text-xs text-blue-700"
                  }, "CH₄: 1.9 ppm")
                ),
                React.createElement('div', {
                  className: "text-center"
                },
                  React.createElement('div', {
                    className: "w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3"
                  },
                    React.createElement('div', {
                      className: "icon-leaf text-2xl text-white"
                    })
                  ),
                  React.createElement('h3', {
                    className: "font-semibold text-green-800 mb-2"
                  }, "BIOSFERA"),
                  React.createElement('p', {
                    className: "text-xs text-green-700"
                  }, "Fotosíntesis: 120 Pg C/año"),
                  React.createElement('p', {
                    className: "text-xs text-green-700"
                  }, "Respiración: 120 Pg C/año")
                ),
                React.createElement('div', {
                  className: "text-center"
                },
                  React.createElement('div', {
                    className: "w-20 h-20 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3"
                  },
                    React.createElement('div', {
                      className: "icon-waves text-2xl text-white"
                    })
                  ),
                  React.createElement('h3', {
                    className: "font-semibold text-cyan-800 mb-2"
                  }, "HIDROSFERA"),
                  React.createElement('p', {
                    className: "text-xs text-cyan-700"
                  }, "Absorción: 80 Pg C/año"),
                  React.createElement('p', {
                    className: "text-xs text-cyan-700"
                  }, "Liberación: 78 Pg C/año")
                )
              ),
              React.createElement('div', {
                className: "text-center mb-6"
              },
                React.createElement('div', {
                  className: "w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-3"
                },
                  React.createElement('div', {
                    className: "icon-mountain text-2xl text-white"
                  })
                ),
                React.createElement('h3', {
                  className: "font-semibold text-amber-800 mb-2"
                }, "GEOSFERA"),
                React.createElement('p', {
                  className: "text-xs text-amber-700"
                }, "Meteorización: 0.2 Pg C/año"),
                React.createElement('p', {
                  className: "text-xs text-amber-700"
                }, "Vulcanismo: 0.1 Pg C/año")
              ),
              React.createElement('div', {
                className: "grid grid-cols-1 md:grid-cols-2 gap-4 mt-8"
              },
                React.createElement('div', {
                  className: "bg-white p-4 rounded-lg border border-green-200"
                },
                  React.createElement('h4', {
                    className: "font-semibold text-green-800 mb-2 flex items-center gap-2"
                  },
                    React.createElement('div', {
                      className: "icon-arrow-down text-sm"
                    }),
                    "Procesos de Fijación"
                  ),
                  React.createElement('ul', {
                    className: "text-xs text-green-700 space-y-1"
                  },
                    React.createElement('li', null, "• Fotosíntesis oxigénica (C3, C4, CAM)"),
                    React.createElement('li', null, "• Fotosíntesis anoxigénica"),
                    React.createElement('li', null, "• Quimiosíntesis"),
                    React.createElement('li', null, "• Vías alternativas (Wood-Ljungdahl)")
                  )
                ),
                React.createElement('div', {
                  className: "bg-white p-4 rounded-lg border border-red-200"
                },
                  React.createElement('h4', {
                    className: "font-semibold text-red-800 mb-2 flex items-center gap-2"
                  },
                    React.createElement('div', {
                      className: "icon-arrow-up text-sm"
                    }),
                    "Procesos de Liberación"
                  ),
                  React.createElement('ul', {
                    className: "text-xs text-red-700 space-y-1"
                  },
                    React.createElement('li', null, "• Respiración aerobia"),
                    React.createElement('li', null, "• Respiración anaerobia"),
                    React.createElement('li', null, "• Metanogénesis"),
                    React.createElement('li', null, "• Combustión y actividades antropogénicas")
                  )
                )
              )
            )
          ),
          React.createElement('div', {
            className: "card"
          },
            React.createElement('h2', {
              className: "text-2xl font-semibold text-[var(--text-primary)] mb-6"
            }, "Procesos Metabólicos Especializados"),
            React.createElement('div', {
              className: "grid grid-cols-1 md:grid-cols-2 gap-6"
            },
              React.createElement('div', {
                className: "space-y-4"
              },
                React.createElement('h3', {
                  className: "text-lg font-semibold text-[var(--text-primary)] mb-3"
                }, "Rutas Autotróficas"),
                React.createElement('div', {
                  className: "bg-green-50 p-4 rounded-lg border-l-4 border-green-400"
                },
                  React.createElement('p', {
                    className: "text-green-800 text-sm leading-relaxed"
                  }, "Los organismos autótrofos fijan CO₂ atmosférico mediante diversas vías metabólicas. El ciclo de Calvin domina en plantas C3, mientras que las vías C4 y CAM optimizan la eficiencia en condiciones de estrés. Los microorganismos emplean rutas alternativas como Wood-Ljungdahl y 3-hidroxipropionato en ambientes extremos.")
                ),
                React.createElement('div', {
                  className: "bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400"
                },
                  React.createElement('p', {
                    className: "text-blue-800 text-sm leading-relaxed"
                  }, "La quimiosíntesis permite fijación de carbono independiente de la luz, utilizando energía de oxidaciones inorgánicas (NH₃, H₂S, Fe²⁺). Este proceso sustenta ecosistemas únicos en fuentes hidrotermales y sedimentos profundos.")
                )
              ),
              React.createElement('div', {
                className: "space-y-4"
              },
                React.createElement('h3', {
                  className: "text-lg font-semibold text-[var(--text-primary)] mb-3"
                }, "Rutas Heterotróficas"),
                React.createElement('div', {
                  className: "bg-orange-50 p-4 rounded-lg border-l-4 border-orange-400"
                },
                  React.createElement('p', {
                    className: "text-orange-800 text-sm leading-relaxed"
                  }, "La respiración aerobia optimiza la extracción energética del carbono orgánico, liberando CO₂ como producto final. En ambientes anóxicos, la respiración anaerobia utiliza aceptores alternativos (NO₃⁻, SO₄²⁻, Fe³⁺) con menor eficiencia energética.")
                ),
                React.createElement('div', {
                  className: "bg-purple-50 p-4 rounded-lg border-l-4 border-purple-400"
                },
                  React.createElement('p', {
                    className: "text-purple-800 text-sm leading-relaxed"
                  }, "La metanogénesis representa la ruta final de degradación anaerobia, produciendo CH₄ como producto terminal. Las bacterias metanotróficas completan el ciclo oxidando metano de vuelta a CO₂ en interfaces óxico-anóxicas.")
                )
              )
            )
          ),
          React.createElement('div', {
            className: "flex justify-center gap-4 mt-8"
          },
            React.createElement('a', {
              href: "glosario.html",
              className: "btn-secondary"
            }, "Glosario Especializado"),
            React.createElement('a', {
              href: "menu.html",
              className: "btn-primary"
            }, "Explorar Procesos Metabólicos")
          )
        )
      )
    );
  } catch (error) {
    console.error('IntroduccionApp component error:', error);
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
      root.render(React.createElement(ErrorBoundary, null, React.createElement(IntroduccionApp)));
    } catch (error) {
      console.error('App initialization error:', error);
      const rootElement = document.getElementById('root');
      if (rootElement) {
        rootElement.innerHTML = '<div class="p-4 text-red-600">Error al cargar la aplicación. Por favor, recarga la página.</div>';
      }
    }
  }, 200);
});
