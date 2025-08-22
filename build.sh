#!/bin/bash

# Script de build para Vercel
echo "Iniciando build para LV Solutions..."

# Build do cliente
echo "Building client..."
npm run build

# Copiar assets para o diretório de saída
echo "Copying assets..."
cp -r attached_assets client/dist/

echo "Build concluído com sucesso!"