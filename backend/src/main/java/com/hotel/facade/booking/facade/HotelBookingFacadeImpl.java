package com.hotel.facade.booking.facade;

import com.hotel.facade.booking.domain.Reservation;
import com.hotel.facade.booking.domain.Room;
import com.hotel.facade.booking.dto.BookingRequest;
import com.hotel.facade.booking.dto.BookingResponse;
import com.hotel.facade.booking.dto.RoomAvailabilityResponse;
import com.hotel.facade.booking.subsystem.GuestValidationService;
import com.hotel.facade.booking.subsystem.NotificationService;
import com.hotel.facade.booking.subsystem.PaymentService;
import com.hotel.facade.booking.subsystem.PricingService;
import com.hotel.facade.booking.subsystem.ReservationPersistenceService;
import com.hotel.facade.booking.subsystem.RoomAvailabilityService;
import java.math.BigDecimal;
import java.time.LocalDate;
import lombok.RequiredArgsConstructor;
import java.util.List;
import java.util.stream.Collectors;
import com.hotel.facade.booking.domain.Reservation;
import com.hotel.facade.booking.repository.ReservationRepository;
import org.springframework.stereotype.Service;

/**
 * Implementación del patrón Facade — punto único de entrada al subsistema complejo.
 *
 * Paso a paso del flujo encapsulado:
 * 1. Validar huésped y fechas
 * 2. Verificar habitación y disponibilidad
 * 3. Calcular precio total
 * 4. Procesar pago
 * 5. Persistir reserva confirmada
 * 6. Enviar notificación de confirmación
 */
@Service
@RequiredArgsConstructor
public class HotelBookingFacadeImpl implements HotelBookingFacade {

    private final ReservationRepository reservationRepository;

    private final GuestValidationService guestValidationService;
    private final RoomAvailabilityService roomAvailabilityService;
    private final PricingService pricingService;
    private final PaymentService paymentService;
    private final ReservationPersistenceService reservationPersistenceService;
    private final NotificationService notificationService;
    private final BookingResponseMapper bookingResponseMapper;

    @Override
    public BookingResponse bookRoom(BookingRequest request) {
        guestValidationService.validateGuestAndDates(request);

        Room room = roomAvailabilityService.findActiveRoom(request.getRoomNumber());
        roomAvailabilityService.ensureRoomIsAvailable(
                request.getRoomNumber(), request.getCheckIn(), request.getCheckOut());

        BigDecimal total = pricingService.calculateTotal(room, request.getCheckIn(), request.getCheckOut());
        String paymentRef = paymentService.processPayment(request.getGuestEmail(), total);

        Reservation reservation = reservationPersistenceService.saveConfirmedReservation(
                request, total, paymentRef);

        String confirmation = notificationService.sendBookingConfirmation(reservation);

        return bookingResponseMapper.toResponse(reservation, confirmation);
    }

    @Override
    public BookingResponse getBookingById(Long reservationId) {
        Reservation reservation = reservationPersistenceService.findById(reservationId);
        return bookingResponseMapper.toResponse(reservation, "Consulta de reserva existente");
    }

    @Override
    public RoomAvailabilityResponse checkRoomAvailability(
            String roomNumber, LocalDate checkIn, LocalDate checkOut) {
        guestValidationService.validateDateRange(checkIn, checkOut);
        return roomAvailabilityService.checkAvailability(roomNumber, checkIn, checkOut);
    }

    @Override
    public List<BookingResponse> getReservationsByClientEmail(String guestEmail) {
        List<Reservation> reservations = reservationRepository.findByGuestEmailOrderByCheckInDesc(guestEmail);
        return reservations.stream()
                .map(res -> bookingResponseMapper.toResponse(res, "Reservas del cliente"))
                .collect(Collectors.toList());
    }

}
