const mongoose = require("mongoose");
const Product = require("../models/Product");

// GET /api/products — Return all products (with optional category filter)
const getAllProducts = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== "All") {
      filter.category = req.query.category;
    }

    const products = await Product.find(filter).sort({ createdAt: 1 });

    return res.status(200).json({
      message: "Products retrieved successfully",
      products
    });
  } catch (error) {
    console.error("Error fetching products:", error.message);
    return res.status(500).json({
      message: "Server error while fetching products"
    });
  }
};

// GET /api/products/:id — Return a single product by MongoDB ID
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid product ID format"
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    return res.status(200).json({
      message: "Product retrieved successfully",
      product
    });
  } catch (error) {
    console.error("Error fetching product:", error.message);
    return res.status(500).json({
      message: "Server error while fetching product"
    });
  }
};

module.exports = {
  getAllProducts,
  getProductById
};
