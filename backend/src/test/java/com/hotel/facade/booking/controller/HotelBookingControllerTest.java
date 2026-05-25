package com.hotel.facade.booking.controller;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hotel.facade.booking.domain.ReservationStatus;
import com.hotel.facade.booking.dto.BookingRequest;
import com.hotel.facade.booking.dto.BookingResponse;
import com.hotel.facade.booking.facade.HotelBookingFacade;
import java.math.BigDecimal;
import java.time.LocalDate;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(HotelBookingController.class)
class HotelBookingControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private HotelBookingFacade hotelBookingFacade;

    @Test
    void createBooking_shouldReturn201AndDelegateToFacadeOnly() throws Exception {
        BookingRequest request = BookingRequest.builder()
                .roomNumber("101")
                .guestName("Pedro Ruiz")
                .guestEmail("pedro@example.com")
                .checkIn(LocalDate.now().plusDays(10))
                .checkOut(LocalDate.now().plusDays(12))
                .build();

        BookingResponse response = BookingResponse.builder()
                .reservationId(1L)
                .roomNumber("101")
                .status(ReservationStatus.CONFIRMED)
                .totalAmount(new BigDecimal("200.00"))
                .build();

        when(hotelBookingFacade.bookRoom(any(BookingRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/bookings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.reservationId").value(1))
                .andExpect(jsonPath("$.roomNumber").value("101"));
    }

    @Test
    void getBooking_shouldReturn200() throws Exception {
        when(hotelBookingFacade.getBookingById(1L))
                .thenReturn(BookingResponse.builder().reservationId(1L).build());

        mockMvc.perform(get("/api/v1/bookings/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.reservationId").value(1));
    }
}
