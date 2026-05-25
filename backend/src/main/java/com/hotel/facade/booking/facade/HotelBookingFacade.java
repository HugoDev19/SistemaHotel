package com.hotel.facade.booking.facade;

import com.hotel.facade.booking.dto.BookingRequest;
import com.hotel.facade.booking.dto.BookingResponse;
import com.hotel.facade.booking.dto.RoomAvailabilityResponse;
import java.time.LocalDate;
import java.util.List;
/**
 * Fachada (Facade) del subsistema de reservas hoteleras.
 *
 * Proporciona una interfaz simplificada al conjunto de servicios:
 * validación, disponibilidad, precios, pagos, persistencia y notificaciones.
 *
 * Principio SOLID — Dependency Inversion: los controladores dependen de esta
 * abstracción, no de las implementaciones concretas de cada subsistema.
 */
public interface HotelBookingFacade {

    BookingResponse bookRoom(BookingRequest request);

    BookingResponse getBookingById(Long reservationId);

    RoomAvailabilityResponse checkRoomAvailability(String roomNumber, LocalDate checkIn, LocalDate checkOut);

    List<BookingResponse> getReservationsByClientEmail(String guestEmail);}
