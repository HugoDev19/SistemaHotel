$root = Split-Path $PSScriptRoot -Parent
$backend = Join-Path $root "backend"
$frontend = Join-Path $root "frontend"

Write-Host "=== Grand Plaza Hotel — Desarrollo ===" -ForegroundColor Cyan
Write-Host "Backend:  $backend"
Write-Host "Frontend: $frontend"
Write-Host ""

Write-Host "Iniciando API (puerto 8080)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$backend'; mvn spring-boot:run"

Start-Sleep -Seconds 3

Write-Host "Iniciando UI (puerto 5173)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$frontend'; if (-not (Test-Path node_modules)) { npm install }; npm run dev"

Write-Host ""
Write-Host "URLs:" -ForegroundColor Yellow
Write-Host "  App:     http://localhost:5173"
Write-Host "  API:     http://localhost:8080"
Write-Host "  Swagger: http://localhost:8080/swagger-ui.html"
Write-Host "  H2:      http://localhost:8080/h2-console"
