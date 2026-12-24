const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const Product = require("../models/Product");

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    const dataPath = path.join(__dirname, "..", "public", "products.json");
    const rawProducts = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

    // Remove the static JSON "id" field so MongoDB generates ObjectIds cleanly
    const productsToInsert = rawProducts.map(({ id, ...rest }) => rest);

    await Product.deleteMany({});
    const inserted = await Product.insertMany(productsToInsert);

    console.log(`Seeded ${inserted.length} products into MongoDB.`);
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exit(1);
  }
};

seedProducts();
