const path = require("path");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const loggerMiddleware = require("./middleware/loggerMiddleware");

const pageRoutes = require("./routes/pageRoutes");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// View engine setup (EJS for server-side rendering)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Built-in & third-party middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Custom request logger middleware
app.use(loggerMiddleware);

// Page routes (EJS views)
app.use("/", pageRoutes);

// REST API routes (JSON)
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// 404 fallback for unknown API routes
app.use("/api", (req, res) => {
  res.status(404).json({ message: "API endpoint not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
