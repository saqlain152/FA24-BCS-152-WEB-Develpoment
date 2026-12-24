const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Hardcoded products, taken from my store's seed script
const products = [
  { id: 1, name: 'Kith Williams Heavyweight Hoodie', price: 165, category: 'Apparel', stock: 25 },
  { id: 2, name: 'Kith for Salomon XT-4 OG', price: 200, category: 'Footwear', stock: 5 },
  { id: 3, name: 'Kith Suede Wayne Moto Jacket', price: 1495, category: 'Outerwear', stock: 8 },
  { id: 4, name: 'Embroidered Suede Weekender Duffle', price: 995, category: 'Accessories', stock: 3 },
  { id: 5, name: 'Kith Vintage Leather Alonzo Jacket', price: 1495, category: 'Outerwear', stock: 0 },
  { id: 6, name: 'Melton Wool Studded Varsity Jacket', price: 695, category: 'Outerwear', stock: 6 },
];

app.set('json spaces', 2); // readable JSON in the browser

// Serves index.html (static files, not an extra API route)
app.use(express.static(path.join(__dirname, 'public')));

// The one route
app.get('/api/products', (req, res) => {
  res.status(200).json(products);
});

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Server running at http://localhost:${PORT}`);
});
