import { useState } from 'react';
import { NavHashLink } from '../context/RouteContext';

const API_DOCS = 'http://localhost:8080/swagger-ui.html';

export default function SiteNav({ apiOnline }) {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <div className="site-nav-wrap">
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="main-navigation"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="nav-toggle-bar" />
        <span className="nav-toggle-bar" />
        <span className="nav-toggle-bar" />
        <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
      </button>

      <nav
        id="main-navigation"
        className={`site-nav${open ? ' site-nav--open' : ''}`}
        aria-label="Navegación principal"
      >
        <NavHashLink to="/" className="site-nav-link" end onClick={closeMenu}>
          Inicio
        </NavHashLink>
        <NavHashLink to="/habitaciones" className="site-nav-link" onClick={closeMenu}>
          Habitaciones
        </NavHashLink>
        <NavHashLink to="/reservar" className="site-nav-link site-nav-link--cta" onClick={closeMenu}>
          Reservar
        </NavHashLink>
        <NavHashLink to="/contacto" className="site-nav-link" onClick={closeMenu}>
          Contacto
        </NavHashLink>
        <NavHashLink to="/gestion/habitaciones" className="site-nav-link site-nav-link--hotel" onClick={closeMenu}>
          Gestión hotel
        </NavHashLink>
        <span
          className={`site-nav-status ${apiOnline ? 'site-nav-status--on' : 'site-nav-status--off'}`}
        >
          <span className="site-nav-status-dot" aria-hidden="true" />
          {apiOnline ? 'En línea' : 'Offline'}
        </span>
      </nav>
    </div>
  );
}
