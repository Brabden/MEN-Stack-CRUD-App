const mongoose = require('mongoose');
const carSchema = new mongoose.Schema({
  name: String,
  forSale: Boolean,
});
const Car = mongoose.model("Car", carSchema);
module.exports = Car;
