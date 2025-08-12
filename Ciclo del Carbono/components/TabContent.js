function TabContent({ topic, activeTab }) {
  try {
    // Route to specific tab components
    if (activeTab === 'vision-general') {
      return React.createElement(VisionGeneralTab, { topic });
    }
    
    if (activeTab === 'mapa-flujos') {
      return React.createElement(MapaFlujosTab, { topic });
    }
    
    if (activeTab === 'ejercicios') {
      return React.createElement(EjerciciosTab, { topic });
    }
    
    if (activeTab === 'casos-ambientales') {
      return React.createElement(CasosAmbientalesTab, { topic });
    }
    
    if (activeTab === 'pensamiento-critico') {
      return React.createElement(PensamientoCriticoTab, { topic });
    }
    
    if (activeTab === 'mis-notas') {
      return React.createElement(MisNotasTab, { topic });
    }

  // Default content for other tabs
  const getDefaultContent = () => {
    const contents = {
      'flujos-globales': {
        title: 'Flujos Globales de Carbono',
        content: 'Información sobre concentraciones atmosféricas, inventarios de emisiones y flujos de carbono en diferentes ecosistemas. Esta sección estará disponible próximamente.'
      },
      'influencia-ambiental': {
        title: 'Influencia de Factores Ambientales',
        content: 'Análisis de cómo el pH, temperatura, oxígeno disuelto y otros factores afectan este proceso metabólico. Esta sección estará disponible próximamente.'
      },
      'casos-ambientales': {
        title: 'Casos Ambientales en Ecosistemas',
        content: 'Ejemplos del proceso en ecosistemas mexicanos: océanos, estuarios, humedales, lagos, bosques, selvas y desiertos. Esta sección estará disponible próximamente.'
      },

      'datos-curiosos': {
        title: 'Datos Curiosos',
        content: 'Información fascinante y única sobre este proceso metabólico. Esta sección estará disponible próximamente.'
      }
    };

    return contents[activeTab] || {
      title: 'Contenido en Desarrollo',
      content: 'Esta sección estará disponible próximamente.'
    };
  };

  const content = getDefaultContent();

    return React.createElement('div', {
      'data-name': "tab-content",
      'data-file': "components/TabContent.js"
    },
      React.createElement('h2', {
        className: "text-2xl font-semibold mb-6 text-[var(--text-primary)]"
      }, content.title),
      React.createElement('div', {
        className: "bg-gray-50 rounded-lg p-6 border border-gray-200"
      },
        React.createElement('p', {
          className: "text-[var(--text-secondary)] leading-relaxed"
        }, content.content)
      )
    );
  } catch (error) {
    console.error('TabContent component error:', error);
    return React.createElement('div', {
      className: "text-center py-8 text-red-600"
    }, 'Error al cargar el contenido');
  }
}
