const express = require('express');
const Product = require('../models/Product');
const requireAdmin = require('../middleware/requireAdmin');
const loadProduct = require('../middleware/loadProduct');

const router = express.Router();

const LOGIN_TITLE = 'Admin Login | Kith';
const FIELDS = ['name', 'price', 'category', 'image', 'description', 'stock'];

// Takes only the known fields from the submitted form, as text.
function readForm(body = {}) {
  const values = {};
  for (const field of FIELDS) values[field] = String(body[field] ?? '');
  return values;
}

// Shows the product form. A product means "edit", no product means "new".
function showForm(res, { product, values, errors = [] }) {
  const heading = product ? 'Edit Product' : 'New Product';
  res.render('admin/product-form', {
    title: `${heading} | Kith`,
    heading,
    action: product ? `/admin/products/${product.id}` : '/admin/products',
    categories: Product.CATEGORIES,
    values,
    errors,
  });
}

// Validation failed: show the form again with every message and the typed values.
function showFormErrors(res, err, { product, values }) {
  if (err.name !== 'ValidationError') throw err; // anything else gets the 500 page
  const errors = Object.values(err.errors).map((e) => e.message);
  res.status(422);
  showForm(res, { product, values, errors });
}

// GET /admin/login - login form
router.get('/login', (req, res) => {
  if (req.session.isAdmin) return res.redirect('/admin/products');
  res.render('admin/login', { title: LOGIN_TITLE, errors: req.flash('error') });
});

// POST /admin/login - check the password
router.post('/login', (req, res, next) => {
  const { password } = req.body || {};

  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).render('admin/login', {
      title: LOGIN_TITLE,
      errors: ['Wrong password. Please try again.'],
    });
  }

  // Start a new session at login, so a session id from before cannot be reused.
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.isAdmin = true;
    res.redirect('/admin/products');
  });
});

// Every route below this line needs a logged-in admin.
router.use(requireAdmin);

// POST /admin/logout - destroy the session on the server
router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/admin/login');
  });
});

// GET /admin/products - table of all products
router.get('/products', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1, _id: -1 });
  res.render('admin/products', {
    title: 'Admin Products | Kith',
    products,
    success: req.flash('success'),
  });
});

// GET /admin/products/new - empty form
router.get('/products/new', (req, res) => {
  showForm(res, { values: { ...readForm(), stock: '10' } });
});

// POST /admin/products - create a product
router.post('/products', async (req, res) => {
  const values = readForm(req.body);
  try {
    await Product.create(values);
  } catch (err) {
    return showFormErrors(res, err, { values });
  }
  req.flash('success', 'Product created');
  res.redirect('/admin/products');
});

// GET /admin/products/:id/edit - form filled with the saved product
router.get('/products/:id/edit', loadProduct, (req, res) => {
  showForm(res, { product: req.product, values: readForm(req.product) });
});

// POST /admin/products/:id - save the changes
router.post('/products/:id', loadProduct, async (req, res) => {
  const values = readForm(req.body);
  try {
    // An update stops at the first value of the wrong type (price "abc"),
    // so validate a copy first to collect every message.
    await new Product(values).validate();
    await Product.findByIdAndUpdate(req.params.id, values, { runValidators: true });
  } catch (err) {
    return showFormErrors(res, err, { product: req.product, values });
  }
  req.flash('success', 'Product updated');
  res.redirect('/admin/products');
});

// POST /admin/products/:id/delete - remove a product
router.post('/products/:id/delete', loadProduct, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  req.flash('success', 'Product deleted');
  res.redirect('/admin/products');
});

module.exports = router;
