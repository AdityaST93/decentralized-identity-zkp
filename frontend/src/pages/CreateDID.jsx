import React, { useState } from "react";

export default function CreateDID({ address }) {
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);

  async function submit() {
    if (!address) return alert("Connect MetaMask first");
    const res = await fetch("/api/did", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address, name }),
    });
    setResult(await res.json());
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 space-y-4">
      <h2 className="text-xl font-bold">Create DID</h2>
      <input
        className="w-full border rounded px-3 py-2"
        placeholder="Full name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={submit} className="bg-slate-900 text-white px-4 py-2 rounded">
        Create DID
      </button>
      {result && (
        <pre className="bg-slate-100 p-3 rounded text-xs break-all whitespace-pre-wrap">
          DID hash: {result.didHash}
        </pre>
      )}
    </div>
  );
}
