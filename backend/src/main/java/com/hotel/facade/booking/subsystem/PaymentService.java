package com.hotel.facade.booking.subsystem;

import com.hotel.facade.booking.exception.BookingException;
import java.math.BigDecimal;
import java.util.UUID;
import org.springframework.stereotype.Service;

/**
 * Subsistema 4: procesamiento simulado de pagos.
 */
@Service
public class PaymentService {

    /** Tarifas del hotel en COP: una suite de varias noches puede superar millones de pesos. */
    private static final BigDecimal MAX_ONLINE_AMOUNT_COP = new BigDecimal("50000000");

    public String processPayment(String guestEmail, BigDecimal amount) {
        if (amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new BookingException("El monto del pago debe ser mayor a cero");
        }
        if (amount.compareTo(MAX_ONLINE_AMOUNT_COP) > 0) {
            throw new BookingException(
                    "El monto excede el límite de pago en línea (máx. $50.000.000 COP). "
                            + "Contacte recepción para reservas de mayor valor.");
        }
        if (guestEmail == null || !guestEmail.contains("@")) {
            throw new BookingException("Email inválido para procesar el pago");
        }
        return "PAY-" + UUID.randomUUID().toString().substring(0, 12).toUpperCase();
    }
}
