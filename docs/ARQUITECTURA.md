# 🏗️ Arquitectura - To-Do Pro

## Diagrama General del Proyecto

```
┌─────────────────────────────────────────────────────────────────┐
│                    To-Do Pro Application                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │          FRONTEND (React + Vite)                         │  │
│  │          http://localhost:5173                           │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │ Pages                                           │   │  │
│  │  │ • LoginPage                                     │   │  │
│  │  │ • RegisterPage                                  │   │  │
│  │  │ • DashboardPage                                 │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │ Components                                      │   │  │
│  │  │ • TaskForm                                      │   │  │
│  │  │ • TaskItem                                      │   │  │
│  │  │ • TaskFilters                                   │   │  │
│  │  │ • CommonComponents (Button, Input, etc)        │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │ Services                                        │   │  │
│  │  │ • api.js (Axios interceptors + endpoints)      │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │ Utils                                           │   │  │
│  │  │ • Token Manager (JWT)                           │   │  │
│  │  │ • Helpers (formatDate, validateEmail)          │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  │                                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│                    ↕ HTTP/REST + JWT                           │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │          BACKEND (Django REST Framework)                 │  │
│  │          http://localhost:8000                           │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │                                                          │  │
│  │  ┌──────────────────────────────────────────────────┐  │  │
│  │  │ Authentication (JWT)                             │  │  │
│  │  │ • TokenObtainPairView (Login)                    │  │  │
│  │  │ • TokenRefreshView (Refresh Token)              │  │  │
│  │  │ • CustomUser Model                               │  │  │
│  │  └──────────────────────────────────────────────────┘  │  │
│  │                                                          │  │
│  │  ┌──────────────────────────────────────────────────┐  │  │
│  │  │ Apps - Users                                     │  │  │
│  │  │ • models.py (CustomUser)                         │  │  │
│  │  │ • serializers.py (UserSerializer)               │  │  │
│  │  │ • views.py (UserViewSet)                         │  │  │
│  │  │ • urls.py (Router setup)                         │  │  │
│  │  └──────────────────────────────────────────────────┘  │  │
│  │                                                          │  │
│  │  ┌──────────────────────────────────────────────────┐  │  │
│  │  │ Apps - Tasks                                     │  │  │
│  │  │ • models.py (Task)                               │  │  │
│  │  │ • serializers.py (TaskSerializer)               │  │  │
│  │  │ • views.py (TaskViewSet)                         │  │  │
│  │  │ • urls.py (Router setup)                         │  │  │
│  │  │ • Filtrados, búsqueda, estadísticas             │  │  │
│  │  └──────────────────────────────────────────────────┘  │  │
│  │                                                          │  │
│  │  ┌──────────────────────────────────────────────────┐  │  │
│  │  │ Configuration                                    │  │  │
│  │  │ • settings.py (Django config)                    │  │  │
│  │  │ • urls.py (Routes)                               │  │  │
│  │  │ • wsgi.py (ASGI server)                          │  │  │
│  │  └──────────────────────────────────────────────────┘  │  │
│  │                                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│                    ↕ psycopg2 + ORM                            │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │          DATABASE (PostgreSQL)                           │  │
│  │          localhost:5432/todo_pro                         │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │                                                          │  │
│  │  ┌──────────────────────────────────────────────────┐  │  │
│  │  │ auth_user / CustomUser                           │  │  │
│  │  │ ├─ id (PK)                                       │  │  │
│  │  │ ├─ username                                      │  │  │
│  │  │ ├─ email                                         │  │  │
│  │  │ ├─ password (hashed)                             │  │  │
│  │  │ ├─ first_name                                    │  │  │
│  │  │ └─ last_name                                     │  │  │
│  │  └──────────────────────────────────────────────────┘  │  │
│  │                                                          │  │
│  │  ┌──────────────────────────────────────────────────┐  │  │
│  │  │ tasks_task                                       │  │  │
│  │  │ ├─ id (PK)                                       │  │  │
│  │  │ ├─ title                                         │  │  │
│  │  │ ├─ description                                   │  │  │
│  │  │ ├─ status (pending|in_progress|completed)       │  │  │
│  │  │ ├─ completed (boolean)                           │  │  │
│  │  │ ├─ due_date                                      │  │  │
│  │  │ ├─ user_id (FK → User)                           │  │  │
│  │  │ ├─ created_at                                    │  │  │
│  │  │ └─ updated_at                                    │  │  │
│  │  └──────────────────────────────────────────────────┘  │  │
│  │                                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Flujo de Datos

### 1. Autenticación
```
User → LoginForm → authService.login() → Backend JWT → TokenManager → Dashboard
```

### 2. Crear Tarea
```
TaskForm → Validación → taskService.createTask() → Django API → DB Inserción → 
Actualiza UI → DashboardPage.loadData()
```

### 3. Filtrar Tareas
```
User Input → TaskFilters → useState(filters) → filteredTasks = tasks.filter() → Re-render
```

## 📦 Estructura de Carpetas Detallada

```
todo-pro/
│
├── backend/                          # Django REST API
│   ├── config/                       # Configuración central
│   │   ├── __init__.py
│   │   ├── settings.py               # Variables globales
│   │   ├── urls.py                   # Routing principal
│   │   ├── wsgi.py                   # WSGI server
│   │   └── asgi.py                   # ASGI server (opcional)
│   │
│   ├── apps/                         # Aplicaciones Django
│   │   ├── __init__.py
│   │   ├── users/
│   │   │   ├── __init__.py
│   │   │   ├── models.py             # CustomUser model
│   │   │   ├── serializers.py        # UserSerializer
│   │   │   ├── views.py              # UserViewSet
│   │   │   ├── urls.py               # User routes
│   │   │   ├── admin.py              # Admin config
│   │   │   ├── apps.py               # App config
│   │   │   └── migrations/           # DB migrations
│   │   │
│   │   └── tasks/
│   │       ├── __init__.py
│   │       ├── models.py             # Task model
│   │       ├── serializers.py        # TaskSerializer
│   │       ├── views.py              # TaskViewSet
│   │       ├── urls.py               # Task routes
│   │       ├── admin.py              # Admin config
│   │       ├── apps.py               # App config
│   │       └── migrations/           # DB migrations
│   │
│   ├── requirements.txt              # Dependencias Python
│   ├── manage.py                     # Django CLI
│   ├── .env.example                  # Plantilla de variables
│   └── README.md                     # Backend README
│
├── frontend/                         # React + Vite SPA
│   ├── src/
│   │   ├── components/               # Componentes reutilizables
│   │   │   ├── CommonComponents.jsx  # Button, Input, Card...
│   │   │   ├── TaskForm.jsx          # Formulario de tarea
│   │   │   ├── TaskItem.jsx          # Item individual
│   │   │   ├── TaskFilters.jsx       # Filtros y búsqueda
│   │   │   ├── TaskForm.module.css
│   │   │   ├── TaskItem.module.css
│   │   │   ├── TaskFilters.module.css
│   │   │   └── styles.module.css
│   │   │
│   │   ├── pages/                    # Páginas principales
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── Auth.module.css
│   │   │   └── Dashboard.module.css
│   │   │
│   │   ├── services/                 # Servicios API
│   │   │   └── api.js                # Axios config + endpoints
│   │   │
│   │   ├── utils/                    # Funciones utilitarias
│   │   │   └── helpers.js            # Formateo, validación, tokens
│   │   │
│   │   ├── styles/                   # Estilos globales
│   │   │   └── global.css
│   │   │
│   │   ├── App.jsx                   # Componente raíz
│   │   └── main.jsx                  # Punto de entrada React
│   │
│   ├── index.html                    # HTML plantilla
│   ├── package.json                  # Dependencias Node
│   ├── vite.config.js                # Vite configuración
│   └── README.md                     # Frontend README
│
├── docs/                             # Documentación
│   ├── INSTALACION.md               # Guía de instalación
│   ├── FUNCIONALIDADES.md            # Funcionalidades
│   ├── ARQUITECTURA.md               # Este archivo
│   └── API.md                        # Documentación API (opcional)
│
├── .gitignore                        # Git ignore
├── README.md                         # README principal
└── package.json                      # Package.json general
```

## 🔐 Seguridad por Capa

### Frontend
- localStorage seguro de tokens
- Sanitización de inputs
- Validación de formularios
- ProtectedRoute component

### Backend
- Django Security Middleware
- CSRF Protection
- CORS configurado
- Password Hashing (PBKDF2)
- JWT Token Signing
- SQL Injection Prevention (ORM)

### Database
- Conexión encriptada
- Usuario específico para DB
- Permisos granulares
- Backups automáticos

## 🚀 Escalabilidad

### Mejoras Futuras
1. **Caché**: Redis para sesiones
2. **Búsqueda**: Elasticsearch para búsqueda avanzada
3. **Notificaciones**: WebSockets con Django Channels
4. **Almacenamiento**: S3 para archivos
5. **Monitoreo**: Sentry para error tracking
6. **Testing**: Jest + Django Test Suite
7. **CI/CD**: GitHub Actions / GitLab CI
8. **Containerización**: Docker + Docker Compose
