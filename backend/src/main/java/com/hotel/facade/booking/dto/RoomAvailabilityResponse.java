package com.hotel.facade.booking.dto;

import com.hotel.facade.booking.domain.RoomType;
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
public class RoomAvailabilityResponse {

    private String roomNumber;
    private RoomType type;
    private boolean available;
    private String message;
}
