export const mockProofs = [
  {
    id: "proof_001",
    landID: "LAND100",
    dataHash: "HASH111",
    proofType: "SaleDeed",
    submittedBy: "Org1MSP::CN=admin,OU=admin,O=Hyperledger",
    timestamp: "2026-06-11T09:14:32Z",
    blockNumber: 14823,
    txID: "a3f9e2b1c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1",
    verified: true,
  },
  {
    id: "proof_002",
    landID: "LAND100",
    dataHash: "HASH222",
    proofType: "SurveyMap",
    submittedBy: "Org2MSP::CN=surveyor1,OU=client,O=Hyperledger",
    timestamp: "2026-06-10T14:22:10Z",
    blockNumber: 14801,
    txID: "b4a8c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4",
    verified: true,
  },
  {
    id: "proof_003",
    landID: "LAND100",
    dataHash: "HASH333",
    proofType: "OwnershipCertificate",
    submittedBy: "Org1MSP::CN=registrar,OU=admin,O=Hyperledger",
    timestamp: "2026-06-09T11:05:47Z",
    blockNumber: 14789,
    txID: "c5b9d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5",
    verified: true,
  },
  {
    id: "proof_004",
    landID: "LAND200",
    dataHash: "HASH441",
    proofType: "SaleDeed",
    submittedBy: "Org2MSP::CN=agent2,OU=client,O=Hyperledger",
    timestamp: "2026-06-08T08:30:00Z",
    blockNumber: 14754,
    txID: "d6c0e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6",
    verified: false,
  },
  {
    id: "proof_005",
    landID: "LAND301",
    dataHash: "HASH551",
    proofType: "SurveyMap",
    submittedBy: "Org1MSP::CN=surveyor2,OU=client,O=Hyperledger",
    timestamp: "2026-06-07T16:45:22Z",
    blockNumber: 14742,
    txID: "e7d1f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7",
    verified: true,
  },
];

export const mockStats = {
  totalLands: 3,
  totalProofs: 5,
  totalVerified: 4,
  pendingReview: 1,
  lastBlockHeight: 14823,
  networkPeers: 4,
  channelName: "landchannel",
  chaincodeVersion: "v2.1.0",
};

export const mockAuditLog = [
  { id: "aud_001", actor: "Org1MSP::CN=admin", action: "StoreProof", landID: "LAND100", hash: "HASH111", timestamp: "2026-06-11T09:14:32Z", status: "SUCCESS" },
  { id: "aud_002", actor: "Org2MSP::CN=surveyor1", action: "StoreProof", landID: "LAND100", hash: "HASH222", timestamp: "2026-06-10T14:22:10Z", status: "SUCCESS" },
  { id: "aud_003", actor: "Org1MSP::CN=registrar", action: "VerifyProof", landID: "LAND100", hash: "HASH222", timestamp: "2026-06-10T14:30:00Z", status: "SUCCESS" },
  { id: "aud_004", actor: "Org1MSP::CN=registrar", action: "StoreProof", landID: "LAND100", hash: "HASH333", timestamp: "2026-06-09T11:05:47Z", status: "SUCCESS" },
  { id: "aud_005", actor: "Org2MSP::CN=agent2", action: "StoreProof", landID: "LAND200", hash: "HASH441", timestamp: "2026-06-08T08:30:00Z", status: "FAILED" },
  { id: "aud_006", actor: "Org1MSP::CN=surveyor2", action: "StoreProof", landID: "LAND301", hash: "HASH551", timestamp: "2026-06-07T16:45:22Z", status: "SUCCESS" },
  { id: "aud_007", actor: "Org1MSP::CN=admin", action: "GetAllProofs", landID: "LAND100", hash: "—", timestamp: "2026-06-11T09:00:10Z", status: "SUCCESS" },
];

export const proofTypeColors = {
  SaleDeed: "text-violet-400 bg-violet-400/10 border-violet-400/30",
  SurveyMap: "text-cyan-400 bg-cyan-400/10 border-cyan-400/30",
  OwnershipCertificate: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
};

export const actionColors = {
  StoreProof: "text-blue-400 bg-blue-400/10",
  VerifyProof: "text-emerald-400 bg-emerald-400/10",
  GetAllProofs: "text-slate-400 bg-slate-400/10",
  GetLatestProof: "text-amber-400 bg-amber-400/10",
};
