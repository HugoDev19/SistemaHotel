package com.hotel.facade.booking.subsystem;

import static org.junit.jupiter.api.Assertions.assertTrue;

import com.hotel.facade.booking.domain.Room;
import com.hotel.facade.booking.domain.RoomType;
import java.math.BigDecimal;
import java.time.LocalDate;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class PricingServiceTest {

    private PricingService pricingService;

    @BeforeEach
    void setUp() {
        pricingService = new PricingService();
    }

    @Test
    void calculateTotal_shouldIncludeTaxAndReturnPositiveAmount() {
        Room room = Room.builder().roomNumber("101").type(RoomType.STANDARD).active(true).build();
        LocalDate checkIn = LocalDate.of(2026, 7, 1);
        LocalDate checkOut = LocalDate.of(2026, 7, 3);

        BigDecimal total = pricingService.calculateTotal(room, checkIn, checkOut);

        assertTrue(total.compareTo(BigDecimal.ZERO) > 0);
    }

    @Test
    void calculateTotal_longStayShouldBeLowerThanShortStayBeforeDiscountLogic() {
        Room room = Room.builder().roomNumber("301").type(RoomType.SUITE).active(true).build();
        LocalDate shortCheckIn = LocalDate.of(2026, 8, 1);
        LocalDate shortCheckOut = LocalDate.of(2026, 8, 2);
        LocalDate longCheckIn = LocalDate.of(2026, 8, 1);
        LocalDate longCheckOut = LocalDate.of(2026, 8, 5);

        BigDecimal oneNight = pricingService.calculateTotal(room, shortCheckIn, shortCheckOut);
        BigDecimal fourNights = pricingService.calculateTotal(room, longCheckIn, longCheckOut);

        assertTrue(fourNights.compareTo(oneNight.multiply(BigDecimal.valueOf(4))) < 0);
    }
}
