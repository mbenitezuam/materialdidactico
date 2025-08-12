function AdminButton({ onClick }) {
  try {
    return React.createElement('div', {
      className: "bg-white shadow-lg rounded-lg p-4 mb-6",
      'data-name': "admin-button",
      'data-file': "components/AdminButton.js"
    },
      React.createElement('h3', {
        className: "text-lg font-semibold text-gray-700 mb-4 flex items-center"
      },
        React.createElement('div', {
          className: "icon-shield text-xl mr-2 text-blue-600"
        }),
        "Administración"
      ),
      React.createElement('button', {
        onClick: onClick,
        className: "w-full quiz-button bg-blue-600 text-white hover:bg-blue-700"
      },
        React.createElement('div', {
          className: "icon-settings text-xl mr-2"
        }),
        "Abrir Panel de Admin"
      ),
      React.createElement('p', {
        className: "text-xs text-gray-500 mt-2 text-center"
      },
        "Gestión de contenido, configuración y exportación"
      )
    );
  } catch (error) {
    console.error('AdminButton component error:', error);
    return null;
  }
}
