import React, { useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import CreateDID from "./pages/CreateDID.jsx";
import IssueCredential from "./pages/IssueCredential.jsx";
import GenerateProof from "./pages/GenerateProof.jsx";
import VerifyProof from "./pages/VerifyProof.jsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/create-did", label: "Create DID" },
  { to: "/issue-credential", label: "Issue Credential" },
  { to: "/generate-proof", label: "Generate Proof" },
  { to: "/verify-proof", label: "Verify Proof" },
];

export default function App() {
  const [address, setAddress] = useState("");
  const { pathname } = useLocation();

  async function connect() {
    if (!window.ethereum) return alert("MetaMask not found");
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    setAddress(accounts[0]);
  }

  const shared = { address, setAddress };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
        <h1 className="text-lg font-bold">DID + ZKP</h1>
        <button
          onClick={connect}
          className="bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-semibold px-4 py-2 rounded"
        >
          {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "Connect MetaMask"}
        </button>
      </header>

      <nav className="flex flex-wrap gap-2 px-6 py-3 bg-white border-b">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`px-3 py-1 rounded text-sm ${
              pathname === l.to ? "bg-slate-900 text-white" : "bg-slate-100 hover:bg-slate-200"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>

      <main className="max-w-2xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create-did" element={<CreateDID {...shared} />} />
          <Route path="/issue-credential" element={<IssueCredential {...shared} />} />
          <Route path="/generate-proof" element={<GenerateProof />} />
          <Route path="/verify-proof" element={<VerifyProof />} />
        </Routes>
      </main>
    </div>
  );
}
