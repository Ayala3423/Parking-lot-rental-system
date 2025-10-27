const express = require('express');
const router = express.Router();
const  featureController  = require('../controllers/featureController');
const { verifyToken } = require('../middleware/authMiddleware');

router.use(verifyToken);

router.route('/:id')
    .get(featureController.getFeatureById)
    .put(featureController.updateFeature)
    .delete(featureController.deleteFeature);

router.route('/')
    .post(featureController.createFeatures)
    .all(featureController.getAllFeatures);
    
module.exports = router;