import { useCallback } from 'react';
import { useBooking } from '../context/BookingContext';
import { useRoute } from '../context/RouteContext';
import { useToastContext } from '../context/ToastContext';

/** Selecciona habitación y navega a #/reservar con el formulario listo */
export function useReserveNavigation() {
  const { selectRoomForBooking } = useBooking();
  const { navigate } = useRoute();
  const { showToast } = useToastContext();

  return useCallback(
    (room) => {
      if (!room?.roomNumber) return;
      selectRoomForBooking(room);
      navigate('/reservar');
      showToast(
        'success',
        `Habitación ${room.roomNumber} seleccionada. Complete su reserva.`
      );
    },
    [selectRoomForBooking, navigate, showToast]
  );
}
