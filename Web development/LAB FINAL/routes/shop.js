const express = require('express');
const Product = require('../models/Product');
const loadProduct = require('../middleware/loadProduct');
const { S } = require('../config/limits');

const router = express.Router();

// Allowed values of ?sort=. The _id is a tie-breaker: without it, products with
// the same price could appear on two pages or on none.
const SORTS = {
  newest: { createdAt: -1, _id: -1 },
  price_asc: { price: 1, _id: 1 },
  price_desc: { price: -1, _id: -1 },
};

// Query values can also arrive as arrays (?q=a&q=b), so accept plain text only.
// MongoDB rejects a search text that contains a null character, so remove it.
function text(value) {
  return typeof value === 'string' ? value.replace(/\0/g, '').trim() : '';
}

// "(" becomes "\(" so MongoDB searches for the character itself.
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// GET / - home page with search, category filter, sorting and pagination
router.get('/', async (req, res) => {
  const q = text(req.query.q);
  const category = text(req.query.category);
  const sort = Object.hasOwn(SORTS, req.query.sort) ? req.query.sort : 'newest';

  const filter = {};
  if (q) filter.name = { $regex: escapeRegex(q), $options: 'i' };
  if (category) filter.category = category;

  const total = await Product.countDocuments(filter);
  const totalPages = Math.max(1, Math.ceil(total / S));

  // 0, negative numbers and text become page 1. Too high becomes the last page.
  let page = Number(req.query.page);
  if (!Number.isInteger(page) || page < 1) page = 1;
  if (page > totalPages) page = totalPages;

  const products = await Product.find(filter)
    .sort(SORTS[sort])
    .skip((page - 1) * S)
    .limit(S);
  const categories = await Product.distinct('category');

  // Builds a link that keeps the current q, category and sort, except for the changes.
  const linkTo = (changes) => {
    const params = new URLSearchParams({ q, category, sort, ...changes });
    return `/?${params}#products`;
  };

  res.render('index', {
    title: 'Kith — Official Website & Editorial Collections',
    products,
    categories,
    q,
    category,
    sort,
    page,
    total,
    totalPages,
    linkTo,
  });
});

// GET /products/:id - one product (loadProduct finds it or shows the 404 page)
router.get('/products/:id', loadProduct, async (req, res) => {
  const product = req.product;
  const related = await Product.find({ _id: { $ne: product._id } }).limit(4);
  res.render('product', { title: `${product.name} | Kith`, product, related });
});

module.exports = router;
