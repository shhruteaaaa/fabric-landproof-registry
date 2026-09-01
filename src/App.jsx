import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import StoreProof from "./pages/StoreProof";
import VerifyProof from "./pages/VerifyProof";
import ProofHistory from "./pages/ProofHistory";
import AuditTrail from "./pages/AuditTrail";
import { mockProofs, mockStats } from "./data/mockData";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(true);
  const [proofs, setProofs] = useState([]);
  const [currentLandID, setCurrentLandID] = useState("LAND100");

useEffect(() => {
  fetch(`http://localhost:5000/api/history/${currentLandID}`)
    .then((res) => res.json())
    .then((data) => {
const formatted = data.map((item) => ({

  landID: item.value?.landID || currentLandID,

  proofType: item.value?.proofType || "DOCUMENT",

  dataHash: item.value?.dataHash || "",

  submittedBy:
    item.value?.lastUpdatedBy ||
    "Hyperledger Fabric",

  timestamp:
    item.value?.timestamp ||
    new Date(
      Number(item.timestamp?.seconds) * 1000
    ).toISOString(),

  status: item.value?.status || "STORED",

  txId: item.txId,

}));
      setProofs(formatted);
    })
    .catch((err) => {
      console.error("Failed to fetch blockchain data:", err);
      setProofs([]);
    });
}, [currentLandID]);
  const addProof = (newProof) => {
    setProofs((prev) => [newProof, ...prev]);
  };

  const pages = { dashboard: Dashboard, store: StoreProof, verify: VerifyProof, history: ProofHistory, audit: AuditTrail };
  const PageComponent = pages[activePage] || Dashboard;

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
        <Sidebar activePage={activePage} setActivePage={setActivePage} darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="flex-1 overflow-y-auto bg-slate-950">
          <PageComponent
  proofs={proofs}
  stats={mockStats}
  addProof={addProof}
  setCurrentLandID={setCurrentLandID}
/>
        </main>
      </div>
    </div>
  );
}
