const FoundItem = require('../models/FoundItem');

// @desc    Create a new found item
// @route   POST /api/found-items
// @access  Private
const createFoundItem = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      locationFound,
      dateFound,
      color,
      brand,
      imageUrl,
    } = req.body;

    if (!title || !description || !locationFound) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, description, and locationFound',
      });
    }

    const foundItem = await FoundItem.create({
      title,
      description,
      category,
      locationFound,
      dateFound,
      color,
      brand,
      imageUrl,
      reportedBy: req.user._id,
    });

    const populatedItem = await foundItem.populate(
      'reportedBy',
      'name email studentOrStaffId department role'
    );

    res.status(201).json({
      success: true,
      message: 'Found item reported successfully',
      data: populatedItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error while creating found item',
    });
  }
};

// @desc    Get all found items (with optional filters & search)
// @route   GET /api/found-items
// @access  Public
const getFoundItems = async (req, res) => {
  try {
    const { category, status, search } = req.query;
    const query = {};

    if (category) query.category = category;
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { locationFound: { $regex: search, $options: 'i' } },
      ];
    }

    const items = await FoundItem.find(query)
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
      message: error.message || 'Server error while fetching found items',
    });
  }
};

// @desc    Get single found item by ID
// @route   GET /api/found-items/:id
// @access  Public
const getFoundItemById = async (req, res) => {
  try {
    const item = await FoundItem.findById(req.params.id).populate(
      'reportedBy',
      'name email studentOrStaffId department role'
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Found item not found',
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Invalid found item ID or server error',
    });
  }
};

// @desc    Update a found item
// @route   PUT /api/found-items/:id
// @access  Private (owner or admin)
const updateFoundItem = async (req, res) => {
  try {
    const item = await FoundItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Found item not found',
      });
    }

    const isOwner = item.reportedBy.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this found item',
      });
    }

    const updatedItem = await FoundItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('reportedBy', 'name email studentOrStaffId department role');

    res.status(200).json({
      success: true,
      message: 'Found item updated successfully',
      data: updatedItem,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error updating found item',
    });
  }
};

// @desc    Delete a found item
// @route   DELETE /api/found-items/:id
// @access  Private (owner or admin)
const deleteFoundItem = async (req, res) => {
  try {
    const item = await FoundItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Found item not found',
      });
    }

    const isOwner = item.reportedBy.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this found item',
      });
    }

    await item.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Found item deleted successfully',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error deleting found item',
    });
  }
};

module.exports = {
  createFoundItem,
  getFoundItems,
  getFoundItemById,
  updateFoundItem,
  deleteFoundItem,
};