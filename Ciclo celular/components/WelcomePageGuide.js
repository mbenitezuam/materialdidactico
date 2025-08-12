function WelcomePageGuide() {
  try {
    return (
      <div className="card mb-8">
        <h2 className="text-3xl font-bold text-[var(--primary-color)] mb-6">Guía de uso</h2>
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">Cómo navegar la aplicación</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[var(--primary-color)] text-white flex items-center justify-center text-sm font-bold">1</div>
                <div>
                  <h4 className="font-medium text-[var(--text-primary)]">Introducción</h4>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Comienza con la sección de introducción para obtener una visión general del ciclo celular y sus checkpoints
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[var(--primary-color)] text-white flex items-center justify-center text-sm font-bold">2</div>
                <div>
                  <h4 className="font-medium text-[var(--text-primary)]">Módulos</h4>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Explora cada módulo en orden secuencial: G1, S, G2, Mitosis, Citocinesis y G0
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[var(--primary-color)] text-white flex items-center justify-center text-sm font-bold">3</div>
                <div>
                  <h4 className="font-medium text-[var(--text-primary)]">Contenido del módulo</h4>
                  <p className="text-sm text-[var(--text-secondary)]">
                    En cada módulo encontrarás: visión general, procesos metabólicos, ejercicios, pensamiento crítico, casos y enfermedades
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('WelcomePageGuide component error:', error);
    return null;
  }
}