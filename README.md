# Hotel Andino Plaza — Bogotá, Colombia

Sitio web moderno y funcional para reservas hoteleras, con backend Spring Boot (patrón **Facade**) y frontend React multipágina.

## Estructura

```
SistemaHotel/
├── backend/     API REST · COP · IVA 19% · Swagger
├── frontend/    Web Colombia · React Router · 4 páginas
├── scripts/     start-dev.ps1
└── README.md
```

## Páginas web

| Ruta | Contenido |
|------|-----------|
| `/` | Inicio, hero, habitaciones destacadas |
| `/habitaciones` | Catálogo completo |
| `/reservar` | Reserva + disponibilidad + modo académico |
| `/contacto` | Ubicación Bogotá, teléfono, WhatsApp |

## Ejecutar

```powershell
cd backend
mvn spring-boot:run

cd frontend
npm install
npm run dev
```

UI: **http://localhost:5173** · API: **http://localhost:8080** · Swagger: **http://localhost:8080/swagger-ui.html**

> Comando correcto: `mvn spring-boot:run` (no `srping-boot`).

## Colombia

- Moneda: **COP** (pesos colombianos)
- Impuesto: **IVA 19%**
- Hotel: **Hotel Andino Plaza**, Chicó Norte, Bogotá
