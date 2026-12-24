# Assignment 4 — Node.js, Express, EJS, MongoDB & JWT Authentication

## Reference Site
Same reference site as Assignment 2 (KITH NYC).

## Transition from Assignment 3 to Assignment 4
- **Assignment 3:** `products.json` -> `fetch()` -> JavaScript -> HTML
- **Assignment 4:** `MongoDB` -> `Express Controller` -> `EJS` -> HTML (and REST API JSON endpoints)

## What Assignment 4 Covers
- **Node.js & Express (`server/server.js`):** Structured into `config/`, `models/`, `controllers/`, `routes/`, `middleware/`, `views/`, `public/`, and `seed/`.
- **EJS Server-Side Rendering (`server/views/`):** Dynamic HTML rendered on the server using `<% %>`, `<%= %>`, and `<%- include(...) %>` partials (`header.ejs`, `footer.ejs`).
- **MongoDB & Mongoose (`server/models/`):**
  - `Product`: `name`, `category`, `price`, `image`, `colour`, `description`, `stock`
  - `User`: `name`, `email`, `password`
  - `Order`: `user`, `items`, `totalAmount`, `shippingInfo`, `status`, `createdAt`
- **Seed Script (`server/seed/seedProducts.js`):** Run `node seed/seedProducts.js` to populate 12 clothing products into MongoDB.
- **Custom Middleware (`server/middleware/`):**
  - `loggerMiddleware.js`: Logs every incoming HTTP method and route.
  - `authMiddleware.js`: Reads `Authorization: Bearer <token>` and verifies the JWT.
- **Authentication & Password Security:**
  - Passwords hashed with `bcryptjs` (`bcrypt.hash(password, 10)`) during registration and verified with `bcrypt.compare()` on login.
  - `POST /api/auth/login` returns a signed JWT (`jsonwebtoken`).
  - `POST /api/orders` is a protected route requiring a valid JWT and links each order to `req.user.id`.
- **HTTP Status Codes:** `200` (OK), `201` (Created), `400` (Bad Request), `401` (Unauthorized), `404` (Not Found), `500` (Server Error).
