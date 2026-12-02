const mongoose = require('mongoose');

const foundItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title for the found item'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a description of the found item'],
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
    locationFound: {
      type: String,
      required: [true, 'Please specify where the item was found'],
      trim: true,
    },
    dateFound: {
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
      enum: ['available', 'claimed', 'returned'],
      default: 'available',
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

module.exports = mongoose.model('FoundItem', foundItemSchema);