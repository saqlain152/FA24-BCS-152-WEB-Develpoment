const Order = require("../models/Order");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^03\d{2}-?\d{7}$/;

// POST /api/orders — Protected route: creates a new order for the authenticated user
const createOrder = async (req, res) => {
  try {
    const { items, shippingInfo } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty. Please add items before placing an order."
      });
    }

    if (
      !shippingInfo ||
      !shippingInfo.fullName ||
      !shippingInfo.email ||
      !shippingInfo.phone ||
      !shippingInfo.address ||
      !shippingInfo.city
    ) {
      return res.status(400).json({
        message: "All shipping fields (fullName, email, phone, address, city) are required."
      });
    }

    if (!EMAIL_REGEX.test(shippingInfo.email.trim())) {
      return res.status(400).json({
        message: "Please enter a valid email address."
      });
    }

    if (!PHONE_REGEX.test(shippingInfo.phone.trim())) {
      return res.status(400).json({
        message: "Please enter a valid Pakistani phone number."
      });
    }

    // Calculate total amount from submitted items using reduce()
    const totalAmount = items.reduce((sum, item) => {
      return sum + Number(item.price) * Number(item.quantity);
    }, 0);

    const formattedItems = items.map((item) => ({
      product: item.id || undefined,
      name: item.name,
      price: Number(item.price),
      size: item.size || "M",
      quantity: Number(item.quantity)
    }));

    const order = await Order.create({
      user: req.user.id,
      items: formattedItems,
      totalAmount,
      shippingInfo: {
        fullName: shippingInfo.fullName.trim(),
        email: shippingInfo.email.trim(),
        phone: shippingInfo.phone.trim(),
        address: shippingInfo.address.trim(),
        city: shippingInfo.city.trim()
      }
    });

    return res.status(201).json({
      message: "Order placed successfully",
      order
    });
  } catch (error) {
    console.error("Create order error:", error.message);
    return res.status(500).json({
      message: "Server error while creating order"
    });
  }
};

module.exports = {
  createOrder
};
