import React, { useState } from "react";

export default function IssueCredential({ address }) {
  const [age, setAge] = useState("");
  const [result, setResult] = useState(null);

  async function submit() {
    if (!address) return alert("Connect MetaMask first");
    const res = await fetch("/api/credential", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address, age }),
    });
    setResult(await res.json());
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 space-y-4">
      <h2 className="text-xl font-bold">Issue Credential</h2>
      <input
        type="number"
        className="w-full border rounded px-3 py-2"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <button onClick={submit} className="bg-slate-900 text-white px-4 py-2 rounded">
        Issue Credential
      </button>
      {result && (
        <pre className="bg-slate-100 p-3 rounded text-xs break-all whitespace-pre-wrap">
          Credential hash: {result.credentialHash}
        </pre>
      )}
    </div>
  );
}
