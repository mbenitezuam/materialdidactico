function MisNotasTab({ topic }) {
  try {
    return React.createElement('div', {
      className: "space-y-6",
      'data-name': "mis-notas-tab",
      'data-file': "components/MisNotasTab.js"
    },
      React.createElement('h2', {
        className: "text-2xl font-semibold text-[var(--text-primary)] mb-6"
      }, "Mis Notas"),
      React.createElement('div', {
        className: "bg-gray-50 rounded-lg p-6 border border-gray-200 text-center"
      },
        React.createElement('div', {
          className: "icon-notebook text-4xl text-gray-400 mb-4"
        }),
        React.createElement('p', {
          className: "text-[var(--text-secondary)]"
        }, "La funcionalidad de notas personales estará disponible próximamente.")
      )
    );
  } catch (error) {
    console.error('MisNotasTab component error:', error);
    return React.createElement('div', {
      className: "text-center py-8 text-red-600"
    }, 'Error al cargar las notas');
  }
}
