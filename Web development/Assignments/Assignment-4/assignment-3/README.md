# Assignment 3 — Interactive JavaScript & Client Storage

## Reference Site
Same reference site as Assignment 2 (KITH NYC).

## What Assignment 3 Covers
- **Cart & `localStorage` (`server/public/js/main.js`, `server/public/js/cart.js`):**
  - Adding items to the cart from product cards or the product detail page.
  - Persisting cart state across page reloads with `localStorage.setItem("cart", JSON.stringify(cart))` and `JSON.parse(localStorage.getItem("cart"))`.
  - Live navbar badge and interactive mini-cart dropdown.
- **ES6+ Array Methods (`map`, `filter`, `reduce`):**
  - `map()` transforms cart items and product objects into HTML cards/rows.
  - `filter()` removes items from the cart (`removeFromCart`) and filters products by category.
  - `reduce()` calculates total cart quantity and subtotal/total amounts (`calculateTotal`).
- **Fetch API & `async/await`:**
  - `server/public/products.json` holds the Assignment 3 static JSON catalog (`loadProductsFromJson()`).
  - Category filtering fetches JSON asynchronously with `fetch()` and `async/await`.
- **Regex Form Validation (`server/public/js/checkout.js`, `server/public/js/auth.js`):**
  - Email validation with `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.
  - Pakistani phone validation (e.g., `03001234567`) with `/^03\d{2}-?\d{7}$/`.
  - Prevents form submission and shows inline error messages when invalid.
