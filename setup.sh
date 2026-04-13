#!/bin/bash

# Script de inicio rápido para To-Do Pro
# Uso: bash setup.sh

echo "🚀 To-Do Pro - Setup Script"
echo "=========================="
echo ""

# Verificar Python
echo "✓ Verificando Python..."
if ! command -v python &> /dev/null; then
    echo "✗ Python no encontrado. Descargalo desde https://www.python.org/downloads/"
    exit 1
fi
python --version

# Verificar PostgreSQL
echo "✓ Verificando PostgreSQL..."
if ! command -v psql &> /dev/null; then
    echo "✗ PostgreSQL no encontrado. Descargalo desde https://www.postgresql.org/download/"
    exit 1
fi
psql --version

# Verificar Node.js
echo "✓ Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo "✗ Node.js no encontrado. Descargalo desde https://nodejs.org/"
    exit 1
fi
node --version

echo ""
echo "✓ Todas las dependencias están instaladas"
echo ""

# Setup Backend
echo "🔧 Configurando Backend..."
cd backend

if [ ! -d "venv" ]; then
    echo "Creando entorno virtual..."
    python -m venv venv
fi

echo "Activando entorno virtual..."
if [ -f "venv/Scripts/activate" ]; then
    source venv/Scripts/activate  # Windows
elif [ -f "venv/bin/activate" ]; then
    source venv/bin/activate  # Mac/Linux
fi

echo "Instalando dependencias..."
pip install -r requirements.txt

echo "Ejecutando migraciones..."
python manage.py migrate

echo "✓ Backend configurado"
echo ""

# Setup Frontend
echo "🎨 Configurando Frontend..."
cd ../frontend

echo "Instalando dependencias..."
npm install

echo "✓ Frontend configurado"
echo ""

echo "✓ ¡Todo listo!"
echo ""
echo "Para iniciar:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend"
echo "  source venv/bin/activate  # o venv\\Scripts\\activate en Windows"
echo "  python manage.py runserver"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "Abre http://localhost:5173 en tu navegador 🎉"
