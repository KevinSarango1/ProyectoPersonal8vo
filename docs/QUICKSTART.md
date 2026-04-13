# ⚡ Quick Start - To-Do Pro

Sigue estos pasos para tener el proyecto corriendo en 10 minutos.

## 📋 Pre-requisitos

```bash
# Verifica instalaciones
python --version      # Python 3.9+
node --version        # Node 16+
psql --version        # PostgreSQL 12+
```

Si faltan, descargalos desde:
- Python: https://www.python.org/downloads/
- Node.js: https://nodejs.org/
- PostgreSQL: https://www.postgresql.org/download/

## 🗄️ Paso 1: Crear Base de Datos (2 min)

```bash
# Abre terminal PostgreSQL
psql -U postgres

# En PostgreSQL:
CREATE DATABASE todo_pro;
\q
```

## 🔧 Paso 2: Configurar Backend (3 min)

```bash
# Ir a carpeta backend
cd backend

# Crear entorno virtual
python -m venv venv

# Activar (elige según tu SO)
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt

# Crear archivo .env
# Copiar del .env.example y actualizar DB_NAME, DB_PASSWORD

# Ejecutar migraciones
python manage.py makemigrations
python manage.py migrate

# Crear usuario admin (opcional)
python manage.py createsuperuser

# Iniciar servidor Django
python manage.py runserver
```

✅ Backend corriendo en http://localhost:8000

## 💻 Paso 3: Configurar Frontend (3 min)

```bash
# En nueva terminal, ir a carpeta frontend
cd frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

✅ Frontend corriendo en http://localhost:5173

## 🎯 Paso 4: Usar la App (2 min)

1. Abre http://localhost:5173 en tu navegador
2. Click en "Regístrate aquí"
3. Completa el formulario:
   - Usuario: `testuser`
   - Email: `test@example.com`
   - Contraseña: `TestPass123` (mínimo 8 caracteres)
4. Auto-login al Dashboard
5. Click "➕ Nueva Tarea" y crea tu primera tarea
6. ¡Listo! 🎉

## 🧪 Pruebas Rápidas

### Crear Tarea
1. Click "Nueva Tarea"
2. Título: "Aprender Django"
3. Descripción: "Completar curso"
4. Estado: "En Progreso"
5. Click "Guardar"

### Filtrar
1. En "Filtrar Tareas" selecciona "En Progreso"
2. Solo mostrará esa tarea

### Marcar Completa
1. Click "Marcar Completa"
2. Tarea se tacha
3. Pasa a "Completadas" en estadísticas

### Editar
1. Click "Editar"
2. Modifica campos
3. Click "Guardar"

### Eliminar
1. Click "Eliminar"
2. Confirma eliminación

## 📡 Endpoints API Principales

```
# Login
POST http://localhost:8000/api/users/login/
Body: {"username": "testuser", "password": "TestPass123"}

# Crear Tarea
POST http://localhost:8000/api/tasks/
Header: Authorization: Bearer {token}
Body: {"title": "Mi Tarea", "status": "pending"}

# Listar Tareas
GET http://localhost:8000/api/tasks/?status=pending
Header: Authorization: Bearer {token}
```

## 🆘 Soluciones Rápidas

| Problema | Solución |
|----------|----------|
| "Can't connect to DB" | Verifica que PostgreSQL esté corriendo: `pg_isready` |
| "Port 8000 already in use" | `python manage.py runserver 8001` |
| "Port 5173 already in use" | `npm run dev -- --port 5174` |
| "Module not found" | Asegúrate de activar el venv y run `pip install -r requirements.txt` |
| "CORS error" | Verifica que frontend use `http://localhost:5173` |

## 📚 Próximos Pasos

1. **Explorar Admin**: http://localhost:8000/admin (con credenciales de superuser)
2. **Leer Funcionalidades**: Ver [FUNCIONALIDADES.md](FUNCIONALIDADES.md)
3. **Entender Arquitectura**: Ver [ARQUITECTURA.md](ARQUITECTURA.md)
4. **API Completa**: Ver [INSTALACION.md](INSTALACION.md)

## 🎓 Comandos Django Útiles

```bash
# Switch model changes to migrations
python manage.py makemigrations

# Apply migrations to DB
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Clear database (CUIDADO!)
python manage.py flush

# Django shell
python manage.py shell

# Run tests
python manage.py test
```

## 📦 Comandos Node/npm Útiles

```bash
# Instalar paquete
npm install package-name

# Compilar para producción
npm run build

# Limpiar dependencias
npm cache clean --force

# Actualizar paquetes
npm update
```

## 🚀 Deployment Rápido (Producción)

### Backend
```bash
pip install gunicorn
gunicorn config.wsgi:application --bind 0.0.0.0:8000
```

### Frontend
```bash
npm run build
# Sirve la carpeta dist con Nginx/Apache
```

## 💡 Tips

- ✅ Mantén dos terminales abiertas: una para Backend, otra para Frontend
- ✅ Los cambios en Frontend se recargan automáticamente (Hot Reload)
- ✅ Los cambios en Backend requieren reiniciar el servidor
- ✅ Usa `python manage.py shell` para testing rápido
- ✅ Revisa la consola del navegador para errores Frontend
- ✅ Revisa la terminal Django para errores Backend

---

¿Necesitas ayuda? Revisa los otros archivos en `/docs/` 📚
