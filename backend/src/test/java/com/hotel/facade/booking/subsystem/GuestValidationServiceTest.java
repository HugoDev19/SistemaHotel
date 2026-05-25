package com.hotel.facade.booking.subsystem;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import com.hotel.facade.booking.dto.BookingRequest;
import com.hotel.facade.booking.exception.BookingException;
import java.time.LocalDate;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class GuestValidationServiceTest {

    private GuestValidationService guestValidationService;

    @BeforeEach
    void setUp() {
        guestValidationService = new GuestValidationService();
    }

    @Test
    void validateGuestAndDates_shouldPassWithValidRequest() {
        BookingRequest request = validRequest();
        assertDoesNotThrow(() -> guestValidationService.validateGuestAndDates(request));
    }

    @Test
    void validateGuestAndDates_shouldFailWhenCheckOutIsNotAfterCheckIn() {
        BookingRequest request = validRequest();
        request.setCheckOut(request.getCheckIn());
        assertThrows(BookingException.class, () -> guestValidationService.validateGuestAndDates(request));
    }

    @Test
    void validateGuestAndDates_shouldFailWhenGuestNameIsTooShort() {
        BookingRequest request = validRequest();
        request.setGuestName("Al");
        assertThrows(BookingException.class, () -> guestValidationService.validateGuestAndDates(request));
    }

    @Test
    void calculateNights_shouldReturnCorrectValue() {
        LocalDate checkIn = LocalDate.of(2026, 6, 1);
        LocalDate checkOut = LocalDate.of(2026, 6, 4);
        assertEquals(3, guestValidationService.calculateNights(checkIn, checkOut));
    }

    private BookingRequest validRequest() {
        return BookingRequest.builder()
                .roomNumber("101")
                .guestName("Ana García")
                .guestEmail("ana@example.com")
                .checkIn(LocalDate.now().plusDays(1))
                .checkOut(LocalDate.now().plusDays(3))
                .build();
    }
}
