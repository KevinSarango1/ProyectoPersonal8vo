# 🎯 Guía de Funcionalidades - To-Do Pro

## Funcionalidades Principales

### 1. 🔐 Autenticación
- Registro de nuevos usuarios
- Inicio de sesión con JWT
- Cierre de sesión
- Cambio de contraseña
- Tokens de acceso y refresco automáticos

### 2. ✅ Gestión de Tareas
- **Crear**: Nueva tarea con título, descripción, fecha vencimiento
- **Editar**: Modificar tareas existentes
- **Eliminar**: Remover tareas
- **Marcar Completa**: Toggle de estado de completude
- **Estados**: Pendiente, En Progreso, Completada

### 3. 🔍 Filtros y Búsqueda
- Filtrar por estado (pending, in_progress, completed)
- Buscar por título o descripción
- Ordenar por fecha de creación o vencimiento

### 4. 📊 Estadísticas
- Total de tareas
- Tareas pendientes
- Tareas en progreso
- Tareas completadas

## 🎬 Flujos de Usuario

### Flujo 1: Registro e Inicio de Sesión

1. Usuario no autenticado ve pantalla de Login
2. Opción "Regístrate aquí" → Formulario de Registro
3. Completar: username, email, contraseña, nombre (opcional)
4. Sistema valida y crea usuario
5. Auto-login y redirige a Dashboard

### Flujo 2: Crear Tarea

1. En Dashboard, click en "➕ Nueva Tarea"
2. Aparece formulario en sidebar
3. Llenar: Título (obligatorio), Descripción, Estado, Fecha Vencimiento
4. Click en "Guardar"
5. Tarea aparece en lista principal

### Flujo 3: Filtrar Tareas

1. En Dashboard, ver sección "Filtrar Tareas"
2. Seleccionar estado o escribir búsqueda
3. Lista se actualiza en tiempo real
4. Click "Limpiar Filtros" para reset

### Flujo 4: Marcar Tarea Completada

1. En item de tarea, click en "Marcar Completa"
2. Tarea cambia a estado "Completada"
3. Título aparece tachado
4. Estadísticas se actualizan

## 📱 Componentes Principales

### LoginPage
**Ubicación**: `/login`
- Formulario de inicio de sesión
- Link a página de registro
- Validación de campos
- Manejo de errores

### RegisterPage
**Ubicación**: `/register`
- Formulario de registro completo
- Validación de email y contraseña
- Confirmación de contraseña
- Auto-login después de registro

### DashboardPage
**Ubicación**: `/dashboard` (protegida)
- Header con saludo personalizado
- Grilla de estadísticas
- Formulario de tarea en sidebar
- Lista filtrable de tareas

### TaskForm
**Propósito**: Crear y editar tareas
- Título (requerido)
- Descripción (opcional)
- Estado
- Fecha de vencimiento

### TaskItem
**Propósito**: Mostrar tarea individual
- Vista de tarea
- Botones de acción (Comple tar, Editar, Eliminar)
- Indicador de estado

### TaskFilters
**Propósito**: Filtrar y buscar tareas
- Campo de búsqueda por título
- Dropdown de estados
- Botón limpiar filtros

## 🛡️ Seguridad

### Medidas Implementadas
1. **Passwords Hasheadas**: Django almacena contraseñas con PBKDF2
2. **JWT Tokens**: Stateless authentication
3. **CORS**: Solo orígenes autorizados
4. **Validación**: Validación en front y back
5. **Tokens Expirados**: Access token 1 hora, Refresh token 1 día

### Best Practices
- No guardar contraseñas en localStorage
- Tokens se envían en HTTP Authorization header
- Logout limpia tokens locales
- Redirect automático a /login si token inválido

## 📊 Gestión de Datos

### Ciclo de Vida de una Tarea

1. **Creación**
   - Usuario submit formulario
   - Frontend valida
   - POST /api/tasks/ con datos
   - Backend crea y asigna user_id

2. **Actualización**
   - Usuario edita tarea
   - PUT /api/tasks/{id}/ con cambios
   - Backend valida y actualiza
   - updated_at se regenera

3. **Eliminación**
   - Usuario confirma acción
   - DELETE /api/tasks/{id}/
   - Backend elimina registro permanentemente

4. **Sincronización**
   - Dashboard recarga datos después de cada acción
   - Estadísticas se recalculan

## 🎨 Estilos y Respuesta

### Breakpoints Responsive
- Desktop: +768px
- Tablet: 600-768px
- Mobile: <600px

### Color Scheme
- Primary: #007bff (Azul)
- Success: #28a745 (Verde)
- Danger: #dc3545 (Rojo)
- Warning: #ffc107 (Amarillo)
- Background: Gradient púrpura

## 🔄 Comunicación Frontend-Backend

### Headers HTTP Automáticos
```javascript
Authorization: Bearer {access_token}
Content-Type: application/json
```

### Respuestas Estándar
```json
{
  "id": 1,
  "title": "Tarea",
  "status": "pending",
  "completed": false,
  "created_at": "2024-01-01T10:00:00Z"
}
```

### Manejo de Errores
- 401 Unauthorized → Redirect a /login
- 400 Bad Request → Mostrar validaciones
- 500 Server Error → Alerta de error

## 🚀 Mejoras Futuras

- [ ] Sistema de notificaciones
- [ ] Compartir tareas con otros usuarios
- [ ] Categorías y etiquetas
- [ ] Recordatorios por email
- [ ] Aplicación móvil nativa
- [ ] Sincronización offline
- [ ] Historial de cambios
- [ ] Exportar a PDF/CSV
