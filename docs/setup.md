# Setup

## Prerequisites
- Docker Desktop
- Node.js 18 or later
- Hyperledger Fabric binaries and samples
- A Fabric network with at least one channel

## Starter Files
- `network/docker-compose.template.yml`
- `network/crypto-config.template.yaml`
- `network/configtx.template.yaml`
- `network/connection-profile.template.json`
- `scripts/bootstrap.ps1`
- `scripts/bootstrap.sh`
- `scripts/start-network.ps1`
- `scripts/create-channel.ps1`
- `scripts/deploy-chaincode.ps1`

## Install Gateway Dependencies
```powershell
cd gateway
npm install
```

## Install Chaincode Dependencies
```powershell
cd ..\chaincode
npm install
```

## Configure Environment
Copy `.env.example` to `.env` inside `gateway` and point `CONNECTION_PROFILE` to your Fabric connection JSON.

## What the templates are for
- `docker-compose.template.yml` shows the core Fabric services.
- `crypto-config.template.yaml` describes the org certificate layout.
- `configtx.template.yaml` describes the channel and genesis profile layout.
- `connection-profile.template.json` is the client connection profile.
- `bootstrap.ps1` and `bootstrap.sh` are starter scripts for the setup flow.
- `start-network.ps1`, `create-channel.ps1`, and `deploy-chaincode.ps1` are operation guides.

## Start Gateway
```powershell
cd gateway
npm start
```

## Notes
- The gateway only works after the Fabric network is running.
- The connection profile must match your organization and channel.