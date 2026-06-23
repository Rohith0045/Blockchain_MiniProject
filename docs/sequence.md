# Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant UI
    participant API
    participant Gateway
    participant Peer
    participant Ledger

    User->>UI: Enter transaction
    UI->>API: Submit request
    API->>Gateway: SubmitTransaction()
    Gateway->>Peer: Endorse transaction
    Peer->>Ledger: Write block
    Ledger-->>Peer: Commit success
    Peer-->>Gateway: Response
    Gateway-->>API: Result
    API-->>UI: Show confirmation
```
