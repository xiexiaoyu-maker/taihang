const express = require('express');
const { getCheckpoints, getCheckpoint, createCheckpoint, updateCheckpoint, deleteCheckpoint, visitCheckpoint, uploadPhoto } = require('../controllers/checkpoints');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getCheckpoints)
  .post(protect, createCheckpoint);

router.route('/:id')
  .get(getCheckpoint)
  .put(protect, updateCheckpoint)
  .delete(protect, deleteCheckpoint);

router.put('/:id/visit', protect, visitCheckpoint);
router.put('/:id/upload', protect, uploadPhoto);

module.exports = router;