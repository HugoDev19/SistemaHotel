import { useEffect, useId, useState } from 'react';
import BookingForm from './BookingForm';
import BookingResult from './BookingResult';
import { getErrorMessage } from '../api/bookingApi';
import { defaultCheckIn, defaultCheckOut } from '../utils/dates';
import { nightsBetween } from '../utils/format';

const INITIAL_FORM = {
  roomNumber: '101',
  guestName: 'Ana García',
  guestEmail: 'ana@example.com',
  checkIn: defaultCheckIn(),
  checkOut: defaultCheckOut(),
};

const VARIANT_META = {
  facade: {
    icon: '◆',
    cta: 'Reservar con Facade',
    loading: 'Encapsulando subsistemas…',
  },
  legacy: {
    icon: '◇',
    cta: 'Reservar vía Legacy',
    loading: 'Orquestando subsistemas…',
  },
};

export default function BookingPanel({
  title,
  description,
  badge,
  endpointPath,
  onSubmit,
  variant,
  featured,
  selectedRoom,
  onSuccess,
  onError,
}) {
  const formId = useId();
  const [form, setForm] = useState({ ...INITIAL_FORM });

  useEffect(() => {
    if (selectedRoom) {
      setForm((prev) => ({ ...prev, roomNumber: selectedRoom }));
    }
  }, [selectedRoom]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const meta = VARIANT_META[variant];
  const nights = nightsBetween(form.checkIn, form.checkOut);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e?.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await onSubmit(form);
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
    <article
      className={`booking-card booking-card--${variant}${featured ? ' booking-card--featured' : ''}`}
    >
      <header className="booking-card-header">
        <div className="booking-card-title-row">
          <span className={`chip chip--${variant}`}>{badge}</span>
          {featured && <span className="chip chip--recommended">Recomendado</span>}
        </div>
        <h2 className="booking-card-title">
          <span className="booking-card-icon" aria-hidden="true">{meta.icon}</span>
          {title}
        </h2>
        <p className="booking-card-desc">{description}</p>
        <div className="endpoint-pill">
          <span className="endpoint-method">POST</span>
          <code className="endpoint-path">{endpointPath}</code>
        </div>
      </header>

      <form className="booking-card-body" onSubmit={handleSubmit} noValidate>
        <BookingForm
          form={form}
          onChange={handleChange}
          disabled={loading}
          formId={formId.replace(/:/g, '')}
        />

        {nights > 0 && (
          <p className="stay-summary" aria-live="polite">
            {nights} {nights === 1 ? 'noche' : 'noches'} seleccionada{nights === 1 ? '' : 's'}
          </p>
        )}

        <button
          type="submit"
          className={`btn btn-primary btn-primary--${variant}`}
          disabled={loading}
        >
          {loading ? meta.loading : meta.cta}
        </button>
      </form>

      <div className="booking-card-result">
        <h3 className="result-section-title">Respuesta del servidor</h3>
        <BookingResult
          result={result}
          error={error}
          loading={loading}
          endpointLabel={endpointPath}
          variant={variant}
        />
      </div>
    </article>
  );
}
