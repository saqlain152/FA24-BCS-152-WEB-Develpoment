const mongoose = require('mongoose');

const CATEGORIES = ['Outerwear', 'Footwear', 'Apparel', 'Accessories'];

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    price: {
      type: Number,
      cast: 'Price must be a number',
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be below 0'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: { values: CATEGORIES, message: 'Category must be one of: ' + CATEGORIES.join(', ') },
    },
    image: String,
    description: String,
    stock: {
      type: Number,
      cast: 'Stock must be a number',
      // The default is used when stock is not given at all.
      // "required" rejects a stock field that was sent empty.
      required: [true, 'Stock is required'],
      min: [0, 'Stock cannot be below 0'],
      default: 10,
    },
  },
  { timestamps: true }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
module.exports.CATEGORIES = CATEGORIES;
