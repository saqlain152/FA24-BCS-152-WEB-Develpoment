require('dotenv').config({ quiet: true });

const path = require('path');
const util = require('util');
// connect-flash still calls util.isArray, which newer Node versions have removed.
util.isArray = Array.isArray;

const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');

const connectDB = require('./config/db');
const { L } = require('./config/limits');
const shopRoutes = require('./routes/shop');
const adminRoutes = require('./routes/admin');
const { notFound, errorHandler } = require('./middleware/errors');

// Stop early with a clear message when .env is incomplete.
for (const name of ['MONGO_URI', 'SESSION_SECRET', 'ADMIN_PASSWORD']) {
  if (!process.env[name]) {
    console.error(`${name} is missing. Copy .env.example to .env and fill it in.`);
    process.exit(1);
  }
}

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Available in every view
app.locals.lowStockLimit = L;
// 1495 becomes "$1,495.00"
app.locals.formatPrice = (price) =>
  '$' + price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// CSS and other static files
app.use(express.static(path.join(__dirname, 'public')));

// Reads submitted forms into req.body
app.use(express.urlencoded({ extended: false }));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    // httpOnly: page scripts cannot read the cookie.
    // sameSite: other websites cannot submit our admin forms with it.
    cookie: { httpOnly: true, sameSite: 'lax' },
  })
);
app.use(flash()); // needs the session, so it comes after it

// The admin pages use this to decide whether to show the Logout button.
app.use((req, res, next) => {
  res.locals.isAdmin = Boolean(req.session.isAdmin);
  next();
});

app.use('/', shopRoutes);
app.use('/admin', adminRoutes);

// These two must stay last: they only run when no route above has answered.
app.use(notFound);
app.use(errorHandler);

// Connect to the database first, then start accepting requests.
connectDB().then(() => {
  app.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`Server running at http://localhost:${PORT}`);
  });
});
