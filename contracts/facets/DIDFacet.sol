// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {LibAppStorage, AppStorage} from "../libraries/LibAppStorage.sol";

contract DIDFacet {
    event DIDCreated(address indexed user, bytes32 didHash);

    // Store the hash of the caller's DID document.
    function createDID(bytes32 didHash) external {
        AppStorage storage s = LibAppStorage.appStorage();
        s.didHash[msg.sender] = didHash;
        emit DIDCreated(msg.sender, didHash);
    }

    function getDID(address user) external view returns (bytes32) {
        return LibAppStorage.appStorage().didHash[user];
    }
}
