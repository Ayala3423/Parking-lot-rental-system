const genericService = require('../services/genericService');
const { log } = require("../utils/logger.js");
const { redisClient, getOrSetCache } = require('../utils/utils');

const featureBL = {
    async getFeatureById(id) {
        if (!id) {
            log('getFeatureById: No ID provided');
            return null;
        }

        const cacheKey = `feature:${id}`;
        return await getOrSetCache(cacheKey, 300, async () => {
            log(`getFeatureById: Fetching feature with id=${id}`);
            return await genericService.getById('feature', id);
        });
    },

    async createFeatures(data) {
        if (!Array.isArray(data)) {
            log('createFeatures: Data is not an array');
            return null;
        }

        log(`createFeatures: Creating ${data.length} features`);
        const newFeatures = await genericService.create('feature', data);

        await redisClient.del(`features:all`);

        return newFeatures;
    },

    async getAllFeatures() {
        const cacheKey = `features:all`;
        return await getOrSetCache(cacheKey, 300, async () => {
            log('getAllFeatures: Fetching all features');
            return await genericService.getAll('feature');
        });
    },

    async updateFeature(id, data) {
        if (!id || !data) {
            log(`updateFeature: Missing id or data (id=${id})`);
            return null;
        }

        log(`updateFeature: Updating feature id=${id}`);
        const updatedFeature = await genericService.update('feature', id, data);

        await redisClient.del(`feature:${id}`);
        await redisClient.del(`features:all`);

        return updatedFeature;
    },

    async deleteFeature(id) {
        if (!id) {
            log('deleteFeature: No ID provided');
            return null;
        }

        log(`deleteFeature: Deleting feature id=${id}`);
        const result = await genericService.delete('feature', id);

        await redisClient.del(`feature:${id}`);
        await redisClient.del(`features:all`);

        return result;
    }
};

module.exports = featureBL;