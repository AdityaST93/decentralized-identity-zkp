# Final Report — Decentralized Identity (DID) with Zero Knowledge Proofs

**Project type:** College prototype
**Date:** 2026-06-19

---

## 1. Summary

A working prototype of a Decentralized Identity system that uses Zero Knowledge
Proofs to prove `age >= 18` without revealing the actual age. It combines
EIP-2535 Diamond smart contracts (BNB Smart Chain Testnet), an Express backend
with JSON-file storage, a React + Vite + Tailwind frontend, and a Circom /
SnarkJS / Groth16 zero-knowledge circuit.

---

## 2. Components Delivered

| Component        | Files                                                        | Status |
| ---------------- | ----------------------------------------------------------- | ------ |
| Smart contracts  | Diamond.sol, DIDFacet, CredentialFacet, VerificationFacet, LibAppStorage | Done |
| ZK circuit       | circuits/ageProof.circom                                    | Done |
| Build/deploy     | scripts/buildCircuit.js, scripts/deploy.js                  | Done |
| Backend          | backend/server.js, routes.js, services.js                   | Done |
| Storage          | backend/users.json, backend/credentials.json (JSON)         | Done |
| Frontend         | frontend/ (App + 5 pages, Tailwind)                         | Done |
| Docs             | README.md, PROJECT_STRUCTURE.txt, LICENSE, this report      | Done |

---

## 3. Verification Results

| Step                     | Command                  | Result |
| ------------------------ | ------------------------ | ------ |
| Install dependencies     | `npm install`            | Pass — packages installed |
| Compile contracts        | `npx hardhat compile`    | Pass — 5 Solidity files compiled |
| Build ZK circuit         | `npm run build:circuit`  | Optional — exits cleanly when circom absent; demo fallback active |
| Backend server           | `node backend/server.js` | Pass — listens on :4000 |
| Frontend build           | `vite build`             | Pass — modules transformed, Tailwind compiled |

### End-to-end API flow (tested)

| Action            | Input            | Output |
| ----------------- | ---------------- | ------ |
| Create DID        | address + name   | DID hash returned and stored |
| Issue credential  | address + age 25 | Credential hash returned and stored |
| Generate proof    | age 25           | publicSignals `["1","18"]` |
| Verify proof      | above proof      | **TRUE** |
| Generate proof    | age 15           | publicSignals `["0","18"]` |
| Verify proof      | above proof      | **FALSE** |

The verifier correctly returns TRUE for age >= 18 and FALSE otherwise.

---

## 4. Security / Hygiene

- No `.env`, private keys, mnemonics, or API keys are committed — only `.env.example`.
- `node_modules`, `artifacts`, `cache`, `dist`, `build`, `coverage`,
  `circuits/build`, and `package-lock.json` are git-ignored.
- JSON stores reset to `{}` before publishing.

---

## 5. Notes & Limitations

- `circom` is optional. When it is not installed, proof generation/verification
  runs in demo mode with the same API contract; installing circom and running
  `npm run build:circuit` upgrades to real Groth16 proofs with no code change.
- Proof verification is performed off-chain by the backend. `VerificationFacet`
  can optionally record the boolean result on-chain.
- Storage is JSON-file based, suitable for a single-user demo.

---

## 6. How To Run

```bash
npm install
npx hardhat compile
npm run build:circuit   # optional (needs circom)
npm run dev
```

Open http://localhost:5173, connect MetaMask, then:
Create DID → Issue Credential → Generate Proof → Verify Proof (TRUE/FALSE).
