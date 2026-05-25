export const IMAGE_KEYS = [
  { id: 'garden', label: 'Vista jardín' },
  { id: 'family', label: 'Familiar' },
  { id: 'balcony', label: 'Balcón' },
  { id: 'suite', label: 'Suite lujo' },
  { id: 'beach', label: 'Playa / mar' },
];

export function imageClass(key) {
  return `room-img--${key || 'garden'}`;
}
