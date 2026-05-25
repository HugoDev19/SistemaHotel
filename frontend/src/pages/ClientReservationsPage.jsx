import { useState } from 'react';
import './ClientReservationsPage.css';
import { getReservationsByClient } from '../api/bookingApi';
import { useEffect } from 'react';

export default function ClientReservationsPage() {
  const [email, setEmail] = useState('');
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchReservations = async () => {
    if (!email) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getReservationsByClient(email);
      setReservations(data);
    } catch (e) {
      setError('No se pudieron cargar las reservas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Optionally auto-fetch if email stored in context
  }, []);

  return (
    <div className="client-reservations page">
      <h2>Reservas por cliente</h2>
      <div className="search-bar" style={{ marginBottom: '1rem' }}>
        <input
          type="email"
          placeholder="Correo electrónico del cliente"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: '0.5rem', width: '250px' }}
        />
        <button onClick={fetchReservations} disabled={loading} style={{ marginLeft: '0.5rem' }}>
          {loading ? 'Cargando...' : 'Buscar'}
        </button>
      </div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {reservations.length > 0 ? (
        <table className="reservations-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>ID</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Habitación</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Huésped</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Check‑in</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Check‑out</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((r) => (
              <tr key={r.reservationId}>
                <td>{r.reservationId}</td>
                <td>{r.roomNumber}</td>
                <td>{r.guestName}</td>
                <td>{r.checkIn}</td>
                <td>{r.checkOut}</td>
                <td>{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No hay reservas para mostrar.</p>
      )}
    </div>
  );
}
