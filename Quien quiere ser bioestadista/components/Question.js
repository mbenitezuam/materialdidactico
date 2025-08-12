function Question({ 
  question, 
  onAnswer, 
  showAnswer, 
  selectedAnswer, 
  isAnswered,
  eliminatedOptions = []
}) {
  try {
    const handleOptionClick = (optionIndex) => {
      if (!isAnswered) {
        onAnswer(optionIndex);
      }
    };

    const getOptionClass = (optionIndex) => {
      let baseClass = "option-button border-gray-300 hover:border-blue-400";
      
      if (eliminatedOptions.includes(optionIndex)) {
        return `${baseClass} opacity-30 cursor-not-allowed`;
      }
      
      if (showAnswer) {
        if (optionIndex === question.correct) {
          return `${baseClass} correct-answer`;
        } else if (optionIndex === selectedAnswer) {
          return `${baseClass} wrong-answer`;
        }
      } else if (selectedAnswer === optionIndex) {
        return `${baseClass} bg-blue-100 border-blue-400`;
      }
      
      return baseClass;
    };

    return (
      <div className="bg-white shadow-lg rounded-lg p-6" data-name="question" data-file="components/Question.js">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 leading-relaxed">
            {question.question}
          </h2>
        </div>
        
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionClick(index)}
              disabled={isAnswered || eliminatedOptions.includes(index)}
              className={getOptionClass(index)}
            >
              <div className="flex items-center">
                <span className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold mr-3">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1">{option}</span>
                {showAnswer && index === question.correct && (
                  <div className="icon-check text-green-600 text-xl"></div>
                )}
                {showAnswer && index === selectedAnswer && index !== question.correct && (
                  <div className="icon-x text-red-600 text-xl"></div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Question component error:', error);
    return null;
  }
}