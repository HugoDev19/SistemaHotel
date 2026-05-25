import { NavHashLink } from '../context/RouteContext';
import { COLOMBIA_HIGHLIGHTS, HOTEL_INFO } from '../data/roomMeta';

export default function Hero({ compact }) {
  return (
    <section className={`hero${compact ? ' hero--compact' : ''}`} aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="hero-location">
          <span className="hero-flag" aria-hidden="true">🇨🇴</span>
          {HOTEL_INFO.city}, {HOTEL_INFO.country}
        </p>
        <p className="hero-stars" aria-label="Hotel cinco estrellas">
          {'★'.repeat(HOTEL_INFO.stars)}
          <span className="hero-stars-label">Hotel {HOTEL_INFO.stars} estrellas</span>
        </p>
        <h2 id="hero-title" className="hero-title">
          {compact ? 'Bienvenido' : `Su estadía en ${HOTEL_INFO.city} comienza aquí`}
        </h2>
        <p className="hero-subtitle">
          {HOTEL_INFO.name}: reservas en línea, confirmación inmediata y tarifas transparentes en{' '}
          <strong>{HOTEL_INFO.currency}</strong>.
        </p>
        {!compact && (
          <ul className="hero-features">
            {COLOMBIA_HIGHLIGHTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        <div className="hero-actions">
          <NavHashLink to="/reservar" className="btn btn-hero-primary">
            Reservar ahora
          </NavHashLink>
          <NavHashLink to="/habitaciones" className="btn btn-hero-secondary">
            Ver habitaciones
          </NavHashLink>
        </div>
      </div>
      <div className="hero-card">
        <p className="hero-card-label">Reservas Colombia</p>
        <p className="hero-card-phone">{HOTEL_INFO.phone}</p>
        <p className="hero-card-wa">WhatsApp {HOTEL_INFO.whatsapp}</p>
        <p className="hero-card-email">{HOTEL_INFO.email}</p>
        <p className="hero-card-address">{HOTEL_INFO.address}</p>
      </div>
    </section>
  );
}
