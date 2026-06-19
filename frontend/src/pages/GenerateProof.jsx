import React, { useState } from "react";

export default function GenerateProof() {
  const [age, setAge] = useState("");
  const [proof, setProof] = useState(null);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    try {
      const res = await fetch("/api/proof/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ age }),
      });
      const data = await res.json();
      setProof(data);
      if (data.publicSignals) {
        // Save for the Verify Proof page.
        localStorage.setItem("ageProof", JSON.stringify(data));
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 space-y-4">
      <h2 className="text-xl font-bold">Generate Age Proof (age &ge; 18)</h2>
      <input
        type="number"
        className="w-full border rounded px-3 py-2"
        placeholder="Your age (kept private)"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <button
        onClick={submit}
        disabled={loading}
        className="bg-slate-900 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate Proof"}
      </button>
      {proof && (
        <pre className="bg-slate-100 p-3 rounded text-xs break-all whitespace-pre-wrap max-h-72 overflow-auto">
          {JSON.stringify(proof, null, 2)}
        </pre>
      )}
    </div>
  );
}
