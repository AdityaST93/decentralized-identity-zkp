// One-shot helper: compiles ageProof.circom and runs a Groth16 trusted setup.
// Requires the `circom` compiler (v2) on PATH and snarkjs (installed via npm).
// Output goes to circuits/build/ (gitignored).
import { execSync } from "child_process";
import { mkdirSync, existsSync } from "fs";

const BUILD = "circuits/build";

function has(cmd) {
  try {
    execSync(cmd, { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function run(cmd) {
  console.log("> " + cmd);
  execSync(cmd, { stdio: "inherit" });
}

if (!has("circom --version")) {
  console.error(
    [
      "",
      "circom (v2) compiler not found on PATH.",
      "Install it once, then re-run `npm run build:circuit`:",
      "  - Windows: download circom.exe from https://github.com/iden3/circom/releases",
      "    and add it to PATH, OR build with Rust: cargo install --git https://github.com/iden3/circom",
      "",
      "The app still runs without it: the backend uses a demo fallback for proof",
      "generation/verification until these artifacts exist.",
      "",
    ].join("\n")
  );
  process.exit(1);
}

if (!existsSync(BUILD)) mkdirSync(BUILD, { recursive: true });

// 1. Compile circuit -> R1CS + WASM
run(`circom circuits/ageProof.circom --r1cs --wasm --sym -o ${BUILD}`);

// 2. Powers of Tau (tiny ceremony, fine for a prototype)
run(`npx snarkjs powersoftau new bn128 12 ${BUILD}/pot12_0.ptau -v`);
run(`npx snarkjs powersoftau contribute ${BUILD}/pot12_0.ptau ${BUILD}/pot12_1.ptau --name="prototype" -v -e="random"`);
run(`npx snarkjs powersoftau prepare phase2 ${BUILD}/pot12_1.ptau ${BUILD}/pot12_final.ptau -v`);

// 3. Groth16 setup -> proving + verification keys
run(`npx snarkjs groth16 setup ${BUILD}/ageProof.r1cs ${BUILD}/pot12_final.ptau ${BUILD}/ageProof_0.zkey`);
run(`npx snarkjs zkey contribute ${BUILD}/ageProof_0.zkey ${BUILD}/ageProof_final.zkey --name="prototype" -v -e="random2"`);
run(`npx snarkjs zkey export verificationkey ${BUILD}/ageProof_final.zkey ${BUILD}/verification_key.json`);

console.log("\nCircuit build complete. Artifacts are in circuits/build/");
