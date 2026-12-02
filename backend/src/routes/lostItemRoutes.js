const express = require('express');
const router = express.Router();
const {
  createLostItem,
  getLostItems,
  getLostItemById,
  updateLostItem,
  deleteLostItem,
} = require('../controllers/lostItemController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getLostItems).post(protect, createLostItem);

router
  .route('/:id')
  .get(getLostItemById)
  .put(protect, updateLostItem)
  .delete(protect, deleteLostItem);

module.exports = router;