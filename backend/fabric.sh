#!/bin/bash

set -e

FABRIC_PATH="$HOME/fabric-dev/fabric-samples"
TEST_NETWORK="$FABRIC_PATH/test-network"

ACTION="$1"
LAND_ID="$2"
DATA_HASH="$3"
PROOF_TYPE="$4"

cd "$TEST_NETWORK"

export PATH="$TEST_NETWORK/../bin:$PATH"
export FABRIC_CFG_PATH="$FABRIC_PATH/config"

source scripts/envVar.sh

setGlobals 1

ORDERER_CA="$TEST_NETWORK/organizations/ordererOrganizations/example.com/orderers/orderer.example.com/msp/tlscacerts/tlsca.example.com-cert.pem"

ORG1_CA="$TEST_NETWORK/organizations/peerOrganizations/org1.example.com/peers/peer0.org1.example.com/tls/ca.crt"

ORG2_CA="$TEST_NETWORK/organizations/peerOrganizations/org2.example.com/peers/peer0.org2.example.com/tls/ca.crt"


# STORE PROOF
if [ "$ACTION" = "store" ]; then

    peer chaincode invoke \
        -o localhost:7050 \
        --ordererTLSHostnameOverride orderer.example.com \
        --tls \
        --cafile "$ORDERER_CA" \
        -C mychannel \
        -n landproof \
        --peerAddresses localhost:7051 \
        --tlsRootCertFiles "$ORG1_CA" \
        --peerAddresses localhost:9051 \
        --tlsRootCertFiles "$ORG2_CA" \
        -c "{\"function\":\"StoreProof\",\"Args\":[\"$LAND_ID\",\"$DATA_HASH\",\"$PROOF_TYPE\"]}"


# GET PROOF
elif [ "$ACTION" = "get" ]; then

    peer chaincode query \
        -C mychannel \
        -n landproof \
        -c "{\"function\":\"GetProof\",\"Args\":[\"$LAND_ID\"]}"

# GET PROOF HISTORY
elif [ "$ACTION" = "history" ]; then

    peer chaincode query \
        -C mychannel \
        -n landproof \
        -c "{\"function\":\"GetHistory\",\"Args\":[\"$LAND_ID\"]}"
# VERIFY PROOF
elif [ "$ACTION" = "verify" ]; then

    OUTPUT=$(peer chaincode query \
        -C mychannel \
        -n landproof \
        -c "{\"function\":\"GetProof\",\"Args\":[\"$LAND_ID\"]}")

    echo "$OUTPUT"

    if echo "$OUTPUT" | grep -q "\"dataHash\":\"$DATA_HASH\""; then
        echo "VERIFIED: Document hash matches the blockchain record."
    else
        echo "VERIFICATION FAILED: Document hash does not match."
        exit 1
    fi

# GET PROOF HISTORY

elif [ "$ACTION" = "history" ]; then

    peer chaincode query \
        -C mychannel \
        -n landproof \
        -c "{\"function\":\"GetProofHistory\",\"Args\":[\"$LAND_ID\"]}"
# UNKNOWN ACTION
else

    echo "Unknown action"
    echo "Available actions: store, get, verify"
    exit 1

fi
