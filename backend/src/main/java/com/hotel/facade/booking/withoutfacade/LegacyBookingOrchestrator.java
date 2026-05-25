package com.hotel.facade.booking.withoutfacade;

import com.hotel.facade.booking.domain.Reservation;
import com.hotel.facade.booking.domain.Room;
import com.hotel.facade.booking.dto.BookingRequest;
import com.hotel.facade.booking.dto.BookingResponse;
import com.hotel.facade.booking.facade.BookingResponseMapper;
import com.hotel.facade.booking.subsystem.GuestValidationService;
import com.hotel.facade.booking.subsystem.NotificationService;
import com.hotel.facade.booking.subsystem.PaymentService;
import com.hotel.facade.booking.subsystem.PricingService;
import com.hotel.facade.booking.subsystem.ReservationPersistenceService;
import com.hotel.facade.booking.subsystem.RoomAvailabilityService;
import java.math.BigDecimal;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * ANTES DEL PATRÓN FACADE — Orquestador acoplado a todos los subsistemas.
 *
 * Problemas que este diseño demuestra en la exposición:
 * <ul>
 *   <li>Alto acoplamiento: el cliente (controlador) o este servicio conocen 6 subsistemas.</li>
 *   <li>Violación de SRP: concentra la secuencia completa de reserva en un solo lugar repetible.</li>
 *   <li>Difícil de mantener: cualquier cambio en el flujo obliga a tocar múltiples inyecciones.</li>
 *   <li>Difícil de testear: hay que mockear todos los subsistemas en cada prueba del flujo.</li>
 *   <li>Sin interfaz unificada: no existe un punto único de entrada al subsistema complejo.</li>
 * </ul>
 *
 * La implementación con {@link com.hotel.facade.booking.facade.HotelBookingFacade}
 * resuelve estos problemas ofreciendo una API simplificada.
 */
@Service
@RequiredArgsConstructor
public class LegacyBookingOrchestrator {

    private final GuestValidationService guestValidationService;
    private final RoomAvailabilityService roomAvailabilityService;
    private final PricingService pricingService;
    private final PaymentService paymentService;
    private final ReservationPersistenceService reservationPersistenceService;
    private final NotificationService notificationService;
    private final BookingResponseMapper bookingResponseMapper;

    /**
     * Mismo flujo de negocio que la fachada, pero expuesto sin abstracción Facade.
     * Duplicación intencional para comparar en la exposición académica.
     */
    public BookingResponse createBooking(BookingRequest request) {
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
}
