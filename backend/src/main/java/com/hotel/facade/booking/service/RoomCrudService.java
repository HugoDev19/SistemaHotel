package com.hotel.facade.booking.service;

import com.hotel.facade.booking.domain.Room;
import com.hotel.facade.booking.dto.RoomRequest;
import com.hotel.facade.booking.dto.RoomResponse;
import com.hotel.facade.booking.exception.BookingException;
import com.hotel.facade.booking.exception.ResourceNotFoundException;
import com.hotel.facade.booking.repository.ReservationRepository;
import com.hotel.facade.booking.repository.RoomRepository;
import java.util.Comparator;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class RoomCrudService {

    private final RoomRepository roomRepository;
    private final ReservationRepository reservationRepository;
    private final RoomMapper roomMapper;

    public List<RoomResponse> listActiveRooms() {
        return roomRepository.findAll().stream()
                .filter(Room::isActive)
                .sorted(Comparator.comparing(Room::getRoomNumber))
                .map(roomMapper::toResponse)
                .toList();
    }

    public List<RoomResponse> listAllRooms() {
        return roomRepository.findAll().stream()
                .sorted(Comparator.comparing(Room::getRoomNumber))
                .map(roomMapper::toResponse)
                .toList();
    }

    public RoomResponse getByRoomNumber(String roomNumber) {
        Room room = roomRepository.findByRoomNumber(roomNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Habitación no encontrada: " + roomNumber));
        return roomMapper.toResponse(room);
    }

    @Transactional
    public RoomResponse create(RoomRequest request) {
        if (roomRepository.findByRoomNumber(request.getRoomNumber().trim()).isPresent()) {
            throw new BookingException("Ya existe la habitación " + request.getRoomNumber());
        }
        Room room = Room.builder()
                .roomNumber(request.getRoomNumber().trim())
                .type(request.getType())
                .displayName(request.getDisplayName().trim())
                .description(request.getDescription().trim())
                .imageKey(request.getImageKey().trim())
                .active(request.isActive())
                .build();
        return roomMapper.toResponse(roomRepository.save(room));
    }

    @Transactional
    public RoomResponse update(String roomNumber, RoomRequest request) {
        Room room = roomRepository.findByRoomNumber(roomNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Habitación no encontrada: " + roomNumber));

        String newNumber = request.getRoomNumber().trim();
        if (!newNumber.equals(roomNumber)) {
            roomRepository.findByRoomNumber(newNumber).ifPresent(existing -> {
                throw new BookingException("El número " + newNumber + " ya está en uso");
            });
        }

        room.setRoomNumber(newNumber);
        room.setType(request.getType());
        room.setDisplayName(request.getDisplayName().trim());
        room.setDescription(request.getDescription().trim());
        room.setImageKey(request.getImageKey().trim());
        room.setActive(request.isActive());

        return roomMapper.toResponse(roomRepository.save(room));
    }

    @Transactional
    public void delete(String roomNumber) {
        Room room = roomRepository.findByRoomNumber(roomNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Habitación no encontrada: " + roomNumber));

        if (reservationRepository.existsByRoomNumber(roomNumber)) {
            room.setActive(false);
            roomRepository.save(room);
            return;
        }
        roomRepository.delete(room);
    }
}
