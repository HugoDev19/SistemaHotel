package com.hotel.facade.booking.domain;

public enum RoomType {
    /** Tarifas base por noche en COP (Colombia) */
    STANDARD(320_000.0),
    DELUXE(480_000.0),
    SUITE(850_000.0);

    private final double basePricePerNight;

    RoomType(double basePricePerNight) {
        this.basePricePerNight = basePricePerNight;
    }

    public double getBasePricePerNight() {
        return basePricePerNight;
    }
}
