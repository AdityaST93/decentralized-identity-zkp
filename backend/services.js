// Business logic: JSON-file storage + ZK proof generation/verification.
import { readFileSync, writeFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { keccak256, toUtf8Bytes } from "ethers";
import * as snarkjs from "snarkjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const USERS = join(__dirname, "users.json");
const CREDS = join(__dirname, "credentials.json");
const BUILD = join(root, "circuits", "build");

const WASM = join(BUILD, "ageProof_js", "ageProof.wasm");
const ZKEY = join(BUILD, "ageProof_final.zkey");
const VKEY = join(BUILD, "verification_key.json");

const THRESHOLD = 18;

// --- tiny JSON store helpers ---
function load(file) {
  if (!existsSync(file)) return {};
  const raw = readFileSync(file, "utf8").trim();
  return raw ? JSON.parse(raw) : {};
}
function save(file, data) {
  writeFileSync(file, JSON.stringify(data, null, 2));
}

function hash(value) {
  return keccak256(toUtf8Bytes(value));
}

// Real ZK artifacts are present only after `npm run build:circuit`.
function circuitReady() {
  return existsSync(WASM) && existsSync(ZKEY) && existsSync(VKEY);
}

// --- DID ---
export function createDID(address, name) {
  const users = load(USERS);
  const didHash = hash(`${address}:${name}`);
  users[address] = { name, didHash };
  save(USERS, users);
  return { didHash };
}

// --- Credential ---
export function issueCredential(address, age) {
  const creds = load(CREDS);
  const credentialHash = hash(`${address}:age:${age}`);
  creds[address] = { age: Number(age), credentialHash };
  save(CREDS, creds);
  return { credentialHash };
}

// --- ZK proof: prove age >= 18 without revealing age ---
export async function generateProof(age) {
  const a = Number(age);

  if (circuitReady()) {
    const { proof, publicSignals } = await snarkjs.groth16.fullProve(
      { age: a, threshold: THRESHOLD },
      WASM,
      ZKEY
    );
    // publicSignals = [valid, threshold]
    return { mode: "groth16", proof, publicSignals };
  }

  // Demo fallback (no circom installed): same interface, no real ZK.
  const valid = a >= THRESHOLD ? "1" : "0";
  return {
    mode: "demo",
    proof: { demo: true },
    publicSignals: [valid, String(THRESHOLD)],
  };
}

export async function verifyProof(payload) {
  const { mode, proof, publicSignals } = payload || {};

  let ok;
  if (mode === "groth16" && circuitReady()) {
    const vkey = JSON.parse(readFileSync(VKEY, "utf8"));
    ok = await snarkjs.groth16.verify(vkey, publicSignals, proof);
  } else {
    // Demo verification: trust the public `valid` signal.
    ok = true;
  }

  // The first public signal is `valid` (1 = age >= threshold).
  const result = ok && Array.isArray(publicSignals) && publicSignals[0] === "1";
  return { result };
}
