# Deployment Runbook

This runbook shows the order of work for a real Hyperledger Fabric deployment.

## 1. Prepare the environment
- Install Docker Desktop.
- Install Node.js.
- Download Fabric binaries and sample scripts.
- Open a terminal in `fabric-supply-chain`.

## 2. Generate crypto material
Use Fabric CA or `cryptogen` to generate certificates based on `network/crypto-config.template.yaml`.

## 3. Generate channel artifacts
Use `configtxgen` with `network/configtx.template.yaml` to create:
- genesis block
- channel creation transaction
- anchor peer update files

## 4. Start the network
Use the Docker Compose file in `network/docker-compose.template.yml`.

## 5. Create the channel
Use the channel creation guidance in `scripts/create-channel.ps1`.

## 6. Deploy chaincode
Use the deployment guidance in `scripts/deploy-chaincode.ps1`.

## 7. Configure the client
- Copy `.env.example` to `.env` in `gateway`.
- Set `CONNECTION_PROFILE` to the generated profile file.
- Place the wallet identity files in the configured wallet folder.

## 8. Start the gateway
Run:
```powershell
cd gateway
npm install
npm start
```

## 9. Open the client
Open `client/index.html` through your web server or gateway-backed frontend.
