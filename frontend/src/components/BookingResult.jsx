import Spinner from './Spinner';
import { formatCurrency, formatDate } from '../utils/format';

export default function BookingResult({ result, error, loading, endpointLabel, variant }) {
  if (loading) {
    return (
      <div className="result-panel result-panel--loading">
        <Spinner label="Procesando reserva…" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="result-panel result-panel--error" role="alert">
        <div className="result-icon result-icon--error" aria-hidden="true">!</div>
        <div>
          <p className="result-title">No se pudo completar la reserva</p>
          <p className="result-message">{error}</p>
          <p className="result-meta">Endpoint: {endpointLabel}</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="result-panel result-panel--empty">
        <p>Completa el formulario y pulsa <strong>Crear reserva</strong> para ver la respuesta del API.</p>
      </div>
    );
  }

  return (
    <div className={`result-panel result-panel--success result-panel--${variant}`}>
      <div className="result-success-header">
        <div className="result-icon result-icon--success" aria-hidden="true">✓</div>
        <div>
          <p className="result-title">Reserva confirmada</p>
          <p className="result-subtitle">#{result.reservationId} · {result.status}</p>
        </div>
      </div>

      <ul className="result-details">
        <li>
          <span className="result-details-label">Habitación</span>
          <span className="result-details-value">{result.roomNumber}</span>
        </li>
        <li>
          <span className="result-details-label">Huésped</span>
          <span className="result-details-value">{result.guestName}</span>
        </li>
        <li>
          <span className="result-details-label">Estadía</span>
          <span className="result-details-value">
            {formatDate(result.checkIn)} → {formatDate(result.checkOut)}
          </span>
        </li>
        <li>
          <span className="result-details-label">Total</span>
          <span className="result-details-value result-details-value--amount">
            {formatCurrency(result.totalAmount)}
          </span>
        </li>
        <li>
          <span className="result-details-label">Referencia de pago</span>
          <span className="result-details-value result-details-value--mono">{result.paymentReference}</span>
        </li>
      </ul>

      {result.confirmationMessage && (
        <p className="result-footnote">{result.confirmationMessage}</p>
      )}
    </div>
  );
}
