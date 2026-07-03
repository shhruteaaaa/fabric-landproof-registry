@echo off
echo ====================================
echo   LAND PROOF REGISTRY
echo ====================================

echo.
echo Starting Docker Desktop...
start "" "C:\Program Files\Docker\Docker\Docker Desktop.exe"

echo Waiting for Docker...
timeout /t 15 > nul

echo.
echo Starting Hyperledger Fabric...
start cmd /k wsl bash -c "cd ~/fabric-dev/fabric-samples/test-network && /mnt/c/LandProofRegistry/scripts/start-fabric.sh"

timeout /t 10 > nul

echo.
echo Starting Backend...
start cmd /k wsl bash -c "/mnt/c/LandProofRegistry/scripts/backend.sh"

echo.
echo Starting Frontend...
start cmd /k powershell -NoExit -Command "cd C:\LandProofRegistry; npm run dev"

timeout /t 8 > nul

start http://localhost:5173
