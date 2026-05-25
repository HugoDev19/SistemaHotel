package com.hotel.facade.booking.repository;

import com.hotel.facade.booking.domain.Reservation;
import com.hotel.facade.booking.domain.ReservationStatus;
import java.time.LocalDate;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {

    @Query("""
            SELECT CASE WHEN COUNT(r) > 0 THEN true ELSE false END
            FROM Reservation r
            WHERE r.roomNumber = :roomNumber
              AND r.status = :status
              AND r.checkIn < :checkOut
              AND r.checkOut > :checkIn
            """)
    boolean existsOverlappingReservation(
            @Param("roomNumber") String roomNumber,
            @Param("checkIn") LocalDate checkIn,
            @Param("checkOut") LocalDate checkOut,
            @Param("status") ReservationStatus status);

    List<Reservation> findByGuestEmailOrderByCheckInDesc(String guestEmail);

    boolean existsByRoomNumber(String roomNumber);
}
