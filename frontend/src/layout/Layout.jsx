import { useState } from 'react';
import SiteNav from '../components/SiteNav';
import SiteFooter from '../components/SiteFooter';
import SystemStatus from '../components/SystemStatus';
import { NavHashLink } from '../context/RouteContext';
import { HOTEL_INFO } from '../data/roomMeta';

export default function Layout({ children }) {
  const [apiOnline, setApiOnline] = useState(false);

  return (
    <div className="app">
      <a href="#main-content" className="skip-link">
        Ir al contenido principal
      </a>
      <div className="app-bg" aria-hidden="true" />

      <header className="site-header site-header--sticky">
        <div className="site-header-inner">
          <div className="site-header-bar">
            <NavHashLink to="/" className="site-brand site-brand--link" end>
              <span className="site-logo" aria-hidden="true">AP</span>
              <div>
                <p className="site-eyebrow">
                  {HOTEL_INFO.city}, {HOTEL_INFO.country}
                </p>
                <p className="site-title">{HOTEL_INFO.name}</p>
              </div>
            </NavHashLink>
            <SiteNav apiOnline={apiOnline} />
          </div>
          <SystemStatus onStatusChange={setApiOnline} />
        </div>
      </header>

      <div id="main-content">{children}</div>

      <SiteFooter />
    </div>
  );
}
