package com.hotel.facade.booking.subsystem;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.hotel.facade.booking.exception.BookingException;
import java.math.BigDecimal;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class PaymentServiceTest {

    private PaymentService paymentService;

    @BeforeEach
    void setUp() {
        paymentService = new PaymentService();
    }

    @Test
    void acceptsTypicalCopBookingTotal() {
        // 3 noches estándar ~320k + IVA ≈ 1.1M COP
        BigDecimal total = new BigDecimal("1142400.00");
        String ref = assertDoesNotThrow(
                () -> paymentService.processPayment("huesped@ejemplo.co", total));
        assertTrue(ref.startsWith("PAY-"));
    }

    @Test
    void rejectsAmountAboveCopLimit() {
        assertThrows(
                BookingException.class,
                () -> paymentService.processPayment("huesped@ejemplo.co", new BigDecimal("50000001")));
    }
}
