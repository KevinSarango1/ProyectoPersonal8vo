@echo off
REM Script de inicio rápido para To-Do Pro (Windows)
REM Uso: setup.bat

echo.
echo 🚀 To-Do Pro - Setup Script (Windows)
echo =====================================
echo.

REM Verificar Python
echo Verificando Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo. ✗ Python no encontrado. Descargalo desde https://www.python.org/downloads/
    pause
    exit /b 1
)

REM Verificar PostgreSQL
echo Verificando PostgreSQL...
psql --version >nul 2>&1
if errorlevel 1 (
    echo ✗ PostgreSQL no encontrado. Descargalo desde https://www.postgresql.org/download/
    pause
    exit /b 1
)

REM Verificar Node.js
echo Verificando Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ✗ Node.js no encontrado. Descargalo desde https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Todas las dependencias están instaladas
echo.

REM Setup Backend
echo 🔧 Configurando Backend...
cd backend

if not exist "venv" (
    echo Creando entorno virtual...
    python -m venv venv
)

echo Activando entorno virtual...
call venv\Scripts\activate.bat

echo Instalando dependencias...
pip install -r requirements.txt

echo Ejecutando migraciones...
python manage.py migrate

echo ✓ Backend configurado
echo.

REM Setup Frontend
echo 🎨 Configurando Frontend...
cd ..\frontend

echo Instalando dependencias...
call npm install

echo ✓ Frontend configurado
echo.

echo ✓ ¡Todo listo!
echo.
echo Para iniciar:
echo.
echo Terminal 1 (Backend):
echo   cd backend
echo   venv\Scripts\activate
echo   python manage.py runserver
echo.
echo Terminal 2 (Frontend):
echo   cd frontend
echo   npm run dev
echo.
echo Abre http://localhost:5173 en tu navegador 🎉
echo.
pause
