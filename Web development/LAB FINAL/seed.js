// Fills the database with the shop's products: npm run seed
require('dotenv').config({ quiet: true });

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');
const { P } = require('./config/limits');

// The same ten products that Assignment 2 had written into product.html.
const products = [
  {
    name: 'Kith Williams Heavyweight Hoodie',
    price: 165,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1200&q=85',
    description: 'The Kith Williams Heavyweight Hoodie is constructed from custom-milled 500 GSM cotton fleece. Featuring a double-layered hood, ribbed side gussets for mobility, and a subtle debossed tonal Kith serif logo across the chest. Colour: Charcoal.',
    stock: 25,
  },
  {
    name: 'Kith for Salomon XT-4 OG',
    price: 200,
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85',
    description: 'The Kith for Salomon XT-4 OG celebrates technical trail engineering rooted in archival heritage. Featuring a dual-density EVA midsole, full-length Agile Chassis System (ACS) for stability, and breathable engineered mesh upper. Colour: Turbulence / Vanilla Ice / Sharkskin.',
    stock: 5,
  },
  {
    name: 'Kith Suede Wayne Moto Jacket',
    price: 1495,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=85',
    description: 'Crafted in Italy from supple goat nubuck suede. Fully lined in silky cupro with antiqued silver Raccagni hardware and custom debossed Kith branding. Colour: Espresso Brown.',
    stock: 8,
  },
  {
    name: 'Embroidered Suede Weekender Duffle',
    price: 995,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85',
    description: 'An archival Monday Program silhouette. Premium Italian calf suede accented with signature chain-stitch monogram script and reinforced leather top handles. Colour: Camel Nubuck / Charcoal.',
    stock: 3,
  },
  {
    name: 'Kith Vintage Leather Alonzo Jacket',
    price: 1495,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=85',
    description: 'Heavyweight vintage-washed calfskin tailored with a relaxed boxy cut, horn buttons, and contrast interior lining. Colour: Washed Black.',
    stock: 0,
  },
  {
    name: 'Melton Wool Studded Varsity Jacket',
    price: 695,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1200&q=85',
    description: 'Custom 32oz melton wool body paired with buttery grain leather sleeves, custom chain-stitched chest patches, and antique brass snap closure. Colour: Midnight Navy / Bone.',
    stock: 6,
  },
  {
    name: 'Kith Serif Crewneck Sweatshirt',
    price: 145,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1200&q=85',
    description: '450 GSM dry-touch French terry featuring high-density raised embroidery of the classic Kith Serif logo across the chest. Colour: Heather Oat.',
    stock: 40,
  },
  {
    name: 'Kith Vintage Court Classic Low',
    price: 175,
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=85',
    description: 'Handcrafted in Portugal from smooth nappa leather with an off-white cupsole, custom gold foil branding, and terrycloth lining. Colour: Chalk White / Forest Green.',
    stock: 12,
  },
  {
    name: 'Kit Harington Winter Fringe Moto Jacket',
    price: 1695,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=85',
    description: 'As seen on Kit Harington for Kith Winter 2026. Hand-cut leather fringe across chest and sleeves, custom quilted lining, and sterling silver hardware. Colour: Raven Black.',
    stock: 2,
  },
  {
    name: 'Kith Winter Tailored Double-Breasted Coat',
    price: 1250,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85',
    description: 'Pure double-faced virgin wool overcoat with sharp peak lapels, horn buttons, and deep welt pockets. Designed for timeless layering. Colour: Charcoal Heather.',
    stock: 15,
  },
];

async function seed() {
  if (products.length !== P) {
    throw new Error(`Expected ${P} products but the list has ${products.length}`);
  }

  await connectDB();
  // Emptying the collection first means running this twice cannot create duplicates.
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`Seeded ${await Product.countDocuments()} products`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seeding failed: ' + err.message);
  process.exit(1);
});
