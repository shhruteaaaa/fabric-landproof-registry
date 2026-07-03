#!/bin/bash

echo "========================================="
echo " LAND PROOF REGISTRY"
echo " Automated Startup"
echo "========================================="

# ---------- Docker ----------
echo ""
echo "Checking Docker..."

if ! docker info >/dev/null 2>&1; then
    echo "❌ Docker Desktop is not running."
    echo "Please start Docker Desktop first."
    exit 1
fi

echo "✅ Docker is running."

# ---------- Fabric ----------
echo ""
echo "Starting Fabric..."

/mnt/c/LandProofRegistry/scripts/start-fabric.sh

# ---------- Backend ----------
echo ""
echo "Starting Backend..."

gnome-terminal -- bash -c "/mnt/c/LandProofRegistry/scripts/backend.sh; exec bash" 2>/dev/null \
|| cmd.exe /c start cmd /k "wsl /mnt/c/LandProofRegistry/scripts/backend.sh"

sleep 3

# ---------- Frontend ----------
echo ""
echo "Starting Frontend..."

cmd.exe /c start cmd /k "cd C:\LandProofRegistry && npm run dev"

sleep 5

echo ""
echo "Opening Browser..."

cmd.exe /c start http://localhost:5173

echo ""
echo "🚀 Project Started Successfully!"
