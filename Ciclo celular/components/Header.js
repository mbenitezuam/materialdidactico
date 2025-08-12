function Header({ currentPage, onNavigate }) {
  try {
    return (
      <header className="bg-white shadow-sm border-b border-[var(--border-color)]" data-name="header" data-file="components/Header.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-lg bg-[var(--primary-color)] flex items-center justify-center mr-3">
                <div className="icon-dna text-xl text-white"></div>
              </div>
              <h1 className="text-xl font-bold text-[var(--primary-color)]">Ciclo celular</h1>
            </div>
            
            <nav className="hidden md:flex space-x-6">
              <button 
                onClick={() => onNavigate('welcome')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === 'welcome' 
                    ? 'bg-[var(--primary-color)] text-white' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--primary-color)]'
                }`}
              >
                Inicio
              </button>
              <button 
                onClick={() => onNavigate('introduction')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === 'introduction' 
                    ? 'bg-[var(--primary-color)] text-white' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--primary-color)]'
                }`}
              >
                Introducción
              </button>
              <button 
                onClick={() => onNavigate('modules')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === 'modules' 
                    ? 'bg-[var(--primary-color)] text-white' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--primary-color)]'
                }`}
              >
                Módulos
              </button>
            </nav>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}