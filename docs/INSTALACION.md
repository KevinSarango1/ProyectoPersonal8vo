# 📚 Documentación del Proyecto - To-Do Pro

## 🚀 Inicio Rápido

### Requisitos Previos
- Python 3.9+
- Node.js 16+
- PostgreSQL 12+
- Git

### Estructura del Proyecto

```
todo-pro/
├── backend/           # API REST Django + DRF
├── frontend/          # SPA React + Vite
├── docs/              # Documentación
└── README.md          # Este archivo
```

## 🔧 Instalación Backend

### 1. Preparar la Base de Datos PostgreSQL

```bash
# Conectar a PostgreSQL
psql -U postgres

# Crear base de datos
CREATE DATABASE todo_pro;

# Crear usuario (opcional)
CREATE USER todo_user WITH PASSWORD 'password123';
ALTER ROLE todo_user SET client_encoding TO 'utf8';
ALTER ROLE todo_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE todo_user SET default_transaction_deferrable TO off;
ALTER ROLE todo_user SET default_transaction_read_only TO off;
ALTER ROLE todo_user SET timezone TO 'UTC';
GRANT ALL PRIVILEGES ON DATABASE todo_pro TO todo_user;
```

### 2. Instalar Dependencias Backend

```bash
cd backend

# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# En Windows:
venv\Scripts\activate
# En Mac/Linux:
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt
```

### 3. Configurar Variables de Entorno

```bash
# Crear archivo .env en la carpeta backend
cp .env.example .env

# Editar .env con tus credenciales:
DB_ENGINE=django.db.backends.postgresql
DB_NAME=todo_pro
DB_USER=todo_user
DB_PASSWORD=password123
DB_HOST=localhost
DB_PORT=5432
SECRET_KEY=tu-clave-secreta-muy-segura
DEBUG=True
```

### 4. Ejecutar Migraciones

```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Crear Superusuario

```bash
python manage.py createsuperuser
# Seguir las indicaciones
```

### 6. Ejecutar Servidor Django

```bash
python manage.py runserver
# El servidor estará en http://localhost:8000
```

## 💻 Instalación Frontend

### 1. Instalar Dependencias

```bash
cd frontend
npm install
```

### 2. Ejecutar Servidor de Desarrollo

```bash
npm run dev
# La app estará en http://localhost:5173
```

### 3. Compilar para Producción

```bash
npm run build
```

## 📡 API Endpoints

### Autenticación
- `POST /api/users/` - Registro de nuevo usuario
- `POST /api/users/login/` - Iniciar sesión (obtener tokens JWT)
- `POST /api/users/token/refresh/` - Refrescar token de acceso
- `GET /api/users/me/` - Obtener perfil del usuario autenticado
- `POST /api/users/change_password/` - Cambiar contraseña

### Tareas
- `GET /api/tasks/` - Listar tareas del usuario
- `POST /api/tasks/` - Crear nueva tarea
- `GET /api/tasks/{id}/` - Obtener detalle de tarea
- `PUT /api/tasks/{id}/` - Actualizar tarea
- `DELETE /api/tasks/{id}/` - Eliminar tarea
- `POST /api/tasks/{id}/toggle_complete/` - Marcar como completada
- `GET /api/tasks/statistics/` - Obtener estadísticas

### Filtros y Búsqueda
```
GET /api/tasks/?status=pending         # Filtrar por estado
GET /api/tasks/?search=compras         # Buscar por título/descripción
GET /api/tasks/?ordering=-created_at   # Ordenar por fecha
```

## 🔐 Autenticación JWT

### Flujo de Autenticación

1. **Registro**: POST `/api/users/` con username, email, password
2. **Login**: POST `/api/users/login/` retorna access_token y refresh_token
3. **Usar Token**: Incluir en header: `Authorization: Bearer {access_token}`
4. **Refrescar**: POST `/api/users/token/refresh/` con refresh_token

### Ejemplo de Petición Autenticada

```bash
curl -H "Authorization: Bearer {token}" http://localhost:8000/api/tasks/
```

## 📝 Modelos de Base de Datos

### Usuario (CustomUser)
```
- id (PK)
- username (unique)
- email (unique)
- password (hasheada)
- first_name
- last_name
- is_staff
- is_active
- date_joined
```

### Tarea (Task)
```
- id (PK)
- title
- description
- status (pending, in_progress, completed)
- completed (boolean)
- due_date (datetime)
- user_id (FK → User)
- created_at
- updated_at
```

## 🎨 Estructura del Frontend

```
frontend/src/
├── components/          # Componentes reutilizables
│   ├── CommonComponents.jsx
│   ├── TaskForm.jsx
│   ├── TaskItem.jsx
│   └── TaskFilters.jsx
├── pages/               # Páginas principales
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   └── DashboardPage.jsx
├── services/            # Servicios API
│   └── api.js
├── utils/               # Utilidades
│   └── helpers.js
├── styles/              # Estilos globales
│   └── global.css
└── App.jsx              # Componente principal
```

## 🧪 Testing

### Backend - Pruebas Manuales con cURL

```bash
# Registrar usuario
curl -X POST http://localhost:8000/api/users/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "TestPass123",
    "password_confirm": "TestPass123"
  }'

# Iniciar sesión
curl -X POST http://localhost:8000/api/users/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "TestPass123"
  }'

# Crear tarea
curl -X POST http://localhost:8000/api/tasks/ \
  -H "Authorization: Bearer {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Mi Primera Tarea",
    "description": "Descripción de la tarea",
    "status": "pending"
  }'
```

## 🚀 Deployment

### Backend (Producción)

1. Usar Gunicorn:
```bash
pip install gunicorn
gunicorn config.wsgi:application --bind 0.0.0.0:8000
```

2. Configurar en settings.py:
```python
DEBUG = False
ALLOWED_HOSTS = ['tu-dominio.com']
SECURE_SSL_REDIRECT = True
CSRF_COOKIE_SECURE = True
SESSION_COOKIE_SECURE = True
```

### Frontend (Producción)

```bash
npm run build
# Servir la carpeta dist con Nginx o similar
```

## 🐛 Solución de Problemas

### Error de conexión a PostgreSQL
- Verificar que PostgreSQL esté corriendo
- Verificar credenciales en .env
- Verificar que la base de datos exista

### Error CORS
- Verificar CORS_ALLOWED_ORIGINS en settings.py
- Asegurar que el frontend use la URL correcta de la API

### Token expirado
- El frontend maneja automáticamente la renovación con refresh_token
- Si persiste, limpiar localStorage

## 📚 Recursos Útiles

- [Django REST Framework](https://www.django-rest-framework.org/)
- [React Documentation](https://react.dev/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [JWT Authentication](https://jwt.io/)
- [Vite Guide](https://vitejs.dev/)

## 📄 Licencia

Este proyecto está bajo licencia MIT.
