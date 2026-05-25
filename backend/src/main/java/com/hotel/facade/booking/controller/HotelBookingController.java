package com.hotel.facade.booking.controller;

import com.hotel.facade.booking.dto.BookingRequest;
import com.hotel.facade.booking.dto.BookingResponse;
import com.hotel.facade.booking.dto.RoomAvailabilityResponse;
import java.util.List;
import com.hotel.facade.booking.facade.HotelBookingFacade;
import jakarta.validation.Valid;
import java.time.LocalDate;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * Controlador REST que usa únicamente {@link HotelBookingFacade}.
 * Demuestra el beneficio del patrón: una sola dependencia en lugar de seis subsistemas.
 */
@RestController
@RequestMapping("/api/v1/bookings")
@RequiredArgsConstructor
@Tag(name = "Reservas (Facade)", description = "Operaciones vía HotelBookingFacade — interfaz unificada")
public class HotelBookingController {

    private final HotelBookingFacade hotelBookingFacade;

    @Operation(summary = "Crear reserva", description = "Flujo completo encapsulado por la fachada")
    @PostMapping
    public ResponseEntity<BookingResponse> createBooking(@Valid @RequestBody BookingRequest request) {
        BookingResponse response = hotelBookingFacade.bookRoom(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @Operation(summary = "Consultar reserva por ID")
    @GetMapping("/{id}")
    public ResponseEntity<BookingResponse> getBooking(@PathVariable Long id) {
        return ResponseEntity.ok(hotelBookingFacade.getBookingById(id));
    }

    @Operation(summary = "Consultar disponibilidad")
        @GetMapping("/availability")
    public ResponseEntity<RoomAvailabilityResponse> checkAvailability(
            @RequestParam String roomNumber,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkIn,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOut) {
        return ResponseEntity.ok(hotelBookingFacade.checkRoomAvailability(roomNumber, checkIn, checkOut));
    }

    @Operation(summary = "Obtener reservas por email del cliente")
    @GetMapping("/by-client")
    public ResponseEntity<List<BookingResponse>> getReservationsByClientEmail(@RequestParam String email) {
        return ResponseEntity.ok(hotelBookingFacade.getReservationsByClientEmail(email));
    }

}
