package com.hotel.facade.booking.repository;

import com.hotel.facade.booking.domain.Room;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RoomRepository extends JpaRepository<Room, Long> {

    Optional<Room> findByRoomNumberAndActiveTrue(String roomNumber);

    Optional<Room> findByRoomNumber(String roomNumber);
}
