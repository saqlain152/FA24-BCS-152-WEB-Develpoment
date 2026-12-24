# Clothing E-Commerce Website (Kith-Inspired)

## Project
Clothing E-Commerce Website — Web Technology Final Project covering Assignments 2, 3, and 4.

## Reference Site
Same reference site as Assignment 2: **KITH NYC** (`https://kith.com`).

## Technologies
- **Frontend / Views:** HTML5, EJS, Tailwind CSS, Vanilla JavaScript, Fetch API
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT (`jsonwebtoken`), `bcryptjs`

## Architecture Progression
- **Assignment 2:** Responsive Kith-inspired storefront UI, product grid, product detail page, header/mega-menu, and footer.
- **Assignment 3:** Dynamic cart with `localStorage` (`JSON.stringify` / `JSON.parse`), `map()` / `filter()` / `reduce()`, `fetch()` + `async/await` with `products.json`, and regular expression form validation.
- **Assignment 4:** Node.js + Express backend, EJS server-side rendering, MongoDB + Mongoose (`Product`, `User`, `Order`), REST APIs, custom middleware, `bcryptjs` password hashing, and JWT-protected order creation.

## Installation & Running

1. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```

2. Configure environment variables in `server/.env` (see `server/.env.example`):
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/clothing_store
   JWT_SECRET=your_secret_here
   ```

3. Make sure MongoDB is running locally (or provide a MongoDB Atlas URI in `MONGO_URI`), then seed the 12 clothing products:
   ```bash
   node seed/seedProducts.js
   ```

4. Start the Express server:
   ```bash
   npm start
   ```

5. Open in your browser:
   ```text
   http://localhost:5000
   ```

## REST API Endpoints
- `GET /api/products` — Get all products (supports `?category=Apparel`, etc.)
- `GET /api/products/:id` — Get a single product by MongoDB ID
- `POST /api/auth/register` — Register a new user (password hashed with `bcryptjs`)
- `POST /api/auth/login` — Authenticate user and receive a JWT token
- `POST /api/orders` — Protected route (`Authorization: Bearer <token>`) to create an order
