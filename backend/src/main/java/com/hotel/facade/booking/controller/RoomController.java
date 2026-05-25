package com.hotel.facade.booking.controller;

import com.hotel.facade.booking.dto.RoomRequest;
import com.hotel.facade.booking.dto.RoomResponse;
import com.hotel.facade.booking.service.RoomCrudService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/rooms")
@RequiredArgsConstructor
@Tag(name = "Habitaciones", description = "Catálogo público y CRUD de habitaciones")
public class RoomController {

    private final RoomCrudService roomCrudService;

    @Operation(summary = "Catálogo público (solo activas)")
    @GetMapping
    public ResponseEntity<List<RoomResponse>> listActiveRooms() {
        return ResponseEntity.ok(roomCrudService.listActiveRooms());
    }

    @Operation(summary = "Listar todas (administración)")
    @GetMapping("/manage")
    public ResponseEntity<List<RoomResponse>> listAllRooms() {
        return ResponseEntity.ok(roomCrudService.listAllRooms());
    }

    @Operation(summary = "Detalle de habitación")
    @GetMapping("/{roomNumber}")
    public ResponseEntity<RoomResponse> getRoom(@PathVariable String roomNumber) {
        return ResponseEntity.ok(roomCrudService.getByRoomNumber(roomNumber));
    }

    @Operation(summary = "Crear habitación")
    @PostMapping
    public ResponseEntity<RoomResponse> createRoom(@Valid @RequestBody RoomRequest request) {
        RoomResponse created = roomCrudService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @Operation(summary = "Actualizar habitación")
    @PutMapping("/{roomNumber}")
    public ResponseEntity<RoomResponse> updateRoom(
            @PathVariable String roomNumber,
            @Valid @RequestBody RoomRequest request) {
        return ResponseEntity.ok(roomCrudService.update(roomNumber, request));
    }

    @Operation(summary = "Eliminar habitación (o desactivar si tiene reservas)")
    @DeleteMapping("/{roomNumber}")
    public ResponseEntity<Void> deleteRoom(@PathVariable String roomNumber) {
        roomCrudService.delete(roomNumber);
        return ResponseEntity.noContent().build();
    }
}
