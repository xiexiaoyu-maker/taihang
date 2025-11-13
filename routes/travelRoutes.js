const express = require('express');
const { getRoutes, getRoute, createRoute, updateRoute, deleteRoute, recommendRoutes } = require('../controllers/travelRoutes');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getRoutes)
  .post(protect, authorize('admin'), createRoute);

router.route('/recommend')
  .post(protect, recommendRoutes);

router.route('/:id')
  .get(getRoute)
  .put(protect, authorize('admin'), updateRoute)
  .delete(protect, authorize('admin'), deleteRoute);

module.exports = router;