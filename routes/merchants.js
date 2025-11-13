const express = require('express');
const { getMerchants, getMerchant, createMerchant, updateMerchant, deleteMerchant, addReview } = require('../controllers/merchants');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getMerchants)
  .post(protect, authorize('admin'), createMerchant);

router.route('/:id')
  .get(getMerchant)
  .put(protect, authorize('admin'), updateMerchant)
  .delete(protect, authorize('admin'), deleteMerchant);

router.put('/:id/reviews', protect, addReview);

module.exports = router;