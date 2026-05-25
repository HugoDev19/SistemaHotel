package com.hotel.facade.booking.subsystem;

import com.hotel.facade.booking.domain.Room;
import com.hotel.facade.booking.domain.RoomType;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import org.springframework.stereotype.Service;

/**
 * Subsistema 3: cálculo de tarifas, impuestos y promociones.
 */
@Service
public class PricingService {

    private static final BigDecimal TAX_RATE = new BigDecimal("0.19");
    private static final int MIN_NIGHTS_FOR_DISCOUNT = 3;
    private static final BigDecimal LONG_STAY_DISCOUNT = new BigDecimal("0.10");

    public BigDecimal calculateTotal(Room room, LocalDate checkIn, LocalDate checkOut) {
        long nights = java.time.temporal.ChronoUnit.DAYS.between(checkIn, checkOut);
        if (nights <= 0) {
            throw new IllegalArgumentException("El número de noches debe ser mayor a cero");
        }
        BigDecimal subtotal = BigDecimal.valueOf(room.getType().getBasePricePerNight())
                .multiply(BigDecimal.valueOf(nights));
        subtotal = applySeasonalAdjustment(subtotal, room.getType());
        subtotal = applyLongStayDiscount(subtotal, nights);
        BigDecimal tax = subtotal.multiply(TAX_RATE);
        return subtotal.add(tax).setScale(2, RoundingMode.HALF_UP);
    }

    private BigDecimal applySeasonalAdjustment(BigDecimal amount, RoomType type) {
        if (type == RoomType.SUITE) {
            return amount.multiply(new BigDecimal("1.05"));
        }
        return amount;
    }

    private BigDecimal applyLongStayDiscount(BigDecimal amount, long nights) {
        if (nights >= MIN_NIGHTS_FOR_DISCOUNT) {
            return amount.multiply(BigDecimal.ONE.subtract(LONG_STAY_DISCOUNT));
        }
        return amount;
    }
}
