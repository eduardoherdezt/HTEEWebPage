#!/bin/bash
# Script para iniciar el portafolio rápidamente

echo "🚀 Iniciando portafolio Eduardo Hernandez..."
echo ""

cd "$(dirname "$0")"

# Verificar si existe node_modules
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependencias..."
    npm install
fi

echo "🌐 Abriendo http://localhost:3000"
echo ""
echo "⚠️  El servidor está corriendo. Abre tu navegador en:"
echo "   http://localhost:3000"
echo ""
echo "Presiona Ctrl+C para detener el servidor"
echo ""

npm run dev
