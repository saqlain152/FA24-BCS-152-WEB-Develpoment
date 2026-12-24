const mongoose = require('mongoose');

// Used by both app.js and seed.js.
async function connectDB() {
  try {
    // Give up after 15 seconds instead of the default 30.
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 15000 });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('Could not connect to MongoDB. Check that MongoDB is running and that MONGO_URI in .env is correct.');
    console.error('Reason: ' + err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
