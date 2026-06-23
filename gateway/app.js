require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');
const { Gateway, Wallets } = require('fabric-network');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'client')));

async function connectGateway() {
  const ccpPath = process.env.CONNECTION_PROFILE;
  const walletPath = process.env.WALLET_PATH || path.join(__dirname, 'wallet');
  const identity = process.env.IDENTITY || 'appUser';

  if (!ccpPath) {
    throw new Error('CONNECTION_PROFILE is required');
  }

  const ccp = JSON.parse(fs.readFileSync(ccpPath, 'utf8'));
  const wallet = await Wallets.newFileSystemWallet(walletPath);
  const gateway = new Gateway();

  await gateway.connect(ccp, {
    wallet,
    identity,
    discovery: {
      enabled: true,
      asLocalhost: true,
    },
  });

  return gateway;
}

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Hyperledger Fabric gateway is ready for configuration.' });
});

app.post('/assets', async (req, res) => {
  const { assetId, productName, owner, location, status } = req.body;
  let gateway;

  try {
    gateway = await connectGateway();
    const network = await gateway.getNetwork(process.env.CHANNEL_NAME || 'mychannel');
    const contract = network.getContract(process.env.CHAINCODE_NAME || 'supplychain');
    const result = await contract.submitTransaction('createAsset', assetId, productName, owner, location, status);
    res.json({ ok: true, data: JSON.parse(result.toString()) });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  } finally {
    if (gateway) {
      gateway.disconnect();
    }
  }
});

app.post('/transfer', async (req, res) => {
  const { assetId, newOwner, newLocation, status } = req.body;
  let gateway;

  try {
    gateway = await connectGateway();
    const network = await gateway.getNetwork(process.env.CHANNEL_NAME || 'mychannel');
    const contract = network.getContract(process.env.CHAINCODE_NAME || 'supplychain');
    const result = await contract.submitTransaction('transferAsset', assetId, newOwner, newLocation, status);
    res.json({ ok: true, data: JSON.parse(result.toString()) });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  } finally {
    if (gateway) {
      gateway.disconnect();
    }
  }
});

app.get('/assets/:assetId', async (req, res) => {
  let gateway;

  try {
    gateway = await connectGateway();
    const network = await gateway.getNetwork(process.env.CHANNEL_NAME || 'mychannel');
    const contract = network.getContract(process.env.CHAINCODE_NAME || 'supplychain');
    const result = await contract.evaluateTransaction('readAsset', req.params.assetId);
    res.json({ ok: true, data: JSON.parse(result.toString()) });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  } finally {
    if (gateway) {
      gateway.disconnect();
    }
  }
});

app.get('/assets/:assetId/history', async (req, res) => {
  let gateway;

  try {
    gateway = await connectGateway();
    const network = await gateway.getNetwork(process.env.CHANNEL_NAME || 'mychannel');
    const contract = network.getContract(process.env.CHAINCODE_NAME || 'supplychain');
    const result = await contract.evaluateTransaction('getAssetHistory', req.params.assetId);
    res.json({ ok: true, data: JSON.parse(result.toString()) });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  } finally {
    if (gateway) {
      gateway.disconnect();
    }
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Gateway listening on http://localhost:${port}`);
});
