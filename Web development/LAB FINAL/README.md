# Lab Final - KITH store on Express and MongoDB

- **Name:** Saqlain Ali Sattar
- **Roll number:** FA24-BCS-152

| Personal number | Calculation | Value | Meaning |
| --- | --- | --- | --- |
| N | last two digits of 152 | **52** | |
| P | (52 mod 5) + 8 | **10** | products seeded into the database |
| S | (52 mod 4) + 4 | **4** | products on one page |
| L | (52 mod 6) + 2 | **6** | stock below 6 (but above 0) is "Low stock" |

They are defined once, in `config/limits.js`.

Reference website: [KITH NYC](https://kith.com/)

## How to run

MongoDB must be running. All commands are run inside `final/`.

1. Copy `.env.example` to `.env` and fill it in:

   | Variable | Meaning |
   | --- | --- |
   | `PORT` | port of the server (3000 if not set) |
   | `MONGO_URI` | MongoDB address, e.g. `mongodb://127.0.0.1:27017/kith_final_152` |
   | `SESSION_SECRET` | any long random text, used to sign the session cookie |
   | `ADMIN_PASSWORD` | password for `/admin/login` |

2. `npm install`
3. `npm run seed` (replaces all products with the 10 seed products)
4. `npm start`, then open http://localhost:3000

## Routes

| Route | What it does |
| --- | --- |
| `GET /` | Home page. Accepts `q`, `category`, `sort` (`newest`, `price_asc`, `price_desc`) and `page` |
| `GET /products/:id` | One product, or the "Product not found" page (404) |
| `GET /admin/login` | Login form |
| `POST /admin/login` | Checks the password. Wrong password: form again with status 401 |
| `POST /admin/logout` | Destroys the session |
| `GET /admin/products` | Table of all products |
| `GET /admin/products/new` | Empty product form |
| `POST /admin/products` | Creates a product. Invalid values: form again with status 422 |
| `GET /admin/products/:id/edit` | Form filled with a saved product |
| `POST /admin/products/:id` | Saves the changes. Invalid values: form again with status 422 |
| `POST /admin/products/:id/delete` | Deletes a product |
| any other URL | "Page not found" page (404) |

Every `/admin` route except the login page goes through `middleware/requireAdmin.js`.

## Files changed since the baseline copy

Moved and edited:

- `index.html` is now `views/index.ejs`
- `product.html` is now `views/product.ejs`
- `style.css` is now `public/style.css` (new rules added at the end, sections 11 to 13)
- `ReadME` is now `README.md`

Removed: `pdf.pdf` (the Assignment 2 PDF, still in the Assignment 2 folder)

Added:

- `app.js` - starts the server and registers the middleware and routes
- `seed.js` - fills the database
- `config/db.js`, `config/limits.js` - database connection and personal numbers
- `models/Product.js` - product schema and validation
- `routes/shop.js`, `routes/admin.js` - shop and admin routes
- `middleware/loadProduct.js` - finds the product for `:id` or shows the 404 page
- `middleware/requireAdmin.js` - protects the admin pages
- `middleware/errors.js` - 404 and 500 handlers
- `views/404.ejs`, `views/500.ejs` - error pages
- `views/admin/login.ejs`, `views/admin/products.ejs`, `views/admin/product-form.ejs` - admin pages
- `views/partials/header.ejs`, `views/partials/footer.ejs` - shared by every page
- `views/partials/product-card.ejs`, `views/partials/pagination.ejs`, `views/partials/messages.ejs`, `views/partials/admin-bar.ejs`
- `package.json`, `package-lock.json`, `.env.example`, `.gitignore`
- `FA24-BCS-152-final.pdf` - screenshots and code

## AI tools used

Claude Code (Claude Opus 5.6) wrote the code, tests and this documentation on top of my Assignment 2 layout.
