const express = require('express');
const router = express.Router();
const {
  createFoundItem,
  getFoundItems,
  getFoundItemById,
  updateFoundItem,
  deleteFoundItem,
} = require('../controllers/foundItemController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getFoundItems).post(protect, createFoundItem);

router
  .route('/:id')
  .get(getFoundItemById)
  .put(protect, updateFoundItem)
  .delete(protect, deleteFoundItem);

module.exports = router;