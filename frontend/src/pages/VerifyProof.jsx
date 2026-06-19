import React, { useState } from "react";

export default function VerifyProof() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function submit() {
    setError("");
    setResult(null);
    const saved = localStorage.getItem("ageProof");
    if (!saved) return setError("No proof found. Generate one first.");
    const res = await fetch("/api/proof/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: saved,
    });
    const data = await res.json();
    setResult(data.result);
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 space-y-4">
      <h2 className="text-xl font-bold">Verify Proof</h2>
      <p className="text-sm text-slate-600">
        Verifies the last generated proof and returns TRUE or FALSE.
      </p>
      <button onClick={submit} className="bg-slate-900 text-white px-4 py-2 rounded">
        Verify
      </button>
      {error && <p className="text-red-600 text-sm">{error}</p>}
      {result !== null && (
        <div
          className={`text-2xl font-bold ${result ? "text-green-600" : "text-red-600"}`}
        >
          {result ? "TRUE" : "FALSE"}
        </div>
      )}
    </div>
  );
}
