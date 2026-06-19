// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {LibAppStorage, AppStorage} from "../libraries/LibAppStorage.sol";

contract VerificationFacet {
    event ProofVerified(bytes32 indexed proofId, bool result);

    // The off-chain backend verifies the Groth16 proof and records the result.
    function recordProof(bytes32 proofId, bool result) external {
        AppStorage storage s = LibAppStorage.appStorage();
        s.proofResult[proofId] = result;
        emit ProofVerified(proofId, result);
    }

    function getProofResult(bytes32 proofId) external view returns (bool) {
        return LibAppStorage.appStorage().proofResult[proofId];
    }
}
