class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return React.createElement('div', {
        className: 'min-h-screen flex items-center justify-center bg-red-50'
      }, React.createElement('div', {
        className: 'text-center p-6'
      }, 
        React.createElement('h1', {
          className: 'text-2xl font-bold text-red-600 mb-4'
        }, 'Ha ocurrido un error'),
        React.createElement('p', {
          className: 'text-gray-600'
        }, 'Por favor, recarga la página para continuar.')
      ));
    }

    return this.props.children;
  }
}

function App() {
  try {
    const [gameState, setGameState] = React.useState('credits');
    const [currentPlayer, setCurrentPlayer] = React.useState(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
    const [score, setScore] = React.useState(0);
    const [lives, setLives] = React.useState(3);
    const [selectedAnswer, setSelectedAnswer] = React.useState(null);
    const [showAnswer, setShowAnswer] = React.useState(false);
    const [showFeedback, setShowFeedback] = React.useState(false);
    const [correctAnswers, setCorrectAnswers] = React.useState(0);
    const [eliminatedOptions, setEliminatedOptions] = React.useState([]);
    const [showExpertAdvice, setShowExpertAdvice] = React.useState(false);
    const [expertAdvice, setExpertAdvice] = React.useState('');
    const [activePlayers, setActivePlayers] = React.useState([]);
    const [topPlayers, setTopPlayers] = React.useState([]);
    const [isAdminModalOpen, setIsAdminModalOpen] = React.useState(false);
    const [questionPool, setQuestionPool] = React.useState([]);
    const [lifelines, setLifelines] = React.useState({
      fiftyFifty: true,
      expert: true,
      skip: true
    });

    React.useEffect(() => {
      const initializeGame = async () => {
        try {
          // Wait for all scripts to load
          await new Promise(resolve => setTimeout(resolve, 200));
          
          if (typeof window.getStructuredQuestions === 'function') {
            const questions = await window.getStructuredQuestions();
            setQuestionPool(questions);
          } else {
            // Fallback to default questions
            const basicQuestions = (window.QUESTIONS || []).filter(q => q.level === 'básico').slice(0, 10);
            const intermediateQuestions = (window.QUESTIONS || []).filter(q => q.level === 'intermedio').slice(0, 10);
            const advancedQuestions = (window.ADVANCED_QUESTIONS || []).filter(q => q.level === 'avanzado').slice(0, 10);
            setQuestionPool([...basicQuestions, ...intermediateQuestions, ...advancedQuestions]);
          }
        } catch (error) {
          console.error('Error initializing game:', error);
          // Final fallback to default questions
          const basicQuestions = (window.QUESTIONS || []).filter(q => q.level === 'básico').slice(0, 10);
          const intermediateQuestions = (window.QUESTIONS || []).filter(q => q.level === 'intermedio').slice(0, 10);
          const advancedQuestions = (window.ADVANCED_QUESTIONS || []).filter(q => q.level === 'avanzado').slice(0, 10);
          setQuestionPool([...basicQuestions, ...intermediateQuestions, ...advancedQuestions]);
        }
      };
      initializeGame();
    }, []);

    const currentQuestion = questionPool[currentQuestionIndex];

    const getCurrentLevel = () => {
      if (currentQuestionIndex < 10) return 'básico';
      if (currentQuestionIndex < 20) return 'intermedio';
      return 'avanzado';
    };

    const getQuestionsInLevel = () => {
      if (currentQuestionIndex < 10) return (currentQuestionIndex % 10) + 1;
      if (currentQuestionIndex < 20) return ((currentQuestionIndex - 10) % 10) + 1;
      return ((currentQuestionIndex - 20) % 10) + 1;
    };

    const getLevelProgressMessage = () => {
      if (currentQuestionIndex === 9) return '¡Has completado el nivel básico! Ahora pasarás al nivel intermedio.';
      if (currentQuestionIndex === 19) return '¡Excelente! Has completado el nivel intermedio. Ahora enfrentarás el nivel avanzado.';
      return null;
    };

    const handleStartGame = async (player) => {
      try {
        setCurrentPlayer(player);
        setGameState('playing');
        
        // Ensure questions are loaded
        if (questionPool.length === 0 && typeof window.getStructuredQuestions === 'function') {
          try {
            const questions = await window.getStructuredQuestions();
            setQuestionPool(questions);
          } catch (error) {
            console.error('Error loading questions:', error);
          }
        }
      } catch (error) {
        console.error('Error starting game:', error);
        setCurrentPlayer(player);
        setGameState('playing');
      }
    };

    const handleAnswer = async (answerIndex) => {
      setSelectedAnswer(answerIndex);
      setShowAnswer(true);
      
      const isCorrect = answerIndex === currentQuestion.correct;
      
      if (isCorrect) {
        const currentLevel = getCurrentLevel();
        let points = 10;
        if (currentLevel === 'intermedio') points = 20;
        if (currentLevel === 'avanzado') points = 30;
        
        setScore(prev => prev + points);
        setCorrectAnswers(prev => prev + 1);
      } else {
        setLives(prev => prev - 1);
      }

      setTimeout(() => {
        setShowFeedback(true);
      }, 1500);
    };

    const handleContinue = async () => {
      // Check if game should end
      if (lives <= 0 || currentQuestionIndex >= 29) {
        if (currentPlayer) {
          try {
            if (typeof trickleUpdateObject === 'function') {
              await trickleUpdateObject('player', currentPlayer.objectId, {
                ...currentPlayer.objectData,
                score,
                correctAnswers,
                totalQuestions: currentQuestionIndex + 1,
                currentLevel: getCurrentLevel(),
                isActive: false,
                gameEndTime: new Date().toISOString()
              });
            }
          } catch (error) {
            console.error('Error updating player:', error);
          }
        }
        setGameState('gameOver');
        return;
      }

      // Show level completion message before advancing
      const nextQuestionIndex = currentQuestionIndex + 1;
      if (nextQuestionIndex === 10) {
        alert('¡Has completado el nivel básico! Ahora pasarás al nivel intermedio.');
      } else if (nextQuestionIndex === 20) {
        alert('¡Excelente! Has completado el nivel intermedio. Ahora enfrentarás el nivel avanzado.');
      }

      // Advance to next question
      setCurrentQuestionIndex(nextQuestionIndex);
      setSelectedAnswer(null);
      setShowAnswer(false);
      setShowFeedback(false);
      setEliminatedOptions([]);
      setShowExpertAdvice(false);
      setExpertAdvice('');
    };

    const handleUseLifeline = async (lifelineType) => {
      if (!lifelines[lifelineType]) return;

      setLifelines(prev => ({ ...prev, [lifelineType]: false }));

      if (lifelineType === 'fiftyFifty') {
        const incorrectOptions = currentQuestion.options
          .map((_, index) => index)
          .filter(index => index !== currentQuestion.correct);
        
        const toEliminate = incorrectOptions.sort(() => Math.random() - 0.5).slice(0, 2);
        setEliminatedOptions(toEliminate);
      } else if (lifelineType === 'expert') {
        const systemPrompt = `Eres un experto en bioestadística. Proporciona un consejo útil sobre esta pregunta sin dar directamente la respuesta: ${currentQuestion.question}`;
        const userPrompt = "Dame un consejo que ayude a responder esta pregunta.";
        
        try {
          if (typeof window.invokeAIAgent === 'function') {
            const advice = await window.invokeAIAgent(systemPrompt, userPrompt);
            setExpertAdvice(advice);
          } else {
            setExpertAdvice("El experto no está disponible en este momento.");
          }
          setShowExpertAdvice(true);
        } catch (error) {
          setExpertAdvice("El experto no está disponible en este momento.");
          setShowExpertAdvice(true);
        }
      } else if (lifelineType === 'skip') {
        handleContinue();
      }
    };

    const restartGame = () => {
      setGameState('login');
      setCurrentPlayer(null);
      setCurrentQuestionIndex(0);
      setScore(0);
      setLives(3);
      setSelectedAnswer(null);
      setShowAnswer(false);
      setShowFeedback(false);
      setCorrectAnswers(0);
      setEliminatedOptions([]);
      setShowExpertAdvice(false);
      setExpertAdvice('');
      setLifelines({ fiftyFifty: true, expert: true, skip: true });
      
      const reloadQuestions = async () => {
        try {
          if (typeof window.getStructuredQuestions === 'function') {
            const questions = await window.getStructuredQuestions();
            setQuestionPool(questions);
          }
        } catch (error) {
          console.error('Error reloading questions:', error);
        }
      };
      reloadQuestions();
    };

    if (gameState === 'credits') {
      return React.createElement(CreditsPage, {
        onContinue: () => setGameState('login')
      });
    }

    if (gameState === 'login') {
      return React.createElement(PlayerLogin, {
        onStartGame: handleStartGame
      });
    }

    if (gameState === 'gameOver') {
      return React.createElement(GameOver, {
        score,
        totalQuestions: currentQuestionIndex + 1,
        correctAnswers,
        level: getCurrentLevel(),
        onRestart: restartGame
      });
    }

    if (!currentQuestion) {
      return React.createElement('div', {
        className: "min-h-screen flex items-center justify-center"
      }, "Cargando preguntas...");
    }

    return React.createElement('div', {
      className: "min-h-screen gradient-bg p-4",
      'data-name': "app",
      'data-file': "app.js"
    },
      React.createElement('div', {
        className: "max-w-7xl mx-auto"
      },
        React.createElement(GameHeader, {
          playerName: currentPlayer?.objectData?.name || '',
          currentQuestion: currentQuestionIndex + 1,
          score: score,
          level: getCurrentLevel(),
          lives: lives,
          questionsInLevel: getQuestionsInLevel()
        }),
        React.createElement('div', {
          className: "grid grid-cols-1 lg:grid-cols-5 gap-6"
        },
          React.createElement('div', {
            className: "lg:col-span-3"
          },
            React.createElement(Question, {
              question: currentQuestion,
              onAnswer: handleAnswer,
              showAnswer: showAnswer,
              selectedAnswer: selectedAnswer,
              isAnswered: showAnswer,
              eliminatedOptions: eliminatedOptions
            }),
            showFeedback && React.createElement(Feedback, {
              isCorrect: selectedAnswer === currentQuestion.correct,
              explanation: currentQuestion.explanation,
              onContinue: handleContinue,
              showExpertAdvice: showExpertAdvice,
              expertAdvice: expertAdvice
            })
          ),
          React.createElement('div', {
            className: "lg:col-span-2 space-y-6"
          },
            React.createElement(Lifelines, {
              lifelines: lifelines,
              onUseLifeline: handleUseLifeline,
              disabled: showAnswer
            }),
            React.createElement(LiveResults, { activePlayers: activePlayers }),
            React.createElement(Leaderboard, { topPlayers: topPlayers }),
            typeof AdminButton !== 'undefined' && React.createElement(AdminButton, { 
              onClick: () => setIsAdminModalOpen(true) 
            })
          )
        )
      ),
      typeof AdminModal !== 'undefined' && React.createElement(AdminModal, {
        isOpen: isAdminModalOpen,
        onClose: () => setIsAdminModalOpen(false)
      })
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(ErrorBoundary, null, React.createElement(App)));