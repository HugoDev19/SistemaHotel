export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  return (
    <div className={`toast toast--${toast.type}`} role="status" aria-live="polite">
      <span className="toast-icon" aria-hidden="true">
        {toast.type === 'success' ? '✓' : toast.type === 'error' ? '!' : 'i'}
      </span>
      <p className="toast-message">{toast.message}</p>
      <button type="button" className="toast-close" onClick={onDismiss} aria-label="Cerrar">
        ×
      </button>
    </div>
  );
}
