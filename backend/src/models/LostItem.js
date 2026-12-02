const mongoose = require('mongoose');

const lostItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title for the lost item'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a description of the lost item'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      enum: [
        'electronics',
        'id_cards_documents',
        'keys_wallets_bags',
        'books_notebooks',
        'clothing_accessories',
        'other',
      ],
      default: 'other',
    },
    locationLost: {
      type: String,
      required: [true, 'Please specify where the item was lost'],
      trim: true,
    },
    dateLost: {
      type: Date,
      default: Date.now,
    },
    color: {
      type: String,
      trim: true,
    },
    brand: {
      type: String,
      trim: true,
    },
    imageUrl: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['open', 'matched', 'claimed', 'closed'],
      default: 'open',
    },
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('LostItem', lostItemSchema);