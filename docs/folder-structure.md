# Folder Structure

```text
fabric-supply-chain/
├── README.md
├── docs/
│   ├── architecture.md
│   └── folder-structure.md
├── chaincode/
│   └── supplychain-contract.js
├── gateway/
│   └── app.js
├── client/
│   └── index.html
└── network/
    └── connections/
```

## Why each folder exists
- chaincode: smart contract logic for supply chain records.
- gateway: client service that talks to Fabric.
- client: web pages for users.
- network: connection profiles and Fabric network files.
- docs: project explanation and diagrams.
