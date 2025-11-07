const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, default: "General" },
  inStock: { type: Boolean, default: true },
});

// Prevent model overwrite error
const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

module.exports = Product;
