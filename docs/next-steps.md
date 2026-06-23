# Next Steps to Make This Real

1. Install Hyperledger Fabric binaries and test network.
2. Generate org certificates with Fabric CA.
3. Create a channel and join peers.
4. Deploy `supplychain-contract.js` as chaincode.
5. Set `CONNECTION_PROFILE` to the real JSON profile.
6. Create an app identity in the wallet.
7. Start the gateway app.
8. Open `client/index.html` through the gateway and test transactions.

## Helpful Templates
- `network/crypto-config.template.yaml`
- `network/configtx.template.yaml`
- `network/docker-compose.template.yml`
- `scripts/start-network.ps1`
- `scripts/create-channel.ps1`
- `scripts/deploy-chaincode.ps1`
