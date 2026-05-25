import { useEffect, useId, useMemo, useState } from 'react';
import { checkAvailability, getErrorMessage } from '../api/bookingApi';
import { ROOM_OPTIONS } from './BookingForm';
import { defaultCheckIn, defaultCheckOut } from '../utils/dates';
import FormField from './FormField';
import Spinner from './Spinner';

function buildRoomOptions(catalogRooms) {
  if (catalogRooms?.length > 0) {
    return catalogRooms.map((r) => ({
      id: r.roomNumber,
      label: `${r.roomNumber} · ${r.displayName}`,
    }));
  }
  return ROOM_OPTIONS.map((r) => ({ id: r.id, label: r.label }));
}

export default function AvailabilityChecker({
  selectedRoom,
  catalogRooms = [],
  searchDates,
  onSuccess,
  onError,
}) {
  const formId = useId().replace(/:/g, '');
  const roomOptions = useMemo(() => buildRoomOptions(catalogRooms), [catalogRooms]);
  const [roomNumber, setRoomNumber] = useState(selectedRoom || roomOptions[0]?.id || '101');
  const [checkIn, setCheckIn] = useState(searchDates?.checkIn || defaultCheckIn());
  const [checkOut, setCheckOut] = useState(searchDates?.checkOut || defaultCheckOut());
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedRoom) setRoomNumber(selectedRoom);
  }, [selectedRoom]);

  useEffect(() => {
    if (searchDates?.checkIn) setCheckIn(searchDates.checkIn);
    if (searchDates?.checkOut) setCheckOut(searchDates.checkOut);
  }, [searchDates?.checkIn, searchDates?.checkOut]);

  async function handleCheck(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await checkAvailability(roomNumber, checkIn, checkOut);
      setResult(data);
      onSuccess?.(data);
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      onError?.(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="availability-card" aria-labelledby="availability-heading">
      <header className="availability-header">
        <div>
          <p className="section-eyebrow">Consulta previa</p>
          <h2 id="availability-heading" className="section-title">
            Disponibilidad de habitación
          </h2>
          <p className="section-desc">
            Verifica fechas antes de reservar. Consulta expuesta vía{' '}
            <code>HotelBookingFacade</code>.
          </p>
        </div>
        <div className="endpoint-pill endpoint-pill--compact">
          <span className="endpoint-method">GET</span>
          <code className="endpoint-path">/api/v1/bookings/availability</code>
        </div>
      </header>

      <form className="availability-body" onSubmit={handleCheck}>
        <div className="availability-fields">
          <FormField id={`${formId}-av-room`} label="Habitación">
            <select
              id={`${formId}-av-room`}
              className="input"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
              disabled={loading}
            >
              {roomOptions.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </FormField>
          <FormField id={`${formId}-av-in`} label="Check-in">
            <input
              id={`${formId}-av-in`}
              type="date"
              className="input"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              disabled={loading}
            />
          </FormField>
          <FormField id={`${formId}-av-out`} label="Check-out">
            <input
              id={`${formId}-av-out`}
              type="date"
              className="input"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              disabled={loading}
            />
          </FormField>
        </div>
        <button type="submit" className="btn btn-secondary" disabled={loading}>
          {loading ? 'Consultando…' : 'Ver disponibilidad'}
        </button>
      </form>

      <div className="availability-feedback">
        {loading && <Spinner label="Consultando disponibilidad…" />}
        {error && (
          <div className="result-panel result-panel--error" role="alert">
            <p className="result-message">{error}</p>
          </div>
        )}
        {result && !loading && (
          <div
            className={`availability-status ${result.available ? 'availability-status--ok' : 'availability-status--busy'}`}
            role="status"
          >
            <span className="availability-status-dot" aria-hidden="true" />
            <div>
              <p className="availability-status-title">
                {result.available ? 'Habitación disponible' : 'Sin disponibilidad'}
              </p>
              <p className="availability-status-detail">
                {result.roomNumber} · {result.type} — {result.message}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
