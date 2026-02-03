#!/bin/bash

echo "🚀 Iniciando servidor backend..."
node server/index.js &
BACKEND_PID=$!

echo "⏳ Aguardando backend iniciar..."
sleep 3

echo "🎨 Iniciando frontend..."
cd client && npm run dev

wait $BACKEND_PID
