function AdminModal({ isOpen, onClose }) {
  try {
    const [activeTab, setActiveTab] = React.useState('content');

    if (!isOpen) return null;

    const tabs = [
      { id: 'content', name: 'Gestión de Contenido', icon: 'icon-edit' },
      { id: 'config', name: 'Configuración', icon: 'icon-settings' },
      { id: 'export', name: 'Exportación', icon: 'icon-download' }
    ];

    return React.createElement('div', {
      className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50",
      'data-name': "admin-modal",
      'data-file': "components/AdminModal.js"
    },
      React.createElement('div', {
        className: "bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
      },
        React.createElement('div', {
          className: "flex items-center justify-between p-6 border-b"
        },
          React.createElement('h2', {
            className: "text-2xl font-bold text-gray-800 flex items-center"
          },
            React.createElement('div', {
              className: "icon-shield text-blue-600 mr-3"
            }),
            "Panel de Administración"
          ),
          React.createElement('button', {
            onClick: onClose,
            className: "text-gray-500 hover:text-gray-700 p-2"
          },
            React.createElement('div', {
              className: "icon-x text-2xl"
            })
          )
        ),
        React.createElement('div', {
          className: "flex"
        },
          React.createElement('div', {
            className: "w-64 bg-gray-50 border-r"
          },
            React.createElement('nav', {
              className: "p-4 space-y-2"
            },
              tabs.map((tab) => 
                React.createElement('button', {
                  key: tab.id,
                  onClick: () => setActiveTab(tab.id),
                  className: `w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-700 border border-blue-200'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`
                },
                  React.createElement('div', {
                    className: `${tab.icon} text-xl mr-3`
                  }),
                  tab.name
                )
              )
            )
          ),
          React.createElement('div', {
            className: "flex-1 p-6 overflow-y-auto max-h-[calc(90vh-80px)]"
          },
            activeTab === 'content' && typeof ContentManagement !== 'undefined' && React.createElement(ContentManagement),
            activeTab === 'config' && typeof GameConfiguration !== 'undefined' && React.createElement(GameConfiguration),
            activeTab === 'export' && typeof DataExport !== 'undefined' && React.createElement(DataExport)
          )
        )
      )
    );
  } catch (error) {
    console.error('AdminModal component error:', error);
    return null;
  }
}
