package com.hotel.facade.booking.facade;

import com.hotel.facade.booking.domain.Reservation;
import com.hotel.facade.booking.dto.BookingResponse;
import org.springframework.stereotype.Component;

@Component
public class BookingResponseMapper {

    public BookingResponse toResponse(Reservation reservation, String confirmationMessage) {
        return BookingResponse.builder()
                .reservationId(reservation.getId())
                .roomNumber(reservation.getRoomNumber())
                .guestName(reservation.getGuestName())
                .guestEmail(reservation.getGuestEmail())
                .checkIn(reservation.getCheckIn())
                .checkOut(reservation.getCheckOut())
                .totalAmount(reservation.getTotalAmount())
                .paymentReference(reservation.getPaymentReference())
                .status(reservation.getStatus())
                .confirmationMessage(confirmationMessage)
                .build();
    }
}
