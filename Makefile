.PHONY: help build up down logs shell migrate createsuperuser clean

help:
	@echo "🐳 To-Do Pro Docker Commands"
	@echo "============================"
	@echo ""
	@echo "make up              - Start all services"
	@echo "make down            - Stop all services"
	@echo "make build           - Build Docker images"
	@echo "make rebuild         - Rebuild images from scratch"
	@echo "make logs            - View logs from all services"
	@echo "make logs-backend    - View logs from backend only"
	@echo "make logs-frontend   - View logs from frontend only"
	@echo "make logs-db         - View logs from database only"
	@echo "make shell-backend   - Access Django shell"
	@echo "make shell-db        - Access PostgreSQL shell"
	@echo "make migrate         - Run Django migrations"
	@echo "make createsuperuser - Create new admin user"
	@echo "make clean           - Remove containers and volumes"
	@echo "make ps              - Show running containers"
	@echo ""

build:
	docker-compose build

up:
	docker-compose up -d
	@echo "✅ Services started!"
	@echo "Frontend: http://localhost:5173"
	@echo "Backend: http://localhost:8000"
	@echo "Admin: http://localhost:8000/admin"

down:
	docker-compose down

rebuild: down build up

ps:
	docker-compose ps

logs:
	docker-compose logs -f

logs-backend:
	docker-compose logs -f backend

logs-frontend:
	docker-compose logs -f frontend

logs-db:
	docker-compose logs -f postgres

shell-backend:
	docker-compose exec backend python manage.py shell

shell-db:
	docker-compose exec postgres psql -U postgres -d todo_pro

migrate:
	docker-compose exec backend python manage.py migrate

makemigrations:
	docker-compose exec backend python manage.py makemigrations

createsuperuser:
	docker-compose exec backend python manage.py createsuperuser

collectstatic:
	docker-compose exec backend python manage.py collectstatic --noinput

test:
	docker-compose exec backend python manage.py test

clean:
	docker-compose down -v
	@echo "✅ All containers and volumes removed"

format:
	docker-compose exec backend black .

lint:
	docker-compose exec backend flake8 .
