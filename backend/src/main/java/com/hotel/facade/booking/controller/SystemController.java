package com.hotel.facade.booking.controller;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/system")
public class SystemController {

    @GetMapping("/status")
    public ResponseEntity<Map<String, Object>> status() {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", "UP");
        body.put("service", "hotel-facade-booking-backend");
        body.put("timestamp", Instant.now().toString());
        body.put("documentation", "/swagger-ui.html");
        body.put("health", "/actuator/health");
        body.put("endpoints", Map.of(
                "rooms", "GET /api/v1/rooms",
                "bookingsFacade", "POST /api/v1/bookings",
                "bookingsLegacy", "POST /api/v1/legacy/bookings",
                "availability", "GET /api/v1/bookings/availability"));
        return ResponseEntity.ok(body);
    }
}
