#!/bin/bash

echo ""
echo "========================================"
echo "   LAND PROOF REGISTRY STATUS"
echo "========================================"

# Docker
if docker info >/dev/null 2>&1; then
    echo "🐳 Docker           : ✅ Running"
else
    echo "🐳 Docker           : ❌ Not Running"
fi

# Fabric
if docker ps --format "{{.Names}}" | grep -q "peer0.org1.example.com"; then
    echo "⛓️  Fabric Network   : ✅ Running"
else
    echo "⛓️  Fabric Network   : ❌ Stopped"
fi

# Backend
if curl -s http://localhost:5000 >/dev/null 2>&1; then
    echo "🖥️  Backend         : ✅ Running"
else
    echo "🖥️  Backend         : ❌ Stopped"
fi

# Frontend
if curl -s http://localhost:5173 >/dev/null 2>&1; then
    echo "🌐 Frontend         : ✅ Running"
else
    echo "🌐 Frontend         : ❌ Stopped"
fi

echo "========================================"
