const { Contract } = require('fabric-contract-api');

class SupplyChainContract extends Contract {
  async createAsset(ctx, assetId, productName, owner, location, status) {
    const exists = await this.assetExists(ctx, assetId);
    if (exists) {
      throw new Error(`Asset ${assetId} already exists`);
    }

    const asset = {
      assetId,
      productName,
      owner,
      location,
      status,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await ctx.stub.putState(assetId, Buffer.from(JSON.stringify(asset)));
    return JSON.stringify(asset);
  }

  async transferAsset(ctx, assetId, newOwner, newLocation, status) {
    const assetString = await this.readAsset(ctx, assetId);
    const asset = JSON.parse(assetString);

    asset.owner = newOwner;
    asset.location = newLocation;
    asset.status = status;
    asset.updatedAt = new Date().toISOString();

    await ctx.stub.putState(assetId, Buffer.from(JSON.stringify(asset)));
    return JSON.stringify(asset);
  }

  async readAsset(ctx, assetId) {
    const assetBuffer = await ctx.stub.getState(assetId);
    if (!assetBuffer || assetBuffer.length === 0) {
      throw new Error(`Asset ${assetId} does not exist`);
    }
    return assetBuffer.toString();
  }

  async getAllAssets(ctx) {
    const iterator = await ctx.stub.getStateByRange('', '');
    const assets = [];

    while (true) {
      const result = await iterator.next();
      if (result.value && result.value.value.toString()) {
        const assetString = result.value.value.toString('utf8');
        try {
          assets.push(JSON.parse(assetString));
        } catch (error) {
          // Skip non-JSON system keys.
        }
      }
      if (result.done) {
        await iterator.close();
        return JSON.stringify(assets);
      }
    }
  }

  async getAssetHistory(ctx, assetId) {
    const iterator = await ctx.stub.getHistoryForKey(assetId);
    const history = [];

    while (true) {
      const result = await iterator.next();
      if (result.value) {
        history.push({
          txId: result.value.tx_id,
          isDelete: result.value.is_delete,
          timestamp: result.value.timestamp,
          value: result.value.value ? result.value.value.toString('utf8') : null,
        });
      }
      if (result.done) {
        await iterator.close();
        return JSON.stringify(history);
      }
    }
  }

  async assetExists(ctx, assetId) {
    const assetBuffer = await ctx.stub.getState(assetId);
    return assetBuffer && assetBuffer.length > 0;
  }
}

module.exports = SupplyChainContract;
