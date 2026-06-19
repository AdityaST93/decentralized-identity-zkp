// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {LibAppStorage, AppStorage} from "../libraries/LibAppStorage.sol";

contract CredentialFacet {
    event CredentialIssued(address indexed user, bytes32 credentialHash);

    // Store the hash of a credential issued to `user`.
    function issueCredential(address user, bytes32 credentialHash) external {
        AppStorage storage s = LibAppStorage.appStorage();
        s.credentialHash[user] = credentialHash;
        emit CredentialIssued(user, credentialHash);
    }

    function getCredential(address user) external view returns (bytes32) {
        return LibAppStorage.appStorage().credentialHash[user];
    }
}
