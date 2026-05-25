import { formatCurrency } from '../utils/format';
import { estimateBookingTotal } from '../utils/estimatePrice';
import { nightsBetween } from '../utils/format';

const TYPE_LABELS = { STANDARD: 'Estándar', DELUXE: 'Deluxe', SUITE: 'Suite' };

export default function BookingSummary({ form, roomType }) {
  const nights = nightsBetween(form.checkIn, form.checkOut);
  const estimated = roomType && nights > 0 ? estimateBookingTotal(roomType, nights) : null;

  return (
    <aside className="booking-summary" aria-label="Resumen de reserva">
      <h3 className="booking-summary-title">Resumen</h3>
      <dl className="booking-summary-list">
        <div>
          <dt>Habitación</dt>
          <dd>{form.roomNumber || '—'}</dd>
        </div>
        {roomType && (
          <div>
            <dt>Categoría</dt>
            <dd>{TYPE_LABELS[roomType] || roomType}</dd>
          </div>
        )}
        <div>
          <dt>Entrada</dt>
          <dd>{form.checkIn || '—'}</dd>
        </div>
        <div>
          <dt>Salida</dt>
          <dd>{form.checkOut || '—'}</dd>
        </div>
        <div>
          <dt>Noches</dt>
          <dd>{nights > 0 ? nights : '—'}</dd>
        </div>
      </dl>
      {estimated != null && (
        <p className="booking-summary-total">
          <span>Total estimado (IVA incl.)</span>
          <strong>{formatCurrency(estimated)}</strong>
        </p>
      )}
      <p className="booking-summary-note">El total final se confirma al procesar el pago.</p>
    </aside>
  );
}
