#!/bin/bash

echo "===================================="
echo " Starting Hyperledger Fabric..."
echo "===================================="

cd /Users/nisthagoyal/fabric-dev/fabric-samples/test-network || {
    echo "❌ Fabric test-network not found."
    exit 1
}

# Check if peer container is already running
if docker ps --format "{{.Names}}" | grep -q "peer0.org1.example.com"; then
    echo "✅ Fabric network is already running."
else
    echo "🚀 Starting Fabric network..."
    ./network.sh up createChannel -ca
fi

echo ""
echo "✅ Fabric is ready!"
