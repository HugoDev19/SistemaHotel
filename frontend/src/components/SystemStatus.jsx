import { useEffect, useState } from 'react';
import { fetchSystemStatus } from '../api/bookingApi';

/** Solo muestra alerta cuando el backend no está disponible (UX menos ruidosa). */
export default function SystemStatus({ onStatusChange }) {
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        await fetchSystemStatus();
        if (!cancelled) {
          setError(false);
          onStatusChange?.(true);
        }
      } catch {
        if (!cancelled) {
          setError(true);
          onStatusChange?.(false);
        }
      }
    }

    load();
    const interval = window.setInterval(load, 30000);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [onStatusChange]);

  if (!error) return null;

  return (
    <aside className="system-banner system-banner--offline" role="alert">
      <strong>Servicio de reservas no disponible</strong>
      <p>
        Inicie el servidor: <code>cd backend</code> → <code>mvn spring-boot:run</code>
      </p>
    </aside>
  );
}
