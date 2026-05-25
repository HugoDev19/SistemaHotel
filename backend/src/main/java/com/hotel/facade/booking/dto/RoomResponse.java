package com.hotel.facade.booking.dto;

import com.hotel.facade.booking.domain.RoomType;
import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RoomResponse {

    private Long id;
    private String roomNumber;
    private RoomType type;
    private String typeLabel;
    private String displayName;
    private String description;
    private String imageKey;
    private BigDecimal pricePerNight;
    private int maxGuests;
    private String amenities;
    private boolean active;
}
