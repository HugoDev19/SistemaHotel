package com.hotel.facade.booking.subsystem;

import com.hotel.facade.booking.domain.Reservation;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

/**
 * Subsistema 6: envío de confirmaciones (simulado vía log para fines académicos).
 */
@Service
@Slf4j
public class NotificationService {

    public String sendBookingConfirmation(Reservation reservation) {
        String message = String.format(
                "Confirmación enviada a %s: reserva #%d, habitación %s, del %s al %s, total %s",
                reservation.getGuestEmail(),
                reservation.getId(),
                reservation.getRoomNumber(),
                reservation.getCheckIn(),
                reservation.getCheckOut(),
                reservation.getTotalAmount());
        log.info("[NOTIFICACIÓN] {}", message);
        return message;
    }
}
