const mongoose = require("mongoose");

const busSchema = new mongoose.Schema({
  agency: String,
  plateNumber: String
});

module.exports = mongoose.model("Bus", busSchema);