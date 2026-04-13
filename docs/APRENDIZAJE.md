# 🎓 Guía de Aprendizaje - To-Do Pro

Este proyecto es ideal para aprender desarrollo Full-Stack. Aquí están los temas cubiertos:

## 📚 Temas de Backend

### 1. Django Basics
- [ ] Crear proyecto Django
- [ ] Configurar settings.py
- [ ] Entender apps y modelos
- [ ] ORM y queries
- [ ] Migraciones de BD

**Archivo relevante**: `backend/config/settings.py`

### 2. Django REST Framework
- [ ] Serializers
- [ ] ViewSets y Routers
- [ ] Permissions y Authentication
- [ ] Filtros y búsqueda
- [ ] Pagination

**Archivos relevantes**: 
- `backend/apps/users/serializers.py`
- `backend/apps/tasks/views.py`

### 3. JWT Authentication
- [ ] Tokens (Access + Refresh)
- [ ] Token Claims
- [ ] Token Expiration
- [ ] Interceptors

**Archivo relevante**: `backend/apps/users/views.py`

### 4. Base de Datos
- [ ] PostgreSQL setup
- [ ] Diseño de esquema
- [ ] Relaciones (1-to-Many)
- [ ] CASCADE delete
- [ ] Índices

**Archivos relevantes**:
- `backend/apps/users/models.py`
- `backend/apps/tasks/models.py`

### 5. API REST
- [ ] HTTP Methods (GET, POST, PUT, DELETE)
- [ ] Status Codes
- [ ] RESTful design
- [ ] Filtering & Search
- [ ] Custom Actions

**Archivos relevantes**: `backend/apps/tasks/views.py`

---

## 📚 Temas de Frontend

### 1. React Fundamentals
- [ ] Components (Functional)
- [ ] Props y State
- [ ] Hooks (useState, useEffect, useContext)
- [ ] Event Handling
- [ ] Conditional Rendering

**Archivos relevantes**:
- `frontend/src/components/CommonComponents.jsx`
- `frontend/src/pages/DashboardPage.jsx`

### 2. React Router
- [ ] Routing
- [ ] Navigation
- [ ] Protected Routes
- [ ] Redirect

**Archivo relevante**: `frontend/src/App.jsx`

### 3. HTTP Requests (Axios)
- [ ] GET requests
- [ ] POST requests
- [ ] Interceptors
- [ ] Error handling
- [ ] Authentication headers

**Archivo relevante**: `frontend/src/services/api.js`

### 4. State Management
- [ ] Local component state
- [ ] Lifting state up
- [ ] Props drilling
- [ ] (En futuro: useContext, Redux)

**Archivo relevante**: `frontend/src/pages/DashboardPage.jsx`

### 5. CSS & Styling
- [ ] CSS Modules
- [ ] Global styles
- [ ] Flexbox & Grid
- [ ] Responsive design
- [ ] Animations

**Archivos relevantes**:
- `frontend/src/styles/global.css`
- `frontend/src/components/TaskItem.module.css`

### 6. Form Handling
- [ ] Controlled inputs
- [ ] Form validation
- [ ] Error messages
- [ ] Form submission

**Archivo relevante**: `frontend/src/components/TaskForm.jsx`

---

## 🔐 Temas de Seguridad

### Backend
- [ ] Password Hashing (PBKDF2)
- [ ] JWT Signing & Verification
- [ ] CORS Configuration
- [ ] CSRF Protection
- [ ] Input Validation
- [ ] SQL Injection Prevention (ORM)

### Frontend
- [ ] Secure token storage
- [ ] XSS Prevention
- [ ] Input sanitization
- [ ] Secure headers

---

## 🧪 Ejercicios Prácticos

### Fácil
- [ ] Cambiar colores del theme
- [ ] Agregar nuevo campo a Task (ej: prioridad)
- [ ] Mostrar más estadísticas
- [ ] Validar email en frontend

### Medio
- [ ] Agregar categorías a tareas
- [ ] Implementar subtareas
- [ ] Dark mode toggle
- [ ] Exportar tareas a CSV

### Difícil
- [ ] Sistema de notificaciones
- [ ] Compartir tareas entre usuarios
- [ ] Comentarios en tareas
- [ ] Historial de cambios
- [ ] Sincronización offline

---

## 📖 Lectura Recomendada

### Backend
1. [Django Documentation](https://docs.djangoproject.com/)
2. [Django REST Framework](https://www.django-rest-framework.org/)
3. [SimpleJWT Documentation](https://django-rest-framework-simplejwt.readthedocs.io/)
4. [PostgreSQL Beginner Guide](https://www.postgresql.org/docs/)

### Frontend
1. [React Documentation](https://react.dev/)
2. [React Router Docs](https://reactrouter.com/)
3. [Axios Docs](https://axios-http.com/)
4. [MDN Web Docs](https://developer.mozilla.org/)

### General
1. [REST API Best Practices](https://restfulapi.net/)
2. [JWT Introduction](https://jwt.io/introduction)
3. [HTTP Status Codes](https://httpwg.org/specs/rfc9110.html)

---

## 🛠️ Herramientas Útiles

### Backend Testing
```bash
# Activar shell Django
python manage.py shell

# Importar modelos
from apps.users.models import CustomUser
from apps.tasks.models import Task

# Crear usuario
user = CustomUser.objects.create_user(
    username='test', 
    email='test@test.com',
    password='TestPass123'
)

# Crear tarea
task = Task.objects.create(
    user=user,
    title='Test Task',
    status='pending'
)

# Filtrar
Task.objects.filter(user=user)
```

### Frontend Testing
```bash
# Verificar que React funciona
console.log('React loaded')

# Verificar tokens
localStorage.getItem('access_token')

# Verificar API
fetch('http://localhost:8000/api/tasks/', {
  headers: {'Authorization': `Bearer ${token}`}
})
```

### API Testing (cURL/Postman)
```bash
# Test endpoint
curl http://localhost:8000/api/tasks/ \
  -H "Authorization: Bearer TOKEN"

# Ver headers
curl -i http://localhost:8000/api/tasks/
```

---

## 🎯 Path de Aprendizaje Sugerido

### Semana 1: Fundamentos
1. Entender Django settings y estructura
2. Aprender ORM de Django
3. Crear primeros modelos
4. Generar migraciones

### Semana 2: Backend API
1. Crear serializers
2. Implementar ViewSets
3. Configurar JWT
4. Probar API con cURL

### Semana 3: Frontend React
1. Entender componentes
2. Aprender hooks (useState, useEffect)
3. Crear formularios
4. Conectar con API

### Semana 4: Integration
1. Login/Register flow
2. Crear CRUD completo
3. Filtros y búsqueda
4. Deploy y testing

---

## 📝 Checklists de Validación

### ✅ Validar Backend
```bash
[ ] Migraciones ejecutadas: python manage.py migrate
[ ] Servidor corriendo: python manage.py runserver
[ ] Admin accesible: http://localhost:8000/admin
[ ] Endpoints respondiendo: curl http://localhost:8000/api/tasks/
[ ] JWT funcionando: POST /api/users/login/
[ ] CORS configurado: requests desde http://localhost:5173
```

### ✅ Validar Frontend
```bash
[ ] npm install completó
[ ] npm run dev ejecuta sin errores
[ ] Página carga en http://localhost:5173
[ ] API requests funcionan
[ ] Login/Register flujo completo
[ ] CRUD de tareas funciona
```

---

## 🎓 Proyectos Similares para Practicar

Después de completar To-Do Pro, prueba:

1. **Blog Platform** - CRUD posts, comentarios, auth
2. **Sistema de Inventario** - Productos, categorías, stock
3. **Chat Application** - Mensajes, usuarios, notificaciones
4. **E-commerce** - Productos, carrito, checkout
5. **Analytics Dashboard** - Gráficos, reportes, datos

---

## 🤔 Preguntas Comunes

**P: ¿Por qué JWT?**
R: Autenticación stateless, ideal para APIs. Token se valida sin consultar BD.

**P: ¿Por qué PostgreSQL?**
R: Mejor que SQLite para producción. ACID compliance, relaciones complejas.

**P: ¿Por qué React y no Template Django?**
R: SPA moderno, mejor UX, reutilizable, escalable.

**P: ¿Cómo agregar nuevas funciones?**
R: Backend: agregar campos a modelo + serializer + view. Frontend: agregar componente + servicio.

---

## 📞 Soporte

¿Atrapado? 
1. Revisa la documentación en `/docs/`
2. Lee los comentarios en el código
3. Busca en Stack Overflow
4. Consulta documentación oficial

---

¡Happy Learning! 🚀
