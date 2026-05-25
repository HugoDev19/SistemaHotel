/**
 * Fotos profesionales por tipo de habitación (imageKey del backend).
 * Rutas locales en /images/rooms/ con respaldo CDN si falla la carga.
 */
const CDN = {
  garden:
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85',
  family:
    'https://images.unsplash.com/photo-1598928500725-2fe490c68f07?auto=format&fit=crop&w=1200&q=85',
  balcony:
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
  suite:
    'https://images.unsplash.com/photo-1631049301164-daecafbae3e8?auto=format&fit=crop&w=1200&q=85',
  beach:
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=85',
};

const LOCAL = {
  garden: '/images/rooms/garden.jpg',
  family: '/images/rooms/family.jpg',
  balcony: '/images/rooms/balcony.jpg',
  suite: '/images/rooms/suite.jpg',
  beach: '/images/rooms/beach.jpg',
};

const DEFAULT_KEY = 'garden';

export function normalizeImageKey(key) {
  if (key && LOCAL[key]) return key;
  return DEFAULT_KEY;
}

/** URL principal de la foto (alta resolución) */
export function getRoomImageUrl(imageKey) {
  const k = normalizeImageKey(imageKey);
  return CDN[k];
}

/** Respaldo: archivo local si lo agregó en public/images/rooms/ */
export function getRoomImageFallbackUrl(imageKey) {
  const k = normalizeImageKey(imageKey);
  return LOCAL[k];
}

export function getRoomImageAlt(room) {
  if (!room) return 'Habitación del hotel';
  const name = room.displayName || room.roomNumber;
  return `${name} — Hotel Andino Plaza`;
}
