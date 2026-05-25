package com.hotel.facade.booking.service;

import com.hotel.facade.booking.domain.Room;
import com.hotel.facade.booking.domain.RoomType;
import com.hotel.facade.booking.dto.RoomResponse;
import java.math.BigDecimal;
import org.springframework.stereotype.Component;

@Component
public class RoomMapper {

    public RoomResponse toResponse(Room room) {
        RoomType type = room.getType();
        return RoomResponse.builder()
                .id(room.getId())
                .roomNumber(room.getRoomNumber())
                .type(type)
                .typeLabel(typeLabel(type))
                .displayName(room.getDisplayName())
                .description(room.getDescription())
                .imageKey(room.getImageKey())
                .pricePerNight(BigDecimal.valueOf(type.getBasePricePerNight()))
                .maxGuests(maxGuests(type))
                .amenities(amenities(type))
                .active(room.isActive())
                .build();
    }

    public String typeLabel(RoomType type) {
        return switch (type) {
            case STANDARD -> "Estándar";
            case DELUXE -> "Deluxe";
            case SUITE -> "Suite Premium";
        };
    }

    public int maxGuests(RoomType type) {
        return switch (type) {
            case STANDARD -> 2;
            case DELUXE -> 3;
            case SUITE -> 4;
        };
    }

    public String amenities(RoomType type) {
        return switch (type) {
            case STANDARD -> "WiFi · TV · A/C · Baño privado";
            case DELUXE -> "WiFi · Smart TV · Minibar · Balcón · Room service";
            case SUITE -> "WiFi · Jacuzzi · Sala · Vista panorámica · Concierge";
        };
    }
}
