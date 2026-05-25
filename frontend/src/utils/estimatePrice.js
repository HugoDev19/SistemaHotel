const NIGHTLY_COP = { STANDARD: 320000, DELUXE: 480000, SUITE: 850000 };
const TAX = 0.19;
const LONG_STAY_NIGHTS = 3;
const LONG_STAY_DISCOUNT = 0.1;

export function estimateBookingTotal(roomType, nights) {
  if (!nights || nights <= 0) return null;
  const base = NIGHTLY_COP[roomType] ?? NIGHTLY_COP.STANDARD;
  let subtotal = base * nights;
  if (roomType === 'SUITE') subtotal *= 1.05;
  if (nights >= LONG_STAY_NIGHTS) subtotal *= 1 - LONG_STAY_DISCOUNT;
  const tax = subtotal * TAX;
  return Math.round(subtotal + tax);
}
