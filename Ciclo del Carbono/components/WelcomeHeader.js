function WelcomeHeader() {
  return React.createElement('header', {
    className: "bg-white/10 backdrop-blur-sm border-b border-white/20",
    'data-name': "welcome-header",
    'data-file': "components/WelcomeHeader.js"
  },
    React.createElement('div', {
      className: "max-w-7xl mx-auto px-4 py-4"
    },
      React.createElement('div', {
        className: "flex items-center justify-between"
      },
        React.createElement('div', {
          className: "flex items-center gap-3"
        },
          React.createElement('div', {
            className: "w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center"
          },
            React.createElement('div', {
              className: "icon-atom text-xl text-white"
            })
          ),
          React.createElement('span', {
            className: "text-white font-semibold text-lg"
          }, "Ciclo del Carbono")
        ),
        React.createElement('div', {
          className: "text-white/80 text-sm"
        }, "Plataforma Educativa Interactiva")
      )
    )
  );
}
