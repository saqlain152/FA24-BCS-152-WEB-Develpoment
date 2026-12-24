const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { createOrder } = require("../controllers/orderController");

// Protected route: authMiddleware verifies the JWT before createOrder runs
router.post("/", authMiddleware, createOrder);

module.exports = router;
