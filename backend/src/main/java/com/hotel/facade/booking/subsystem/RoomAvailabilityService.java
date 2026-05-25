package com.hotel.facade.booking.subsystem;

import com.hotel.facade.booking.domain.ReservationStatus;
import com.hotel.facade.booking.domain.Room;
import com.hotel.facade.booking.dto.RoomAvailabilityResponse;
import com.hotel.facade.booking.exception.BookingException;
import com.hotel.facade.booking.exception.ResourceNotFoundException;
import com.hotel.facade.booking.repository.ReservationRepository;
import com.hotel.facade.booking.repository.RoomRepository;
import java.time.LocalDate;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * Subsistema 2: consulta de habitaciones y verificación de disponibilidad.
 */
@Service
@RequiredArgsConstructor
public class RoomAvailabilityService {

    private final RoomRepository roomRepository;
    private final ReservationRepository reservationRepository;

    public Room findActiveRoom(String roomNumber) {
        return roomRepository.findByRoomNumberAndActiveTrue(roomNumber)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Habitación no encontrada o inactiva: " + roomNumber));
    }

    public void ensureRoomIsAvailable(String roomNumber, LocalDate checkIn, LocalDate checkOut) {
        boolean overlapping = reservationRepository.existsOverlappingReservation(
                roomNumber, checkIn, checkOut, ReservationStatus.CONFIRMED);
        if (overlapping) {
            throw new BookingException("La habitación " + roomNumber + " no está disponible en las fechas solicitadas");
        }
    }

    public RoomAvailabilityResponse checkAvailability(String roomNumber, LocalDate checkIn, LocalDate checkOut) {
        Room room = findActiveRoom(roomNumber);
        boolean available = !reservationRepository.existsOverlappingReservation(
                roomNumber, checkIn, checkOut, ReservationStatus.CONFIRMED);
        return RoomAvailabilityResponse.builder()
                .roomNumber(room.getRoomNumber())
                .type(room.getType())
                .available(available)
                .message(available ? "Habitación disponible" : "Habitación ocupada en el rango indicado")
                .build();
    }
}
