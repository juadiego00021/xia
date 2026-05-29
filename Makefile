.PHONY: up down restart rebuild reset logs status migrate seed fresh backend mysql help

help: ## Muestra esta ayuda
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-15s\033[0m %s\n", $$1, $$2}'

up: ## Iniciar todos los servicios
	@echo "🚀 Iniciando XIA POS..."
	docker compose up -d
	@echo "✅ Servicios iniciados"
	@echo "   Frontend: http://localhost:3000"
	@echo "   Backend:  http://localhost:8000"

down: ## Detener todos los servicios
	@echo "🛑 Deteniendo XIA POS..."
	docker compose down
	@echo "✅ Servicios detenidos"

restart: ## Reiniciar servicios
	@echo "🔄 Reiniciando XIA POS..."
	docker compose restart
	@echo "✅ Servicios reiniciados"

rebuild: ## Reconstruir imágenes y reiniciar
	@echo "🔨 Reconstruyendo XIA POS..."
	docker compose down
	docker compose up -d --build
	@echo "✅ Reconstrucción completa"

reset: ## ⚠️ Borrar TODO (base de datos incluida)
	@echo "⚠️  ATENCIÓN: Esto borrará TODA la base de datos"
	@read -p "¿Estás seguro? (escribe 'si' para confirmar): " confirm; \
	if [ "$$confirm" = "si" ]; then \
		docker compose down -v; \
		docker compose up -d --build; \
		echo "✅ Reset completo realizado"; \
	else \
		echo "❌ Cancelado"; \
	fi

logs: ## Ver logs de todos los servicios
	docker compose logs -f

logs-backend: ## Ver logs del backend
	docker compose logs -f backend

logs-frontend: ## Ver logs del frontend
	docker compose logs -f frontend

logs-mysql: ## Ver logs de MySQL
	docker compose logs -f mysql

status: ## Ver estado de los contenedores
	docker compose ps

migrate: ## Ejecutar migraciones pendientes
	@echo "🗄️  Ejecutando migraciones..."
	docker compose exec backend php artisan migrate --force

seed: ## Ejecutar seeders
	@echo "🌱 Ejecutando seeders..."
	docker compose exec backend php artisan db:seed --class=DatabaseSeeder --force

fresh: ## Resetear DB + migraciones + seeds
	@echo "🗑️  Reset de base de datos y migraciones..."
	docker compose exec backend php artisan migrate:fresh --force
	docker compose exec backend php artisan db:seed --class=DatabaseSeeder --force
	@echo "✅ Base de datos fresca lista"

backend: ## Entrar al contenedor del backend
	docker compose exec backend sh

mysql: ## Entrar a MySQL directamente
	docker compose exec mysql mysql -u xia_user -psecret xiaproduction
