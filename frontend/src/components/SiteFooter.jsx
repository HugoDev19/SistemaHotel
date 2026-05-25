import { NavHashLink } from '../context/RouteContext';
import { HOTEL_INFO } from '../data/roomMeta';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="footer-brand">{HOTEL_INFO.name}</p>
          <p className="footer-text">
            Hospitalidad moderna en el corazón de {HOTEL_INFO.city}. Proyecto académico con patrón Facade.
          </p>
        </div>
        <div>
          <p className="footer-label">Navegación</p>
          <NavHashLink to="/" className="footer-link">
            Inicio
          </NavHashLink>
          <NavHashLink to="/habitaciones" className="footer-link">
            Habitaciones
          </NavHashLink>
          <NavHashLink to="/reservar" className="footer-link">
            Reservar
          </NavHashLink>
          <NavHashLink to="/contacto" className="footer-link">
            Contacto
          </NavHashLink>
          <NavHashLink to="/gestion/habitaciones" className="footer-link footer-link--staff">
            Gestión habitaciones
          </NavHashLink>
        </div>
        <div>
          <p className="footer-label">Contacto</p>
          <p className="footer-text">{HOTEL_INFO.phone}</p>
          <p className="footer-text">{HOTEL_INFO.email}</p>
          <p className="footer-text">
            Check-in {HOTEL_INFO.checkInTime} · Check-out {HOTEL_INFO.checkOutTime}
          </p>
        </div>
      </div>
      <p className="footer-copy">
        © {new Date().getFullYear()} {HOTEL_INFO.name} · Bogotá, Colombia · Tarifas en COP
      </p>
    </footer>
  );
}
