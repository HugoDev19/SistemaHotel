package com.hotel.facade.booking.integration;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

import com.hotel.facade.booking.dto.BookingRequest;
import com.hotel.facade.booking.dto.BookingResponse;
import com.hotel.facade.booking.facade.HotelBookingFacade;
import java.time.LocalDate;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@Transactional
class BookingIntegrationTest {

    @Autowired
    private HotelBookingFacade hotelBookingFacade;

    @Test
    void bookRoom_endToEndWithH2Database() {
        BookingRequest request = BookingRequest.builder()
                .roomNumber("101")
                .guestName("Laura Méndez")
                .guestEmail("laura@example.com")
                .checkIn(LocalDate.now().plusDays(15))
                .checkOut(LocalDate.now().plusDays(17))
                .build();

        BookingResponse response = hotelBookingFacade.bookRoom(request);

        assertNotNull(response.getReservationId());
        assertEquals("101", response.getRoomNumber());
        assertNotNull(response.getPaymentReference());
        assertNotNull(response.getConfirmationMessage());

        BookingResponse fetched = hotelBookingFacade.getBookingById(response.getReservationId());
        assertEquals(response.getReservationId(), fetched.getReservationId());
    }
}
