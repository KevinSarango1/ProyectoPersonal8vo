# 🚀 To-Do Pro - Gestor de Tareas Personal

![Python](https://img.shields.io/badge/Python-3.9+-blue)
![Django](https://img.shields.io/badge/Django-4.2-green)
![React](https://img.shields.io/badge/React-18.2-cyan)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-12+-9B59B6)
![License](https://img.shields.io/badge/License-MIT-yellow)

Sistema completo de gestión de tareas con autenticación JWT, desarrollado con **Django REST Framework**, **React** y **PostgreSQL**. Ideal para aprender full-stack development.

## 🎯 Características Principales

### ✅ Autenticación Segura
- Registro e inicio de sesión con JWT
- Tokens de acceso (1 hora) y refresco (1 día)
- Contraseñas hasheadas con PBKDF2
- Cierre de sesión seguro

### ✅ Gestión Completa de Tareas
- 🆕 Crear tareas con título, descripción y fecha vencimiento
- ✏️ Editar tareas existentes
- 🗑️ Eliminar tareas
- ✓ Marcar tareas como completadas
- 📊 Estados: Pendiente, En Progreso, Completada

### ✅ Filtros y Búsqueda Avanzada
- 🔍 Buscar por título o descripción
- 📋 Filtrar por estado
- 📅 Ordenar por fecha
- 🎯 Vista filtrada en tiempo real

### ✅ Dashboard Interactivo
- 📈 Estadísticas de tareas en tiempo real
- 👤 Perfil de usuario personalizado
- 🎨 Interfaz responsiva y moderna
- ⚡ Hot reload en desarrollo

## 📊 Estadísticas
- Total de tareas
- Tareas pendientes
- Tareas en progreso
- Tareas completadas

## 🏗️ Stack Tecnológico

### Backend
- **Framework**: Django 4.2
- **API**: Django REST Framework 3.14
- **Autenticación**: Simple JWT 5.3
- **Base de Datos**: PostgreSQL 12+
- **Validación**: Django ORM + Serializers

### Frontend
- **Framework**: React 18.2
- **Build Tool**: Vite 5.0
- **Cliente HTTP**: Axios 1.6
- **Routing**: React Router 6.20
- **Estilos**: CSS Modules + Global CSS

### Infraestructura
- **Base de Datos**: PostgreSQL
- **CORS**: Django CORS Headers
- **Tokens**: JWT HS256
- **Validación**: Front-end + Back-end

## 📁 Estructura del Proyecto

```
todo-pro/
├── backend/                    # Django REST API
│   ├── config/                 # Configuración central
│   │   ├── settings.py         # Variables globales
│   │   ├── urls.py             # Rutas principales
│   │   └── wsgi.py
│   ├── apps/
│   │   ├── users/              # Autenticación y usuarios
│   │   │   ├── models.py       # CustomUser
│   │   │   ├── serializers.py  # UserSerializer
│   │   │   ├── views.py        # UserViewSet
│   │   │   └── urls.py
│   │   └── tasks/              # Gestión de tareas
│   │       ├── models.py       # Task model
│   │       ├── serializers.py  # TaskSerializer
│   │       ├── views.py        # TaskViewSet
│   │       └── urls.py
│   ├── requirements.txt        # Dependencias
│   ├── manage.py               # CLI Django
│   └── .env.example
│
├── frontend/                   # React SPA
│   ├── src/
│   │   ├── components/         # Componentes reutilizables
│   │   │   ├── CommonComponents.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskItem.jsx
│   │   │   └── TaskFilters.jsx
│   │   ├── pages/              # Páginas principales
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   └── DashboardPage.jsx
│   │   ├── services/           # API services
│   │   │   └── api.js
│   │   ├── utils/              # Utilidades
│   │   │   └── helpers.js
│   │   ├── styles/             # Estilos globales
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── docs/                       # Documentación
│   ├── QUICKSTART.md           # ⚡ Inicio rápido (10 min)
│   ├── INSTALACION.md          # Instalación detallada
│   ├── FUNCIONALIDADES.md      # Guía de funcionalidades
│   └── ARQUITECTURA.md         # Diagrama y diseño
│
├── .gitignore
└── README.md                   # Este archivo
```

## ⚡ Quick Start (10 minutos)

### 1️⃣ Requisitos
```bash
python --version   # 3.9+
node --version     # 16+
psql --version     # 12+
```

### 2️⃣ Base de Datos
```bash
# Terminal PostgreSQL
psql -U postgres
CREATE DATABASE todo_pro;
\q
```

### 3️⃣ Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
✅ Corriendo en http://localhost:8000

### 4️⃣ Frontend
```bash
cd frontend
npm install
npm run dev
```
✅ Corriendo en http://localhost:5173

### 5️⃣ ¡Usa la app!
1. Abre http://localhost:5173
2. Regístrate con usuario/email/contraseña
3. ¡Crea tu primera tarea! 🎉

**Documentación detallada**: Ver [QUICKSTART.md](docs/QUICKSTART.md)

## 🔌 API REST Endpoints

### Autenticación
```http
POST   /api/users/                    # Registro
POST   /api/users/login/              # Login (obtener tokens)
POST   /api/users/token/refresh/      # Refrescar access token
GET    /api/users/me/                 # Perfil del usuario
POST   /api/users/change_password/    # Cambiar contraseña
```

### Tareas
```http
GET    /api/tasks/                    # Listar tareas del usuario
POST   /api/tasks/                    # Crear tarea
GET    /api/tasks/{id}/               # Obtener tarea por ID
PUT    /api/tasks/{id}/               # Actualizar tarea
DELETE /api/tasks/{id}/               # Eliminar tarea
POST   /api/tasks/{id}/toggle_complete/  # Marcar como completada
GET    /api/tasks/statistics/         # Obtener estadísticas
```

### Filtros y Búsqueda
```http
GET /api/tasks/?status=pending        # Filtrar por estado
GET /api/tasks/?search=compras        # Buscar por título
GET /api/tasks/?ordering=-created_at  # Ordenar
```

## 🔐 Seguridad

### Implementado
- ✅ JWT Tokens (HS256)
- ✅ Password Hashing (PBKDF2)
- ✅ CORS Protection
- ✅ CSRF Protection
- ✅ SQL Injection Prevention (Django ORM)
- ✅ Input Validation (Front-end + Back-end)
- ✅ Token Expiration & Refresh

### Best Practices
- Tokens guardados en localStorage (acceso seguro)
- Tokens enviados en Authorization header
- Logout limpia tokens locales
- Redirect automático si token inválido

## 📊 Base de Datos

### Modelos

**User (CustomUser)**
```sql
- id (PK)
- username (unique)
- email (unique)
- password (hashed)
- first_name
- last_name
- is_staff
- is_active
- date_joined
```

**Task**
```sql
- id (PK)
- title (required)
- description (optional)
- status (pending|in_progress|completed)
- completed (boolean)
- due_date (datetime, optional)
- user_id (FK → User)
- created_at
- updated_at
```

### Relaciones
- **1 User → N Tasks** (One-to-Many)
- Eliminación en cascada (si se elimina usuario, se eliminan tareas)

## 🎨 Frontend Features

### Componentes
- **CommonComponents**: Button, Input, Card, Container, Loader, Alert
- **TaskForm**: Crear/Editar tareas
- **TaskItem**: Mostrar tarea individual con acciones
- **TaskFilters**: Filtrar y buscar tareas

### Páginas
- **LoginPage**: Autenticación
- **RegisterPage**: Crear nueva cuenta
- **DashboardPage**: Panel principal con estadísticas

### Estilos
- CSS Modules para componentes
- Global CSS para estilos comunes
- Diseño responsive (Mobile-first)
- Gradiente de fondo moderno

## 🧪 Testing

### Manual (cURL)
```bash
# Registrar
curl -X POST http://localhost:8000/api/users/ \
  -H "Content-Type: application/json" \
  -d '{"username":"user","email":"user@test.com","password":"Pass123!"}'

# Login
curl -X POST http://localhost:8000/api/users/login/ \
  -H "Content-Type: application/json" \
  -d '{"username":"user","password":"Pass123!"}'

# Crear tarea (con token)
curl -X POST http://localhost:8000/api/tasks/ \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"title":"Mi Tarea","status":"pending"}'
```

## 🚀 Deployment

### Backend (Producción)
```bash
pip install gunicorn
gunicorn config.wsgi:application --bind 0.0.0.0:8000
```

### Frontend (Producción)
```bash
npm run build
# Sirve la carpeta dist con Nginx/Apache
```

### Configuración Producción
```python
# settings.py
DEBUG = False
ALLOWED_HOSTS = ['tudominio.com']
SECURE_SSL_REDIRECT = True
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
```

## 📚 Documentación Completa

| Documento | Contenido |
|-----------|-----------|
| [QUICKSTART.md](docs/QUICKSTART.md) | ⚡ Setup en 10 minutos |
| [INSTALACION.md](docs/INSTALACION.md) | 📖 Guía detallada de instalación |
| [FUNCIONALIDADES.md](docs/FUNCIONALIDADES.md) | 🎯 Todas las features explicadas |
| [ARQUITECTURA.md](docs/ARQUITECTURA.md) | 🏗️ Diagrama y diseño del sistema |

## 🆘 Solución de Problemas

| Error | Solución |
|-------|----------|
| "Can't connect to DB" | Verifica PostgreSQL corriendo: `pg_isready` |
| "Port 8000 in use" | `python manage.py runserver 8001` |
| "CORS error" | Revisa CORS_ALLOWED_ORIGINS en settings.py |
| "Token not found" | Verifica localStorage en DevTools |
| "Module not found" | `pip install -r requirements.txt` o `npm install` |

## 🎓 Qué Aprendes

✅ Django REST Framework & DRF  
✅ React Hooks & Components  
✅ JWT Authentication  
✅ PostgreSQL & Django ORM  
✅ Full-Stack Development  
✅ API REST Design  
✅ Frontend-Backend Integration  
✅ Responsive Design  

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios mayores:
1. Fork el proyecto
2. Crea rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a rama (`git push origin feature/AmazingFeature`)
5. Abre Pull Request

## 📄 Licencia

Este proyecto está bajo licencia MIT - ver archivo [LICENSE](LICENSE) para detalles.

## 🙋 Soporte

¿Preguntas? Revisa la [Documentación](docs/) o abre un Issue.

---

⭐ Si te gusta el proyecto, ¡dale una estrella!

**Creado con ❤️ para aprender Full-Stack Development**
