@echo off
chcp 65001 >nul
set "SCRIPT_DIR=%~dp0"
cd /d "%SCRIPT_DIR%"

if /i "%~1"=="up" goto :up
if /i "%~1"=="start" goto :up
if /i "%~1"=="down" goto :down
if /i "%~1"=="stop" goto :down
if /i "%~1"=="restart" goto :restart
if /i "%~1"=="rebuild" goto :rebuild
if /i "%~1"=="reset" goto :reset
if /i "%~1"=="logs" goto :logs
if /i "%~1"=="status" goto :status
if /i "%~1"=="ps" goto :status
if /i "%~1"=="migrate" goto :migrate
if /i "%~1"=="seed" goto :seed
if /i "%~1"=="fresh" goto :fresh
if /i "%~1"=="backend" goto :backend
if /i "%~1"=="mysql" goto :mysql

:help
echo XIA POS - Gestión de Servicios
echo.
echo Uso: xia.bat [comando] [opciones]
echo.
echo Comandos:
echo   up^|start       Iniciar todos los servicios
echo   down^|stop      Detener todos los servicios
echo   restart        Reiniciar servicios
echo   rebuild        Reconstruir imágenes y reiniciar
echo   reset          ⚠️  Borrar TODO (base de datos incluida)
echo   logs [svc]     Ver logs (opcional: backend, frontend, mysql)
echo   status^|ps      Ver estado de los contenedores
echo   migrate        Ejecutar migraciones pendientes
echo   seed           Ejecutar seeders
echo   fresh          Resetear DB + migraciones + seeds
echo   backend        Entrar al contenedor del backend
echo   mysql          Entrar a MySQL directamente
echo.
echo Ejemplos:
echo   xia up
echo   xia logs backend
echo   xia fresh
goto :eof

:up
echo 🚀 Iniciando XIA POS...
docker compose up -d
echo ✅ Servicios iniciados
echo    Frontend: http://localhost:3000
echo    Backend:  http://localhost:8000
goto :eof

:down
echo 🛑 Deteniendo XIA POS...
docker compose down
echo ✅ Servicios detenidos
goto :eof

:restart
echo 🔄 Reiniciando XIA POS...
docker compose restart
echo ✅ Servicios reiniciados
goto :eof

:rebuild
echo 🔨 Reconstruyendo XIA POS...
docker compose down
docker compose up -d --build
echo ✅ Reconstrucción completa
goto :eof

:reset
echo ⚠️  ATENCIÓN: Esto borrará TODA la base de datos
set /p confirm="¿Estás seguro? (escribe 'si' para confirmar): "
if /i "%confirm%"=="si" (
  docker compose down -v
  docker compose up -d --build
  echo ✅ Reset completo realizado
) else (
  echo ❌ Cancelado
)
goto :eof

:logs
if "%~2"=="" (
  docker compose logs -f
) else (
  docker compose logs -f %~2
)
goto :eof

:status
docker compose ps
goto :eof

:migrate
echo 🗄️  Ejecutando migraciones...
docker compose exec backend php artisan migrate --force
goto :eof

:seed
echo 🌱 Ejecutando seeders...
docker compose exec backend php artisan db:seed --class=DatabaseSeeder --force
goto :eof

:fresh
echo 🗑️  Reset de base de datos y migraciones...
docker compose exec backend php artisan migrate:fresh --force
docker compose exec backend php artisan db:seed --class=DatabaseSeeder --force
echo ✅ Base de datos fresca lista
goto :eof

:backend
docker compose exec backend sh
goto :eof

:mysql
docker compose exec mysql mysql -u xia_user -psecret xiaproduction
goto :eof
