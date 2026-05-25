package com.hotel.facade.booking.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.servers.Server;
import java.util.List;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI hotelBookingOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Hotel Andino Plaza — API de Reservas (Colombia)")
                        .description("""
                                Sistema de reservas hoteleras en Colombia (COP, IVA 19%%).
                                Patrón Facade: /bookings vs legacy: /legacy/bookings.
                                """)
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Hotel Facade Booking System")
                                .email("reservas@grandplaza.demo")))
                .servers(List.of(
                        new Server().url("http://localhost:8080").description("Desarrollo local")));
    }
}
