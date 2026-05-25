package com.hotel.facade.booking.facade;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hotel.facade.booking.domain.Reservation;
import com.hotel.facade.booking.domain.ReservationStatus;
import com.hotel.facade.booking.domain.Room;
import com.hotel.facade.booking.domain.RoomType;
import com.hotel.facade.booking.dto.BookingRequest;
import com.hotel.facade.booking.dto.BookingResponse;
import com.hotel.facade.booking.subsystem.GuestValidationService;
import com.hotel.facade.booking.subsystem.NotificationService;
import com.hotel.facade.booking.subsystem.PaymentService;
import com.hotel.facade.booking.subsystem.PricingService;
import com.hotel.facade.booking.subsystem.ReservationPersistenceService;
import com.hotel.facade.booking.subsystem.RoomAvailabilityService;
import java.math.BigDecimal;
import java.time.LocalDate;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class HotelBookingFacadeImplTest {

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
    private HotelBookingFacadeImpl hotelBookingFacade;

    private BookingRequest bookingRequest;
    private Room room;
    private Reservation reservation;

    @BeforeEach
    void setUp() {
        bookingRequest = BookingRequest.builder()
                .roomNumber("101")
                .guestName("Carlos Pérez")
                .guestEmail("carlos@example.com")
                .checkIn(LocalDate.now().plusDays(5))
                .checkOut(LocalDate.now().plusDays(7))
                .build();

        room = Room.builder().id(1L).roomNumber("101").type(RoomType.STANDARD).active(true).build();

        reservation = Reservation.builder()
                .id(10L)
                .roomNumber("101")
                .guestName("Carlos Pérez")
                .guestEmail("carlos@example.com")
                .checkIn(bookingRequest.getCheckIn())
                .checkOut(bookingRequest.getCheckOut())
                .totalAmount(new BigDecimal("185.60"))
                .paymentReference("PAY-ABC123")
                .status(ReservationStatus.CONFIRMED)
                .build();
    }

    @Test
    void bookRoom_shouldOrchestrateAllSubsystemsInOrder() {
        when(roomAvailabilityService.findActiveRoom("101")).thenReturn(room);
        when(pricingService.calculateTotal(eq(room), any(), any())).thenReturn(new BigDecimal("185.60"));
        when(paymentService.processPayment("carlos@example.com", new BigDecimal("185.60")))
                .thenReturn("PAY-ABC123");
        when(reservationPersistenceService.saveConfirmedReservation(
                bookingRequest, new BigDecimal("185.60"), "PAY-ABC123"))
                .thenReturn(reservation);
        when(notificationService.sendBookingConfirmation(reservation)).thenReturn("Confirmación enviada");
        when(bookingResponseMapper.toResponse(reservation, "Confirmación enviada"))
                .thenReturn(BookingResponse.builder().reservationId(10L).status(ReservationStatus.CONFIRMED).build());

        BookingResponse response = hotelBookingFacade.bookRoom(bookingRequest);

        assertNotNull(response);
        assertEquals(10L, response.getReservationId());
        verify(guestValidationService).validateGuestAndDates(bookingRequest);
        verify(roomAvailabilityService).ensureRoomIsAvailable("101", bookingRequest.getCheckIn(), bookingRequest.getCheckOut());
        verify(paymentService).processPayment("carlos@example.com", new BigDecimal("185.60"));
        verify(notificationService).sendBookingConfirmation(reservation);
    }

    @Test
    void getBookingById_shouldDelegateToPersistenceSubsystem() {
        when(reservationPersistenceService.findById(10L)).thenReturn(reservation);
        when(bookingResponseMapper.toResponse(reservation, "Consulta de reserva existente"))
                .thenReturn(BookingResponse.builder().reservationId(10L).build());

        BookingResponse response = hotelBookingFacade.getBookingById(10L);

        assertEquals(10L, response.getReservationId());
        verify(reservationPersistenceService).findById(10L);
    }
}
