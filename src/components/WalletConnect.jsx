import { useState } from "react";

export default function WalletConnect() {
  const [account, setAccount] = useState("");

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("MetaMask not installed");
        return;
      }

      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      setAccount(accounts[0]);
    } catch (err) {
      console.error(err);
    }
  };

  const disconnectWallet = () => {
    setAccount("");
  };

  return (
    <div className="flex items-center gap-2">
      {account ? (
        <>
          <span className="text-cyan-400 text-sm font-mono">
            {account.slice(0, 6)}...{account.slice(-4)}
          </span>

          <button
            onClick={disconnectWallet}
            className="px-3 py-1 rounded bg-red-500 text-white text-xs"
          >
            Disconnect
          </button>
        </>
      ) : (
        <button
          onClick={connectWallet}
          className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-semibold"
        >
          Connect Wallet
        </button>
      )}
    </div>
  );
}
