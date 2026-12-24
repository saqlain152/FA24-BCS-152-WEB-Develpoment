const mongoose = require('mongoose');
const Product = require('../models/Product');

// Runs before every route that has a product :id in its URL.
// Puts the product in req.product, or answers with the 404 page.
async function loadProduct(req, res, next) {
  const { id } = req.params;

  // findById throws on an ID such as "abc", so check the format first.
  const product = mongoose.isValidObjectId(id) ? await Product.findById(id) : null;

  if (!product) {
    return res.status(404).render('404', {
      title: 'Product not found | Kith',
      heading: 'Product not found',
      message: 'This product does not exist or is no longer available.',
    });
  }

  req.product = product;
  next();
}

module.exports = loadProduct;
