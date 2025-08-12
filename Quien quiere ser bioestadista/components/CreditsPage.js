function CreditsPage({ onContinue }) {
  try {
    return React.createElement('div', {
      className: "min-h-screen gradient-bg flex items-center justify-center p-4",
      'data-name': "credits-page",
      'data-file': "components/CreditsPage.js"
    },
      React.createElement('div', {
        className: "bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full text-center"
      },
        React.createElement('div', { className: "mb-8" },
          React.createElement('div', { className: "flex justify-center mb-6" },
            React.createElement('img', {
              src: "https://app.trickle.so/storage/public/images/usr_11368987c8000001/a6bb7798-0ff5-43a6-bd20-0bb9d9598f9f.png",
              alt: "Bioestadística Imagen",
              className: "w-36 h-36 object-contain rounded-lg",
              onError: (e) => {
                e.target.src = "https://via.placeholder.com/144x144/blue/white?text=Bio";
              }
            })
          ),
          React.createElement('h1', {
            className: "text-4xl font-bold text-blue-700 mb-4"
          }, "¿Quién quiere ser bioestadista?"),
          React.createElement('p', {
            className: "text-lg text-gray-600 mb-8"
          }, "Herramienta interactiva para la evaluación diagnóstica de conocimientos en bioestadística")
        ),
        React.createElement('div', { className: "bg-gray-50 rounded-lg p-6 mb-8" },
          React.createElement('h2', {
            className: "text-xl font-semibold text-gray-800 mb-4"
          }, "Creado por:"),
          React.createElement('div', { className: "space-y-2 text-gray-700" },
            React.createElement('p', { className: "font-medium" }, "Dra. Marcela I. Benítez Díaz Mirón"),
            React.createElement('p', { className: "font-medium" }, "Dra. Gabriela Garza Mouriño"),
            React.createElement('p', { className: "font-medium" }, "Dra. María Elena Castellanos Páez"),
            React.createElement('p', { className: "font-medium" }, "Dr. Rubén Alonso Contreras Tapia")
          )
        ),
        React.createElement('div', { className: "text-sm text-gray-500 mb-6" },
          React.createElement('p', null, "Universidad Autónoma Metropolitana - Unidad Xochimilco"),
          React.createElement('p', null, "División de Ciencias Biológicas y de la Salud"),
          React.createElement('p', null, "Junio 2025")
        ),
        React.createElement('button', {
          onClick: onContinue,
          className: "quiz-button bg-blue-600 text-white hover:bg-blue-700 px-8 py-3"
        },
          React.createElement('div', { className: "icon-play text-xl mr-2" }),
          "Comenzar"
        )
      )
    );
  } catch (error) {
    console.error('CreditsPage component error:', error);
    return null;
  }
}
