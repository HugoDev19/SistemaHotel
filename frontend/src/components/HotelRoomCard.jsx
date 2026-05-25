import RoomImage from './RoomImage';
import { formatCurrency } from '../utils/format';

export default function HotelRoomCard({ room, onEdit, onDelete, onToggleActive }) {
  return (
    <article className={`hotel-room-card${!room.active ? ' hotel-room-card--off' : ''}`}>
      <RoomImage
        imageKey={room.imageKey}
        displayName={room.displayName}
        roomNumber={room.roomNumber}
        variant="manage"
        className="hotel-room-card__img"
      >
        <span className="hotel-room-card__badge">{room.typeLabel}</span>
        {!room.active && <span className="hotel-room-card__off-label">No publicada</span>}
      </RoomImage>
      <div className="hotel-room-card__body">
        <p className="hotel-room-card__code">Hab. {room.roomNumber}</p>
        <h3 className="hotel-room-card__title">{room.displayName}</h3>
        <p className="hotel-room-card__price">{formatCurrency(room.pricePerNight)} <span>/ noche</span></p>
        <div className="hotel-room-card__actions">
          <button type="button" className="btn-hotel" onClick={() => onEdit(room)}>
            Editar
          </button>
          <button type="button" className="btn-hotel btn-hotel--muted" onClick={() => onToggleActive(room)}>
            {room.active ? 'Ocultar' : 'Publicar'}
          </button>
          <button type="button" className="btn-hotel btn-hotel--danger" onClick={() => onDelete(room.roomNumber)}>
            Eliminar
          </button>
        </div>
      </div>
    </article>
  );
}
