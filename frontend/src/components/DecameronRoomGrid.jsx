import { useEffect, useMemo, useState } from 'react';
import RoomImage from './RoomImage';
import { formatCurrency } from '../utils/format';
import RoomSkeleton from './RoomSkeleton';

export default function DecameronRoomGrid({
  rooms,
  loading,
  error,
  selectedRoom,
  onReserve,
  onRetry,
}) {
  const [filterType, setFilterType] = useState('ALL');
  const [sort, setSort] = useState('price-asc');
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return undefined;
    function onKey(e) {
      if (e.key === 'Escape') setLightbox(null);
    }
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox]);

  const filtered = useMemo(() => {
    let list = [...rooms];
    if (filterType !== 'ALL') {
      list = list.filter((r) => r.type === filterType);
    }
    if (sort === 'price-asc') {
      list.sort((a, b) => Number(a.pricePerNight) - Number(b.pricePerNight));
    } else if (sort === 'price-desc') {
      list.sort((a, b) => Number(b.pricePerNight) - Number(a.pricePerNight));
    } else {
      list.sort((a, b) => a.roomNumber.localeCompare(b.roomNumber));
    }
    return list;
  }, [rooms, filterType, sort]);

  if (loading) {
    return <RoomSkeleton count={4} variant="decameron" />;
  }

  if (error) {
    return (
      <div className="empty-state empty-state--error">
        <p className="empty-state-title">No se cargó el catálogo</p>
        <p>{error}</p>
        <button type="button" className="btn btn-primary btn-primary--facade" onClick={onRetry}>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="decameron-catalog">
      <div className="decameron-toolbar">
        <div className="decameron-filters">
          <label>
            Tipo
            <select className="input" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="ALL">Todas</option>
              <option value="STANDARD">Estándar</option>
              <option value="DELUXE">Deluxe</option>
              <option value="SUITE">Suite</option>
            </select>
          </label>
          <label>
            Ordenar
            <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="price-asc">Menor precio</option>
              <option value="price-desc">Mayor precio</option>
              <option value="room">Número</option>
            </select>
          </label>
        </div>
        <p className="decameron-count">{filtered.length} habitación(es) disponible(s)</p>
      </div>

      <div className="decameron-grid">
        {filtered.map((room) => {
          const selected = selectedRoom === room.roomNumber;
          return (
            <article key={room.roomNumber} className={`decameron-card${selected ? ' decameron-card--selected' : ''}`}>
              <RoomImage
                imageKey={room.imageKey}
                displayName={room.displayName}
                roomNumber={room.roomNumber}
                variant="decameron"
                className="decameron-card-img"
              >
                <span className="decameron-card-badge">{room.typeLabel}</span>
                {room.maxGuests > 0 && (
                  <span className="decameron-card-guests">Hasta {room.maxGuests} pers.</span>
                )}
                <button
                  type="button"
                  className="decameron-card-zoom"
                  aria-label={`Ver foto de ${room.displayName}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightbox(room);
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M15 3h6v6M14 10l7-7M9 21H3v-6M10 14l-7 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </RoomImage>
              <div className="decameron-card-body">
                <p className="decameron-card-code">Código {room.roomNumber}</p>
                <h3 className="decameron-card-title">{room.displayName}</h3>
                <p className="decameron-card-desc">{room.description}</p>
                <p className="decameron-card-amenities">{room.amenities}</p>
                <div className="decameron-card-footer">
                  <div>
                    <span className="decameron-price-label">Desde</span>
                    <p className="decameron-price">{formatCurrency(room.pricePerNight)}</p>
                    <span className="decameron-price-note">/ noche + IVA 19%</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-decameron-search btn-decameron-reserve"
                  onClick={() => onReserve(room)}
                >
                  {selected ? 'Continuar reserva →' : 'Reservar ahora →'}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="decameron-empty">No hay habitaciones con ese filtro.</p>
      )}

      {lightbox && (
        <div
          className="room-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.displayName}
          onClick={() => setLightbox(null)}
          onKeyDown={(e) => e.key === 'Escape' && setLightbox(null)}
        >
          <button type="button" className="room-lightbox-close" onClick={() => setLightbox(null)}>
            Cerrar
          </button>
          <figure className="room-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <RoomImage
              imageKey={lightbox.imageKey}
              displayName={lightbox.displayName}
              roomNumber={lightbox.roomNumber}
              variant="lightbox"
            />
            <figcaption>
              <strong>{lightbox.displayName}</strong>
              <span>Hab. {lightbox.roomNumber} · {lightbox.typeLabel}</span>
              <button
                type="button"
                className="btn btn-decameron-search"
                style={{ marginTop: '0.75rem' }}
                onClick={() => {
                  setLightbox(null);
                  onReserve(lightbox);
                }}
              >
                Reservar esta habitación →
              </button>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
