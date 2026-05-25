import { NavHashLink } from '../context/RouteContext';
import Hero from '../components/Hero';
import RoomCatalog from '../components/RoomCatalog';
import { useBooking } from '../context/BookingContext';
import { useReserveNavigation } from '../hooks/useReserveNavigation';

export default function HomePage() {
  const { selectedRoom } = useBooking();
  const goToReserve = useReserveNavigation();

  return (
    <main className="main-content page">
      <Hero />

      <section className="home-stats" aria-label="Datos del hotel">
        <article className="stat-card">
          <p className="stat-value">5+</p>
          <p className="stat-label">Habitaciones en catálogo</p>
        </article>
        <article className="stat-card">
          <p className="stat-value">24/7</p>
          <p className="stat-label">Recepción</p>
        </article>
        <article className="stat-card">
          <p className="stat-value">COP</p>
          <p className="stat-label">Pago en pesos</p>
        </article>
        <article className="stat-card">
          <p className="stat-value">IVA 19%</p>
          <p className="stat-label">Total transparente</p>
        </article>
      </section>

      <section className="home-preview">
        <header className="section-head section-head--row">
          <div>
            <p className="section-eyebrow">Destacados</p>
            <h2 className="section-title">Habitaciones populares</h2>
          </div>
          <NavHashLink to="/habitaciones" className="btn btn-text">
            Ver todas →
          </NavHashLink>
        </header>
        <RoomCatalog selectedRoom={selectedRoom} onReserve={goToReserve} preview />
        <div className="home-cta">
          <p>Explore todas las habitaciones con fotos y reserve en línea.</p>
          <NavHashLink to="/habitaciones" className="btn btn-primary btn-primary--facade">
            Ver habitaciones y reservar
          </NavHashLink>
        </div>
      </section>
    </main>
  );
}
