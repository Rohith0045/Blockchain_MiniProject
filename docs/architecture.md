# Hyperledger Fabric Architecture

```mermaid
graph TD
    U[User Browser] --> UI[Web UI]
    UI --> API[Gateway API]
    API --> W[Fabric Wallet]
    API --> G[Fabric Gateway]
    G --> P1[Peer Org1]
    G --> P2[Peer Org2]
    G --> O[Orderer]
    P1 --> L[Fabric Ledger]
    P2 --> L
    O --> L
    CC[Chaincode] --> P1
    CC --> P2
```

## What each part does
- Web UI: collects supply chain input from the user.
- Gateway API: sends transactions to Fabric.
- Wallet: stores identities and certificates.
- Fabric Gateway: connects the client to the network.
- Peers: endorse transactions.
- Orderer: creates the ordered blocks.
- Ledger: stores the immutable history.
- Chaincode: defines supply chain business rules.
