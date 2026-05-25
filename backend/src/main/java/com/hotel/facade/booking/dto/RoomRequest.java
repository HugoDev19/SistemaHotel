package com.hotel.facade.booking.dto;

import com.hotel.facade.booking.domain.RoomType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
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
public class RoomRequest {

    @NotBlank(message = "El número de habitación es obligatorio")
    @Size(max = 20, message = "Máximo 20 caracteres")
    private String roomNumber;

    @NotNull(message = "El tipo de habitación es obligatorio")
    private RoomType type;

    @NotBlank(message = "El nombre visible es obligatorio")
    @Size(max = 120)
    private String displayName;

    @NotBlank(message = "La descripción es obligatoria")
    @Size(max = 500)
    private String description;

    @NotBlank(message = "La clave de imagen es obligatoria")
    @Size(max = 40)
    private String imageKey;

    private boolean active = true;
}
