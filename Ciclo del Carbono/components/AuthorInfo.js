function AuthorInfo() {
  return React.createElement('div', {
    className: "bg-gray-50 rounded-lg p-6 mt-6",
    'data-name': "author-info",
    'data-file': "components/AuthorInfo.js"
  },
    React.createElement('div', {
      className: "text-sm text-[var(--text-secondary)] space-y-3"
    },
      React.createElement('div', {
        className: "mb-4"
      },
        React.createElement('span', {
          className: "font-semibold text-black text-base"
        }, "Universidad Autónoma Metropolitana - Unidad Xochimilco")
      ),
        React.createElement('p', {
          className: "leading-relaxed"
        },
          React.createElement('strong', null, "Centro de Inteligencia, Innovación y Transferencia Tecnológica"),
          React.createElement('br'),
          "con la colaboración de los miembros del Laboratorio de Ecología Microbiana y del Laboratorio de Rotiferología y Biología Molecular de Plancton",
          React.createElement('br'),
          "Departamento El Hombre y su Ambiente"
        ),
      React.createElement('div', {
        className: "mt-4"
      },
        React.createElement('p', {
          className: "font-semibold text-[var(--text-primary)] mb-2"
        }, "Elaborado por:"),
        React.createElement('div', {
          className: "text-sm leading-relaxed"
        },
          "Marcela Ivonne Benítez Díaz Mirón",
          React.createElement('br'),
          "María Jesús Ferrara Guerrero",
          React.createElement('br'),
          "Gabriela Garza Mouriño",
          React.createElement('br'),
          "María Elena Castellanos Páez",
          React.createElement('br'),
          "Rubén Alonso Contreras Tapia"
        )
      ),
      React.createElement('div', {
        className: "mt-4 pt-3 border-t border-gray-200"
      },
        React.createElement('p', {
          className: "text-xs text-[var(--text-secondary)] italic"
        }, "Primera versión, Agosto de 2025")
      )
    )
  );
}
