package com.hotel.facade.booking.subsystem;

import com.hotel.facade.booking.dto.BookingRequest;
import com.hotel.facade.booking.exception.BookingException;
import java.time.LocalDate;
import org.springframework.stereotype.Service;

/**
 * Subsistema 1: validación de datos del huésped y fechas de estadía.
 * Responsabilidad única (SRP): reglas de negocio sobre el huésped y el rango de fechas.
 */
@Service
public class GuestValidationService {

    public void validateGuestAndDates(BookingRequest request) {
        if (request.getCheckOut() == null || request.getCheckIn() == null) {
            throw new BookingException("Las fechas de entrada y salida son obligatorias");
        }
        if (!request.getCheckOut().isAfter(request.getCheckIn())) {
            throw new BookingException("La fecha de salida debe ser posterior a la de entrada");
        }
        if (request.getGuestName().trim().length() < 3) {
            throw new BookingException("El nombre del huésped debe tener al menos 3 caracteres");
        }
    }

    public void validateDateRange(LocalDate checkIn, LocalDate checkOut) {
        if (checkIn == null || checkOut == null) {
            throw new BookingException("Las fechas de entrada y salida son obligatorias");
        }
        if (!checkOut.isAfter(checkIn)) {
            throw new BookingException("La fecha de salida debe ser posterior a la de entrada");
        }
    }

    public long calculateNights(LocalDate checkIn, LocalDate checkOut) {
        return java.time.temporal.ChronoUnit.DAYS.between(checkIn, checkOut);
    }
}
