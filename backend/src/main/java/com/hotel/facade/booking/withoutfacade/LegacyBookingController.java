package com.hotel.facade.booking.withoutfacade;

import com.hotel.facade.booking.dto.BookingRequest;
import com.hotel.facade.booking.dto.BookingResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Endpoint de comparación académica: reserva SIN usar {@code HotelBookingFacade}.
 * El controlador depende del orquestador legacy que conoce todos los subsistemas.
 */
@RestController
@RequestMapping("/api/v1/legacy/bookings")
@RequiredArgsConstructor
@Tag(name = "Reservas (Legacy)", description = "Comparación académica sin Facade en el controlador")
public class LegacyBookingController {

    private final LegacyBookingOrchestrator legacyBookingOrchestrator;

    @Operation(summary = "Crear reserva (legacy)", description = "Mismo flujo vía LegacyBookingOrchestrator")
    @PostMapping
    public ResponseEntity<BookingResponse> createBooking(@Valid @RequestBody BookingRequest request) {
        BookingResponse response = legacyBookingOrchestrator.createBooking(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
