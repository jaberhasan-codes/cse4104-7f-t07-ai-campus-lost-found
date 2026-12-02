const LostItem = require('../models/LostItem');

// @desc    Create a new lost item
// @route   POST /api/lost-items
// @access  Private
const createLostItem = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      locationLost,
      dateLost,
      color,
      brand,
      imageUrl,
    } = req.body;

    if (!title || !description || !locationLost) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, description, and locationLost',
      });
    }

    const lostItem = await LostItem.create({
      title,
      description,
      category,
      locationLost,
      dateLost,
      color,
      brand,
      imageUrl,
      reportedBy: req.user._id,
    });

    const populatedItem = await lostItem.populate(
      'reportedBy',
      'name email studentOrStaffId department role'
    );

    res.status(201).json({
      success: true,
      message: 'Lost item reported successfully',
      data: populatedItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error while creating lost item',
    });
  }
};

// @desc    Get all lost items (with optional filters & search)
// @route   GET /api/lost-items
// @access  Public
const getLostItems = async (req, res) => {
  try {
    const { category, status, search } = req.query;
    const query = {};

    if (category) query.category = category;
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { locationLost: { $regex: search, $options: 'i' } },
      ];
    }

    const items = await LostItem.find(query)
      .populate('reportedBy', 'name email studentOrStaffId department role')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error while fetching lost items',
    });
  }
};

// @desc    Get single lost item by ID
// @route   GET /api/lost-items/:id
// @access  Public
const getLostItemById = async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id).populate(
      'reportedBy',
      'name email studentOrStaffId department role'
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Lost item not found',
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Invalid lost item ID or server error',
    });
  }
};

// @desc    Update a lost item
// @route   PUT /api/lost-items/:id
// @access  Private (owner or admin)
const updateLostItem = async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Lost item not found',
      });
    }

    const isOwner = item.reportedBy.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this lost item',
      });
    }

    const updatedItem = await LostItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('reportedBy', 'name email studentOrStaffId department role');

    res.status(200).json({
      success: true,
      message: 'Lost item updated successfully',
      data: updatedItem,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error updating lost item',
    });
  }
};

// @desc    Delete a lost item
// @route   DELETE /api/lost-items/:id
// @access  Private (owner or admin)
const deleteLostItem = async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Lost item not found',
      });
    }

    const isOwner = item.reportedBy.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this lost item',
      });
    }

    await item.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Lost item deleted successfully',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error deleting lost item',
    });
  }
};

module.exports = {
  createLostItem,
  getLostItems,
  getLostItemById,
  updateLostItem,
  deleteLostItem,
};