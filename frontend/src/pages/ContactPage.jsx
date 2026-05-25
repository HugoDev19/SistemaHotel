import { HOTEL_INFO } from '../data/roomMeta';

export default function ContactPage() {
  return (
    <main className="main-content page">
      <header className="page-hero page-hero--slim">
        <p className="section-eyebrow">Estamos para servirle</p>
        <h1 className="page-title">Contacto</h1>
        <p className="page-desc">
          {HOTEL_INFO.name} — atención en español, horario de Colombia (COT / UTC-5).
        </p>
      </header>

      <div className="contact-grid">
        <section className="contact-card">
          <h2>Ubicación</h2>
          <p className="contact-highlight">{HOTEL_INFO.address}</p>
          <p>{HOTEL_INFO.city}, {HOTEL_INFO.country}</p>
          <div className="contact-map" role="img" aria-label="Mapa ilustrativo Bogotá Chicó">
            <span>Zona Chicó Norte · Bogotá</span>
          </div>
        </section>

        <section className="contact-card">
          <h2>Canales de atención</h2>
          <ul className="contact-list">
            <li>
              <strong>Teléfono</strong>
              <a href={`tel:${HOTEL_INFO.phone.replace(/\s/g, '')}`}>{HOTEL_INFO.phone}</a>
            </li>
            <li>
              <strong>WhatsApp</strong>
              <a href={`https://wa.me/573001234567`} target="_blank" rel="noopener noreferrer">
                {HOTEL_INFO.whatsapp}
              </a>
            </li>
            <li>
              <strong>Correo</strong>
              <a href={`mailto:${HOTEL_INFO.email}`}>{HOTEL_INFO.email}</a>
            </li>
          </ul>
        </section>

        <section className="contact-card">
          <h2>Horarios</h2>
          <ul className="contact-list">
            <li>
              <strong>Check-in</strong> desde las {HOTEL_INFO.checkInTime}
            </li>
            <li>
              <strong>Check-out</strong> hasta las {HOTEL_INFO.checkOutTime}
            </li>
            <li>
              <strong>Moneda</strong> Pesos colombianos (COP)
            </li>
          </ul>
        </section>

        <section className="contact-card contact-card--form">
          <h2>Escríbanos</h2>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <label>
              Nombre
              <input type="text" className="input" placeholder="Su nombre" required />
            </label>
            <label>
              Correo
              <input type="email" className="input" placeholder="correo@ejemplo.com" required />
            </label>
            <label>
              Mensaje
              <textarea className="input input--area" rows={4} placeholder="¿En qué podemos ayudarle?" />
            </label>
            <button type="submit" className="btn btn-primary btn-primary--facade">
              Enviar mensaje
            </button>
            <p className="contact-form-note">
              Formulario demostrativo. Para reservas use la página <strong>Reservar</strong>.
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
