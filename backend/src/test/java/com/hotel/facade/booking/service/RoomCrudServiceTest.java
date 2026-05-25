package com.hotel.facade.booking.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hotel.facade.booking.domain.Room;
import com.hotel.facade.booking.domain.RoomType;
import com.hotel.facade.booking.dto.RoomRequest;
import com.hotel.facade.booking.exception.BookingException;
import com.hotel.facade.booking.repository.ReservationRepository;
import com.hotel.facade.booking.repository.RoomRepository;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class RoomCrudServiceTest {

    @Mock
    private RoomRepository roomRepository;
    @Mock
    private ReservationRepository reservationRepository;
    @Mock
    private RoomMapper roomMapper;

    @InjectMocks
    private RoomCrudService roomCrudService;

    @Test
    void create_shouldFailWhenRoomNumberExists() {
        when(roomRepository.findByRoomNumber("105")).thenReturn(Optional.of(new Room()));

        RoomRequest request = RoomRequest.builder()
                .roomNumber("105")
                .type(RoomType.STANDARD)
                .displayName("Test")
                .description("Desc")
                .imageKey("garden")
                .build();

        assertThrows(BookingException.class, () -> roomCrudService.create(request));
    }

    @Test
    void delete_shouldDeactivateWhenReservationsExist() {
        Room room = Room.builder().roomNumber("101").active(true).build();
        when(roomRepository.findByRoomNumber("101")).thenReturn(Optional.of(room));
        when(reservationRepository.existsByRoomNumber("101")).thenReturn(true);

        roomCrudService.delete("101");

        verify(roomRepository).save(any(Room.class));
        assertEquals(false, room.isActive());
    }
}
