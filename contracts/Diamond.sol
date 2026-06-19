// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

// Minimal Diamond (EIP-2535) for a college prototype.
// Maps each function selector to a facet and delegatecalls into it.
contract Diamond {
    // selector => facet address
    mapping(bytes4 => address) public facets;
    address public owner;

    struct FacetCut {
        address facet;
        bytes4[] selectors;
    }

    constructor(FacetCut[] memory cuts) {
        owner = msg.sender;
        for (uint256 i = 0; i < cuts.length; i++) {
            for (uint256 j = 0; j < cuts[i].selectors.length; j++) {
                facets[cuts[i].selectors[j]] = cuts[i].facet;
            }
        }
    }

    // Add or replace a single selector mapping (basic upgrade support).
    function setFacet(bytes4 selector, address facet) external {
        require(msg.sender == owner, "not owner");
        facets[selector] = facet;
    }

    // Delegate every call to the matching facet.
    fallback() external payable {
        address facet = facets[msg.sig];
        require(facet != address(0), "function not found");
        assembly {
            calldatacopy(0, 0, calldatasize())
            let result := delegatecall(gas(), facet, 0, calldatasize(), 0, 0)
            returndatacopy(0, 0, returndatasize())
            switch result
            case 0 {
                revert(0, returndatasize())
            }
            default {
                return(0, returndatasize())
            }
        }
    }

    receive() external payable {}
}
