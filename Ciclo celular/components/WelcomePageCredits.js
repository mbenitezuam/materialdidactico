function WelcomePageCredits() {
  try {
    return (
      <div className="card">
        <h2 className="text-3xl font-bold text-[var(--primary-color)] mb-6">Créditos</h2>
        <div className="space-y-8">
          <div className="text-center">
            <div className="bg-[var(--secondary-color)] rounded-lg p-6 mb-6">
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                Centro de Inteligencia, Innovación y Transferencia Tecnológica
              </h3>
              <p className="text-[var(--text-secondary)] mb-2">Departamento El Hombre y su Ambiente</p>
              <p className="text-[var(--text-secondary)] font-medium">
                Universidad Autónoma Metropolitana - Unidad Xochimilco
              </p>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4 text-center">Equipo desarrollador</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white border border-[var(--border-color)] rounded-lg p-4 text-center">
                <h4 className="font-medium text-[var(--text-primary)]">Marcela I. Benítez Díaz Mirón</h4>
              </div>
              <div className="bg-white border border-[var(--border-color)] rounded-lg p-4 text-center">
                <h4 className="font-medium text-[var(--text-primary)]">María Elena Castellanos Páez</h4>
              </div>
              <div className="bg-white border border-[var(--border-color)] rounded-lg p-4 text-center">
                <h4 className="font-medium text-[var(--text-primary)]">Gabriela Garza Mouriño</h4>
              </div>
              <div className="bg-white border border-[var(--border-color)] rounded-lg p-4 text-center">
                <h4 className="font-medium text-[var(--text-primary)]">Rubén A. Contreras Tapia</h4>
              </div>
              <div className="bg-white border border-[var(--border-color)] rounded-lg p-4 text-center">
                <h4 className="font-medium text-[var(--text-primary)]">Marisa Arienti Villegas</h4>
              </div>
              <div className="bg-white border border-[var(--border-color)] rounded-lg p-4 text-center">
                <h4 className="font-medium text-[var(--text-primary)]">Martha Rodríguez Gutiérrez</h4>
              </div>
            </div>
          </div>
          
          <div className="text-center text-sm text-[var(--text-secondary)] pt-6 border-t border-[var(--border-color)]">
            <p>© 2025 Universidad Autónoma Metropolitana - Unidad Xochimilco</p>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('WelcomePageCredits component error:', error);
    return null;
  }
}