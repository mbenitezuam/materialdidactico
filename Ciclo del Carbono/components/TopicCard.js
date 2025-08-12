function TopicCard({ topic, onClick }) {
  try {
    return React.createElement('div', {
      className: "topic-card",
      onClick: onClick,
      'data-name': "topic-card",
      'data-file': "components/TopicCard.js"
    },
      React.createElement('div', {
        className: "flex items-start gap-4"
      },
        React.createElement('div', {
          className: `w-12 h-12 ${topic.color} rounded-lg flex items-center justify-center flex-shrink-0`
        },
          React.createElement('div', {
            className: `icon-${topic.icon} text-xl text-white`
          })
        ),
        React.createElement('div', {
          className: "flex-1"
        },
          React.createElement('h3', {
            className: "text-lg font-semibold text-[var(--text-primary)] mb-2"
          }, topic.title),
          React.createElement('p', {
            className: "text-sm text-[var(--text-secondary)] mb-4"
          }, topic.description),
          React.createElement('div', {
            className: "mt-3"
          },
            React.createElement('div', {
              className: "bg-gray-50 p-3 rounded-lg border"
            },
              React.createElement('div', {
                className: "text-xs text-gray-600 mb-1 font-medium"
              }, "Reacción general:"),
              React.createElement('code', {
                className: "text-xs text-blue-700 font-mono leading-relaxed"
              }, topic.reaction)
            ),
            React.createElement('div', {
              className: "flex justify-end mt-3"
            },
              React.createElement('div', {
                className: "icon-arrow-right text-sm text-[var(--primary-color)]"
              })
            )
          )
        )
      )
    );
  } catch (error) {
    console.error('TopicCard component error:', error);
    return null;
  }
}