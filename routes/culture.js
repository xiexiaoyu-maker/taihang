const express = require('express');
const { getCultures, getCulture, createCulture, updateCulture, deleteCulture, likeCulture } = require('../controllers/culture');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getCultures)
  .post(protect, authorize('admin'), createCulture);

router.route('/:id')
  .get(getCulture)
  .put(protect, authorize('admin'), updateCulture)
  .delete(protect, authorize('admin'), deleteCulture);

router.put('/:id/like', protect, likeCulture);

module.exports = router;