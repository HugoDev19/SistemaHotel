import { useEffect, useState } from 'react';
import { fetchRooms } from '../api/bookingApi';
import RoomImage from './RoomImage';
import { formatCurrency } from '../utils/format';
import RoomSkeleton from './RoomSkeleton';

export default function RoomCatalog({ selectedRoom, onReserve, preview = false }) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchRooms();
        if (!cancelled) setRooms(data);
      } catch {
        if (!cancelled) setError('No pudimos cargar las habitaciones. Verifique que el servidor esté activo.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <section className="room-catalog" aria-busy="true" aria-label="Cargando habitaciones">
        {!preview && (
          <header className="section-head">
            <p className="section-eyebrow">Nuestras habitaciones</p>
            <h2 className="section-title">Elija su experiencia</h2>
          </header>
        )}
        <RoomSkeleton count={preview ? 3 : 4} />
      </section>
    );
  }

  if (error) {
    return (
      <section className="room-catalog">
        <div className="empty-state empty-state--error" role="alert">
          <p className="empty-state-title">Sin conexión al catálogo</p>
          <p>{error}</p>
        </div>
      </section>
    );
  }

  const displayRooms = preview ? rooms.slice(0, 3) : rooms;

  return (
    <section className="room-catalog" aria-labelledby={preview ? undefined : 'rooms-heading'}>
      {!preview && (
        <header className="section-head">
          <p className="section-eyebrow">Nuestras habitaciones</p>
          <h2 id="rooms-heading" className="section-title">Elija su experiencia</h2>
          <p className="section-desc">
            Tarifas por noche en COP. El IVA del 19% se calcula al confirmar la reserva.
          </p>
        </header>
      )}

      <div className={`room-grid${preview ? ' room-grid--preview' : ''}`}>
        {displayRooms.map((room) => {
          const isSelected = selectedRoom === room.roomNumber;
          return (
            <article
              key={room.roomNumber}
              className={`room-card${isSelected ? ' room-card--selected' : ''}`}
            >
              <RoomImage
                imageKey={room.imageKey}
                displayName={room.displayName}
                roomNumber={room.roomNumber}
                variant="catalog"
                className="room-card-visual"
              >
                <span className="room-card-type">{room.typeLabel}</span>
                <span className="room-card-number">Hab. {room.roomNumber}</span>
                {isSelected && <span className="room-card-selected-badge">Su elección</span>}
              </RoomImage>
              <div className="room-card-body">
                <h3 className="room-card-name">{room.displayName}</h3>
                <p className="room-card-desc">{room.description}</p>
                <p className="room-card-amenities">{room.amenities}</p>
                <ul className="room-card-meta">
                  <li>Hasta {room.maxGuests} huéspedes</li>
                  <li>Desde {formatCurrency(room.pricePerNight)}/noche</li>
                </ul>
                <button
                  type="button"
                  className={`btn btn-room btn-room--reserve${isSelected ? ' btn-room--active' : ''}`}
                  onClick={() => onReserve(room)}
                >
                  {isSelected ? 'Continuar reserva →' : 'Reservar ahora →'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
