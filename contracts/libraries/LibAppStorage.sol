// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

// Shared storage for all facets (Diamond Standard EIP-2535).
struct AppStorage {
    // user address => DID hash
    mapping(address => bytes32) didHash;
    // user address => credential hash
    mapping(address => bytes32) credentialHash;
    // proof identifier => verified result
    mapping(bytes32 => bool) proofResult;
}

library LibAppStorage {
    // Fixed slot so every facet reads the same storage.
    bytes32 internal constant APP_STORAGE_POSITION =
        keccak256("did.zkp.app.storage");

    function appStorage() internal pure returns (AppStorage storage s) {
        bytes32 position = APP_STORAGE_POSITION;
        assembly {
            s.slot := position
        }
    }
}
