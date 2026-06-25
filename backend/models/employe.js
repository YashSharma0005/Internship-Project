const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  contact: String,
  address: String,
  department: String,
});

module.exports = mongoose.model("Employee", employeeSchema);