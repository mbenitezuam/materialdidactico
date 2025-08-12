function ShareModal({ onClose }) {
  try {
    const shareUrl = window.location.href;
    
    const copyToClipboard = () => {
      navigator.clipboard.writeText(shareUrl).then(() => {
        alert('¡Enlace copiado al portapapeles!');
      });
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" data-name="share-modal" data-file="components/ShareModal.js">
        <div className="bg-white rounded-xl max-w-md w-full p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">Compartir Ciclo celular</h3>
            <button 
              onClick={onClose}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <div className="icon-x text-xl"></div>
            </button>
          </div>
          
          <p className="text-[var(--text-secondary)] mb-4">
            Comparte esta plataforma educativa con tus compañeros de estudio
          </p>
          
          <div className="bg-[var(--secondary-color)] rounded-lg p-3 mb-4">
            <p className="text-sm text-[var(--text-primary)] break-all">{shareUrl}</p>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={copyToClipboard}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              <div className="icon-copy text-lg"></div>
              Copiar enlace
            </button>
            <button 
              onClick={onClose}
              className="btn-secondary"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ShareModal component error:', error);
    return null;
  }
}