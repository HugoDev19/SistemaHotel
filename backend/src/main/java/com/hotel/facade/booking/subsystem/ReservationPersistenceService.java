package com.hotel.facade.booking.subsystem;

import com.hotel.facade.booking.domain.Reservation;
import com.hotel.facade.booking.domain.ReservationStatus;
import com.hotel.facade.booking.dto.BookingRequest;
import com.hotel.facade.booking.exception.ResourceNotFoundException;
import com.hotel.facade.booking.repository.ReservationRepository;
import java.math.BigDecimal;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * Subsistema 5: persistencia y consulta de reservas.
 */
@Service
@RequiredArgsConstructor
public class ReservationPersistenceService {

    private final ReservationRepository reservationRepository;

    public Reservation saveConfirmedReservation(BookingRequest request, BigDecimal total, String paymentReference) {
        Reservation reservation = Reservation.builder()
                .roomNumber(request.getRoomNumber())
                .guestName(request.getGuestName().trim())
                .guestEmail(request.getGuestEmail().trim().toLowerCase())
                .checkIn(request.getCheckIn())
                .checkOut(request.getCheckOut())
                .totalAmount(total)
                .paymentReference(paymentReference)
                .status(ReservationStatus.CONFIRMED)
                .build();
        return reservationRepository.save(reservation);
    }

    public Reservation findById(Long id) {
        return reservationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Reserva no encontrada con id: " + id));
    }
}
