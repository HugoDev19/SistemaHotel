import { useState } from 'react';
import { useBooking } from '../context/BookingContext';
import { defaultCheckIn, defaultCheckOut } from '../utils/dates';

export default function RoomSearchBar({ onSearch }) {
  const { searchDates } = useBooking();
  const [checkIn, setCheckIn] = useState(searchDates.checkIn || defaultCheckIn());
  const [checkOut, setCheckOut] = useState(searchDates.checkOut || defaultCheckOut());
  const [guests, setGuests] = useState(searchDates.guests || 2);

  function handleSubmit(e) {
    e.preventDefault();
    onSearch?.({ checkIn, checkOut, guests });
  }

  return (
    <form className="decameron-search" onSubmit={handleSubmit}>
      <div className="decameron-search-inner">
        <label>
          Entrada
          <input type="date" className="input" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
        </label>
        <label>
          Salida
          <input type="date" className="input" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
        </label>
        <label>
          Huéspedes
          <select className="input" value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
          </select>
        </label>
        <button type="submit" className="btn btn-decameron-search">
          Guardar fechas
        </button>
      </div>
      <p className="decameron-search-hint">
        Guarde sus fechas y luego pulse <strong>Reservar ahora</strong> en la habitación elegida.
      </p>
    </form>
  );
}
