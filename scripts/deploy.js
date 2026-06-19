import hre from "hardhat";

// Computes the 4-byte selectors of a contract's external functions.
function selectors(contract) {
  return contract.interface.fragments
    .filter((f) => f.type === "function")
    .map((f) => contract.interface.getFunction(f.name).selector);
}

async function deployFacet(name) {
  const Factory = await hre.ethers.getContractFactory(name);
  const facet = await Factory.deploy();
  await facet.waitForDeployment();
  return facet;
}

async function main() {
  const did = await deployFacet("DIDFacet");
  const cred = await deployFacet("CredentialFacet");
  const ver = await deployFacet("VerificationFacet");

  const cuts = [
    { facet: await did.getAddress(), selectors: selectors(did) },
    { facet: await cred.getAddress(), selectors: selectors(cred) },
    { facet: await ver.getAddress(), selectors: selectors(ver) },
  ];

  const Diamond = await hre.ethers.getContractFactory("Diamond");
  const diamond = await Diamond.deploy(cuts);
  await diamond.waitForDeployment();

  console.log("Diamond deployed at:", await diamond.getAddress());
  console.log("Add this to your .env as DIAMOND_ADDRESS");
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
