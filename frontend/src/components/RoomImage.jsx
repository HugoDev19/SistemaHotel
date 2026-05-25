import { useEffect, useState } from 'react';
import { imageClass } from '../data/imageKeys';
import {
  getRoomImageAlt,
  getRoomImageFallbackUrl,
  getRoomImageUrl,
  normalizeImageKey,
} from '../data/roomImages';

/**
 * Imagen de habitación con lazy-load, zoom al hover y degradado de respaldo.
 */
export default function RoomImage({
  imageKey,
  displayName,
  roomNumber,
  className = '',
  variant = 'card',
  children,
}) {
  const key = normalizeImageKey(imageKey);
  const [src, setSrc] = useState(() => getRoomImageUrl(key));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(getRoomImageUrl(key));
    setFailed(false);
  }, [key]);

  const alt = getRoomImageAlt({ displayName, roomNumber });

  function handleError() {
    const local = getRoomImageFallbackUrl(key);
    if (src !== local && !src.startsWith('/images/')) {
      setSrc(local);
      return;
    }
    setFailed(true);
  }

  return (
    <div
      className={`room-image room-image--${variant} ${imageClass(key)}${failed ? ' room-image--gradient-only' : ''} ${className}`.trim()}
    >
      {!failed && (
        <img
          className="room-image__photo"
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onError={handleError}
        />
      )}
      <div className="room-image__overlay" aria-hidden="true" />
      {children}
    </div>
  );
}
