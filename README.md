# Hyperledger Fabric Supply Chain Project

This project is a real Hyperledger Fabric supply chain solution. It uses Fabric chaincode, Fabric identities, and a client gateway instead of a custom local blockchain.

## Stack
- Hyperledger Fabric
- Chaincode in JavaScript
- Node.js gateway service
- Optional web client UI
- Fabric CA identities and wallets

## Project Goal
Track supply chain events such as:
- Manufacturer -> Distributor
- Distributor -> Retailer
- Retailer -> Customer

## Key Idea
The blockchain data lives in the Fabric ledger. The application only reads and writes through Fabric transactions.

## Included Scaffold
- `chaincode/supplychain-contract.js`
- `gateway/app.js`
- `client/index.html`
- `network/crypto-config.template.yaml`
- `network/configtx.template.yaml`
- `network/docker-compose.template.yml`
- `network/connection-profile.template.json`
- `scripts/bootstrap.ps1`
- `scripts/bootstrap.sh`
- `scripts/start-network.ps1`
- `scripts/create-channel.ps1`
- `scripts/deploy-chaincode.ps1`
