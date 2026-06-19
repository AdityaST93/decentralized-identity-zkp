# Decentralized Identity (DID) with Zero Knowledge Proofs

A lightweight prototype demonstrating self-sovereign identity on the
**BNB Smart Chain Testnet**, combined with **Zero Knowledge Proofs** that let a
user prove a fact about themselves (e.g. *"I am at least 18"*) **without
revealing the underlying data** (their actual age).

> Academic / college prototype — intentionally minimal, easy to read, and easy to zip and share. Not production software.

---

## Overview

Traditional identity systems force users to over-share personal data. This
project shows an alternative:

1. A user creates a **Decentralized Identifier (DID)**; only its hash is stored.
2. An issuer grants a **verifiable credential** (an age claim); only its hash is stored.
3. The user generates a **Groth16 zero-knowledge proof** that `age >= 18`.
4. A verifier checks the proof and gets back a simple **TRUE / FALSE** — learning
   nothing about the real age.

Smart contracts follow the **Diamond Standard (EIP-2535)**, so identity, credential,
and verification logic live in separate upgradeable facets sharing one storage layout.

---

## Features

- Connect a **MetaMask** wallet.
- Create a **DID** and store its hash.
- Issue a **credential** and store its hash.
- Generate a **zero-knowledge age proof** (`age >= 18`) without revealing age.
- **Verify** the proof and return **TRUE** or **FALSE**.
- **Diamond Pattern (EIP-2535)** smart contracts with shared app storage.
- JSON-file storage (no database) for a frictionless demo.
- **Automatic demo fallback**: runs even when the `circom` compiler is not installed.

---

## Tech Stack

| Layer            | Technology                                   |
| ---------------- | -------------------------------------------- |
| Blockchain       | BNB Smart Chain Testnet (chainId 97)         |
| Contract pattern | Diamond Standard (EIP-2535)                   |
| Smart contracts  | Solidity 0.8.24, Hardhat                      |
| Zero Knowledge   | Circom, SnarkJS, Groth16                      |
| Backend          | Node.js, Express                              |
| Storage          | JSON files                                    |
| Frontend         | React, Vite, TailwindCSS                      |

---

## Architecture

```
        MetaMask
           |
           v
   React + Vite + Tailwind  ---- /api ---->  Express backend
   (DID / Credential / Proof UI)            (routes.js, services.js)
                                                  |
                          +-----------------------+-----------------------+
                          |                       |                       |
                   JSON storage            SnarkJS / Groth16       Hardhat + ethers
                (users.json,               (ageProof circuit,      (Diamond + facets on
                 credentials.json)          demo fallback)          BNB Testnet)
```

The on-chain **Diamond** routes each function selector to a facet via `delegatecall`:

- `DIDFacet` — stores the DID hash per user.
- `CredentialFacet` — stores the credential hash per user.
- `VerificationFacet` — records proof verification results on-chain.
- `LibAppStorage` — single shared storage struct used by all facets.

The zero-knowledge proof is produced and verified **off-chain** by the backend.
When the `circom` compiler and circuit artifacts are present, real Groth16 proofs
are used; otherwise the backend transparently falls back to demo mode with the
same request/response shape.

---

## Folder Structure

```
.
├── contracts/
│   ├── Diamond.sol                 # Minimal EIP-2535 diamond (selector routing)
│   ├── facets/
│   │   ├── DIDFacet.sol            # Create / read DID hash
│   │   ├── CredentialFacet.sol     # Issue / read credential hash
│   │   └── VerificationFacet.sol   # Record / read proof result
│   └── libraries/
│       └── LibAppStorage.sol       # Shared diamond storage
├── circuits/
│   └── ageProof.circom             # Groth16 circuit: prove age >= threshold
├── scripts/
│   ├── deploy.js                   # Deploy diamond + facets to BSC Testnet
│   └── buildCircuit.js             # Compile circuit + Groth16 trusted setup
├── backend/
│   ├── server.js                   # Express app entry
│   ├── routes.js                   # REST routes
│   ├── services.js                 # DID/credential logic + ZK proof/verify
│   ├── users.json                  # DID store (JSON)
│   └── credentials.json            # Credential store (JSON)
├── frontend/
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx                 # Layout, routing, MetaMask connect
│       ├── index.css               # Tailwind entry
│       └── pages/
│           ├── Home.jsx
│           ├── CreateDID.jsx
│           ├── IssueCredential.jsx
│           ├── GenerateProof.jsx
│           └── VerifyProof.jsx
├── hardhat.config.js
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.example
├── package.json
├── PROJECT_STRUCTURE.txt
├── FINAL_REPORT.md
├── LICENSE
└── README.md
```

---

## Installation

> Prerequisites: **Node.js**, **npm**, and **Hardhat** installed.
> `circom` is **optional** (see note below).

```bash
# 1. Install dependencies
npm install

# 2. Create a local env file from the template
cp .env.example .env
```

`.env` values are only needed for deploying to BNB Testnet; the local demo runs
without them.

---

## How To Run

```bash
# Compile the smart contracts
npx hardhat compile

# (Optional) Build the real ZK circuit — requires the circom compiler
npm run build:circuit

# Start backend (:4000) and frontend (:5173) together
npm run dev
```

Then open **http://localhost:5173** in a browser with MetaMask installed.

To deploy the Diamond to BNB Testnet (optional):

```bash
npm run deploy
```

### Note on circom (optional)

`circom` is **not required** to run the demo. If the `circom` compiler is not
installed, `npm run build:circuit` prints install instructions and exits, and the
**backend automatically falls back to demo mode** — the full DID → Credential →
Proof → Verify flow still works end-to-end and returns TRUE / FALSE. Installing
circom and running `npm run build:circuit` upgrades proof generation to real
Groth16 with no code changes.

---

## Project Flow

```
Connect MetaMask
      |
      v
Create DID  ----------->  DID hash stored (users.json)
      |
      v
Issue Credential  ----->  Credential hash stored (credentials.json)
      |
      v
Generate Age Proof  --->  ZK proof that age >= 18 (age stays private)
      |
      v
Verify Proof  --------->  Returns TRUE or FALSE
```

---

## Future Improvements

- On-chain verification of the Groth16 proof via an auto-generated Solidity verifier.
- Full EIP-2535 `diamondCut` with loupe functions instead of the minimal router.
- Real DID documents (W3C DID spec) and verifiable credential signing.
- Multiple ZK circuits (country, membership, income bracket, etc.).
- Replace JSON files with a proper datastore for multi-user scenarios.
- Wallet-signed requests so the backend trusts the caller's address.

---

## License

Released under the **MIT License**. See [LICENSE](./LICENSE).
