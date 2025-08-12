class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  }

  render() {
    if (this.state.hasError) {
      return React.createElement('div', {
        className: "min-h-screen flex items-center justify-center bg-gray-50"
      }, React.createElement('div', {
        className: "text-center"
      }, [
        React.createElement('h1', {
          key: 'title',
          className: "text-2xl font-bold text-gray-900 mb-4"
        }, 'Algo salió mal'),
        React.createElement('p', {
          key: 'message',
          className: "text-gray-600 mb-4"
        }, 'Lo sentimos, ocurrió un error inesperado.'),
        React.createElement('button', {
          key: 'button',
          onClick: this.handleReload,
          className: "btn-primary"
        }, 'Recargar Página')
      ]));
    }

    return this.props.children;
  }
}

function App() {
  try {
    const [currentPage, setCurrentPage] = React.useState('welcome');
    const [currentModule, setCurrentModule] = React.useState(null);
    const [showShareModal, setShowShareModal] = React.useState(false);

    const navigateToPage = (page, moduleId = null) => {
      setCurrentPage(page);
      setCurrentModule(moduleId);
    };

    const handleShare = () => {
      setShowShareModal(true);
    };

    const renderCurrentPage = () => {
      switch(currentPage) {
        case 'welcome':
          return <WelcomePage onNavigate={navigateToPage} onShare={handleShare} />;
        case 'introduction':
          return <IntroductionPage onNavigate={navigateToPage} />;
        case 'modules':
          return <ModulesPage onNavigate={navigateToPage} />;
        case 'module-detail':
          return <ModuleDetailPage moduleId={currentModule} onNavigate={navigateToPage} />;
        default:
          return <WelcomePage onNavigate={navigateToPage} onShare={handleShare} />;
      }
    };

    return (
      <div className="min-h-screen bg-[var(--secondary-color)]" data-name="app" data-file="app.js">
        <Header currentPage={currentPage} onNavigate={navigateToPage} />
        {renderCurrentPage()}
        {showShareModal && <ShareModal onClose={() => setShowShareModal(false)} />}
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);