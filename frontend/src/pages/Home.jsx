import React from "react";

export default function Home() {
  return (
    <div className="bg-white rounded-lg shadow p-6 space-y-3">
      <h2 className="text-xl font-bold">Decentralized Identity with Zero Knowledge Proofs</h2>
      <p className="text-sm text-slate-600">
        College prototype on BNB Smart Chain Testnet using the Diamond Standard (EIP-2535)
        and a Groth16 age circuit.
      </p>
      <ol className="list-decimal list-inside text-sm space-y-1">
        <li>Connect MetaMask.</li>
        <li>Create a DID (its hash is stored).</li>
        <li>Issue an age credential (its hash is stored).</li>
        <li>Generate a proof that age &ge; 18 without revealing the age.</li>
        <li>Verify the proof &mdash; returns TRUE or FALSE.</li>
      </ol>
    </div>
  );
}
