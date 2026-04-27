const mongoose = require("mongoose");

const routeSchema = new mongoose.Schema({
  from: String,
  to: String,
  price: Number
});

module.exports = mongoose.model("Route", routeSchema);