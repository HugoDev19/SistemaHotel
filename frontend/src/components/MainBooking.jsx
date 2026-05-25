import { useEffect, useId, useState } from 'react';
import BookingForm, { getRoomType } from './BookingForm';
import BookingResult from './BookingResult';
import BookingSteps from './BookingSteps';
import BookingSummary from './BookingSummary';
import { createBookingWithFacade, getErrorMessage } from '../api/bookingApi';
import { defaultCheckIn, defaultCheckOut } from '../utils/dates';
import { nightsBetween } from '../utils/format';
import { validateBookingForm } from '../utils/validation';

const INITIAL = {
  roomNumber: '101',
  guestName: 'María Fernanda López',
  guestEmail: 'maria.lopez@ejemplo.co',
  checkIn: defaultCheckIn(),
  checkOut: defaultCheckOut(),
};

export default function MainBooking({
  selectedRoom,
  selectedRoomInfo,
  catalogRooms = [],
  searchDates,
  onSuccess,
  onError,
}) {
  const formId = useId().replace(/:/g, '');
  const [form, setForm] = useState(() => ({
    ...INITIAL,
    checkIn: searchDates?.checkIn || INITIAL.checkIn,
    checkOut: searchDates?.checkOut || INITIAL.checkOut,
  }));
  const [fieldErrors, setFieldErrors] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedRoom) {
      setForm((prev) => ({ ...prev, roomNumber: selectedRoom }));
    }
  }, [selectedRoom]);

  useEffect(() => {
    if (searchDates?.checkIn && searchDates?.checkOut) {
      setForm((prev) => ({
        ...prev,
        checkIn: searchDates.checkIn,
        checkOut: searchDates.checkOut,
      }));
    }
  }, [searchDates?.checkIn, searchDates?.checkOut]);

  const roomType = getRoomType(form.roomNumber, catalogRooms);
  const nights = nightsBetween(form.checkIn, form.checkOut);
  const step = result ? 3 : 2;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined, dates: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errors = validateBookingForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      onError?.('Revise los campos marcados antes de continuar');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setFieldErrors({});
    try {
      const data = await createBookingWithFacade(form);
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
    <section id="booking-form" className="main-booking" aria-labelledby="booking-heading">
      <BookingSteps current={step} />

      <header className="section-head">
        <p className="section-eyebrow">Reserva en línea</p>
        <h2 id="booking-heading" className="section-title">
          Confirme su estadía
        </h2>
        <p className="section-desc">
          Datos protegidos · Confirmación inmediata · Facturación en COP con IVA del 19%
        </p>
      </header>

      <div className="main-booking-layout">
        <form className="main-booking-form booking-card booking-card--featured" onSubmit={handleSubmit} noValidate>
          <BookingForm
            form={form}
            onChange={handleChange}
            disabled={loading}
            formId={formId}
            errors={fieldErrors}
            catalogRooms={catalogRooms}
          />
          {selectedRoomInfo && (
            <p className="booking-room-locked-hint">
              Reservando: <strong>{selectedRoomInfo.displayName}</strong> (hab. {selectedRoomInfo.roomNumber})
            </p>
          )}
          {nights > 0 && (
            <p className="stay-summary" aria-live="polite">
              {nights} {nights === 1 ? 'noche' : 'noches'} · Habitación {form.roomNumber}
            </p>
          )}
          <button
            type="submit"
            className="btn btn-primary btn-primary--facade btn-book-now"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="btn-spinner" aria-hidden="true" />
                Confirmando…
              </>
            ) : (
              'Confirmar reserva'
            )}
          </button>
          <p className="booking-disclaimer">
            Al confirmar acepta las políticas de cancelación del hotel. Recibirá comprobante por correo.
          </p>
        </form>

        <div className="main-booking-sidebar">
          <BookingSummary form={form} roomType={roomType} />
          <div className="main-booking-aside">
            <h3 className="result-section-title">Estado de la reserva</h3>
            <BookingResult
              result={result}
              error={error}
              loading={loading}
              endpointLabel="/api/v1/bookings"
              variant="facade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
