package com.hotel.facade.booking.withoutfacade;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

import com.hotel.facade.booking.domain.Reservation;
import com.hotel.facade.booking.domain.ReservationStatus;
import com.hotel.facade.booking.domain.Room;
import com.hotel.facade.booking.domain.RoomType;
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
import java.time.LocalDate;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * Demuestra que sin Facade las pruebas también requieren mockear los mismos 6 subsistemas,
 * pero el código cliente queda más acoplado y repetido en varios puntos de la app.
 */
@ExtendWith(MockitoExtension.class)
class LegacyBookingOrchestratorTest {

    @Mock
    private GuestValidationService guestValidationService;
    @Mock
    private RoomAvailabilityService roomAvailabilityService;
    @Mock
    private PricingService pricingService;
    @Mock
    private PaymentService paymentService;
    @Mock
    private ReservationPersistenceService reservationPersistenceService;
    @Mock
    private NotificationService notificationService;
    @Mock
    private BookingResponseMapper bookingResponseMapper;

    @InjectMocks
    private LegacyBookingOrchestrator legacyBookingOrchestrator;

    @Test
    void createBooking_requiresAllSubsystemMocks() {
        BookingRequest request = BookingRequest.builder()
                .roomNumber("201")
                .guestName("María López")
                .guestEmail("maria@example.com")
                .checkIn(LocalDate.now().plusDays(2))
                .checkOut(LocalDate.now().plusDays(4))
                .build();

        Room room = Room.builder().roomNumber("201").type(RoomType.DELUXE).active(true).build();
        Reservation reservation = Reservation.builder().id(5L).status(ReservationStatus.CONFIRMED).build();

        when(roomAvailabilityService.findActiveRoom("201")).thenReturn(room);
        when(pricingService.calculateTotal(room, request.getCheckIn(), request.getCheckOut()))
                .thenReturn(new BigDecimal("300.00"));
        when(paymentService.processPayment("maria@example.com", new BigDecimal("300.00")))
                .thenReturn("PAY-XYZ");
        when(reservationPersistenceService.saveConfirmedReservation(request, new BigDecimal("300.00"), "PAY-XYZ"))
                .thenReturn(reservation);
        when(notificationService.sendBookingConfirmation(reservation)).thenReturn("ok");
        when(bookingResponseMapper.toResponse(reservation, "ok"))
                .thenReturn(BookingResponse.builder().reservationId(5L).build());

        BookingResponse response = legacyBookingOrchestrator.createBooking(request);

        assertEquals(5L, response.getReservationId());
    }
}
