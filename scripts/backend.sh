#!/bin/bash

echo "===================================="
echo " Starting Backend Server..."
echo "===================================="

cd /mnt/c/LandProofRegistry/backend || exit

"/mnt/c/Program Files/nodejs/node.exe" server.js
