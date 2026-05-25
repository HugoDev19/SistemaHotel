import { useCallback, useEffect, useState } from 'react';
import DecameronRoomGrid from '../components/DecameronRoomGrid';
import RoomSearchBar from '../components/RoomSearchBar';
import { fetchRoomsCatalog, getErrorMessage } from '../api/roomApi';
import { useBooking } from '../context/BookingContext';
import { useReserveNavigation } from '../hooks/useReserveNavigation';
import { useToastContext } from '../context/ToastContext';

export default function RoomsPage() {
  const { selectedRoom, setSearchDates, setCatalogRooms } = useBooking();
  const goToReserve = useReserveNavigation();
  const { showToast } = useToastContext();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadRooms = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRoomsCatalog();
      setRooms(data);
      setCatalogRooms(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [setCatalogRooms]);

  useEffect(() => {
    loadRooms();
  }, [loadRooms]);

  function handleSearch(dates) {
    setSearchDates(dates);
    showToast('success', `Fechas guardadas: ${dates.checkIn} → ${dates.checkOut}. Elija habitación y pulse Reservar.`);
  }

  return (
    <main className="main-content page page--decameron page--client">
      <section className="decameron-page-hero" aria-labelledby="rooms-page-title">
        <div className="decameron-page-hero-bg" />
        <div className="decameron-page-hero-content">
          <p className="section-eyebrow section-eyebrow--light">Hotel Andino Plaza · Bogotá</p>
          <h1 id="rooms-page-title" className="decameron-page-hero-title">
            Nuestras habitaciones
          </h1>
          <p className="decameron-page-hero-desc">
            Elija su habitación y pulse <strong>Reservar ahora</strong> para ir directo al formulario de reserva.
          </p>
          <ul className="decameron-hero-perks">
            <li>Fotos reales</li>
            <li>Reserva en 1 clic</li>
            <li>Pago COP</li>
            <li>IVA 19% al confirmar</li>
          </ul>
        </div>
        {!loading && !error && (
          <p className="decameron-hero-count" aria-live="polite">
            <strong>{rooms.length}</strong> habitación(es) disponible(s)
          </p>
        )}
      </section>

      <RoomSearchBar onSearch={handleSearch} />

      {!loading && !error && rooms.length === 0 && (
        <div className="client-rooms-empty">
          <h2>Próximamente nuevas habitaciones</h2>
          <p>El hotel está actualizando el catálogo. Vuelva a consultar en unos minutos.</p>
        </div>
      )}

      <DecameronRoomGrid
        rooms={rooms}
        loading={loading}
        error={error}
        selectedRoom={selectedRoom}
        onReserve={goToReserve}
        onRetry={loadRooms}
      />
    </main>
  );
}
