import { NavHashLink } from '../context/RouteContext';
import RoomImage from './RoomImage';
import { formatCurrency } from '../utils/format';

export default function SelectedRoomBanner({ room }) {
  if (!room) return null;

  return (
    <section className="selected-room-banner" aria-label="Habitación seleccionada">
      <RoomImage
        imageKey={room.imageKey}
        displayName={room.displayName}
        roomNumber={room.roomNumber}
        variant="banner"
        className="selected-room-banner__img"
      />
      <div className="selected-room-banner__info">
        <p className="selected-room-banner__eyebrow">Su selección</p>
        <h2 className="selected-room-banner__title">{room.displayName}</h2>
        <p className="selected-room-banner__meta">
          Hab. {room.roomNumber} · {room.typeLabel} · desde {formatCurrency(room.pricePerNight)}/noche
        </p>
        <NavHashLink to="/habitaciones" className="selected-room-banner__change">
          Cambiar habitación
        </NavHashLink>
      </div>
    </section>
  );
}
