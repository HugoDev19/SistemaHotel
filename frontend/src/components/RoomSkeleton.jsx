export default function RoomSkeleton({ count = 3, variant = 'catalog' }) {
  const gridClass =
    variant === 'decameron' ? 'decameron-grid decameron-grid--skeleton' : 'room-grid room-grid--skeleton';
  const cardClass = variant === 'decameron' ? 'decameron-card decameron-card--skeleton' : 'room-card room-card--skeleton';

  return (
    <div className={gridClass} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={cardClass}>
          <div className="skeleton skeleton--photo" />
          <div className="room-card-body">
            <div className="skeleton skeleton--line skeleton--lg" />
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line skeleton--short" />
            <div className="skeleton skeleton--btn" />
          </div>
        </div>
      ))}
    </div>
  );
}
