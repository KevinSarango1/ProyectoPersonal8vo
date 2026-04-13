# 🐳 Docker Setup - To-Do Pro

Guía para levantar el proyecto completo con Docker Compose.

## 📋 Requisitos

- Docker Desktop instalado (https://www.docker.com/products/docker-desktop)
- Docker Compose (incluido en Docker Desktop)

## 🚀 Inicio Rápido

### 1. Levantar los servicios

```bash
docker-compose up -d
```

Este comando:
- ✅ Crea la red Docker
- ✅ Levanta PostgreSQL
- ✅ Levanta Django Backend (puerto 8000)
- ✅ Levanta React Frontend (puerto 5173)
- ✅ Ejecuta migraciones automáticamente
- ✅ Crea usuario admin si no existe

### 2. Verificar que todo está corriendo

```bash
docker-compose ps
```

Deberías ver 3 contenedores:
- `todo_pro_db` (PostgreSQL)
- `todo_pro_backend` (Django)
- `todo_pro_frontend` (React)

### 3. Acceder a la aplicación

- **Frontend**: http://localhost:5173
- **Backend Admin**: http://localhost:8000/admin
- **API**: http://localhost:8000/api

**Credenciales de prueba:**
- Usuario: `admin`
- Contraseña: `admin123`

## 📊 Ver logs

```bash
# Todos los servicios
docker-compose logs -f

# Solo backend
docker-compose logs -f backend

# Solo frontend
docker-compose logs -f frontend

# Solo base de datos
docker-compose logs -f postgres
```

## 🛑 Detener los servicios

```bash
docker-compose down
```

## 🔄 Reiniciar servicios

```bash
docker-compose restart

# O un servicio específico
docker-compose restart backend
```

## 🗑️ Eliminar todo (incluyendo volúmenes)

```bash
docker-compose down -v
```

⚠️ **Esto eliminará la base de datos!**

## 🔧 Ejecutar comandos dentro de los contenedores

### Django Shell
```bash
docker-compose exec backend python manage.py shell
```

### Migraciones manuales
```bash
docker-compose exec backend python manage.py migrate
```

### Crear nuevo superusuario
```bash
docker-compose exec backend python manage.py createsuperuser
```

### Ver base de datos
```bash
docker-compose exec postgres psql -U postgres -d todo_pro
```

## 🐛 Troubleshooting

### Port already in use
Si los puertos están en uso, edita `docker-compose.yml`:
```yaml
ports:
  - "8001:8000"  # Usa 8001 en lugar de 8000
```

### Database connection error
Espera a que PostgreSQL se inicie completamente:
```bash
docker-compose logs postgres
```

### Rebuild images after changes
```bash
docker-compose up -d --build
```

## 📦 Estructura de volúmenes

```
postgres_data/  # Datos de PostgreSQL
```

Los datos se persisten incluso si eliminas el contenedor (a menos que uses `docker-compose down -v`)

## 🌍 Producción

Para ambiente de producción:

1. Cambia `DEBUG=False` en `.env.docker`
2. Usa una `SECRET_KEY` segura
3. Configura `ALLOWED_HOSTS` correctamente
4. Usa un reverse proxy (nginx)
5. Considera usar `docker-compose.prod.yml`

## 📝 Variables de Entorno

Edita `.env.docker` para cambiar:
- `DB_PASSWORD` - Contraseña de PostgreSQL
- `ALLOWED_HOSTS` - Hosts permitidos
- `SECRET_KEY` - Clave secreta Django

## 💡 Tips

- Usa `docker-compose logs -f` para ver logs en tiempo real
- Mapea volúmenes para desarrollo: ya está configurado en `docker-compose.yml`
- Los volúmenes persisten automáticamente

¡Listo! Tu aplicación Docker está lista 🎉
