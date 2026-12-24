const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Product = require("../models/Product");

// Homepage — Server-Side Rendered with EJS using products from MongoDB
router.get("/", async (req, res) => {
  const activeCategory = req.query.category || "All";

  if (mongoose.connection.readyState !== 1) {
    return res.render("index", {
      title: "Kith — Modern Luxury Streetwear & Collaborative Footwear",
      products: [],
      activeCategory,
      dbError: "MongoDB is not connected. Start MongoDB and run `node seed/seedProducts.js` inside the server folder.",
      transparentHeader: true
    });
  }

  try {
    const filter = activeCategory !== "All" ? { category: activeCategory } : {};
    const products = await Product.find(filter).sort({ createdAt: 1 });

    res.render("index", {
      title: "Kith — Modern Luxury Streetwear & Collaborative Footwear",
      products,
      activeCategory,
      dbError: null,
      transparentHeader: true
    });
  } catch (error) {
    console.error("Homepage DB error:", error.message);
    res.render("index", {
      title: "Kith — Modern Luxury Streetwear & Collaborative Footwear",
      products: [],
      activeCategory,
      dbError: "Unable to load products from MongoDB. Please verify MongoDB is running and seeded.",
      transparentHeader: true
    });
  }
});

// Product Detail Page — Fetches a single product by MongoDB ID
router.get("/product/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).render("product", {
      title: "Product Not Found | Kith",
      product: null,
      relatedProducts: [],
      transparentHeader: false
    });
  }

  try {
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).render("product", {
        title: "Product Not Found | Kith",
        product: null,
        relatedProducts: [],
        transparentHeader: false
      });
    }

    const relatedProducts = await Product.find({ _id: { $ne: product._id } }).limit(4);

    return res.render("product", {
      title: `${product.name} | Kith`,
      product,
      relatedProducts,
      transparentHeader: false
    });
  } catch (error) {
    console.error("Product detail error:", error.message);
    return res.status(500).render("product", {
      title: "Error | Kith",
      product: null,
      relatedProducts: [],
      transparentHeader: false
    });
  }
});

// Cart Page
router.get("/cart", (req, res) => {
  res.render("cart", {
    title: "Shopping Bag | Kith",
    transparentHeader: false
  });
});

// Checkout Page
router.get("/checkout", (req, res) => {
  res.render("checkout", {
    title: "Checkout | Kith",
    transparentHeader: false
  });
});

// Login Page
router.get("/login", (req, res) => {
  res.render("login", {
    title: "Sign In | Kith",
    transparentHeader: false
  });
});

// Register Page
router.get("/register", (req, res) => {
  res.render("register", {
    title: "Create Account | Kith",
    transparentHeader: false
  });
});

module.exports = router;
