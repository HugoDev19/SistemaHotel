import { formatCurrency } from '../utils/format';

export const ROOM_TYPES = [
  {
    id: 'STANDARD',
    label: 'Estándar',
    price: 320_000,
    guests: 2,
    hint: 'Viaje de negocios o parejas',
  },
  {
    id: 'DELUXE',
    label: 'Deluxe',
    price: 480_000,
    guests: 3,
    hint: 'Balcón y minibar',
  },
  {
    id: 'SUITE',
    label: 'Suite Premium',
    price: 850_000,
    guests: 4,
    hint: 'Máximo confort tipo resort',
  },
];

export function getRoomTypeInfo(typeId) {
  return ROOM_TYPES.find((t) => t.id === typeId) || ROOM_TYPES[0];
}

export function formatTypePrice(typeId) {
  return formatCurrency(getRoomTypeInfo(typeId).price);
}
