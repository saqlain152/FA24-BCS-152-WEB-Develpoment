# Assignment 3 — Kith-Inspired Clothing E-Commerce (Frontend JavaScript)

## Reference Site
Same reference site as Assignment 2: **KITH NYC** (`https://kith.com`).

## Technologies Used
- **HTML5**
- **Tailwind CSS** (CDN, responsive Flexbox & Grid)
- **Vanilla JavaScript (ES6+)**
- **JSON** (`products.json`)
- **Fetch API** (`async/await`)
- **Browser `localStorage`**

## Key Concepts Implemented
1. **Fetch API & `async/await` (`js/main.js`, `js/product.js`):**
   - Loads 12 products dynamically from `products.json` using `await fetch("./products.json")` and `await response.json()`.
2. **ES6+ Array Methods (`map`, `filter`, `reduce`):**
   - `map()` renders product cards (`index.html`), mini-cart items, and cart rows (`cart.html`).
   - `filter()` filters products by category and removes items from the cart (`js/cart.js`).
   - `reduce()` calculates total item count, subtotal, and grand total (`calculateTotal()` in `js/cart.js`).
3. **`localStorage` + `JSON.stringify()` / `JSON.parse()`:**
   - Cart persists across page reloads and navigation between `index.html`, `product.html`, `cart.html`, and `checkout.html`.
4. **Regular Expression Form Validation (`js/checkout.js`):**
   - Email validation: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
   - Pakistani phone validation (e.g. `03001234567`): `/^03\d{2}-?\d{7}$/`
   - Invalid inputs prevent form submission and show inline error messages.

## How to Run Assignment 3
Because `fetch("./products.json")` uses HTTP requests, open the folder using a local web server (e.g., **VS Code Live Server**, or `npx serve .`, or `python -m http.server 5500`), then visit `http://localhost:5500`.
