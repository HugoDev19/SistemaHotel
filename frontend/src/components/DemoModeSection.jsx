import { useState } from 'react';
import BookingPanel from './BookingPanel';
import { createBookingWithFacade, createBookingLegacy } from '../api/bookingApi';

export default function DemoModeSection({ selectedRoom, showToast }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="demo-section" aria-labelledby="demo-heading">
      <button
        type="button"
        className="demo-toggle"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        <span className="demo-toggle-icon" aria-hidden="true">{expanded ? '−' : '+'}</span>
        <span>
          <strong id="demo-heading">Modo demostración académica</strong>
          <small>Comparar patrón Facade vs Legacy (opcional)</small>
        </span>
      </button>

      {expanded && (
        <div className="demo-content">
          <p className="demo-intro">
            Para la exposición: mismos datos de reserva, dos arquitecturas de API. El flujo recomendado
            en producción es <code>HotelBookingFacade</code>.
          </p>
          <div className="panels-grid">
            <BookingPanel
              variant="facade"
              featured
              badge="Facade"
              title="Reserva — Facade"
              description="API unificada · POST /api/v1/bookings"
              endpointPath="/api/v1/bookings"
              onSubmit={createBookingWithFacade}
              selectedRoom={selectedRoom}
              onSuccess={(r) => showToast('success', `Reserva #${r.reservationId} — Facade`)}
              onError={(msg) => showToast('error', msg)}
            />
            <BookingPanel
              variant="legacy"
              badge="Legacy"
              title="Reserva — Legacy"
              description="Orquestador directo · POST /api/v1/legacy/bookings"
              endpointPath="/api/v1/legacy/bookings"
              onSubmit={createBookingLegacy}
              selectedRoom={selectedRoom}
              onSuccess={(r) => showToast('success', `Reserva #${r.reservationId} — Legacy`)}
              onError={(msg) => showToast('error', msg)}
            />
          </div>
        </div>
      )}
    </section>
  );
}
