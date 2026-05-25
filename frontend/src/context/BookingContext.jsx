import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { fetchRoomsCatalog } from '../api/roomApi';
import { defaultCheckIn, defaultCheckOut } from '../utils/dates';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [selectedRoom, setSelectedRoom] = useState('101');
  const [selectedRoomInfo, setSelectedRoomInfo] = useState(null);
  const [catalogRooms, setCatalogRooms] = useState([]);
  const [searchDates, setSearchDates] = useState({
    checkIn: defaultCheckIn(),
    checkOut: defaultCheckOut(),
    guests: 2,
  });
  const [focusBookingForm, setFocusBookingForm] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const rooms = await fetchRoomsCatalog();
        if (cancelled || rooms.length === 0) return;
        setCatalogRooms(rooms);
        setSelectedRoom((current) => {
          const match = rooms.find((r) => r.roomNumber === current);
          if (match) {
            setSelectedRoomInfo(match);
            return current;
          }
          setSelectedRoomInfo(rooms[0]);
          return rooms[0].roomNumber;
        });
      } catch {
        /* catálogo offline: formulario usa habitaciones por defecto */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const selectRoomForBooking = useCallback((room) => {
    if (!room) return;
    setSelectedRoom(room.roomNumber);
    setSelectedRoomInfo(room);
    setFocusBookingForm(true);
  }, []);

  const value = useMemo(
    () => ({
      selectedRoom,
      setSelectedRoom,
      selectedRoomInfo,
      setSelectedRoomInfo,
      catalogRooms,
      setCatalogRooms,
      searchDates,
      setSearchDates,
      selectRoomForBooking,
      focusBookingForm,
      setFocusBookingForm,
    }),
    [
      selectedRoom,
      selectedRoomInfo,
      catalogRooms,
      searchDates,
      selectRoomForBooking,
      focusBookingForm,
    ]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking debe usarse dentro de BookingProvider');
  return ctx;
}
