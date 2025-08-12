function Navigation({ currentPage = 'home' }) {
  try {
    const navigationItems = [
      { name: 'Inicio', href: 'index.html', icon: 'home' },
      { name: 'Introducción', href: 'introduccion.html', icon: 'book-open' },
      { name: 'Glosario', href: 'glosario.html', icon: 'book' },
      { name: 'Contenidos', href: 'menu.html', icon: 'grid-3x3' }
    ];

    return React.createElement('nav', {
      className: "bg-white shadow-sm border-b border-[var(--border-color)]",
      'data-name': "navigation",
      'data-file': "components/Navigation.js"
    },
      React.createElement('div', {
        className: "max-w-7xl mx-auto px-4"
      },
        React.createElement('div', {
          className: "flex items-center justify-between h-16"
        },
          React.createElement('div', {
            className: "flex items-center gap-3"
          },
            React.createElement('div', {
              className: "w-8 h-8 bg-[var(--primary-color)] rounded-lg flex items-center justify-center"
            },
              React.createElement('div', {
                className: "icon-atom text-sm text-white"
              })
            ),
            React.createElement('span', {
              className: "font-semibold text-[var(--text-primary)]"
            }, "El Ciclo del Carbono")
          ),
          React.createElement('div', {
            className: "flex items-center gap-2"
          },
            navigationItems.map((item) =>
              React.createElement('a', {
                key: item.name,
                href: item.href,
                className: `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === item.href.replace('.html', '') 
                    ? 'bg-[var(--primary-color)] text-white' 
                    : 'text-[var(--text-secondary)] hover:bg-gray-100'
                }`
              },
                React.createElement('div', {
                  className: `icon-${item.icon} text-sm`
                }),
                item.name
              )
            )
          )
        )
      )
    );
  } catch (error) {
    console.error('Navigation component error:', error);
    return null;
  }
}
