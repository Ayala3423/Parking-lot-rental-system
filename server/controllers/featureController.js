const featureBL = require('../bl/featureBL');

const featureController = {

    async getFeatureById(req, res) {
        try {
            const feature = await featureBL.getFeatureById(req.params.id);
            if (!feature) {
                return res.status(404).json({ message: 'Feature not found' });
            }
            res.status(200).json(feature);
        } catch (error) {
            console.error('Error fetching feature:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    },

    async createFeatures(req, res) {
        try {
            const newFeatures = await featureBL.createFeatures(req.body);
            res.status(201).json(newFeatures);
        } catch (error) {
            console.error('Error creating features:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    },

    async getAllFeatures(req, res) {
        try {
            const features = await featureBL.getAllFeatures();
            res.status(200).json(features);
        } catch (error) {
            console.error('Error fetching features:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    },

    async updateFeature(req, res) {
        try {
            const updatedFeature = await featureBL.updateFeature(req.params.id, req.body);
            if (!updatedFeature) {
                return res.status(404).json({ message: 'Feature not found' });
            }
            res.status(200).json(updatedFeature);
        } catch (error) {
            console.error('Error updating feature:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    },

    async deleteFeature(req, res) {
        try {
            const deleted = await featureBL.deleteFeature(req.params.id);
            if (!deleted) {
                return res.status(404).json({ message: 'Feature not found' });
            }
            res.status(204).send();
        } catch (error) {
            console.error('Error deleting feature:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
    
};

module.exports = featureController;